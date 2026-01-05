(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function gE(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var qh={exports:{}},al={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Og;function bM(){if(Og)return al;Og=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:a,type:r,key:f,ref:l!==void 0?l:null,props:c}}return al.Fragment=t,al.jsx=i,al.jsxs=i,al}var Ig;function AM(){return Ig||(Ig=1,qh.exports=bM()),qh.exports}var Ct=AM(),jh={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pg;function RM(){if(Pg)return re;Pg=1;var a=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.iterator;function E(L){return L===null||typeof L!="object"?null:(L=v&&L[v]||L["@@iterator"],typeof L=="function"?L:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,y={};function x(L,tt,mt){this.props=L,this.context=tt,this.refs=y,this.updater=mt||M}x.prototype.isReactComponent={},x.prototype.setState=function(L,tt){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,tt,"setState")},x.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function w(){}w.prototype=x.prototype;function U(L,tt,mt){this.props=L,this.context=tt,this.refs=y,this.updater=mt||M}var N=U.prototype=new w;N.constructor=U,b(N,x.prototype),N.isPureReactComponent=!0;var O=Array.isArray;function F(){}var I={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function A(L,tt,mt){var St=mt.ref;return{$$typeof:a,type:L,key:tt,ref:St!==void 0?St:null,props:mt}}function D(L,tt){return A(L.type,tt,L.props)}function G(L){return typeof L=="object"&&L!==null&&L.$$typeof===a}function Z(L){var tt={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(mt){return tt[mt]})}var J=/\/+/g;function ot(L,tt){return typeof L=="object"&&L!==null&&L.key!=null?Z(""+L.key):tt.toString(36)}function rt(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(F,F):(L.status="pending",L.then(function(tt){L.status==="pending"&&(L.status="fulfilled",L.value=tt)},function(tt){L.status==="pending"&&(L.status="rejected",L.reason=tt)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function B(L,tt,mt,St,Ot){var it=typeof L;(it==="undefined"||it==="boolean")&&(L=null);var ft=!1;if(L===null)ft=!0;else switch(it){case"bigint":case"string":case"number":ft=!0;break;case"object":switch(L.$$typeof){case a:case t:ft=!0;break;case _:return ft=L._init,B(ft(L._payload),tt,mt,St,Ot)}}if(ft)return Ot=Ot(L),ft=St===""?"."+ot(L,0):St,O(Ot)?(mt="",ft!=null&&(mt=ft.replace(J,"$&/")+"/"),B(Ot,tt,mt,"",function(Gt){return Gt})):Ot!=null&&(G(Ot)&&(Ot=D(Ot,mt+(Ot.key==null||L&&L.key===Ot.key?"":(""+Ot.key).replace(J,"$&/")+"/")+ft)),tt.push(Ot)),1;ft=0;var Rt=St===""?".":St+":";if(O(L))for(var Xt=0;Xt<L.length;Xt++)St=L[Xt],it=Rt+ot(St,Xt),ft+=B(St,tt,mt,it,Ot);else if(Xt=E(L),typeof Xt=="function")for(L=Xt.call(L),Xt=0;!(St=L.next()).done;)St=St.value,it=Rt+ot(St,Xt++),ft+=B(St,tt,mt,it,Ot);else if(it==="object"){if(typeof L.then=="function")return B(rt(L),tt,mt,St,Ot);throw tt=String(L),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return ft}function z(L,tt,mt){if(L==null)return L;var St=[],Ot=0;return B(L,St,"","",function(it){return tt.call(mt,it,Ot++)}),St}function $(L){if(L._status===-1){var tt=L._result;tt=tt(),tt.then(function(mt){(L._status===0||L._status===-1)&&(L._status=1,L._result=mt)},function(mt){(L._status===0||L._status===-1)&&(L._status=2,L._result=mt)}),L._status===-1&&(L._status=0,L._result=tt)}if(L._status===1)return L._result.default;throw L._result}var ct=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)},dt={map:z,forEach:function(L,tt,mt){z(L,function(){tt.apply(this,arguments)},mt)},count:function(L){var tt=0;return z(L,function(){tt++}),tt},toArray:function(L){return z(L,function(tt){return tt})||[]},only:function(L){if(!G(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return re.Activity=g,re.Children=dt,re.Component=x,re.Fragment=i,re.Profiler=l,re.PureComponent=U,re.StrictMode=r,re.Suspense=m,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,re.__COMPILER_RUNTIME={__proto__:null,c:function(L){return I.H.useMemoCache(L)}},re.cache=function(L){return function(){return L.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(L,tt,mt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var St=b({},L.props),Ot=L.key;if(tt!=null)for(it in tt.key!==void 0&&(Ot=""+tt.key),tt)!X.call(tt,it)||it==="key"||it==="__self"||it==="__source"||it==="ref"&&tt.ref===void 0||(St[it]=tt[it]);var it=arguments.length-2;if(it===1)St.children=mt;else if(1<it){for(var ft=Array(it),Rt=0;Rt<it;Rt++)ft[Rt]=arguments[Rt+2];St.children=ft}return A(L.type,Ot,St)},re.createContext=function(L){return L={$$typeof:f,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:c,_context:L},L},re.createElement=function(L,tt,mt){var St,Ot={},it=null;if(tt!=null)for(St in tt.key!==void 0&&(it=""+tt.key),tt)X.call(tt,St)&&St!=="key"&&St!=="__self"&&St!=="__source"&&(Ot[St]=tt[St]);var ft=arguments.length-2;if(ft===1)Ot.children=mt;else if(1<ft){for(var Rt=Array(ft),Xt=0;Xt<ft;Xt++)Rt[Xt]=arguments[Xt+2];Ot.children=Rt}if(L&&L.defaultProps)for(St in ft=L.defaultProps,ft)Ot[St]===void 0&&(Ot[St]=ft[St]);return A(L,it,Ot)},re.createRef=function(){return{current:null}},re.forwardRef=function(L){return{$$typeof:d,render:L}},re.isValidElement=G,re.lazy=function(L){return{$$typeof:_,_payload:{_status:-1,_result:L},_init:$}},re.memo=function(L,tt){return{$$typeof:p,type:L,compare:tt===void 0?null:tt}},re.startTransition=function(L){var tt=I.T,mt={};I.T=mt;try{var St=L(),Ot=I.S;Ot!==null&&Ot(mt,St),typeof St=="object"&&St!==null&&typeof St.then=="function"&&St.then(F,ct)}catch(it){ct(it)}finally{tt!==null&&mt.types!==null&&(tt.types=mt.types),I.T=tt}},re.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},re.use=function(L){return I.H.use(L)},re.useActionState=function(L,tt,mt){return I.H.useActionState(L,tt,mt)},re.useCallback=function(L,tt){return I.H.useCallback(L,tt)},re.useContext=function(L){return I.H.useContext(L)},re.useDebugValue=function(){},re.useDeferredValue=function(L,tt){return I.H.useDeferredValue(L,tt)},re.useEffect=function(L,tt){return I.H.useEffect(L,tt)},re.useEffectEvent=function(L){return I.H.useEffectEvent(L)},re.useId=function(){return I.H.useId()},re.useImperativeHandle=function(L,tt,mt){return I.H.useImperativeHandle(L,tt,mt)},re.useInsertionEffect=function(L,tt){return I.H.useInsertionEffect(L,tt)},re.useLayoutEffect=function(L,tt){return I.H.useLayoutEffect(L,tt)},re.useMemo=function(L,tt){return I.H.useMemo(L,tt)},re.useOptimistic=function(L,tt){return I.H.useOptimistic(L,tt)},re.useReducer=function(L,tt,mt){return I.H.useReducer(L,tt,mt)},re.useRef=function(L){return I.H.useRef(L)},re.useState=function(L){return I.H.useState(L)},re.useSyncExternalStore=function(L,tt,mt){return I.H.useSyncExternalStore(L,tt,mt)},re.useTransition=function(){return I.H.useTransition()},re.version="19.2.3",re}var Fg;function Fp(){return Fg||(Fg=1,jh.exports=RM()),jh.exports}var Oe=Fp();const CM=gE(Oe);var Zh={exports:{}},sl={},Kh={exports:{}},Qh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bg;function wM(){return Bg||(Bg=1,(function(a){function t(B,z){var $=B.length;B.push(z);t:for(;0<$;){var ct=$-1>>>1,dt=B[ct];if(0<l(dt,z))B[ct]=z,B[$]=dt,$=ct;else break t}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var z=B[0],$=B.pop();if($!==z){B[0]=$;t:for(var ct=0,dt=B.length,L=dt>>>1;ct<L;){var tt=2*(ct+1)-1,mt=B[tt],St=tt+1,Ot=B[St];if(0>l(mt,$))St<dt&&0>l(Ot,mt)?(B[ct]=Ot,B[St]=$,ct=St):(B[ct]=mt,B[tt]=$,ct=tt);else if(St<dt&&0>l(Ot,$))B[ct]=Ot,B[St]=$,ct=St;else break t}}return z}function l(B,z){var $=B.sortIndex-z.sortIndex;return $!==0?$:B.id-z.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();a.unstable_now=function(){return f.now()-d}}var m=[],p=[],_=1,g=null,v=3,E=!1,M=!1,b=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function N(B){for(var z=i(p);z!==null;){if(z.callback===null)r(p);else if(z.startTime<=B)r(p),z.sortIndex=z.expirationTime,t(m,z);else break;z=i(p)}}function O(B){if(b=!1,N(B),!M)if(i(m)!==null)M=!0,F||(F=!0,Z());else{var z=i(p);z!==null&&rt(O,z.startTime-B)}}var F=!1,I=-1,X=5,A=-1;function D(){return y?!0:!(a.unstable_now()-A<X)}function G(){if(y=!1,F){var B=a.unstable_now();A=B;var z=!0;try{t:{M=!1,b&&(b=!1,w(I),I=-1),E=!0;var $=v;try{e:{for(N(B),g=i(m);g!==null&&!(g.expirationTime>B&&D());){var ct=g.callback;if(typeof ct=="function"){g.callback=null,v=g.priorityLevel;var dt=ct(g.expirationTime<=B);if(B=a.unstable_now(),typeof dt=="function"){g.callback=dt,N(B),z=!0;break e}g===i(m)&&r(m),N(B)}else r(m);g=i(m)}if(g!==null)z=!0;else{var L=i(p);L!==null&&rt(O,L.startTime-B),z=!1}}break t}finally{g=null,v=$,E=!1}z=void 0}}finally{z?Z():F=!1}}}var Z;if(typeof U=="function")Z=function(){U(G)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,ot=J.port2;J.port1.onmessage=G,Z=function(){ot.postMessage(null)}}else Z=function(){x(G,0)};function rt(B,z){I=x(function(){B(a.unstable_now())},z)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(B){B.callback=null},a.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<B?Math.floor(1e3/B):5},a.unstable_getCurrentPriorityLevel=function(){return v},a.unstable_next=function(B){switch(v){case 1:case 2:case 3:var z=3;break;default:z=v}var $=v;v=z;try{return B()}finally{v=$}},a.unstable_requestPaint=function(){y=!0},a.unstable_runWithPriority=function(B,z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var $=v;v=B;try{return z()}finally{v=$}},a.unstable_scheduleCallback=function(B,z,$){var ct=a.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?ct+$:ct):$=ct,B){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=$+dt,B={id:_++,callback:z,priorityLevel:B,startTime:$,expirationTime:dt,sortIndex:-1},$>ct?(B.sortIndex=$,t(p,B),i(m)===null&&B===i(p)&&(b?(w(I),I=-1):b=!0,rt(O,$-ct))):(B.sortIndex=dt,t(m,B),M||E||(M=!0,F||(F=!0,Z()))),B},a.unstable_shouldYield=D,a.unstable_wrapCallback=function(B){var z=v;return function(){var $=v;v=z;try{return B.apply(this,arguments)}finally{v=$}}}})(Qh)),Qh}var zg;function DM(){return zg||(zg=1,Kh.exports=wM()),Kh.exports}var Jh={exports:{}},Vn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hg;function NM(){if(Hg)return Vn;Hg=1;var a=Fp();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,_){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:g==null?null:""+g,children:m,containerInfo:p,implementation:_}}var f=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Vn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Vn.createPortal=function(m,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,_)},Vn.flushSync=function(m){var p=f.T,_=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=p,r.p=_,r.d.f()}},Vn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},Vn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Vn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var _=p.as,g=d(_,p.crossOrigin),v=typeof p.integrity=="string"?p.integrity:void 0,E=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:g,integrity:v,fetchPriority:E}):_==="script"&&r.d.X(m,{crossOrigin:g,integrity:v,fetchPriority:E,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Vn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=d(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},Vn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,g=d(_,p.crossOrigin);r.d.L(m,_,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Vn.preloadModule=function(m,p){if(typeof m=="string")if(p){var _=d(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},Vn.requestFormReset=function(m){r.d.r(m)},Vn.unstable_batchedUpdates=function(m,p){return m(p)},Vn.useFormState=function(m,p,_){return f.H.useFormState(m,p,_)},Vn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Vn.version="19.2.3",Vn}var Gg;function UM(){if(Gg)return Jh.exports;Gg=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),Jh.exports=NM(),Jh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vg;function LM(){if(Vg)return sl;Vg=1;var a=DM(),t=Fp(),i=UM();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,s=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(s=n.return),e=n.return;while(e)}return n.tag===3?s:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var s=e,o=n;;){var u=s.return;if(u===null)break;var h=u.alternate;if(h===null){if(o=u.return,o!==null){s=o;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===s)return m(u),e;if(h===o)return m(u),n;h=h.sibling}throw Error(r(188))}if(s.return!==o.return)s=u,o=h;else{for(var S=!1,R=u.child;R;){if(R===s){S=!0,s=u,o=h;break}if(R===o){S=!0,o=u,s=h;break}R=R.sibling}if(!S){for(R=h.child;R;){if(R===s){S=!0,s=h,o=u;break}if(R===o){S=!0,o=h,s=u;break}R=R.sibling}if(!S)throw Error(r(189))}}if(s.alternate!==o)throw Error(r(190))}if(s.tag!==3)throw Error(r(188));return s.stateNode.current===s?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}var g=Object.assign,v=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),U=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),D=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var J=Symbol.for("react.client.reference");function ot(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===J?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case x:return"Profiler";case y:return"StrictMode";case O:return"Suspense";case F:return"SuspenseList";case A:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case M:return"Portal";case U:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case N:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return n=e.displayName||null,n!==null?n:ot(e.type)||"Memo";case X:n=e._payload,e=e._init;try{return ot(e(n))}catch{}}return null}var rt=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},ct=[],dt=-1;function L(e){return{current:e}}function tt(e){0>dt||(e.current=ct[dt],ct[dt]=null,dt--)}function mt(e,n){dt++,ct[dt]=e.current,e.current=n}var St=L(null),Ot=L(null),it=L(null),ft=L(null);function Rt(e,n){switch(mt(it,n),mt(Ot,e),mt(St,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?ig(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=ig(n),e=ag(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}tt(St),mt(St,e)}function Xt(){tt(St),tt(Ot),tt(it)}function Gt(e){e.memoizedState!==null&&mt(ft,e);var n=St.current,s=ag(n,e.type);n!==s&&(mt(Ot,e),mt(St,s))}function pe(e){Ot.current===e&&(tt(St),tt(Ot)),ft.current===e&&(tt(ft),tl._currentValue=$)}var sn,xe;function me(e){if(sn===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);sn=n&&n[1]||"",xe=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sn+e+xe}var De=!1;function oe(e,n){if(!e||De)return"";De=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(ut){var st=ut}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(ut){st=ut}e.call(vt.prototype)}}else{try{throw Error()}catch(ut){st=ut}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(ut){if(ut&&st&&typeof ut.stack=="string")return[ut.stack,st.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=o.DetermineComponentFrameRoot(),S=h[0],R=h[1];if(S&&R){var H=S.split(`
`),nt=R.split(`
`);for(u=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;u<nt.length&&!nt[u].includes("DetermineComponentFrameRoot");)u++;if(o===H.length||u===nt.length)for(o=H.length-1,u=nt.length-1;1<=o&&0<=u&&H[o]!==nt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(H[o]!==nt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||H[o]!==nt[u]){var pt=`
`+H[o].replace(" at new "," at ");return e.displayName&&pt.includes("<anonymous>")&&(pt=pt.replace("<anonymous>",e.displayName)),pt}while(1<=o&&0<=u);break}}}finally{De=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?me(s):""}function rn(e,n){switch(e.tag){case 26:case 27:case 5:return me(e.type);case 16:return me("Lazy");case 13:return e.child!==n&&n!==null?me("Suspense Fallback"):me("Suspense");case 19:return me("SuspenseList");case 0:case 15:return oe(e.type,!1);case 11:return oe(e.type.render,!1);case 1:return oe(e.type,!0);case 31:return me("Activity");default:return""}}function V(e){try{var n="",s=null;do n+=rn(e,s),s=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Je=Object.prototype.hasOwnProperty,Me=a.unstable_scheduleCallback,Ie=a.unstable_cancelCallback,jt=a.unstable_shouldYield,P=a.unstable_requestPaint,T=a.unstable_now,q=a.unstable_getCurrentPriorityLevel,_t=a.unstable_ImmediatePriority,Et=a.unstable_UserBlockingPriority,ht=a.unstable_NormalPriority,Kt=a.unstable_LowPriority,wt=a.unstable_IdlePriority,Yt=a.log,ne=a.unstable_setDisableYieldValue,Mt=null,Tt=null;function Bt(e){if(typeof Yt=="function"&&ne(e),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(Mt,e)}catch{}}var Pt=Math.clz32?Math.clz32:W,Dt=Math.log,ue=Math.LN2;function W(e){return e>>>=0,e===0?32:31-(Dt(e)/ue|0)|0}var Ut=256,bt=262144,Ft=4194304;function yt(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xt(e,n,s){var o=e.pendingLanes;if(o===0)return 0;var u=0,h=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var R=o&134217727;return R!==0?(o=R&~h,o!==0?u=yt(o):(S&=R,S!==0?u=yt(S):s||(s=R&~e,s!==0&&(u=yt(s))))):(R=o&~h,R!==0?u=yt(R):S!==0?u=yt(S):s||(s=o&~e,s!==0&&(u=yt(s)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,s=n&-n,h>=s||h===32&&(s&4194048)!==0)?n:u}function At(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ae(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fe(){var e=Ft;return Ft<<=1,(Ft&62914560)===0&&(Ft=4194304),e}function Te(e){for(var n=[],s=0;31>s;s++)n.push(e);return n}function Gn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Li(e,n,s,o,u,h){var S=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var R=e.entanglements,H=e.expirationTimes,nt=e.hiddenUpdates;for(s=S&~s;0<s;){var pt=31-Pt(s),vt=1<<pt;R[pt]=0,H[pt]=-1;var st=nt[pt];if(st!==null)for(nt[pt]=null,pt=0;pt<st.length;pt++){var ut=st[pt];ut!==null&&(ut.lane&=-536870913)}s&=~vt}o!==0&&Ul(e,o,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(S&~n))}function Ul(e,n,s){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Pt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|s&261930}function fo(e,n){var s=e.entangledLanes|=n;for(e=e.entanglements;s;){var o=31-Pt(s),u=1<<o;u&n|e[o]&n&&(e[o]|=n),s&=~u}}function $s(e,n){var s=n&-n;return s=(s&42)!==0?1:ho(s),(s&(e.suspendedLanes|n))!==0?0:s}function ho(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function po(){var e=z.p;return e!==0?e:(e=window.event,e===void 0?32:Rg(e.type))}function Yi(e,n){var s=z.p;try{return z.p=e,n()}finally{z.p=s}}var gi=Math.random().toString(36).slice(2),hn="__reactFiber$"+gi,Rn="__reactProps$"+gi,Oi="__reactContainer$"+gi,er="__reactEvents$"+gi,nr="__reactListeners$"+gi,Ll="__reactHandles$"+gi,mo="__reactResources$"+gi,xs="__reactMarker$"+gi;function _o(e){delete e[hn],delete e[Rn],delete e[er],delete e[nr],delete e[Ll]}function Pa(e){var n=e[hn];if(n)return n;for(var s=e.parentNode;s;){if(n=s[Oi]||s[hn]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(e=fg(e);e!==null;){if(s=e[hn])return s;e=fg(e)}return n}e=s,s=e.parentNode}return null}function Fa(e){if(e=e[hn]||e[Oi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Es(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Ba(e){var n=e[mo];return n||(n=e[mo]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function C(e){e[xs]=!0}var j=new Set,lt={};function at(e,n){Q(e,n),Q(e+"Capture",n)}function Q(e,n){for(lt[e]=n,e=0;e<n.length;e++)j.add(n[e])}var Nt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zt={},Lt={};function Vt(e){return Je.call(Lt,e)?!0:Je.call(zt,e)?!1:Nt.test(e)?Lt[e]=!0:(zt[e]=!0,!1)}function Wt(e,n,s){if(Vt(n))if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+s)}}function $t(e,n,s){if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+s)}}function qt(e,n,s,o){if(o===null)e.removeAttribute(s);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(n,s,""+o)}}function te(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ne(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e,n,s){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,h=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){s=""+S,h.call(this,S)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return s},setValue:function(S){s=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ze(e){if(!e._valueTracker){var n=Ne(e)?"checked":"value";e._valueTracker=$e(e,n,""+e[n])}}function Pe(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var s=n.getValue(),o="";return e&&(o=Ne(e)?e.checked?"true":"false":e.value),e=o,e!==s?(n.setValue(e),!0):!1}function Qt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ue=/[\n"\\]/g;function se(e){return e.replace(Ue,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Cn(e,n,s,o,u,h,S,R){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+te(n)):e.value!==""+te(n)&&(e.value=""+te(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?wn(e,S,te(n)):s!=null?wn(e,S,te(s)):o!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+te(R):e.removeAttribute("name")}function oa(e,n,s,o,u,h,S,R){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||s!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){Ze(e);return}s=s!=null?""+te(s):"",n=n!=null?""+te(n):s,R||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=R?e.checked:!!o,e.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),Ze(e)}function wn(e,n,s){n==="number"&&Qt(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function vi(e,n,s,o){if(e=e.options,n){n={};for(var u=0;u<s.length;u++)n["$"+s[u]]=!0;for(s=0;s<e.length;s++)u=n.hasOwnProperty("$"+e[s].value),e[s].selected!==u&&(e[s].selected=u),u&&o&&(e[s].defaultSelected=!0)}else{for(s=""+te(s),n=null,u=0;u<e.length;u++){if(e[u].value===s){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Be(e,n,s){if(n!=null&&(n=""+te(n),n!==e.value&&(e.value=n),s==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=s!=null?""+te(s):""}function Dn(e,n,s,o){if(n==null){if(o!=null){if(s!=null)throw Error(r(92));if(rt(o)){if(1<o.length)throw Error(r(93));o=o[0]}s=o}s==null&&(s=""),n=s}s=te(n),e.defaultValue=s,o=e.textContent,o===s&&o!==""&&o!==null&&(e.value=o),Ze(e)}function xn(e,n){if(n){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=n;return}}e.textContent=n}var Nn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Un(e,n,s){var o=n.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,s):typeof s!="number"||s===0||Nn.has(n)?n==="float"?e.cssFloat=s:e[n]=(""+s).trim():e[n]=s+"px"}function ir(e,n,s){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,s!=null){for(var o in s)!s.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&s[u]!==o&&Un(e,u,o)}else for(var h in n)n.hasOwnProperty(h)&&Un(e,h,n[h])}function Ii(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var SS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ol(e){return yS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function la(){}var ku=null;function Xu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ar=null,sr=null;function nm(e){var n=Fa(e);if(n&&(e=n.stateNode)){var s=e[Rn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Cn(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),n=s.name,s.type==="radio"&&n!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+se(""+n)+'"][type="radio"]'),n=0;n<s.length;n++){var o=s[n];if(o!==e&&o.form===e.form){var u=o[Rn]||null;if(!u)throw Error(r(90));Cn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<s.length;n++)o=s[n],o.form===e.form&&Pe(o)}break t;case"textarea":Be(e,s.value,s.defaultValue);break t;case"select":n=s.value,n!=null&&vi(e,!!s.multiple,n,!1)}}}var Yu=!1;function im(e,n,s){if(Yu)return e(n,s);Yu=!0;try{var o=e(n);return o}finally{if(Yu=!1,(ar!==null||sr!==null)&&(Sc(),ar&&(n=ar,e=sr,sr=ar=null,nm(n),e)))for(n=0;n<e.length;n++)nm(e[n])}}function go(e,n){var s=e.stateNode;if(s===null)return null;var o=s[Rn]||null;if(o===null)return null;s=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(r(231,n,typeof s));return s}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wu=!1;if(ca)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Wu=!1}var za=null,qu=null,Il=null;function am(){if(Il)return Il;var e,n=qu,s=n.length,o,u="value"in za?za.value:za.textContent,h=u.length;for(e=0;e<s&&n[e]===u[e];e++);var S=s-e;for(o=1;o<=S&&n[s-o]===u[h-o];o++);return Il=u.slice(e,1<o?1-o:void 0)}function Pl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Fl(){return!0}function sm(){return!1}function $n(e){function n(s,o,u,h,S){this._reactName=s,this._targetInst=u,this.type=o,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(s=e[R],this[R]=s?s(h):h[R]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Fl:sm,this.isPropagationStopped=sm,this}return g(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=$n(Ss),xo=g({},Ss,{view:0,detail:0}),MS=$n(xo),ju,Zu,Eo,zl=g({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Eo&&(Eo&&e.type==="mousemove"?(ju=e.screenX-Eo.screenX,Zu=e.screenY-Eo.screenY):Zu=ju=0,Eo=e),ju)},movementY:function(e){return"movementY"in e?e.movementY:Zu}}),rm=$n(zl),TS=g({},zl,{dataTransfer:0}),bS=$n(TS),AS=g({},xo,{relatedTarget:0}),Ku=$n(AS),RS=g({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),CS=$n(RS),wS=g({},Ss,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),DS=$n(wS),NS=g({},Ss,{data:0}),om=$n(NS),US={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},LS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},OS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=OS[e])?!!n[e]:!1}function Qu(){return IS}var PS=g({},xo,{key:function(e){if(e.key){var n=US[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Pl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?LS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(e){return e.type==="keypress"?Pl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),FS=$n(PS),BS=g({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=$n(BS),zS=g({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),HS=$n(zS),GS=g({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),VS=$n(GS),kS=g({},zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=$n(kS),YS=g({},Ss,{newState:0,oldState:0}),WS=$n(YS),qS=[9,13,27,32],Ju=ca&&"CompositionEvent"in window,So=null;ca&&"documentMode"in document&&(So=document.documentMode);var jS=ca&&"TextEvent"in window&&!So,cm=ca&&(!Ju||So&&8<So&&11>=So),um=" ",fm=!1;function hm(e,n){switch(e){case"keyup":return qS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var rr=!1;function ZS(e,n){switch(e){case"compositionend":return dm(n);case"keypress":return n.which!==32?null:(fm=!0,um);case"textInput":return e=n.data,e===um&&fm?null:e;default:return null}}function KS(e,n){if(rr)return e==="compositionend"||!Ju&&hm(e,n)?(e=am(),Il=qu=za=null,rr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return cm&&n.locale!=="ko"?null:n.data;default:return null}}var QS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!QS[e.type]:n==="textarea"}function mm(e,n,s,o){ar?sr?sr.push(o):sr=[o]:ar=o,n=Cc(n,"onChange"),0<n.length&&(s=new Bl("onChange","change",null,s,o),e.push({event:s,listeners:n}))}var yo=null,Mo=null;function JS(e){Q0(e,0)}function Hl(e){var n=Es(e);if(Pe(n))return e}function _m(e,n){if(e==="change")return n}var gm=!1;if(ca){var $u;if(ca){var tf="oninput"in document;if(!tf){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),tf=typeof vm.oninput=="function"}$u=tf}else $u=!1;gm=$u&&(!document.documentMode||9<document.documentMode)}function xm(){yo&&(yo.detachEvent("onpropertychange",Em),Mo=yo=null)}function Em(e){if(e.propertyName==="value"&&Hl(Mo)){var n=[];mm(n,Mo,e,Xu(e)),im(JS,n)}}function $S(e,n,s){e==="focusin"?(xm(),yo=n,Mo=s,yo.attachEvent("onpropertychange",Em)):e==="focusout"&&xm()}function ty(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hl(Mo)}function ey(e,n){if(e==="click")return Hl(n)}function ny(e,n){if(e==="input"||e==="change")return Hl(n)}function iy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var li=typeof Object.is=="function"?Object.is:iy;function To(e,n){if(li(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var s=Object.keys(e),o=Object.keys(n);if(s.length!==o.length)return!1;for(o=0;o<s.length;o++){var u=s[o];if(!Je.call(n,u)||!li(e[u],n[u]))return!1}return!0}function Sm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ym(e,n){var s=Sm(e);e=0;for(var o;s;){if(s.nodeType===3){if(o=e+s.textContent.length,e<=n&&o>=n)return{node:s,offset:n-e};e=o}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=Sm(s)}}function Mm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Mm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Tm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Qt(e.document);n instanceof e.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)e=n.contentWindow;else break;n=Qt(e.document)}return n}function ef(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var ay=ca&&"documentMode"in document&&11>=document.documentMode,or=null,nf=null,bo=null,af=!1;function bm(e,n,s){var o=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;af||or==null||or!==Qt(o)||(o=or,"selectionStart"in o&&ef(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),bo&&To(bo,o)||(bo=o,o=Cc(nf,"onSelect"),0<o.length&&(n=new Bl("onSelect","select",null,n,s),e.push({event:n,listeners:o}),n.target=or)))}function ys(e,n){var s={};return s[e.toLowerCase()]=n.toLowerCase(),s["Webkit"+e]="webkit"+n,s["Moz"+e]="moz"+n,s}var lr={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},sf={},Am={};ca&&(Am=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function Ms(e){if(sf[e])return sf[e];if(!lr[e])return e;var n=lr[e],s;for(s in n)if(n.hasOwnProperty(s)&&s in Am)return sf[e]=n[s];return e}var Rm=Ms("animationend"),Cm=Ms("animationiteration"),wm=Ms("animationstart"),sy=Ms("transitionrun"),ry=Ms("transitionstart"),oy=Ms("transitioncancel"),Dm=Ms("transitionend"),Nm=new Map,rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rf.push("scrollEnd");function Pi(e,n){Nm.set(e,n),at(n,[e])}var Gl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],cr=0,of=0;function Vl(){for(var e=cr,n=of=cr=0;n<e;){var s=xi[n];xi[n++]=null;var o=xi[n];xi[n++]=null;var u=xi[n];xi[n++]=null;var h=xi[n];if(xi[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}h!==0&&Um(s,u,h)}}function kl(e,n,s,o){xi[cr++]=e,xi[cr++]=n,xi[cr++]=s,xi[cr++]=o,of|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function lf(e,n,s,o){return kl(e,n,s,o),Xl(e)}function Ts(e,n){return kl(e,null,null,n),Xl(e)}function Um(e,n,s){e.lanes|=s;var o=e.alternate;o!==null&&(o.lanes|=s);for(var u=!1,h=e.return;h!==null;)h.childLanes|=s,o=h.alternate,o!==null&&(o.childLanes|=s),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-Pt(s),e=h.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=s|536870912),h):null}function Xl(e){if(50<qo)throw qo=0,gh=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ur={};function ly(e,n,s,o){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(e,n,s,o){return new ly(e,n,s,o)}function cf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ua(e,n){var s=e.alternate;return s===null?(s=ci(e.tag,n,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=n,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,n=e.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Lm(e,n){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,n=s.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Yl(e,n,s,o,u,h){var S=0;if(o=e,typeof e=="function")cf(e)&&(S=1);else if(typeof e=="string")S=dM(e,s,St.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case A:return e=ci(31,s,n,u),e.elementType=A,e.lanes=h,e;case b:return bs(s.children,u,h,n);case y:S=8,u|=24;break;case x:return e=ci(12,s,n,u|2),e.elementType=x,e.lanes=h,e;case O:return e=ci(13,s,n,u),e.elementType=O,e.lanes=h,e;case F:return e=ci(19,s,n,u),e.elementType=F,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:S=10;break t;case w:S=9;break t;case N:S=11;break t;case I:S=14;break t;case X:S=16,o=null;break t}S=29,s=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=ci(S,s,n,u),n.elementType=e,n.type=o,n.lanes=h,n}function bs(e,n,s,o){return e=ci(7,e,o,n),e.lanes=s,e}function uf(e,n,s){return e=ci(6,e,null,n),e.lanes=s,e}function Om(e){var n=ci(18,null,null,0);return n.stateNode=e,n}function ff(e,n,s){return n=ci(4,e.children!==null?e.children:[],e.key,n),n.lanes=s,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Im=new WeakMap;function Ei(e,n){if(typeof e=="object"&&e!==null){var s=Im.get(e);return s!==void 0?s:(n={value:e,source:n,stack:V(n)},Im.set(e,n),n)}return{value:e,source:n,stack:V(n)}}var fr=[],hr=0,Wl=null,Ao=0,Si=[],yi=0,Ha=null,Wi=1,qi="";function fa(e,n){fr[hr++]=Ao,fr[hr++]=Wl,Wl=e,Ao=n}function Pm(e,n,s){Si[yi++]=Wi,Si[yi++]=qi,Si[yi++]=Ha,Ha=e;var o=Wi;e=qi;var u=32-Pt(o)-1;o&=~(1<<u),s+=1;var h=32-Pt(n)+u;if(30<h){var S=u-u%5;h=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Wi=1<<32-Pt(n)+u|s<<u|o,qi=h+e}else Wi=1<<h|s<<u|o,qi=e}function hf(e){e.return!==null&&(fa(e,1),Pm(e,1,0))}function df(e){for(;e===Wl;)Wl=fr[--hr],fr[hr]=null,Ao=fr[--hr],fr[hr]=null;for(;e===Ha;)Ha=Si[--yi],Si[yi]=null,qi=Si[--yi],Si[yi]=null,Wi=Si[--yi],Si[yi]=null}function Fm(e,n){Si[yi++]=Wi,Si[yi++]=qi,Si[yi++]=Ha,Wi=n.id,qi=n.overflow,Ha=e}var Ln=null,Ke=null,ye=!1,Ga=null,Mi=!1,pf=Error(r(519));function Va(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(Ei(n,e)),pf}function Bm(e){var n=e.stateNode,s=e.type,o=e.memoizedProps;switch(n[hn]=e,n[Rn]=o,s){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(s=0;s<Zo.length;s++)ge(Zo[s],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),oa(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),Dn(n,o.value,o.defaultValue,o.children)}s=o.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||n.textContent===""+s||o.suppressHydrationWarning===!0||eg(n.textContent,s)?(o.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),o.onScroll!=null&&ge("scroll",n),o.onScrollEnd!=null&&ge("scrollend",n),o.onClick!=null&&(n.onclick=la),n=!0):n=!1,n||Va(e,!0)}function zm(e){for(Ln=e.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:Ln=Ln.return}}function dr(e){if(e!==Ln)return!1;if(!ye)return zm(e),ye=!0,!1;var n=e.tag,s;if((s=n!==3&&n!==27)&&((s=n===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Uh(e.type,e.memoizedProps)),s=!s),s&&Ke&&Va(e),zm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ke=ug(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Ke=ug(e)}else n===27?(n=Ke,ns(e.type)?(e=Fh,Fh=null,Ke=e):Ke=n):Ke=Ln?bi(e.stateNode.nextSibling):null;return!0}function As(){Ke=Ln=null,ye=!1}function mf(){var e=Ga;return e!==null&&(ii===null?ii=e:ii.push.apply(ii,e),Ga=null),e}function Ro(e){Ga===null?Ga=[e]:Ga.push(e)}var _f=L(null),Rs=null,ha=null;function ka(e,n,s){mt(_f,n._currentValue),n._currentValue=s}function da(e){e._currentValue=_f.current,tt(_f)}function gf(e,n,s){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===s)break;e=e.return}}function vf(e,n,s,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var S=u.child;h=h.firstContext;t:for(;h!==null;){var R=h;h=u;for(var H=0;H<n.length;H++)if(R.context===n[H]){h.lanes|=s,R=h.alternate,R!==null&&(R.lanes|=s),gf(h.return,s,e),o||(S=null);break t}h=R.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(r(341));S.lanes|=s,h=S.alternate,h!==null&&(h.lanes|=s),gf(S,s,e),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function pr(e,n,s,o){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(r(387));if(S=S.memoizedProps,S!==null){var R=u.type;li(u.pendingProps.value,S.value)||(e!==null?e.push(R):e=[R])}}else if(u===ft.current){if(S=u.alternate,S===null)throw Error(r(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(tl):e=[tl])}u=u.return}e!==null&&vf(n,e,s,o),n.flags|=262144}function ql(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cs(e){Rs=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function On(e){return Hm(Rs,e)}function jl(e,n){return Rs===null&&Cs(e),Hm(e,n)}function Hm(e,n){var s=n._currentValue;if(n={context:n,memoizedValue:s,next:null},ha===null){if(e===null)throw Error(r(308));ha=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ha=ha.next=n;return s}var cy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(s,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(s){return s()})}},uy=a.unstable_scheduleCallback,fy=a.unstable_NormalPriority,dn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xf(){return{controller:new cy,data:new Map,refCount:0}}function Co(e){e.refCount--,e.refCount===0&&uy(fy,function(){e.controller.abort()})}var wo=null,Ef=0,mr=0,_r=null;function hy(e,n){if(wo===null){var s=wo=[];Ef=0,mr=Mh(),_r={status:"pending",value:void 0,then:function(o){s.push(o)}}}return Ef++,n.then(Gm,Gm),n}function Gm(){if(--Ef===0&&wo!==null){_r!==null&&(_r.status="fulfilled");var e=wo;wo=null,mr=0,_r=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function dy(e,n){var s=[],o={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<s.length;u++)(0,s[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),o}var Vm=B.S;B.S=function(e,n){b0=T(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&hy(e,n),Vm!==null&&Vm(e,n)};var ws=L(null);function Sf(){var e=ws.current;return e!==null?e:We.pooledCache}function Zl(e,n){n===null?mt(ws,ws.current):mt(ws,n.pool)}function km(){var e=Sf();return e===null?null:{parent:dn._currentValue,pool:e}}var gr=Error(r(460)),yf=Error(r(474)),Kl=Error(r(542)),Ql={then:function(){}};function Xm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ym(e,n,s){switch(s=e[s],s===void 0?e.push(n):s!==n&&(n.then(la,la),n=s),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,qm(e),e;default:if(typeof n.status=="string")n.then(la,la);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,qm(e),e}throw Ns=n,gr}}function Ds(e){try{var n=e._init;return n(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Ns=s,gr):s}}var Ns=null;function Wm(){if(Ns===null)throw Error(r(459));var e=Ns;return Ns=null,e}function qm(e){if(e===gr||e===Kl)throw Error(r(483))}var vr=null,Do=0;function Jl(e){var n=Do;return Do+=1,vr===null&&(vr=[]),Ym(vr,e,n)}function No(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function $l(e,n){throw n.$$typeof===v?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function jm(e){function n(K,Y){if(e){var et=K.deletions;et===null?(K.deletions=[Y],K.flags|=16):et.push(Y)}}function s(K,Y){if(!e)return null;for(;Y!==null;)n(K,Y),Y=Y.sibling;return null}function o(K){for(var Y=new Map;K!==null;)K.key!==null?Y.set(K.key,K):Y.set(K.index,K),K=K.sibling;return Y}function u(K,Y){return K=ua(K,Y),K.index=0,K.sibling=null,K}function h(K,Y,et){return K.index=et,e?(et=K.alternate,et!==null?(et=et.index,et<Y?(K.flags|=67108866,Y):et):(K.flags|=67108866,Y)):(K.flags|=1048576,Y)}function S(K){return e&&K.alternate===null&&(K.flags|=67108866),K}function R(K,Y,et,gt){return Y===null||Y.tag!==6?(Y=uf(et,K.mode,gt),Y.return=K,Y):(Y=u(Y,et),Y.return=K,Y)}function H(K,Y,et,gt){var Jt=et.type;return Jt===b?pt(K,Y,et.props.children,gt,et.key):Y!==null&&(Y.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===X&&Ds(Jt)===Y.type)?(Y=u(Y,et.props),No(Y,et),Y.return=K,Y):(Y=Yl(et.type,et.key,et.props,null,K.mode,gt),No(Y,et),Y.return=K,Y)}function nt(K,Y,et,gt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==et.containerInfo||Y.stateNode.implementation!==et.implementation?(Y=ff(et,K.mode,gt),Y.return=K,Y):(Y=u(Y,et.children||[]),Y.return=K,Y)}function pt(K,Y,et,gt,Jt){return Y===null||Y.tag!==7?(Y=bs(et,K.mode,gt,Jt),Y.return=K,Y):(Y=u(Y,et),Y.return=K,Y)}function vt(K,Y,et){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=uf(""+Y,K.mode,et),Y.return=K,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case E:return et=Yl(Y.type,Y.key,Y.props,null,K.mode,et),No(et,Y),et.return=K,et;case M:return Y=ff(Y,K.mode,et),Y.return=K,Y;case X:return Y=Ds(Y),vt(K,Y,et)}if(rt(Y)||Z(Y))return Y=bs(Y,K.mode,et,null),Y.return=K,Y;if(typeof Y.then=="function")return vt(K,Jl(Y),et);if(Y.$$typeof===U)return vt(K,jl(K,Y),et);$l(K,Y)}return null}function st(K,Y,et,gt){var Jt=Y!==null?Y.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Jt!==null?null:R(K,Y,""+et,gt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case E:return et.key===Jt?H(K,Y,et,gt):null;case M:return et.key===Jt?nt(K,Y,et,gt):null;case X:return et=Ds(et),st(K,Y,et,gt)}if(rt(et)||Z(et))return Jt!==null?null:pt(K,Y,et,gt,null);if(typeof et.then=="function")return st(K,Y,Jl(et),gt);if(et.$$typeof===U)return st(K,Y,jl(K,et),gt);$l(K,et)}return null}function ut(K,Y,et,gt,Jt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(et)||null,R(Y,K,""+gt,Jt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case E:return K=K.get(gt.key===null?et:gt.key)||null,H(Y,K,gt,Jt);case M:return K=K.get(gt.key===null?et:gt.key)||null,nt(Y,K,gt,Jt);case X:return gt=Ds(gt),ut(K,Y,et,gt,Jt)}if(rt(gt)||Z(gt))return K=K.get(et)||null,pt(Y,K,gt,Jt,null);if(typeof gt.then=="function")return ut(K,Y,et,Jl(gt),Jt);if(gt.$$typeof===U)return ut(K,Y,et,jl(Y,gt),Jt);$l(Y,gt)}return null}function kt(K,Y,et,gt){for(var Jt=null,Re=null,Zt=Y,fe=Y=0,Se=null;Zt!==null&&fe<et.length;fe++){Zt.index>fe?(Se=Zt,Zt=null):Se=Zt.sibling;var Ce=st(K,Zt,et[fe],gt);if(Ce===null){Zt===null&&(Zt=Se);break}e&&Zt&&Ce.alternate===null&&n(K,Zt),Y=h(Ce,Y,fe),Re===null?Jt=Ce:Re.sibling=Ce,Re=Ce,Zt=Se}if(fe===et.length)return s(K,Zt),ye&&fa(K,fe),Jt;if(Zt===null){for(;fe<et.length;fe++)Zt=vt(K,et[fe],gt),Zt!==null&&(Y=h(Zt,Y,fe),Re===null?Jt=Zt:Re.sibling=Zt,Re=Zt);return ye&&fa(K,fe),Jt}for(Zt=o(Zt);fe<et.length;fe++)Se=ut(Zt,K,fe,et[fe],gt),Se!==null&&(e&&Se.alternate!==null&&Zt.delete(Se.key===null?fe:Se.key),Y=h(Se,Y,fe),Re===null?Jt=Se:Re.sibling=Se,Re=Se);return e&&Zt.forEach(function(os){return n(K,os)}),ye&&fa(K,fe),Jt}function ee(K,Y,et,gt){if(et==null)throw Error(r(151));for(var Jt=null,Re=null,Zt=Y,fe=Y=0,Se=null,Ce=et.next();Zt!==null&&!Ce.done;fe++,Ce=et.next()){Zt.index>fe?(Se=Zt,Zt=null):Se=Zt.sibling;var os=st(K,Zt,Ce.value,gt);if(os===null){Zt===null&&(Zt=Se);break}e&&Zt&&os.alternate===null&&n(K,Zt),Y=h(os,Y,fe),Re===null?Jt=os:Re.sibling=os,Re=os,Zt=Se}if(Ce.done)return s(K,Zt),ye&&fa(K,fe),Jt;if(Zt===null){for(;!Ce.done;fe++,Ce=et.next())Ce=vt(K,Ce.value,gt),Ce!==null&&(Y=h(Ce,Y,fe),Re===null?Jt=Ce:Re.sibling=Ce,Re=Ce);return ye&&fa(K,fe),Jt}for(Zt=o(Zt);!Ce.done;fe++,Ce=et.next())Ce=ut(Zt,K,fe,Ce.value,gt),Ce!==null&&(e&&Ce.alternate!==null&&Zt.delete(Ce.key===null?fe:Ce.key),Y=h(Ce,Y,fe),Re===null?Jt=Ce:Re.sibling=Ce,Re=Ce);return e&&Zt.forEach(function(TM){return n(K,TM)}),ye&&fa(K,fe),Jt}function Xe(K,Y,et,gt){if(typeof et=="object"&&et!==null&&et.type===b&&et.key===null&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case E:t:{for(var Jt=et.key;Y!==null;){if(Y.key===Jt){if(Jt=et.type,Jt===b){if(Y.tag===7){s(K,Y.sibling),gt=u(Y,et.props.children),gt.return=K,K=gt;break t}}else if(Y.elementType===Jt||typeof Jt=="object"&&Jt!==null&&Jt.$$typeof===X&&Ds(Jt)===Y.type){s(K,Y.sibling),gt=u(Y,et.props),No(gt,et),gt.return=K,K=gt;break t}s(K,Y);break}else n(K,Y);Y=Y.sibling}et.type===b?(gt=bs(et.props.children,K.mode,gt,et.key),gt.return=K,K=gt):(gt=Yl(et.type,et.key,et.props,null,K.mode,gt),No(gt,et),gt.return=K,K=gt)}return S(K);case M:t:{for(Jt=et.key;Y!==null;){if(Y.key===Jt)if(Y.tag===4&&Y.stateNode.containerInfo===et.containerInfo&&Y.stateNode.implementation===et.implementation){s(K,Y.sibling),gt=u(Y,et.children||[]),gt.return=K,K=gt;break t}else{s(K,Y);break}else n(K,Y);Y=Y.sibling}gt=ff(et,K.mode,gt),gt.return=K,K=gt}return S(K);case X:return et=Ds(et),Xe(K,Y,et,gt)}if(rt(et))return kt(K,Y,et,gt);if(Z(et)){if(Jt=Z(et),typeof Jt!="function")throw Error(r(150));return et=Jt.call(et),ee(K,Y,et,gt)}if(typeof et.then=="function")return Xe(K,Y,Jl(et),gt);if(et.$$typeof===U)return Xe(K,Y,jl(K,et),gt);$l(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,Y!==null&&Y.tag===6?(s(K,Y.sibling),gt=u(Y,et),gt.return=K,K=gt):(s(K,Y),gt=uf(et,K.mode,gt),gt.return=K,K=gt),S(K)):s(K,Y)}return function(K,Y,et,gt){try{Do=0;var Jt=Xe(K,Y,et,gt);return vr=null,Jt}catch(Zt){if(Zt===gr||Zt===Kl)throw Zt;var Re=ci(29,Zt,null,K.mode);return Re.lanes=gt,Re.return=K,Re}finally{}}}var Us=jm(!0),Zm=jm(!1),Xa=!1;function Mf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,n,s){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Le&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Xl(e),Um(e,null,s),n}return kl(e,o,n,s),Xl(e)}function Uo(e,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,s|=o,n.lanes=s,fo(e,s)}}function bf(e,n){var s=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,s===o)){var u=null,h=null;if(s=s.firstBaseUpdate,s!==null){do{var S={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};h===null?u=h=S:h=h.next=S,s=s.next}while(s!==null);h===null?u=h=n:h=h.next=n}else u=h=n;s={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:o.shared,callbacks:o.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=n:e.next=n,s.lastBaseUpdate=n}var Af=!1;function Lo(){if(Af){var e=_r;if(e!==null)throw e}}function Oo(e,n,s,o){Af=!1;var u=e.updateQueue;Xa=!1;var h=u.firstBaseUpdate,S=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var H=R,nt=H.next;H.next=null,S===null?h=nt:S.next=nt,S=H;var pt=e.alternate;pt!==null&&(pt=pt.updateQueue,R=pt.lastBaseUpdate,R!==S&&(R===null?pt.firstBaseUpdate=nt:R.next=nt,pt.lastBaseUpdate=H))}if(h!==null){var vt=u.baseState;S=0,pt=nt=H=null,R=h;do{var st=R.lane&-536870913,ut=st!==R.lane;if(ut?(Ee&st)===st:(o&st)===st){st!==0&&st===mr&&(Af=!0),pt!==null&&(pt=pt.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var kt=e,ee=R;st=n;var Xe=s;switch(ee.tag){case 1:if(kt=ee.payload,typeof kt=="function"){vt=kt.call(Xe,vt,st);break t}vt=kt;break t;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=ee.payload,st=typeof kt=="function"?kt.call(Xe,vt,st):kt,st==null)break t;vt=g({},vt,st);break t;case 2:Xa=!0}}st=R.callback,st!==null&&(e.flags|=64,ut&&(e.flags|=8192),ut=u.callbacks,ut===null?u.callbacks=[st]:ut.push(st))}else ut={lane:st,tag:R.tag,payload:R.payload,callback:R.callback,next:null},pt===null?(nt=pt=ut,H=vt):pt=pt.next=ut,S|=st;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ut=R,R=ut.next,ut.next=null,u.lastBaseUpdate=ut,u.shared.pending=null}}while(!0);pt===null&&(H=vt),u.baseState=H,u.firstBaseUpdate=nt,u.lastBaseUpdate=pt,h===null&&(u.shared.lanes=0),Qa|=S,e.lanes=S,e.memoizedState=vt}}function Km(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Qm(e,n){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)Km(s[e],n)}var xr=L(null),tc=L(0);function Jm(e,n){e=ya,mt(tc,e),mt(xr,n),ya=e|n.baseLanes}function Rf(){mt(tc,ya),mt(xr,xr.current)}function Cf(){ya=tc.current,tt(xr),tt(tc)}var ui=L(null),Ti=null;function qa(e){var n=e.alternate;mt(cn,cn.current&1),mt(ui,e),Ti===null&&(n===null||xr.current!==null||n.memoizedState!==null)&&(Ti=e)}function wf(e){mt(cn,cn.current),mt(ui,e),Ti===null&&(Ti=e)}function $m(e){e.tag===22?(mt(cn,cn.current),mt(ui,e),Ti===null&&(Ti=e)):ja()}function ja(){mt(cn,cn.current),mt(ui,ui.current)}function fi(e){tt(ui),Ti===e&&(Ti=null),tt(cn)}var cn=L(0);function ec(e){for(var n=e;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Ih(s)||Ph(s)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,ce=null,Ve=null,pn=null,nc=!1,Er=!1,Ls=!1,ic=0,Io=0,Sr=null,py=0;function on(){throw Error(r(321))}function Df(e,n){if(n===null)return!1;for(var s=0;s<n.length&&s<e.length;s++)if(!li(e[s],n[s]))return!1;return!0}function Nf(e,n,s,o,u,h){return pa=h,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?P_:Wf,Ls=!1,h=s(o,u),Ls=!1,Er&&(h=e_(n,s,o,u)),t_(e),h}function t_(e){B.H=Bo;var n=Ve!==null&&Ve.next!==null;if(pa=0,pn=Ve=ce=null,nc=!1,Io=0,Sr=null,n)throw Error(r(300));e===null||mn||(e=e.dependencies,e!==null&&ql(e)&&(mn=!0))}function e_(e,n,s,o){ce=e;var u=0;do{if(Er&&(Sr=null),Io=0,Er=!1,25<=u)throw Error(r(301));if(u+=1,pn=Ve=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}B.H=F_,h=n(s,o)}while(Er);return h}function my(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?Po(n):n,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(ce.flags|=1024),n}function Uf(){var e=ic!==0;return ic=0,e}function Lf(e,n,s){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s}function Of(e){if(nc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}nc=!1}pa=0,pn=Ve=ce=null,Er=!1,Io=ic=0,Sr=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?ce.memoizedState=pn=e:pn=pn.next=e,pn}function un(){if(Ve===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var n=pn===null?ce.memoizedState:pn.next;if(n!==null)pn=n,Ve=e;else{if(e===null)throw ce.alternate===null?Error(r(467)):Error(r(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},pn===null?ce.memoizedState=pn=e:pn=pn.next=e}return pn}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(e){var n=Io;return Io+=1,Sr===null&&(Sr=[]),e=Ym(Sr,e,n),n=ce,(pn===null?n.memoizedState:pn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?P_:Wf),e}function sc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Po(e);if(e.$$typeof===U)return On(e)}throw Error(r(438,String(e)))}function If(e){var n=null,s=ce.updateQueue;if(s!==null&&(n=s.memoCache),n==null){var o=ce.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),s===null&&(s=ac(),ce.updateQueue=s),s.memoCache=n,s=n.data[n.index],s===void 0)for(s=n.data[n.index]=Array(e),o=0;o<e;o++)s[o]=D;return n.index++,s}function ma(e,n){return typeof n=="function"?n(e):n}function rc(e){var n=un();return Pf(n,Ve,e)}function Pf(e,n,s){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=s;var u=e.baseQueue,h=o.pending;if(h!==null){if(u!==null){var S=u.next;u.next=h.next,h.next=S}n.baseQueue=u=h,o.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var R=S=null,H=null,nt=n,pt=!1;do{var vt=nt.lane&-536870913;if(vt!==nt.lane?(Ee&vt)===vt:(pa&vt)===vt){var st=nt.revertLane;if(st===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null}),vt===mr&&(pt=!0);else if((pa&st)===st){nt=nt.next,st===mr&&(pt=!0);continue}else vt={lane:0,revertLane:nt.revertLane,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},H===null?(R=H=vt,S=h):H=H.next=vt,ce.lanes|=st,Qa|=st;vt=nt.action,Ls&&s(h,vt),h=nt.hasEagerState?nt.eagerState:s(h,vt)}else st={lane:vt,revertLane:nt.revertLane,gesture:nt.gesture,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},H===null?(R=H=st,S=h):H=H.next=st,ce.lanes|=vt,Qa|=vt;nt=nt.next}while(nt!==null&&nt!==n);if(H===null?S=h:H.next=R,!li(h,e.memoizedState)&&(mn=!0,pt&&(s=_r,s!==null)))throw s;e.memoizedState=h,e.baseState=S,e.baseQueue=H,o.lastRenderedState=h}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Ff(e){var n=un(),s=n.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=e;var o=s.dispatch,u=s.pending,h=n.memoizedState;if(u!==null){s.pending=null;var S=u=u.next;do h=e(h,S.action),S=S.next;while(S!==u);li(h,n.memoizedState)||(mn=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),s.lastRenderedState=h}return[h,o]}function n_(e,n,s){var o=ce,u=un(),h=ye;if(h){if(s===void 0)throw Error(r(407));s=s()}else s=n();var S=!li((Ve||u).memoizedState,s);if(S&&(u.memoizedState=s,mn=!0),u=u.queue,Hf(s_.bind(null,o,u,e),[e]),u.getSnapshot!==n||S||pn!==null&&pn.memoizedState.tag&1){if(o.flags|=2048,yr(9,{destroy:void 0},a_.bind(null,o,u,s,n),null),We===null)throw Error(r(349));h||(pa&127)!==0||i_(o,n,s)}return s}function i_(e,n,s){e.flags|=16384,e={getSnapshot:n,value:s},n=ce.updateQueue,n===null?(n=ac(),ce.updateQueue=n,n.stores=[e]):(s=n.stores,s===null?n.stores=[e]:s.push(e))}function a_(e,n,s,o){n.value=s,n.getSnapshot=o,r_(n)&&o_(e)}function s_(e,n,s){return s(function(){r_(n)&&o_(e)})}function r_(e){var n=e.getSnapshot;e=e.value;try{var s=n();return!li(e,s)}catch{return!0}}function o_(e){var n=Ts(e,2);n!==null&&ai(n,e,2)}function Bf(e){var n=Zn();if(typeof e=="function"){var s=e;if(e=s(),Ls){Bt(!0);try{s()}finally{Bt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:e},n}function l_(e,n,s,o){return e.baseState=s,Pf(e,Ve,typeof o=="function"?o:ma)}function _y(e,n,s,o,u){if(cc(e))throw Error(r(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){h.listeners.push(S)}};B.T!==null?s(!0):h.isTransition=!1,o(h),s=n.pending,s===null?(h.next=n.pending=h,c_(n,h)):(h.next=s.next,n.pending=s.next=h)}}function c_(e,n){var s=n.action,o=n.payload,u=e.state;if(n.isTransition){var h=B.T,S={};B.T=S;try{var R=s(u,o),H=B.S;H!==null&&H(S,R),u_(e,n,R)}catch(nt){zf(e,n,nt)}finally{h!==null&&S.types!==null&&(h.types=S.types),B.T=h}}else try{h=s(u,o),u_(e,n,h)}catch(nt){zf(e,n,nt)}}function u_(e,n,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(o){f_(e,n,o)},function(o){return zf(e,n,o)}):f_(e,n,s)}function f_(e,n,s){n.status="fulfilled",n.value=s,h_(n),e.state=s,n=e.pending,n!==null&&(s=n.next,s===n?e.pending=null:(s=s.next,n.next=s,c_(e,s)))}function zf(e,n,s){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=s,h_(n),n=n.next;while(n!==o)}e.action=null}function h_(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function d_(e,n){return n}function p_(e,n){if(ye){var s=We.formState;if(s!==null){t:{var o=ce;if(ye){if(Ke){e:{for(var u=Ke,h=Mi;u.nodeType!==8;){if(!h){u=null;break e}if(u=bi(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Ke=bi(u.nextSibling),o=u.data==="F!";break t}}Va(o)}o=!1}o&&(n=s[0])}}return s=Zn(),s.memoizedState=s.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:d_,lastRenderedState:n},s.queue=o,s=L_.bind(null,ce,o),o.dispatch=s,o=Bf(!1),h=Yf.bind(null,ce,!1,o.queue),o=Zn(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,s=_y.bind(null,ce,u,h,s),u.dispatch=s,o.memoizedState=e,[n,s,!1]}function m_(e){var n=un();return __(n,Ve,e)}function __(e,n,s){if(n=Pf(e,n,d_)[0],e=rc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Po(n)}catch(S){throw S===gr?Kl:S}else o=n;n=un();var u=n.queue,h=u.dispatch;return s!==n.memoizedState&&(ce.flags|=2048,yr(9,{destroy:void 0},gy.bind(null,u,s),null)),[o,h,e]}function gy(e,n){e.action=n}function g_(e){var n=un(),s=Ve;if(s!==null)return __(n,s,e);un(),n=n.memoizedState,s=un();var o=s.queue.dispatch;return s.memoizedState=e,[n,o,!1]}function yr(e,n,s,o){return e={tag:e,create:s,deps:o,inst:n,next:null},n=ce.updateQueue,n===null&&(n=ac(),ce.updateQueue=n),s=n.lastEffect,s===null?n.lastEffect=e.next=e:(o=s.next,s.next=e,e.next=o,n.lastEffect=e),e}function v_(){return un().memoizedState}function oc(e,n,s,o){var u=Zn();ce.flags|=e,u.memoizedState=yr(1|n,{destroy:void 0},s,o===void 0?null:o)}function lc(e,n,s,o){var u=un();o=o===void 0?null:o;var h=u.memoizedState.inst;Ve!==null&&o!==null&&Df(o,Ve.memoizedState.deps)?u.memoizedState=yr(n,h,s,o):(ce.flags|=e,u.memoizedState=yr(1|n,h,s,o))}function x_(e,n){oc(8390656,8,e,n)}function Hf(e,n){lc(2048,8,e,n)}function vy(e){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=ac(),ce.updateQueue=n,n.events=[e];else{var s=n.events;s===null?n.events=[e]:s.push(e)}}function E_(e){var n=un().memoizedState;return vy({ref:n,nextImpl:e}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function S_(e,n){return lc(4,2,e,n)}function y_(e,n){return lc(4,4,e,n)}function M_(e,n){if(typeof n=="function"){e=e();var s=n(e);return function(){typeof s=="function"?s():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function T_(e,n,s){s=s!=null?s.concat([e]):null,lc(4,4,M_.bind(null,n,e),s)}function Gf(){}function b_(e,n){var s=un();n=n===void 0?null:n;var o=s.memoizedState;return n!==null&&Df(n,o[1])?o[0]:(s.memoizedState=[e,n],e)}function A_(e,n){var s=un();n=n===void 0?null:n;var o=s.memoizedState;if(n!==null&&Df(n,o[1]))return o[0];if(o=e(),Ls){Bt(!0);try{e()}finally{Bt(!1)}}return s.memoizedState=[o,n],o}function Vf(e,n,s){return s===void 0||(pa&1073741824)!==0&&(Ee&261930)===0?e.memoizedState=n:(e.memoizedState=s,e=R0(),ce.lanes|=e,Qa|=e,s)}function R_(e,n,s,o){return li(s,n)?s:xr.current!==null?(e=Vf(e,s,o),li(e,n)||(mn=!0),e):(pa&42)===0||(pa&1073741824)!==0&&(Ee&261930)===0?(mn=!0,e.memoizedState=s):(e=R0(),ce.lanes|=e,Qa|=e,n)}function C_(e,n,s,o,u){var h=z.p;z.p=h!==0&&8>h?h:8;var S=B.T,R={};B.T=R,Yf(e,!1,n,s);try{var H=u(),nt=B.S;if(nt!==null&&nt(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var pt=dy(H,o);Fo(e,n,pt,pi(e))}else Fo(e,n,o,pi(e))}catch(vt){Fo(e,n,{then:function(){},status:"rejected",reason:vt},pi())}finally{z.p=h,S!==null&&R.types!==null&&(S.types=R.types),B.T=S}}function xy(){}function kf(e,n,s,o){if(e.tag!==5)throw Error(r(476));var u=w_(e).queue;C_(e,u,n,$,s===null?xy:function(){return D_(e),s(o)})}function w_(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:$},next:null};var s={};return n.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:s},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function D_(e){var n=w_(e);n.next===null&&(n=e.alternate.memoizedState),Fo(e,n.next.queue,{},pi())}function Xf(){return On(tl)}function N_(){return un().memoizedState}function U_(){return un().memoizedState}function Ey(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var s=pi();e=Ya(s);var o=Wa(n,e,s);o!==null&&(ai(o,n,s),Uo(o,n,s)),n={cache:xf()},e.payload=n;return}n=n.return}}function Sy(e,n,s){var o=pi();s={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},cc(e)?O_(n,s):(s=lf(e,n,s,o),s!==null&&(ai(s,e,o),I_(s,n,o)))}function L_(e,n,s){var o=pi();Fo(e,n,s,o)}function Fo(e,n,s,o){var u={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(cc(e))O_(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var S=n.lastRenderedState,R=h(S,s);if(u.hasEagerState=!0,u.eagerState=R,li(R,S))return kl(e,n,u,0),We===null&&Vl(),!1}catch{}finally{}if(s=lf(e,n,u,o),s!==null)return ai(s,e,o),I_(s,n,o),!0}return!1}function Yf(e,n,s,o){if(o={lane:2,revertLane:Mh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},cc(e)){if(n)throw Error(r(479))}else n=lf(e,s,o,2),n!==null&&ai(n,e,2)}function cc(e){var n=e.alternate;return e===ce||n!==null&&n===ce}function O_(e,n){Er=nc=!0;var s=e.pending;s===null?n.next=n:(n.next=s.next,s.next=n),e.pending=n}function I_(e,n,s){if((s&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,s|=o,n.lanes=s,fo(e,s)}}var Bo={readContext:On,use:sc,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on};Bo.useEffectEvent=on;var P_={readContext:On,use:sc,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:On,useEffect:x_,useImperativeHandle:function(e,n,s){s=s!=null?s.concat([e]):null,oc(4194308,4,M_.bind(null,n,e),s)},useLayoutEffect:function(e,n){return oc(4194308,4,e,n)},useInsertionEffect:function(e,n){oc(4,2,e,n)},useMemo:function(e,n){var s=Zn();n=n===void 0?null:n;var o=e();if(Ls){Bt(!0);try{e()}finally{Bt(!1)}}return s.memoizedState=[o,n],o},useReducer:function(e,n,s){var o=Zn();if(s!==void 0){var u=s(n);if(Ls){Bt(!0);try{s(n)}finally{Bt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Sy.bind(null,ce,e),[o.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=Bf(e);var n=e.queue,s=L_.bind(null,ce,n);return n.dispatch=s,[e.memoizedState,s]},useDebugValue:Gf,useDeferredValue:function(e,n){var s=Zn();return Vf(s,e,n)},useTransition:function(){var e=Bf(!1);return e=C_.bind(null,ce,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,s){var o=ce,u=Zn();if(ye){if(s===void 0)throw Error(r(407));s=s()}else{if(s=n(),We===null)throw Error(r(349));(Ee&127)!==0||i_(o,n,s)}u.memoizedState=s;var h={value:s,getSnapshot:n};return u.queue=h,x_(s_.bind(null,o,h,e),[e]),o.flags|=2048,yr(9,{destroy:void 0},a_.bind(null,o,h,s,n),null),s},useId:function(){var e=Zn(),n=We.identifierPrefix;if(ye){var s=qi,o=Wi;s=(o&~(1<<32-Pt(o)-1)).toString(32)+s,n="_"+n+"R_"+s,s=ic++,0<s&&(n+="H"+s.toString(32)),n+="_"}else s=py++,n="_"+n+"r_"+s.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Xf,useFormState:p_,useActionState:p_,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=s,n=Yf.bind(null,ce,!0,s),s.dispatch=n,[e,n]},useMemoCache:If,useCacheRefresh:function(){return Zn().memoizedState=Ey.bind(null,ce)},useEffectEvent:function(e){var n=Zn(),s={impl:e};return n.memoizedState=s,function(){if((Le&2)!==0)throw Error(r(440));return s.impl.apply(void 0,arguments)}}},Wf={readContext:On,use:sc,useCallback:b_,useContext:On,useEffect:Hf,useImperativeHandle:T_,useInsertionEffect:S_,useLayoutEffect:y_,useMemo:A_,useReducer:rc,useRef:v_,useState:function(){return rc(ma)},useDebugValue:Gf,useDeferredValue:function(e,n){var s=un();return R_(s,Ve.memoizedState,e,n)},useTransition:function(){var e=rc(ma)[0],n=un().memoizedState;return[typeof e=="boolean"?e:Po(e),n]},useSyncExternalStore:n_,useId:N_,useHostTransitionStatus:Xf,useFormState:m_,useActionState:m_,useOptimistic:function(e,n){var s=un();return l_(s,Ve,e,n)},useMemoCache:If,useCacheRefresh:U_};Wf.useEffectEvent=E_;var F_={readContext:On,use:sc,useCallback:b_,useContext:On,useEffect:Hf,useImperativeHandle:T_,useInsertionEffect:S_,useLayoutEffect:y_,useMemo:A_,useReducer:Ff,useRef:v_,useState:function(){return Ff(ma)},useDebugValue:Gf,useDeferredValue:function(e,n){var s=un();return Ve===null?Vf(s,e,n):R_(s,Ve.memoizedState,e,n)},useTransition:function(){var e=Ff(ma)[0],n=un().memoizedState;return[typeof e=="boolean"?e:Po(e),n]},useSyncExternalStore:n_,useId:N_,useHostTransitionStatus:Xf,useFormState:g_,useActionState:g_,useOptimistic:function(e,n){var s=un();return Ve!==null?l_(s,Ve,e,n):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:If,useCacheRefresh:U_};F_.useEffectEvent=E_;function qf(e,n,s,o){n=e.memoizedState,s=s(o,n),s=s==null?n:g({},n,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var jf={enqueueSetState:function(e,n,s){e=e._reactInternals;var o=pi(),u=Ya(o);u.payload=n,s!=null&&(u.callback=s),n=Wa(e,u,o),n!==null&&(ai(n,e,o),Uo(n,e,o))},enqueueReplaceState:function(e,n,s){e=e._reactInternals;var o=pi(),u=Ya(o);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Wa(e,u,o),n!==null&&(ai(n,e,o),Uo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var s=pi(),o=Ya(s);o.tag=2,n!=null&&(o.callback=n),n=Wa(e,o,s),n!==null&&(ai(n,e,s),Uo(n,e,s))}};function B_(e,n,s,o,u,h,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,h,S):n.prototype&&n.prototype.isPureReactComponent?!To(s,o)||!To(u,h):!0}function z_(e,n,s,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,o),n.state!==e&&jf.enqueueReplaceState(n,n.state,null)}function Os(e,n){var s=n;if("ref"in n){s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}if(e=e.defaultProps){s===n&&(s=g({},s));for(var u in e)s[u]===void 0&&(s[u]=e[u])}return s}function H_(e){Gl(e)}function G_(e){console.error(e)}function V_(e){Gl(e)}function uc(e,n){try{var s=e.onUncaughtError;s(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function k_(e,n,s){try{var o=e.onCaughtError;o(s.value,{componentStack:s.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Zf(e,n,s){return s=Ya(s),s.tag=3,s.payload={element:null},s.callback=function(){uc(e,n)},s}function X_(e){return e=Ya(e),e.tag=3,e}function Y_(e,n,s,o){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var h=o.value;e.payload=function(){return u(h)},e.callback=function(){k_(n,s,o)}}var S=s.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){k_(n,s,o),typeof u!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function yy(e,n,s,o,u){if(s.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=s.alternate,n!==null&&pr(n,s,u,!0),s=ui.current,s!==null){switch(s.tag){case 31:case 13:return Ti===null?yc():s.alternate===null&&ln===0&&(ln=3),s.flags&=-257,s.flags|=65536,s.lanes=u,o===Ql?s.flags|=16384:(n=s.updateQueue,n===null?s.updateQueue=new Set([o]):n.add(o),Eh(e,o,u)),!1;case 22:return s.flags|=65536,o===Ql?s.flags|=16384:(n=s.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},s.updateQueue=n):(s=n.retryQueue,s===null?n.retryQueue=new Set([o]):s.add(o)),Eh(e,o,u)),!1}throw Error(r(435,s.tag))}return Eh(e,o,u),yc(),!1}if(ye)return n=ui.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==pf&&(e=Error(r(422),{cause:o}),Ro(Ei(e,s)))):(o!==pf&&(n=Error(r(423),{cause:o}),Ro(Ei(n,s))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Ei(o,s),u=Zf(e.stateNode,o,u),bf(e,u),ln!==4&&(ln=2)),!1;var h=Error(r(520),{cause:o});if(h=Ei(h,s),Wo===null?Wo=[h]:Wo.push(h),ln!==4&&(ln=2),n===null)return!0;o=Ei(o,s),s=n;do{switch(s.tag){case 3:return s.flags|=65536,e=u&-u,s.lanes|=e,e=Zf(s.stateNode,o,e),bf(s,e),!1;case 1:if(n=s.type,h=s.stateNode,(s.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ja===null||!Ja.has(h))))return s.flags|=65536,u&=-u,s.lanes|=u,u=X_(u),Y_(u,e,s,o),bf(s,u),!1}s=s.return}while(s!==null);return!1}var Kf=Error(r(461)),mn=!1;function In(e,n,s,o){n.child=e===null?Zm(n,null,s,o):Us(n,e.child,s,o)}function W_(e,n,s,o,u){s=s.render;var h=n.ref;if("ref"in o){var S={};for(var R in o)R!=="ref"&&(S[R]=o[R])}else S=o;return Cs(n),o=Nf(e,n,s,S,h,u),R=Uf(),e!==null&&!mn?(Lf(e,n,u),_a(e,n,u)):(ye&&R&&hf(n),n.flags|=1,In(e,n,o,u),n.child)}function q_(e,n,s,o,u){if(e===null){var h=s.type;return typeof h=="function"&&!cf(h)&&h.defaultProps===void 0&&s.compare===null?(n.tag=15,n.type=h,j_(e,n,h,o,u)):(e=Yl(s.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!ah(e,u)){var S=h.memoizedProps;if(s=s.compare,s=s!==null?s:To,s(S,o)&&e.ref===n.ref)return _a(e,n,u)}return n.flags|=1,e=ua(h,o),e.ref=n.ref,e.return=n,n.child=e}function j_(e,n,s,o,u){if(e!==null){var h=e.memoizedProps;if(To(h,o)&&e.ref===n.ref)if(mn=!1,n.pendingProps=o=h,ah(e,u))(e.flags&131072)!==0&&(mn=!0);else return n.lanes=e.lanes,_a(e,n,u)}return Qf(e,n,s,o,u)}function Z_(e,n,s,o){var u=o.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|s:s,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~h}else o=0,n.child=null;return K_(e,n,h,s,o)}if((s&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zl(n,h!==null?h.cachePool:null),h!==null?Jm(n,h):Rf(),$m(n);else return o=n.lanes=536870912,K_(e,n,h!==null?h.baseLanes|s:s,s,o)}else h!==null?(Zl(n,h.cachePool),Jm(n,h),ja(),n.memoizedState=null):(e!==null&&Zl(n,null),Rf(),ja());return In(e,n,u,s),n.child}function zo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function K_(e,n,s,o,u){var h=Sf();return h=h===null?null:{parent:dn._currentValue,pool:h},n.memoizedState={baseLanes:s,cachePool:h},e!==null&&Zl(n,null),Rf(),$m(n),e!==null&&pr(e,n,o,!0),n.childLanes=u,null}function fc(e,n){return n=dc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Q_(e,n,s){return Us(n,e.child,null,s),e=fc(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function My(e,n,s){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(o.mode==="hidden")return e=fc(n,o),n.lanes=536870912,zo(null,e);if(wf(n),(e=Ke)?(e=cg(e,Mi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Wi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},s=Om(e),s.return=n,n.child=s,Ln=n,Ke=null)):e=null,e===null)throw Va(n);return n.lanes=536870912,null}return fc(n,o)}var h=e.memoizedState;if(h!==null){var S=h.dehydrated;if(wf(n),u)if(n.flags&256)n.flags&=-257,n=Q_(e,n,s);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(mn||pr(e,n,s,!1),u=(s&e.childLanes)!==0,mn||u){if(o=We,o!==null&&(S=$s(o,s),S!==0&&S!==h.retryLane))throw h.retryLane=S,Ts(e,S),ai(o,e,S),Kf;yc(),n=Q_(e,n,s)}else e=h.treeContext,Ke=bi(S.nextSibling),Ln=n,ye=!0,Ga=null,Mi=!1,e!==null&&Fm(n,e),n=fc(n,o),n.flags|=4096;return n}return e=ua(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function hc(e,n){var s=n.ref;if(s===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(r(284));(e===null||e.ref!==s)&&(n.flags|=4194816)}}function Qf(e,n,s,o,u){return Cs(n),s=Nf(e,n,s,o,void 0,u),o=Uf(),e!==null&&!mn?(Lf(e,n,u),_a(e,n,u)):(ye&&o&&hf(n),n.flags|=1,In(e,n,s,u),n.child)}function J_(e,n,s,o,u,h){return Cs(n),n.updateQueue=null,s=e_(n,o,s,u),t_(e),o=Uf(),e!==null&&!mn?(Lf(e,n,h),_a(e,n,h)):(ye&&o&&hf(n),n.flags|=1,In(e,n,s,h),n.child)}function $_(e,n,s,o,u){if(Cs(n),n.stateNode===null){var h=ur,S=s.contextType;typeof S=="object"&&S!==null&&(h=On(S)),h=new s(o,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=jf,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=o,h.state=n.memoizedState,h.refs={},Mf(n),S=s.contextType,h.context=typeof S=="object"&&S!==null?On(S):ur,h.state=n.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(qf(n,s,S,o),h.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(S=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),S!==h.state&&jf.enqueueReplaceState(h,h.state,null),Oo(n,o,h,u),Lo(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){h=n.stateNode;var R=n.memoizedProps,H=Os(s,R);h.props=H;var nt=h.context,pt=s.contextType;S=ur,typeof pt=="object"&&pt!==null&&(S=On(pt));var vt=s.getDerivedStateFromProps;pt=typeof vt=="function"||typeof h.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,pt||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(R||nt!==S)&&z_(n,h,o,S),Xa=!1;var st=n.memoizedState;h.state=st,Oo(n,o,h,u),Lo(),nt=n.memoizedState,R||st!==nt||Xa?(typeof vt=="function"&&(qf(n,s,vt,o),nt=n.memoizedState),(H=Xa||B_(n,s,H,o,st,nt,S))?(pt||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=nt),h.props=o,h.state=nt,h.context=S,o=H):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{h=n.stateNode,Tf(e,n),S=n.memoizedProps,pt=Os(s,S),h.props=pt,vt=n.pendingProps,st=h.context,nt=s.contextType,H=ur,typeof nt=="object"&&nt!==null&&(H=On(nt)),R=s.getDerivedStateFromProps,(nt=typeof R=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(S!==vt||st!==H)&&z_(n,h,o,H),Xa=!1,st=n.memoizedState,h.state=st,Oo(n,o,h,u),Lo();var ut=n.memoizedState;S!==vt||st!==ut||Xa||e!==null&&e.dependencies!==null&&ql(e.dependencies)?(typeof R=="function"&&(qf(n,s,R,o),ut=n.memoizedState),(pt=Xa||B_(n,s,pt,o,st,ut,H)||e!==null&&e.dependencies!==null&&ql(e.dependencies))?(nt||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(o,ut,H),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(o,ut,H)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ut),h.props=o,h.state=ut,h.context=H,o=pt):(typeof h.componentDidUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(n.flags|=1024),o=!1)}return h=o,hc(e,n),o=(n.flags&128)!==0,h||o?(h=n.stateNode,s=o&&typeof s.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&o?(n.child=Us(n,e.child,null,u),n.child=Us(n,null,s,u)):In(e,n,s,u),n.memoizedState=h.state,e=n.child):e=_a(e,n,u),e}function t0(e,n,s,o){return As(),n.flags|=256,In(e,n,s,o),n.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(e){return{baseLanes:e,cachePool:km()}}function th(e,n,s){return e=e!==null?e.childLanes&~s:0,n&&(e|=di),e}function e0(e,n,s){var o=n.pendingProps,u=!1,h=(n.flags&128)!==0,S;if((S=h)||(S=e!==null&&e.memoizedState===null?!1:(cn.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(u?qa(n):ja(),(e=Ke)?(e=cg(e,Mi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Wi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},s=Om(e),s.return=n,n.child=s,Ln=n,Ke=null)):e=null,e===null)throw Va(n);return Ph(e)?n.lanes=32:n.lanes=536870912,null}var R=o.children;return o=o.fallback,u?(ja(),u=n.mode,R=dc({mode:"hidden",children:R},u),o=bs(o,u,s,null),R.return=n,o.return=n,R.sibling=o,n.child=R,o=n.child,o.memoizedState=$f(s),o.childLanes=th(e,S,s),n.memoizedState=Jf,zo(null,o)):(qa(n),eh(n,R))}var H=e.memoizedState;if(H!==null&&(R=H.dehydrated,R!==null)){if(h)n.flags&256?(qa(n),n.flags&=-257,n=nh(e,n,s)):n.memoizedState!==null?(ja(),n.child=e.child,n.flags|=128,n=null):(ja(),R=o.fallback,u=n.mode,o=dc({mode:"visible",children:o.children},u),R=bs(R,u,s,null),R.flags|=2,o.return=n,R.return=n,o.sibling=R,n.child=o,Us(n,e.child,null,s),o=n.child,o.memoizedState=$f(s),o.childLanes=th(e,S,s),n.memoizedState=Jf,n=zo(null,o));else if(qa(n),Ph(R)){if(S=R.nextSibling&&R.nextSibling.dataset,S)var nt=S.dgst;S=nt,o=Error(r(419)),o.stack="",o.digest=S,Ro({value:o,source:null,stack:null}),n=nh(e,n,s)}else if(mn||pr(e,n,s,!1),S=(s&e.childLanes)!==0,mn||S){if(S=We,S!==null&&(o=$s(S,s),o!==0&&o!==H.retryLane))throw H.retryLane=o,Ts(e,o),ai(S,e,o),Kf;Ih(R)||yc(),n=nh(e,n,s)}else Ih(R)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Ke=bi(R.nextSibling),Ln=n,ye=!0,Ga=null,Mi=!1,e!==null&&Fm(n,e),n=eh(n,o.children),n.flags|=4096);return n}return u?(ja(),R=o.fallback,u=n.mode,H=e.child,nt=H.sibling,o=ua(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,nt!==null?R=ua(nt,R):(R=bs(R,u,s,null),R.flags|=2),R.return=n,o.return=n,o.sibling=R,n.child=o,zo(null,o),o=n.child,R=e.child.memoizedState,R===null?R=$f(s):(u=R.cachePool,u!==null?(H=dn._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=km(),R={baseLanes:R.baseLanes|s,cachePool:u}),o.memoizedState=R,o.childLanes=th(e,S,s),n.memoizedState=Jf,zo(e.child,o)):(qa(n),s=e.child,e=s.sibling,s=ua(s,{mode:"visible",children:o.children}),s.return=n,s.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=s,n.memoizedState=null,s)}function eh(e,n){return n=dc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function dc(e,n){return e=ci(22,e,null,n),e.lanes=0,e}function nh(e,n,s){return Us(n,e.child,null,s),e=eh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function n0(e,n,s){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),gf(e.return,n,s)}function ih(e,n,s,o,u,h){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:s,tailMode:u,treeForkCount:h}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=s,S.tailMode=u,S.treeForkCount=h)}function i0(e,n,s){var o=n.pendingProps,u=o.revealOrder,h=o.tail;o=o.children;var S=cn.current,R=(S&2)!==0;if(R?(S=S&1|2,n.flags|=128):S&=1,mt(cn,S),In(e,n,o,s),o=ye?Ao:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&n0(e,s,n);else if(e.tag===19)n0(e,s,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(s=n.child,u=null;s!==null;)e=s.alternate,e!==null&&ec(e)===null&&(u=s),s=s.sibling;s=u,s===null?(u=n.child,n.child=null):(u=s.sibling,s.sibling=null),ih(n,!1,u,s,h,o);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ec(e)===null){n.child=u;break}e=u.sibling,u.sibling=s,s=u,u=e}ih(n,!0,s,null,h,o);break;case"together":ih(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function _a(e,n,s){if(e!==null&&(n.dependencies=e.dependencies),Qa|=n.lanes,(s&n.childLanes)===0)if(e!==null){if(pr(e,n,s,!1),(s&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,s=ua(e,e.pendingProps),n.child=s,s.return=n;e.sibling!==null;)e=e.sibling,s=s.sibling=ua(e,e.pendingProps),s.return=n;s.sibling=null}return n.child}function ah(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ql(e)))}function Ty(e,n,s){switch(n.tag){case 3:Rt(n,n.stateNode.containerInfo),ka(n,dn,e.memoizedState.cache),As();break;case 27:case 5:Gt(n);break;case 4:Rt(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(qa(n),n.flags|=128,null):(s&n.child.childLanes)!==0?e0(e,n,s):(qa(n),e=_a(e,n,s),e!==null?e.sibling:null);qa(n);break;case 19:var u=(e.flags&128)!==0;if(o=(s&n.childLanes)!==0,o||(pr(e,n,s,!1),o=(s&n.childLanes)!==0),u){if(o)return i0(e,n,s);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),mt(cn,cn.current),o)break;return null;case 22:return n.lanes=0,Z_(e,n,s,n.pendingProps);case 24:ka(n,dn,e.memoizedState.cache)}return _a(e,n,s)}function a0(e,n,s){if(e!==null)if(e.memoizedProps!==n.pendingProps)mn=!0;else{if(!ah(e,s)&&(n.flags&128)===0)return mn=!1,Ty(e,n,s);mn=(e.flags&131072)!==0}else mn=!1,ye&&(n.flags&1048576)!==0&&Pm(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Ds(n.elementType),n.type=e,typeof e=="function")cf(e)?(o=Os(e,o),n.tag=1,n=$_(null,n,e,o,s)):(n.tag=0,n=Qf(null,n,e,o,s));else{if(e!=null){var u=e.$$typeof;if(u===N){n.tag=11,n=W_(null,n,e,o,s);break t}else if(u===I){n.tag=14,n=q_(null,n,e,o,s);break t}}throw n=ot(e)||e,Error(r(306,n,""))}}return n;case 0:return Qf(e,n,n.type,n.pendingProps,s);case 1:return o=n.type,u=Os(o,n.pendingProps),$_(e,n,o,u,s);case 3:t:{if(Rt(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var h=n.memoizedState;u=h.element,Tf(e,n),Oo(n,o,null,s);var S=n.memoizedState;if(o=S.cache,ka(n,dn,o),o!==h.cache&&vf(n,[dn],s,!0),Lo(),o=S.element,h.isDehydrated)if(h={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=t0(e,n,o,s);break t}else if(o!==u){u=Ei(Error(r(424)),n),Ro(u),n=t0(e,n,o,s);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ke=bi(e.firstChild),Ln=n,ye=!0,Ga=null,Mi=!0,s=Zm(n,null,o,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(As(),o===u){n=_a(e,n,s);break t}In(e,n,o,s)}n=n.child}return n;case 26:return hc(e,n),e===null?(s=mg(n.type,null,n.pendingProps,null))?n.memoizedState=s:ye||(s=n.type,e=n.pendingProps,o=wc(it.current).createElement(s),o[hn]=n,o[Rn]=e,Pn(o,s,e),C(o),n.stateNode=o):n.memoizedState=mg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Gt(n),e===null&&ye&&(o=n.stateNode=hg(n.type,n.pendingProps,it.current),Ln=n,Mi=!0,u=Ke,ns(n.type)?(Fh=u,Ke=bi(o.firstChild)):Ke=u),In(e,n,n.pendingProps.children,s),hc(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((u=o=Ke)&&(o=tM(o,n.type,n.pendingProps,Mi),o!==null?(n.stateNode=o,Ln=n,Ke=bi(o.firstChild),Mi=!1,u=!0):u=!1),u||Va(n)),Gt(n),u=n.type,h=n.pendingProps,S=e!==null?e.memoizedProps:null,o=h.children,Uh(u,h)?o=null:S!==null&&Uh(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Nf(e,n,my,null,null,s),tl._currentValue=u),hc(e,n),In(e,n,o,s),n.child;case 6:return e===null&&ye&&((e=s=Ke)&&(s=eM(s,n.pendingProps,Mi),s!==null?(n.stateNode=s,Ln=n,Ke=null,e=!0):e=!1),e||Va(n)),null;case 13:return e0(e,n,s);case 4:return Rt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Us(n,null,o,s):In(e,n,o,s),n.child;case 11:return W_(e,n,n.type,n.pendingProps,s);case 7:return In(e,n,n.pendingProps,s),n.child;case 8:return In(e,n,n.pendingProps.children,s),n.child;case 12:return In(e,n,n.pendingProps.children,s),n.child;case 10:return o=n.pendingProps,ka(n,n.type,o.value),In(e,n,o.children,s),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,Cs(n),u=On(u),o=o(u),n.flags|=1,In(e,n,o,s),n.child;case 14:return q_(e,n,n.type,n.pendingProps,s);case 15:return j_(e,n,n.type,n.pendingProps,s);case 19:return i0(e,n,s);case 31:return My(e,n,s);case 22:return Z_(e,n,s,n.pendingProps);case 24:return Cs(n),o=On(dn),e===null?(u=Sf(),u===null&&(u=We,h=xf(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=s),u=h),n.memoizedState={parent:o,cache:u},Mf(n),ka(n,dn,u)):((e.lanes&s)!==0&&(Tf(e,n),Oo(n,null,null,s),Lo()),u=e.memoizedState,h=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,dn,o)):(o=h.cache,ka(n,dn,o),o!==u.cache&&vf(n,[dn],s,!0))),In(e,n,n.pendingProps.children,s),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ga(e){e.flags|=4}function sh(e,n,s,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(N0())e.flags|=8192;else throw Ns=Ql,yf}else e.flags&=-16777217}function s0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Eg(n))if(N0())e.flags|=8192;else throw Ns=Ql,yf}function pc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Fe():536870912,e.lanes|=n,Ar|=n)}function Ho(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var o=null;s!==null;)s.alternate!==null&&(o=s),s=s.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,s=0,o=0;if(n)for(var u=e.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)s|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=s,n}function by(e,n,s){var o=n.pendingProps;switch(df(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return s=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),da(dn),Xt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(dr(n)?ga(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mf())),Qe(n),null;case 26:var u=n.type,h=n.memoizedState;return e===null?(ga(n),h!==null?(Qe(n),s0(n,h)):(Qe(n),sh(n,u,null,o,s))):h?h!==e.memoizedState?(ga(n),Qe(n),s0(n,h)):(Qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&ga(n),Qe(n),sh(n,u,e,o,s)),null;case 27:if(pe(n),s=it.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ga(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),null}e=St.current,dr(n)?Bm(n):(e=hg(u,o,s),n.stateNode=e,ga(n))}return Qe(n),null;case 5:if(pe(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ga(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Qe(n),null}if(h=St.current,dr(n))Bm(n);else{var S=wc(it.current);switch(h){case 1:h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=S.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?h.multiple=!0:o.size&&(h.size=o.size);break;default:h=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}h[hn]=n,h[Rn]=o;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)h.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=h;t:switch(Pn(h,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ga(n)}}return Qe(n),sh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,s),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ga(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=it.current,dr(n)){if(e=n.stateNode,s=n.memoizedProps,o=null,u=Ln,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[hn]=n,e=!!(e.nodeValue===s||o!==null&&o.suppressHydrationWarning===!0||eg(e.nodeValue,s)),e||Va(n,!0)}else e=wc(e).createTextNode(o),e[hn]=n,n.stateNode=e}return Qe(n),null;case 31:if(s=n.memoizedState,e===null||e.memoizedState!==null){if(o=dr(n),s!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[hn]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),e=!1}else s=mf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=dr(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[hn]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=mf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=s,n):(s=o!==null,e=e!==null&&e.memoizedState!==null,s&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),h=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(h=o.memoizedState.cachePool.pool),h!==u&&(o.flags|=2048)),s!==e&&s&&(n.child.flags|=8192),pc(n,n.updateQueue),Qe(n),null);case 4:return Xt(),e===null&&Rh(n.stateNode.containerInfo),Qe(n),null;case 10:return da(n.type),Qe(n),null;case 19:if(tt(cn),o=n.memoizedState,o===null)return Qe(n),null;if(u=(n.flags&128)!==0,h=o.rendering,h===null)if(u)Ho(o,!1);else{if(ln!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=ec(e),h!==null){for(n.flags|=128,Ho(o,!1),e=h.updateQueue,n.updateQueue=e,pc(n,e),n.subtreeFlags=0,e=s,s=n.child;s!==null;)Lm(s,e),s=s.sibling;return mt(cn,cn.current&1|2),ye&&fa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&T()>xc&&(n.flags|=128,u=!0,Ho(o,!1),n.lanes=4194304)}else{if(!u)if(e=ec(h),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,pc(n,e),Ho(o,!0),o.tail===null&&o.tailMode==="hidden"&&!h.alternate&&!ye)return Qe(n),null}else 2*T()-o.renderingStartTime>xc&&s!==536870912&&(n.flags|=128,u=!0,Ho(o,!1),n.lanes=4194304);o.isBackwards?(h.sibling=n.child,n.child=h):(e=o.last,e!==null?e.sibling=h:n.child=h,o.last=h)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=T(),e.sibling=null,s=cn.current,mt(cn,u?s&1|2:s&1),ye&&fa(n,o.treeForkCount),e):(Qe(n),null);case 22:case 23:return fi(n),Cf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(s&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),s=n.updateQueue,s!==null&&pc(n,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==s&&(n.flags|=2048),e!==null&&tt(ws),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(dn),Qe(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Ay(e,n){switch(df(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return da(dn),Xt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return pe(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));As()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));As()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return tt(cn),null;case 4:return Xt(),null;case 10:return da(n.type),null;case 22:case 23:return fi(n),Cf(),e!==null&&tt(ws),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return da(dn),null;case 25:return null;default:return null}}function r0(e,n){switch(df(n),n.tag){case 3:da(dn),Xt();break;case 26:case 27:case 5:pe(n);break;case 4:Xt();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:tt(cn);break;case 10:da(n.type);break;case 22:case 23:fi(n),Cf(),e!==null&&tt(ws);break;case 24:da(dn)}}function Go(e,n){try{var s=n.updateQueue,o=s!==null?s.lastEffect:null;if(o!==null){var u=o.next;s=u;do{if((s.tag&e)===e){o=void 0;var h=s.create,S=s.inst;o=h(),S.destroy=o}s=s.next}while(s!==u)}}catch(R){He(n,n.return,R)}}function Za(e,n,s){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var h=u.next;o=h;do{if((o.tag&e)===e){var S=o.inst,R=S.destroy;if(R!==void 0){S.destroy=void 0,u=n;var H=s,nt=R;try{nt()}catch(pt){He(u,H,pt)}}}o=o.next}while(o!==h)}}catch(pt){He(n,n.return,pt)}}function o0(e){var n=e.updateQueue;if(n!==null){var s=e.stateNode;try{Qm(n,s)}catch(o){He(e,e.return,o)}}}function l0(e,n,s){s.props=Os(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(o){He(e,n,o)}}function Vo(e,n){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof s=="function"?e.refCleanup=s(o):s.current=o}}catch(u){He(e,n,u)}}function ji(e,n){var s=e.ref,o=e.refCleanup;if(s!==null)if(typeof o=="function")try{o()}catch(u){He(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){He(e,n,u)}else s.current=null}function c0(e){var n=e.type,s=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":s.autoFocus&&o.focus();break t;case"img":s.src?o.src=s.src:s.srcSet&&(o.srcset=s.srcSet)}}catch(u){He(e,e.return,u)}}function rh(e,n,s){try{var o=e.stateNode;jy(o,e.type,s,n),o[Rn]=n}catch(u){He(e,e.return,u)}}function u0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ns(e.type)||e.tag===4}function oh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||u0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ns(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lh(e,n,s){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,n):(n=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,n.appendChild(e),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=la));else if(o!==4&&(o===27&&ns(e.type)&&(s=e.stateNode,n=null),e=e.child,e!==null))for(lh(e,n,s),e=e.sibling;e!==null;)lh(e,n,s),e=e.sibling}function mc(e,n,s){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?s.insertBefore(e,n):s.appendChild(e);else if(o!==4&&(o===27&&ns(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(mc(e,n,s),e=e.sibling;e!==null;)mc(e,n,s),e=e.sibling}function f0(e){var n=e.stateNode,s=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Pn(n,o,s),n[hn]=e,n[Rn]=s}catch(h){He(e,e.return,h)}}var va=!1,_n=!1,ch=!1,h0=typeof WeakSet=="function"?WeakSet:Set,Tn=null;function Ry(e,n){if(e=e.containerInfo,Dh=Pc,e=Tm(e),ef(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var u=o.anchorOffset,h=o.focusNode;o=o.focusOffset;try{s.nodeType,h.nodeType}catch{s=null;break t}var S=0,R=-1,H=-1,nt=0,pt=0,vt=e,st=null;e:for(;;){for(var ut;vt!==s||u!==0&&vt.nodeType!==3||(R=S+u),vt!==h||o!==0&&vt.nodeType!==3||(H=S+o),vt.nodeType===3&&(S+=vt.nodeValue.length),(ut=vt.firstChild)!==null;)st=vt,vt=ut;for(;;){if(vt===e)break e;if(st===s&&++nt===u&&(R=S),st===h&&++pt===o&&(H=S),(ut=vt.nextSibling)!==null)break;vt=st,st=vt.parentNode}vt=ut}s=R===-1||H===-1?null:{start:R,end:H}}else s=null}s=s||{start:0,end:0}}else s=null;for(Nh={focusedElem:e,selectionRange:s},Pc=!1,Tn=n;Tn!==null;)if(n=Tn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Tn=e;else for(;Tn!==null;){switch(n=Tn,h=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)u=e[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,s=n,u=h.memoizedProps,h=h.memoizedState,o=s.stateNode;try{var kt=Os(s.type,u);e=o.getSnapshotBeforeUpdate(kt,h),o.__reactInternalSnapshotBeforeUpdate=e}catch(ee){He(s,s.return,ee)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,s=e.nodeType,s===9)Oh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Oh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,Tn=e;break}Tn=n.return}}function d0(e,n,s){var o=s.flags;switch(s.tag){case 0:case 11:case 15:Ea(e,s),o&4&&Go(5,s);break;case 1:if(Ea(e,s),o&4)if(e=s.stateNode,n===null)try{e.componentDidMount()}catch(S){He(s,s.return,S)}else{var u=Os(s.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){He(s,s.return,S)}}o&64&&o0(s),o&512&&Vo(s,s.return);break;case 3:if(Ea(e,s),o&64&&(e=s.updateQueue,e!==null)){if(n=null,s.child!==null)switch(s.child.tag){case 27:case 5:n=s.child.stateNode;break;case 1:n=s.child.stateNode}try{Qm(e,n)}catch(S){He(s,s.return,S)}}break;case 27:n===null&&o&4&&f0(s);case 26:case 5:Ea(e,s),n===null&&o&4&&c0(s),o&512&&Vo(s,s.return);break;case 12:Ea(e,s);break;case 31:Ea(e,s),o&4&&_0(e,s);break;case 13:Ea(e,s),o&4&&g0(e,s),o&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=Py.bind(null,s),nM(e,s))));break;case 22:if(o=s.memoizedState!==null||va,!o){n=n!==null&&n.memoizedState!==null||_n,u=va;var h=_n;va=o,(_n=n)&&!h?Sa(e,s,(s.subtreeFlags&8772)!==0):Ea(e,s),va=u,_n=h}break;case 30:break;default:Ea(e,s)}}function p0(e){var n=e.alternate;n!==null&&(e.alternate=null,p0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&_o(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,ti=!1;function xa(e,n,s){for(s=s.child;s!==null;)m0(e,n,s),s=s.sibling}function m0(e,n,s){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(Mt,s)}catch{}switch(s.tag){case 26:_n||ji(s,n),xa(e,n,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:_n||ji(s,n);var o=tn,u=ti;ns(s.type)&&(tn=s.stateNode,ti=!1),xa(e,n,s),Qo(s.stateNode),tn=o,ti=u;break;case 5:_n||ji(s,n);case 6:if(o=tn,u=ti,tn=null,xa(e,n,s),tn=o,ti=u,tn!==null)if(ti)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(s.stateNode)}catch(h){He(s,n,h)}else try{tn.removeChild(s.stateNode)}catch(h){He(s,n,h)}break;case 18:tn!==null&&(ti?(e=tn,og(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),Or(e)):og(tn,s.stateNode));break;case 4:o=tn,u=ti,tn=s.stateNode.containerInfo,ti=!0,xa(e,n,s),tn=o,ti=u;break;case 0:case 11:case 14:case 15:Za(2,s,n),_n||Za(4,s,n),xa(e,n,s);break;case 1:_n||(ji(s,n),o=s.stateNode,typeof o.componentWillUnmount=="function"&&l0(s,n,o)),xa(e,n,s);break;case 21:xa(e,n,s);break;case 22:_n=(o=_n)||s.memoizedState!==null,xa(e,n,s),_n=o;break;default:xa(e,n,s)}}function _0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Or(e)}catch(s){He(n,n.return,s)}}}function g0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Or(e)}catch(s){He(n,n.return,s)}}function Cy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new h0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new h0),n;default:throw Error(r(435,e.tag))}}function _c(e,n){var s=Cy(e);n.forEach(function(o){if(!s.has(o)){s.add(o);var u=Fy.bind(null,e,o);o.then(u,u)}})}function ei(e,n){var s=n.deletions;if(s!==null)for(var o=0;o<s.length;o++){var u=s[o],h=e,S=n,R=S;t:for(;R!==null;){switch(R.tag){case 27:if(ns(R.type)){tn=R.stateNode,ti=!1;break t}break;case 5:tn=R.stateNode,ti=!1;break t;case 3:case 4:tn=R.stateNode.containerInfo,ti=!0;break t}R=R.return}if(tn===null)throw Error(r(160));m0(h,S,u),tn=null,ti=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)v0(n,e),n=n.sibling}var Fi=null;function v0(e,n){var s=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ei(n,e),ni(e),o&4&&(Za(3,e,e.return),Go(3,e),Za(5,e,e.return));break;case 1:ei(n,e),ni(e),o&512&&(_n||s===null||ji(s,s.return)),o&64&&va&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?o:s.concat(o))));break;case 26:var u=Fi;if(ei(n,e),ni(e),o&512&&(_n||s===null||ji(s,s.return)),o&4){var h=s!==null?s.memoizedState:null;if(o=e.memoizedState,s===null)if(o===null)if(e.stateNode===null){t:{o=e.type,s=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":h=u.getElementsByTagName("title")[0],(!h||h[xs]||h[hn]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(o),u.head.insertBefore(h,u.querySelector("head > title"))),Pn(h,o,s),h[hn]=e,C(h),o=h;break t;case"link":var S=vg("link","href",u).get(o+(s.href||""));if(S){for(var R=0;R<S.length;R++)if(h=S[R],h.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&h.getAttribute("rel")===(s.rel==null?null:s.rel)&&h.getAttribute("title")===(s.title==null?null:s.title)&&h.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){S.splice(R,1);break e}}h=u.createElement(o),Pn(h,o,s),u.head.appendChild(h);break;case"meta":if(S=vg("meta","content",u).get(o+(s.content||""))){for(R=0;R<S.length;R++)if(h=S[R],h.getAttribute("content")===(s.content==null?null:""+s.content)&&h.getAttribute("name")===(s.name==null?null:s.name)&&h.getAttribute("property")===(s.property==null?null:s.property)&&h.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&h.getAttribute("charset")===(s.charSet==null?null:s.charSet)){S.splice(R,1);break e}}h=u.createElement(o),Pn(h,o,s),u.head.appendChild(h);break;default:throw Error(r(468,o))}h[hn]=e,C(h),o=h}e.stateNode=o}else xg(u,e.type,e.stateNode);else e.stateNode=gg(u,o,e.memoizedProps);else h!==o?(h===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):h.count--,o===null?xg(u,e.type,e.stateNode):gg(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&rh(e,e.memoizedProps,s.memoizedProps)}break;case 27:ei(n,e),ni(e),o&512&&(_n||s===null||ji(s,s.return)),s!==null&&o&4&&rh(e,e.memoizedProps,s.memoizedProps);break;case 5:if(ei(n,e),ni(e),o&512&&(_n||s===null||ji(s,s.return)),e.flags&32){u=e.stateNode;try{xn(u,"")}catch(kt){He(e,e.return,kt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,rh(e,u,s!==null?s.memoizedProps:u)),o&1024&&(ch=!0);break;case 6:if(ei(n,e),ni(e),o&4){if(e.stateNode===null)throw Error(r(162));o=e.memoizedProps,s=e.stateNode;try{s.nodeValue=o}catch(kt){He(e,e.return,kt)}}break;case 3:if(Uc=null,u=Fi,Fi=Dc(n.containerInfo),ei(n,e),Fi=u,ni(e),o&4&&s!==null&&s.memoizedState.isDehydrated)try{Or(n.containerInfo)}catch(kt){He(e,e.return,kt)}ch&&(ch=!1,x0(e));break;case 4:o=Fi,Fi=Dc(e.stateNode.containerInfo),ei(n,e),ni(e),Fi=o;break;case 12:ei(n,e),ni(e);break;case 31:ei(n,e),ni(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_c(e,o)));break;case 13:ei(n,e),ni(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(vc=T()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_c(e,o)));break;case 22:u=e.memoizedState!==null;var H=s!==null&&s.memoizedState!==null,nt=va,pt=_n;if(va=nt||u,_n=pt||H,ei(n,e),_n=pt,va=nt,ni(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(s===null||H||va||_n||Is(e)),s=null,n=e;;){if(n.tag===5||n.tag===26){if(s===null){H=s=n;try{if(h=H.stateNode,u)S=h.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{R=H.stateNode;var vt=H.memoizedProps.style,st=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;R.style.display=st==null||typeof st=="boolean"?"":(""+st).trim()}}catch(kt){He(H,H.return,kt)}}}else if(n.tag===6){if(s===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(kt){He(H,H.return,kt)}}}else if(n.tag===18){if(s===null){H=n;try{var ut=H.stateNode;u?lg(ut,!0):lg(H.stateNode,!1)}catch(kt){He(H,H.return,kt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;s===n&&(s=null),n=n.return}s===n&&(s=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(s=o.retryQueue,s!==null&&(o.retryQueue=null,_c(e,s))));break;case 19:ei(n,e),ni(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,_c(e,o)));break;case 30:break;case 21:break;default:ei(n,e),ni(e)}}function ni(e){var n=e.flags;if(n&2){try{for(var s,o=e.return;o!==null;){if(u0(o)){s=o;break}o=o.return}if(s==null)throw Error(r(160));switch(s.tag){case 27:var u=s.stateNode,h=oh(e);mc(e,h,u);break;case 5:var S=s.stateNode;s.flags&32&&(xn(S,""),s.flags&=-33);var R=oh(e);mc(e,R,S);break;case 3:case 4:var H=s.stateNode.containerInfo,nt=oh(e);lh(e,nt,H);break;default:throw Error(r(161))}}catch(pt){He(e,e.return,pt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function x0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;x0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)d0(e,n.alternate,n),n=n.sibling}function Is(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Za(4,n,n.return),Is(n);break;case 1:ji(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&l0(n,n.return,s),Is(n);break;case 27:Qo(n.stateNode);case 26:case 5:ji(n,n.return),Is(n);break;case 22:n.memoizedState===null&&Is(n);break;case 30:Is(n);break;default:Is(n)}e=e.sibling}}function Sa(e,n,s){for(s=s&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,h=n,S=h.flags;switch(h.tag){case 0:case 11:case 15:Sa(u,h,s),Go(4,h);break;case 1:if(Sa(u,h,s),o=h,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(nt){He(o,o.return,nt)}if(o=h,u=o.updateQueue,u!==null){var R=o.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)Km(H[u],R)}catch(nt){He(o,o.return,nt)}}s&&S&64&&o0(h),Vo(h,h.return);break;case 27:f0(h);case 26:case 5:Sa(u,h,s),s&&o===null&&S&4&&c0(h),Vo(h,h.return);break;case 12:Sa(u,h,s);break;case 31:Sa(u,h,s),s&&S&4&&_0(u,h);break;case 13:Sa(u,h,s),s&&S&4&&g0(u,h);break;case 22:h.memoizedState===null&&Sa(u,h,s),Vo(h,h.return);break;case 30:break;default:Sa(u,h,s)}n=n.sibling}}function uh(e,n){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&Co(s))}function fh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Co(e))}function Bi(e,n,s,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)E0(e,n,s,o),n=n.sibling}function E0(e,n,s,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Bi(e,n,s,o),u&2048&&Go(9,n);break;case 1:Bi(e,n,s,o);break;case 3:Bi(e,n,s,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Co(e)));break;case 12:if(u&2048){Bi(e,n,s,o),e=n.stateNode;try{var h=n.memoizedProps,S=h.id,R=h.onPostCommit;typeof R=="function"&&R(S,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){He(n,n.return,H)}}else Bi(e,n,s,o);break;case 31:Bi(e,n,s,o);break;case 13:Bi(e,n,s,o);break;case 23:break;case 22:h=n.stateNode,S=n.alternate,n.memoizedState!==null?h._visibility&2?Bi(e,n,s,o):ko(e,n):h._visibility&2?Bi(e,n,s,o):(h._visibility|=2,Mr(e,n,s,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&uh(S,n);break;case 24:Bi(e,n,s,o),u&2048&&fh(n.alternate,n);break;default:Bi(e,n,s,o)}}function Mr(e,n,s,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,S=n,R=s,H=o,nt=S.flags;switch(S.tag){case 0:case 11:case 15:Mr(h,S,R,H,u),Go(8,S);break;case 23:break;case 22:var pt=S.stateNode;S.memoizedState!==null?pt._visibility&2?Mr(h,S,R,H,u):ko(h,S):(pt._visibility|=2,Mr(h,S,R,H,u)),u&&nt&2048&&uh(S.alternate,S);break;case 24:Mr(h,S,R,H,u),u&&nt&2048&&fh(S.alternate,S);break;default:Mr(h,S,R,H,u)}n=n.sibling}}function ko(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var s=e,o=n,u=o.flags;switch(o.tag){case 22:ko(s,o),u&2048&&uh(o.alternate,o);break;case 24:ko(s,o),u&2048&&fh(o.alternate,o);break;default:ko(s,o)}n=n.sibling}}var Xo=8192;function Tr(e,n,s){if(e.subtreeFlags&Xo)for(e=e.child;e!==null;)S0(e,n,s),e=e.sibling}function S0(e,n,s){switch(e.tag){case 26:Tr(e,n,s),e.flags&Xo&&e.memoizedState!==null&&pM(s,Fi,e.memoizedState,e.memoizedProps);break;case 5:Tr(e,n,s);break;case 3:case 4:var o=Fi;Fi=Dc(e.stateNode.containerInfo),Tr(e,n,s),Fi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Xo,Xo=16777216,Tr(e,n,s),Xo=o):Tr(e,n,s));break;default:Tr(e,n,s)}}function y0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Yo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Tn=o,T0(o,e)}y0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)M0(e),e=e.sibling}function M0(e){switch(e.tag){case 0:case 11:case 15:Yo(e),e.flags&2048&&Za(9,e,e.return);break;case 3:Yo(e);break;case 12:Yo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,gc(e)):Yo(e);break;default:Yo(e)}}function gc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];Tn=o,T0(o,e)}y0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Za(8,n,n.return),gc(n);break;case 22:s=n.stateNode,s._visibility&2&&(s._visibility&=-3,gc(n));break;default:gc(n)}e=e.sibling}}function T0(e,n){for(;Tn!==null;){var s=Tn;switch(s.tag){case 0:case 11:case 15:Za(8,s,n);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var o=s.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Co(s.memoizedState.cache)}if(o=s.child,o!==null)o.return=s,Tn=o;else t:for(s=e;Tn!==null;){o=Tn;var u=o.sibling,h=o.return;if(p0(o),o===s){Tn=null;break t}if(u!==null){u.return=h,Tn=u;break t}Tn=h}}}var wy={getCacheForType:function(e){var n=On(dn),s=n.data.get(e);return s===void 0&&(s=e(),n.data.set(e,s)),s},cacheSignal:function(){return On(dn).controller.signal}},Dy=typeof WeakMap=="function"?WeakMap:Map,Le=0,We=null,_e=null,Ee=0,ze=0,hi=null,Ka=!1,br=!1,hh=!1,ya=0,ln=0,Qa=0,Ps=0,dh=0,di=0,Ar=0,Wo=null,ii=null,ph=!1,vc=0,b0=0,xc=1/0,Ec=null,Ja=null,En=0,$a=null,Rr=null,Ma=0,mh=0,_h=null,A0=null,qo=0,gh=null;function pi(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:B.T!==null?Mh():po()}function R0(){if(di===0)if((Ee&536870912)===0||ye){var e=bt;bt<<=1,(bt&3932160)===0&&(bt=262144),di=e}else di=536870912;return e=ui.current,e!==null&&(e.flags|=32),di}function ai(e,n,s){(e===We&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Cr(e,0),ts(e,Ee,di,!1)),Gn(e,s),((Le&2)===0||e!==We)&&(e===We&&((Le&2)===0&&(Ps|=s),ln===4&&ts(e,Ee,di,!1)),Zi(e))}function C0(e,n,s){if((Le&6)!==0)throw Error(r(327));var o=!s&&(n&127)===0&&(n&e.expiredLanes)===0||At(e,n),u=o?Ly(e,n):xh(e,n,!0),h=o;do{if(u===0){br&&!o&&ts(e,n,0,!1);break}else{if(s=e.current.alternate,h&&!Ny(s)){u=xh(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var R=e;u=Wo;var H=R.current.memoizedState.isDehydrated;if(H&&(Cr(R,S).flags|=256),S=xh(R,S,!1),S!==2){if(hh&&!H){R.errorRecoveryDisabledLanes|=h,Ps|=h,u=4;break t}h=ii,ii=u,h!==null&&(ii===null?ii=h:ii.push.apply(ii,h))}u=S}if(h=!1,u!==2)continue}}if(u===1){Cr(e,0),ts(e,n,0,!0);break}t:{switch(o=e,h=u,h){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:ts(o,n,di,!Ka);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=vc+300-T(),10<u)){if(ts(o,n,di,!Ka),xt(o,0,!0)!==0)break t;Ma=n,o.timeoutHandle=sg(w0.bind(null,o,s,ii,Ec,ph,n,di,Ps,Ar,Ka,h,"Throttled",-0,0),u);break t}w0(o,s,ii,Ec,ph,n,di,Ps,Ar,Ka,h,null,-0,0)}}break}while(!0);Zi(e)}function w0(e,n,s,o,u,h,S,R,H,nt,pt,vt,st,ut){if(e.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:la},S0(n,h,vt);var kt=(h&62914560)===h?vc-T():(h&4194048)===h?b0-T():0;if(kt=mM(vt,kt),kt!==null){Ma=h,e.cancelPendingCommit=kt(F0.bind(null,e,n,h,s,o,u,S,R,H,pt,vt,null,st,ut)),ts(e,h,S,!nt);return}}F0(e,n,h,s,o,u,S,R,H)}function Ny(e){for(var n=e;;){var s=n.tag;if((s===0||s===11||s===15)&&n.flags&16384&&(s=n.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var o=0;o<s.length;o++){var u=s[o],h=u.getSnapshot;u=u.value;try{if(!li(h(),u))return!1}catch{return!1}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ts(e,n,s,o){n&=~dh,n&=~Ps,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var h=31-Pt(u),S=1<<h;o[h]=-1,u&=~S}s!==0&&Ul(e,s,n)}function Sc(){return(Le&6)===0?(jo(0),!1):!0}function vh(){if(_e!==null){if(ze===0)var e=_e.return;else e=_e,ha=Rs=null,Of(e),vr=null,Do=0,e=_e;for(;e!==null;)r0(e.alternate,e),e=e.return;_e=null}}function Cr(e,n){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,Qy(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),Ma=0,vh(),We=e,_e=s=ua(e.current,null),Ee=n,ze=0,hi=null,Ka=!1,br=At(e,n),hh=!1,Ar=di=dh=Ps=Qa=ln=0,ii=Wo=null,ph=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-Pt(o),h=1<<u;n|=e[u],o&=~h}return ya=n,Vl(),s}function D0(e,n){ce=null,B.H=Bo,n===gr||n===Kl?(n=Wm(),ze=3):n===yf?(n=Wm(),ze=4):ze=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,_e===null&&(ln=1,uc(e,Ei(n,e.current)))}function N0(){var e=ui.current;return e===null?!0:(Ee&4194048)===Ee?Ti===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?e===Ti:!1}function U0(){var e=B.H;return B.H=Bo,e===null?Bo:e}function L0(){var e=B.A;return B.A=wy,e}function yc(){ln=4,Ka||(Ee&4194048)!==Ee&&ui.current!==null||(br=!0),(Qa&134217727)===0&&(Ps&134217727)===0||We===null||ts(We,Ee,di,!1)}function xh(e,n,s){var o=Le;Le|=2;var u=U0(),h=L0();(We!==e||Ee!==n)&&(Ec=null,Cr(e,n)),n=!1;var S=ln;t:do try{if(ze!==0&&_e!==null){var R=_e,H=hi;switch(ze){case 8:vh(),S=6;break t;case 3:case 2:case 9:case 6:ui.current===null&&(n=!0);var nt=ze;if(ze=0,hi=null,wr(e,R,H,nt),s&&br){S=0;break t}break;default:nt=ze,ze=0,hi=null,wr(e,R,H,nt)}}Uy(),S=ln;break}catch(pt){D0(e,pt)}while(!0);return n&&e.shellSuspendCounter++,ha=Rs=null,Le=o,B.H=u,B.A=h,_e===null&&(We=null,Ee=0,Vl()),S}function Uy(){for(;_e!==null;)O0(_e)}function Ly(e,n){var s=Le;Le|=2;var o=U0(),u=L0();We!==e||Ee!==n?(Ec=null,xc=T()+500,Cr(e,n)):br=At(e,n);t:do try{if(ze!==0&&_e!==null){n=_e;var h=hi;e:switch(ze){case 1:ze=0,hi=null,wr(e,n,h,1);break;case 2:case 9:if(Xm(h)){ze=0,hi=null,I0(n);break}n=function(){ze!==2&&ze!==9||We!==e||(ze=7),Zi(e)},h.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Xm(h)?(ze=0,hi=null,I0(n)):(ze=0,hi=null,wr(e,n,h,7));break;case 5:var S=null;switch(_e.tag){case 26:S=_e.memoizedState;case 5:case 27:var R=_e;if(S?Eg(S):R.stateNode.complete){ze=0,hi=null;var H=R.sibling;if(H!==null)_e=H;else{var nt=R.return;nt!==null?(_e=nt,Mc(nt)):_e=null}break e}}ze=0,hi=null,wr(e,n,h,5);break;case 6:ze=0,hi=null,wr(e,n,h,6);break;case 8:vh(),ln=6;break t;default:throw Error(r(462))}}Oy();break}catch(pt){D0(e,pt)}while(!0);return ha=Rs=null,B.H=o,B.A=u,Le=s,_e!==null?0:(We=null,Ee=0,Vl(),ln)}function Oy(){for(;_e!==null&&!jt();)O0(_e)}function O0(e){var n=a0(e.alternate,e,ya);e.memoizedProps=e.pendingProps,n===null?Mc(e):_e=n}function I0(e){var n=e,s=n.alternate;switch(n.tag){case 15:case 0:n=J_(s,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=J_(s,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Of(n);default:r0(s,n),n=_e=Lm(n,ya),n=a0(s,n,ya)}e.memoizedProps=e.pendingProps,n===null?Mc(e):_e=n}function wr(e,n,s,o){ha=Rs=null,Of(n),vr=null,Do=0;var u=n.return;try{if(yy(e,u,n,s,Ee)){ln=1,uc(e,Ei(s,e.current)),_e=null;return}}catch(h){if(u!==null)throw _e=u,h;ln=1,uc(e,Ei(s,e.current)),_e=null;return}n.flags&32768?(ye||o===1?e=!0:br||(Ee&536870912)!==0?e=!1:(Ka=e=!0,(o===2||o===9||o===3||o===6)&&(o=ui.current,o!==null&&o.tag===13&&(o.flags|=16384))),P0(n,e)):Mc(n)}function Mc(e){var n=e;do{if((n.flags&32768)!==0){P0(n,Ka);return}e=n.return;var s=by(n.alternate,n,ya);if(s!==null){_e=s;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=e}while(n!==null);ln===0&&(ln=5)}function P0(e,n){do{var s=Ay(e.alternate,e);if(s!==null){s.flags&=32767,_e=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!n&&(e=e.sibling,e!==null)){_e=e;return}_e=e=s}while(e!==null);ln=6,_e=null}function F0(e,n,s,o,u,h,S,R,H){e.cancelPendingCommit=null;do Tc();while(En!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(h=n.lanes|n.childLanes,h|=of,Li(e,s,h,S,R,H),e===We&&(_e=We=null,Ee=0),Rr=n,$a=e,Ma=s,mh=h,_h=u,A0=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,By(ht,function(){return V0(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=B.T,B.T=null,u=z.p,z.p=2,S=Le,Le|=4;try{Ry(e,n,s)}finally{Le=S,z.p=u,B.T=o}}En=1,B0(),z0(),H0()}}function B0(){if(En===1){En=0;var e=$a,n=Rr,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var o=z.p;z.p=2;var u=Le;Le|=4;try{v0(n,e);var h=Nh,S=Tm(e.containerInfo),R=h.focusedElem,H=h.selectionRange;if(S!==R&&R&&R.ownerDocument&&Mm(R.ownerDocument.documentElement,R)){if(H!==null&&ef(R)){var nt=H.start,pt=H.end;if(pt===void 0&&(pt=nt),"selectionStart"in R)R.selectionStart=nt,R.selectionEnd=Math.min(pt,R.value.length);else{var vt=R.ownerDocument||document,st=vt&&vt.defaultView||window;if(st.getSelection){var ut=st.getSelection(),kt=R.textContent.length,ee=Math.min(H.start,kt),Xe=H.end===void 0?ee:Math.min(H.end,kt);!ut.extend&&ee>Xe&&(S=Xe,Xe=ee,ee=S);var K=ym(R,ee),Y=ym(R,Xe);if(K&&Y&&(ut.rangeCount!==1||ut.anchorNode!==K.node||ut.anchorOffset!==K.offset||ut.focusNode!==Y.node||ut.focusOffset!==Y.offset)){var et=vt.createRange();et.setStart(K.node,K.offset),ut.removeAllRanges(),ee>Xe?(ut.addRange(et),ut.extend(Y.node,Y.offset)):(et.setEnd(Y.node,Y.offset),ut.addRange(et))}}}}for(vt=[],ut=R;ut=ut.parentNode;)ut.nodeType===1&&vt.push({element:ut,left:ut.scrollLeft,top:ut.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<vt.length;R++){var gt=vt[R];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Pc=!!Dh,Nh=Dh=null}finally{Le=u,z.p=o,B.T=s}}e.current=n,En=2}}function z0(){if(En===2){En=0;var e=$a,n=Rr,s=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var o=z.p;z.p=2;var u=Le;Le|=4;try{d0(e,n.alternate,n)}finally{Le=u,z.p=o,B.T=s}}En=3}}function H0(){if(En===4||En===3){En=0,P();var e=$a,n=Rr,s=Ma,o=A0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?En=5:(En=0,Rr=$a=null,G0(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ja=null),tr(s),n=n.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(Mt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=B.T,u=z.p,z.p=2,B.T=null;try{for(var h=e.onRecoverableError,S=0;S<o.length;S++){var R=o[S];h(R.value,{componentStack:R.stack})}}finally{B.T=n,z.p=u}}(Ma&3)!==0&&Tc(),Zi(e),u=e.pendingLanes,(s&261930)!==0&&(u&42)!==0?e===gh?qo++:(qo=0,gh=e):qo=0,jo(0)}}function G0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Co(n)))}function Tc(){return B0(),z0(),H0(),V0()}function V0(){if(En!==5)return!1;var e=$a,n=mh;mh=0;var s=tr(Ma),o=B.T,u=z.p;try{z.p=32>s?32:s,B.T=null,s=_h,_h=null;var h=$a,S=Ma;if(En=0,Rr=$a=null,Ma=0,(Le&6)!==0)throw Error(r(331));var R=Le;if(Le|=4,M0(h.current),E0(h,h.current,S,s),Le=R,jo(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(Mt,h)}catch{}return!0}finally{z.p=u,B.T=o,G0(e,n)}}function k0(e,n,s){n=Ei(s,n),n=Zf(e.stateNode,n,2),e=Wa(e,n,2),e!==null&&(Gn(e,2),Zi(e))}function He(e,n,s){if(e.tag===3)k0(e,e,s);else for(;n!==null;){if(n.tag===3){k0(n,e,s);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ja===null||!Ja.has(o))){e=Ei(s,e),s=X_(2),o=Wa(n,s,2),o!==null&&(Y_(s,o,n,e),Gn(o,2),Zi(o));break}}n=n.return}}function Eh(e,n,s){var o=e.pingCache;if(o===null){o=e.pingCache=new Dy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(s)||(hh=!0,u.add(s),e=Iy.bind(null,e,n,s),n.then(e,e))}function Iy(e,n,s){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,We===e&&(Ee&s)===s&&(ln===4||ln===3&&(Ee&62914560)===Ee&&300>T()-vc?(Le&2)===0&&Cr(e,0):dh|=s,Ar===Ee&&(Ar=0)),Zi(e)}function X0(e,n){n===0&&(n=Fe()),e=Ts(e,n),e!==null&&(Gn(e,n),Zi(e))}function Py(e){var n=e.memoizedState,s=0;n!==null&&(s=n.retryLane),X0(e,s)}function Fy(e,n){var s=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(s=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),X0(e,s)}function By(e,n){return Me(e,n)}var bc=null,Dr=null,Sh=!1,Ac=!1,yh=!1,es=0;function Zi(e){e!==Dr&&e.next===null&&(Dr===null?bc=Dr=e:Dr=Dr.next=e),Ac=!0,Sh||(Sh=!0,Hy())}function jo(e,n){if(!yh&&Ac){yh=!0;do for(var s=!1,o=bc;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var h=0;else{var S=o.suspendedLanes,R=o.pingedLanes;h=(1<<31-Pt(42|e)+1)-1,h&=u&~(S&~R),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(s=!0,j0(o,h))}else h=Ee,h=xt(o,o===We?h:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(h&3)===0||At(o,h)||(s=!0,j0(o,h));o=o.next}while(s);yh=!1}}function zy(){Y0()}function Y0(){Ac=Sh=!1;var e=0;es!==0&&Ky()&&(e=es);for(var n=T(),s=null,o=bc;o!==null;){var u=o.next,h=W0(o,n);h===0?(o.next=null,s===null?bc=u:s.next=u,u===null&&(Dr=s)):(s=o,(e!==0||(h&3)!==0)&&(Ac=!0)),o=u}En!==0&&En!==5||jo(e),es!==0&&(es=0)}function W0(e,n){for(var s=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var S=31-Pt(h),R=1<<S,H=u[S];H===-1?((R&s)===0||(R&o)!==0)&&(u[S]=ae(R,n)):H<=n&&(e.expiredLanes|=R),h&=~R}if(n=We,s=Ee,s=xt(e,e===n?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,s===0||e===n&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Ie(o),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||At(e,s)){if(n=s&-s,n===e.callbackPriority)return n;switch(o!==null&&Ie(o),tr(s)){case 2:case 8:s=Et;break;case 32:s=ht;break;case 268435456:s=wt;break;default:s=ht}return o=q0.bind(null,e),s=Me(s,o),e.callbackPriority=n,e.callbackNode=s,n}return o!==null&&o!==null&&Ie(o),e.callbackPriority=2,e.callbackNode=null,2}function q0(e,n){if(En!==0&&En!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(Tc()&&e.callbackNode!==s)return null;var o=Ee;return o=xt(e,e===We?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(C0(e,o,n),W0(e,T()),e.callbackNode!=null&&e.callbackNode===s?q0.bind(null,e):null)}function j0(e,n){if(Tc())return null;C0(e,n,!0)}function Hy(){Jy(function(){(Le&6)!==0?Me(_t,zy):Y0()})}function Mh(){if(es===0){var e=mr;e===0&&(e=Ut,Ut<<=1,(Ut&261888)===0&&(Ut=256)),es=e}return es}function Z0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ol(""+e)}function K0(e,n){var s=n.ownerDocument.createElement("input");return s.name=n.name,s.value=n.value,e.id&&s.setAttribute("form",e.id),n.parentNode.insertBefore(s,n),e=new FormData(e),s.parentNode.removeChild(s),e}function Gy(e,n,s,o,u){if(n==="submit"&&s&&s.stateNode===u){var h=Z0((u[Rn]||null).action),S=o.submitter;S&&(n=(n=S[Rn]||null)?Z0(n.formAction):S.getAttribute("formAction"),n!==null&&(h=n,S=null));var R=new Bl("action","action",null,o,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(es!==0){var H=S?K0(u,S):new FormData(u);kf(s,{pending:!0,data:H,method:u.method,action:h},null,H)}}else typeof h=="function"&&(R.preventDefault(),H=S?K0(u,S):new FormData(u),kf(s,{pending:!0,data:H,method:u.method,action:h},h,H))},currentTarget:u}]})}}for(var Th=0;Th<rf.length;Th++){var bh=rf[Th],Vy=bh.toLowerCase(),ky=bh[0].toUpperCase()+bh.slice(1);Pi(Vy,"on"+ky)}Pi(Rm,"onAnimationEnd"),Pi(Cm,"onAnimationIteration"),Pi(wm,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(sy,"onTransitionRun"),Pi(ry,"onTransitionStart"),Pi(oy,"onTransitionCancel"),Pi(Dm,"onTransitionEnd"),Q("onMouseEnter",["mouseout","mouseover"]),Q("onMouseLeave",["mouseout","mouseover"]),Q("onPointerEnter",["pointerout","pointerover"]),Q("onPointerLeave",["pointerout","pointerover"]),at("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),at("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),at("onBeforeInput",["compositionend","keypress","textInput","paste"]),at("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),at("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),at("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function Q0(e,n){n=(n&4)!==0;for(var s=0;s<e.length;s++){var o=e[s],u=o.event;o=o.listeners;t:{var h=void 0;if(n)for(var S=o.length-1;0<=S;S--){var R=o[S],H=R.instance,nt=R.currentTarget;if(R=R.listener,H!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=nt;try{h(u)}catch(pt){Gl(pt)}u.currentTarget=null,h=H}else for(S=0;S<o.length;S++){if(R=o[S],H=R.instance,nt=R.currentTarget,R=R.listener,H!==h&&u.isPropagationStopped())break t;h=R,u.currentTarget=nt;try{h(u)}catch(pt){Gl(pt)}u.currentTarget=null,h=H}}}}function ge(e,n){var s=n[er];s===void 0&&(s=n[er]=new Set);var o=e+"__bubble";s.has(o)||(J0(n,e,2,!1),s.add(o))}function Ah(e,n,s){var o=0;n&&(o|=4),J0(s,e,o,n)}var Rc="_reactListening"+Math.random().toString(36).slice(2);function Rh(e){if(!e[Rc]){e[Rc]=!0,j.forEach(function(s){s!=="selectionchange"&&(Xy.has(s)||Ah(s,!1,e),Ah(s,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Rc]||(n[Rc]=!0,Ah("selectionchange",!1,n))}}function J0(e,n,s,o){switch(Rg(n)){case 2:var u=vM;break;case 8:u=xM;break;default:u=Vh}s=u.bind(null,n,s,e),u=void 0,!Wu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,s,{capture:!0,passive:u}):e.addEventListener(n,s,!0):u!==void 0?e.addEventListener(n,s,{passive:u}):e.addEventListener(n,s,!1)}function Ch(e,n,s,o,u){var h=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var R=o.stateNode.containerInfo;if(R===u)break;if(S===4)for(S=o.return;S!==null;){var H=S.tag;if((H===3||H===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;R!==null;){if(S=Pa(R),S===null)return;if(H=S.tag,H===5||H===6||H===26||H===27){o=h=S;continue t}R=R.parentNode}}o=o.return}im(function(){var nt=h,pt=Xu(s),vt=[];t:{var st=Nm.get(e);if(st!==void 0){var ut=Bl,kt=e;switch(e){case"keypress":if(Pl(s)===0)break t;case"keydown":case"keyup":ut=FS;break;case"focusin":kt="focus",ut=Ku;break;case"focusout":kt="blur",ut=Ku;break;case"beforeblur":case"afterblur":ut=Ku;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ut=rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ut=bS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ut=HS;break;case Rm:case Cm:case wm:ut=CS;break;case Dm:ut=VS;break;case"scroll":case"scrollend":ut=MS;break;case"wheel":ut=XS;break;case"copy":case"cut":case"paste":ut=DS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ut=lm;break;case"toggle":case"beforetoggle":ut=WS}var ee=(n&4)!==0,Xe=!ee&&(e==="scroll"||e==="scrollend"),K=ee?st!==null?st+"Capture":null:st;ee=[];for(var Y=nt,et;Y!==null;){var gt=Y;if(et=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||et===null||K===null||(gt=go(Y,K),gt!=null&&ee.push(Ko(Y,gt,et))),Xe)break;Y=Y.return}0<ee.length&&(st=new ut(st,kt,null,s,pt),vt.push({event:st,listeners:ee}))}}if((n&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",ut=e==="mouseout"||e==="pointerout",st&&s!==ku&&(kt=s.relatedTarget||s.fromElement)&&(Pa(kt)||kt[Oi]))break t;if((ut||st)&&(st=pt.window===pt?pt:(st=pt.ownerDocument)?st.defaultView||st.parentWindow:window,ut?(kt=s.relatedTarget||s.toElement,ut=nt,kt=kt?Pa(kt):null,kt!==null&&(Xe=c(kt),ee=kt.tag,kt!==Xe||ee!==5&&ee!==27&&ee!==6)&&(kt=null)):(ut=null,kt=nt),ut!==kt)){if(ee=rm,gt="onMouseLeave",K="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(ee=lm,gt="onPointerLeave",K="onPointerEnter",Y="pointer"),Xe=ut==null?st:Es(ut),et=kt==null?st:Es(kt),st=new ee(gt,Y+"leave",ut,s,pt),st.target=Xe,st.relatedTarget=et,gt=null,Pa(pt)===nt&&(ee=new ee(K,Y+"enter",kt,s,pt),ee.target=et,ee.relatedTarget=Xe,gt=ee),Xe=gt,ut&&kt)e:{for(ee=Yy,K=ut,Y=kt,et=0,gt=K;gt;gt=ee(gt))et++;gt=0;for(var Jt=Y;Jt;Jt=ee(Jt))gt++;for(;0<et-gt;)K=ee(K),et--;for(;0<gt-et;)Y=ee(Y),gt--;for(;et--;){if(K===Y||Y!==null&&K===Y.alternate){ee=K;break e}K=ee(K),Y=ee(Y)}ee=null}else ee=null;ut!==null&&$0(vt,st,ut,ee,!1),kt!==null&&Xe!==null&&$0(vt,Xe,kt,ee,!0)}}t:{if(st=nt?Es(nt):window,ut=st.nodeName&&st.nodeName.toLowerCase(),ut==="select"||ut==="input"&&st.type==="file")var Re=_m;else if(pm(st))if(gm)Re=ny;else{Re=ty;var Zt=$S}else ut=st.nodeName,!ut||ut.toLowerCase()!=="input"||st.type!=="checkbox"&&st.type!=="radio"?nt&&Ii(nt.elementType)&&(Re=_m):Re=ey;if(Re&&(Re=Re(e,nt))){mm(vt,Re,s,pt);break t}Zt&&Zt(e,st,nt),e==="focusout"&&nt&&st.type==="number"&&nt.memoizedProps.value!=null&&wn(st,"number",st.value)}switch(Zt=nt?Es(nt):window,e){case"focusin":(pm(Zt)||Zt.contentEditable==="true")&&(or=Zt,nf=nt,bo=null);break;case"focusout":bo=nf=or=null;break;case"mousedown":af=!0;break;case"contextmenu":case"mouseup":case"dragend":af=!1,bm(vt,s,pt);break;case"selectionchange":if(ay)break;case"keydown":case"keyup":bm(vt,s,pt)}var fe;if(Ju)t:{switch(e){case"compositionstart":var Se="onCompositionStart";break t;case"compositionend":Se="onCompositionEnd";break t;case"compositionupdate":Se="onCompositionUpdate";break t}Se=void 0}else rr?hm(e,s)&&(Se="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(Se="onCompositionStart");Se&&(cm&&s.locale!=="ko"&&(rr||Se!=="onCompositionStart"?Se==="onCompositionEnd"&&rr&&(fe=am()):(za=pt,qu="value"in za?za.value:za.textContent,rr=!0)),Zt=Cc(nt,Se),0<Zt.length&&(Se=new om(Se,e,null,s,pt),vt.push({event:Se,listeners:Zt}),fe?Se.data=fe:(fe=dm(s),fe!==null&&(Se.data=fe)))),(fe=jS?ZS(e,s):KS(e,s))&&(Se=Cc(nt,"onBeforeInput"),0<Se.length&&(Zt=new om("onBeforeInput","beforeinput",null,s,pt),vt.push({event:Zt,listeners:Se}),Zt.data=fe)),Gy(vt,e,nt,s,pt)}Q0(vt,n)})}function Ko(e,n,s){return{instance:e,listener:n,currentTarget:s}}function Cc(e,n){for(var s=n+"Capture",o=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=go(e,s),u!=null&&o.unshift(Ko(e,u,h)),u=go(e,n),u!=null&&o.push(Ko(e,u,h))),e.tag===3)return o;e=e.return}return[]}function Yy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function $0(e,n,s,o,u){for(var h=n._reactName,S=[];s!==null&&s!==o;){var R=s,H=R.alternate,nt=R.stateNode;if(R=R.tag,H!==null&&H===o)break;R!==5&&R!==26&&R!==27||nt===null||(H=nt,u?(nt=go(s,h),nt!=null&&S.unshift(Ko(s,nt,H))):u||(nt=go(s,h),nt!=null&&S.push(Ko(s,nt,H)))),s=s.return}S.length!==0&&e.push({event:n,listeners:S})}var Wy=/\r\n?/g,qy=/\u0000|\uFFFD/g;function tg(e){return(typeof e=="string"?e:""+e).replace(Wy,`
`).replace(qy,"")}function eg(e,n){return n=tg(n),tg(e)===n}function ke(e,n,s,o,u,h){switch(s){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||xn(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&xn(e,""+o);break;case"className":$t(e,"class",o);break;case"tabIndex":$t(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":$t(e,s,o);break;case"style":ir(e,o,h);break;case"data":if(n!=="object"){$t(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||s!=="href")){e.removeAttribute(s);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(s);break}o=Ol(""+o),e.setAttribute(s,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(s==="formAction"?(n!=="input"&&ke(e,n,"name",u.name,u,null),ke(e,n,"formEncType",u.formEncType,u,null),ke(e,n,"formMethod",u.formMethod,u,null),ke(e,n,"formTarget",u.formTarget,u,null)):(ke(e,n,"encType",u.encType,u,null),ke(e,n,"method",u.method,u,null),ke(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(s);break}o=Ol(""+o),e.setAttribute(s,o);break;case"onClick":o!=null&&(e.onclick=la);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=s}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}s=Ol(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(s,""+o):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":o===!0?e.setAttribute(s,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(s,o):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(s,o):e.removeAttribute(s);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(s):e.setAttribute(s,o);break;case"popover":ge("beforetoggle",e),ge("toggle",e),Wt(e,"popover",o);break;case"xlinkActuate":qt(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":qt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":qt(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":qt(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":qt(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":qt(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":qt(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":qt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":qt(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Wt(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=SS.get(s)||s,Wt(e,s,o))}}function wh(e,n,s,o,u,h){switch(s){case"style":ir(e,o,h);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(s=o.__html,s!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=s}}break;case"children":typeof o=="string"?xn(e,o):(typeof o=="number"||typeof o=="bigint")&&xn(e,""+o);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"onClick":o!=null&&(e.onclick=la);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!lt.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),n=s.slice(2,u?s.length-7:void 0),h=e[Rn]||null,h=h!=null?h[s]:null,typeof h=="function"&&e.removeEventListener(n,h,u),typeof o=="function")){typeof h!="function"&&h!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(n,o,u);break t}s in e?e[s]=o:o===!0?e.setAttribute(s,""):Wt(e,s,o)}}}function Pn(e,n,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var o=!1,u=!1,h;for(h in s)if(s.hasOwnProperty(h)){var S=s[h];if(S!=null)switch(h){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(e,n,h,S,s,null)}}u&&ke(e,n,"srcSet",s.srcSet,s,null),o&&ke(e,n,"src",s.src,s,null);return;case"input":ge("invalid",e);var R=h=S=u=null,H=null,nt=null;for(o in s)if(s.hasOwnProperty(o)){var pt=s[o];if(pt!=null)switch(o){case"name":u=pt;break;case"type":S=pt;break;case"checked":H=pt;break;case"defaultChecked":nt=pt;break;case"value":h=pt;break;case"defaultValue":R=pt;break;case"children":case"dangerouslySetInnerHTML":if(pt!=null)throw Error(r(137,n));break;default:ke(e,n,o,pt,s,null)}}oa(e,h,R,H,nt,S,u,!1);return;case"select":ge("invalid",e),o=S=h=null;for(u in s)if(s.hasOwnProperty(u)&&(R=s[u],R!=null))switch(u){case"value":h=R;break;case"defaultValue":S=R;break;case"multiple":o=R;default:ke(e,n,u,R,s,null)}n=h,s=S,e.multiple=!!o,n!=null?vi(e,!!o,n,!1):s!=null&&vi(e,!!o,s,!0);return;case"textarea":ge("invalid",e),h=u=o=null;for(S in s)if(s.hasOwnProperty(S)&&(R=s[S],R!=null))switch(S){case"value":o=R;break;case"defaultValue":u=R;break;case"children":h=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:ke(e,n,S,R,s,null)}Dn(e,o,u,h);return;case"option":for(H in s)if(s.hasOwnProperty(H)&&(o=s[H],o!=null))switch(H){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:ke(e,n,H,o,s,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(o=0;o<Zo.length;o++)ge(Zo[o],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(nt in s)if(s.hasOwnProperty(nt)&&(o=s[nt],o!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(e,n,nt,o,s,null)}return;default:if(Ii(n)){for(pt in s)s.hasOwnProperty(pt)&&(o=s[pt],o!==void 0&&wh(e,n,pt,o,s,void 0));return}}for(R in s)s.hasOwnProperty(R)&&(o=s[R],o!=null&&ke(e,n,R,o,s,null))}function jy(e,n,s,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,S=null,R=null,H=null,nt=null,pt=null;for(ut in s){var vt=s[ut];if(s.hasOwnProperty(ut)&&vt!=null)switch(ut){case"checked":break;case"value":break;case"defaultValue":H=vt;default:o.hasOwnProperty(ut)||ke(e,n,ut,null,o,vt)}}for(var st in o){var ut=o[st];if(vt=s[st],o.hasOwnProperty(st)&&(ut!=null||vt!=null))switch(st){case"type":h=ut;break;case"name":u=ut;break;case"checked":nt=ut;break;case"defaultChecked":pt=ut;break;case"value":S=ut;break;case"defaultValue":R=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(r(137,n));break;default:ut!==vt&&ke(e,n,st,ut,o,vt)}}Cn(e,S,R,H,nt,pt,h,u);return;case"select":ut=S=R=st=null;for(h in s)if(H=s[h],s.hasOwnProperty(h)&&H!=null)switch(h){case"value":break;case"multiple":ut=H;default:o.hasOwnProperty(h)||ke(e,n,h,null,o,H)}for(u in o)if(h=o[u],H=s[u],o.hasOwnProperty(u)&&(h!=null||H!=null))switch(u){case"value":st=h;break;case"defaultValue":R=h;break;case"multiple":S=h;default:h!==H&&ke(e,n,u,h,o,H)}n=R,s=S,o=ut,st!=null?vi(e,!!s,st,!1):!!o!=!!s&&(n!=null?vi(e,!!s,n,!0):vi(e,!!s,s?[]:"",!1));return;case"textarea":ut=st=null;for(R in s)if(u=s[R],s.hasOwnProperty(R)&&u!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:ke(e,n,R,null,o,u)}for(S in o)if(u=o[S],h=s[S],o.hasOwnProperty(S)&&(u!=null||h!=null))switch(S){case"value":st=u;break;case"defaultValue":ut=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==h&&ke(e,n,S,u,o,h)}Be(e,st,ut);return;case"option":for(var kt in s)if(st=s[kt],s.hasOwnProperty(kt)&&st!=null&&!o.hasOwnProperty(kt))switch(kt){case"selected":e.selected=!1;break;default:ke(e,n,kt,null,o,st)}for(H in o)if(st=o[H],ut=s[H],o.hasOwnProperty(H)&&st!==ut&&(st!=null||ut!=null))switch(H){case"selected":e.selected=st&&typeof st!="function"&&typeof st!="symbol";break;default:ke(e,n,H,st,o,ut)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in s)st=s[ee],s.hasOwnProperty(ee)&&st!=null&&!o.hasOwnProperty(ee)&&ke(e,n,ee,null,o,st);for(nt in o)if(st=o[nt],ut=s[nt],o.hasOwnProperty(nt)&&st!==ut&&(st!=null||ut!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:ke(e,n,nt,st,o,ut)}return;default:if(Ii(n)){for(var Xe in s)st=s[Xe],s.hasOwnProperty(Xe)&&st!==void 0&&!o.hasOwnProperty(Xe)&&wh(e,n,Xe,void 0,o,st);for(pt in o)st=o[pt],ut=s[pt],!o.hasOwnProperty(pt)||st===ut||st===void 0&&ut===void 0||wh(e,n,pt,st,o,ut);return}}for(var K in s)st=s[K],s.hasOwnProperty(K)&&st!=null&&!o.hasOwnProperty(K)&&ke(e,n,K,null,o,st);for(vt in o)st=o[vt],ut=s[vt],!o.hasOwnProperty(vt)||st===ut||st==null&&ut==null||ke(e,n,vt,st,o,ut)}function ng(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,s=performance.getEntriesByType("resource"),o=0;o<s.length;o++){var u=s[o],h=u.transferSize,S=u.initiatorType,R=u.duration;if(h&&R&&ng(S)){for(S=0,R=u.responseEnd,o+=1;o<s.length;o++){var H=s[o],nt=H.startTime;if(nt>R)break;var pt=H.transferSize,vt=H.initiatorType;pt&&ng(vt)&&(H=H.responseEnd,S+=pt*(H<R?1:(R-nt)/(H-nt)))}if(--o,n+=8*(h+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Dh=null,Nh=null;function wc(e){return e.nodeType===9?e:e.ownerDocument}function ig(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ag(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Uh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Lh=null;function Ky(){var e=window.event;return e&&e.type==="popstate"?e===Lh?!1:(Lh=e,!0):(Lh=null,!1)}var sg=typeof setTimeout=="function"?setTimeout:void 0,Qy=typeof clearTimeout=="function"?clearTimeout:void 0,rg=typeof Promise=="function"?Promise:void 0,Jy=typeof queueMicrotask=="function"?queueMicrotask:typeof rg<"u"?function(e){return rg.resolve(null).then(e).catch($y)}:sg;function $y(e){setTimeout(function(){throw e})}function ns(e){return e==="head"}function og(e,n){var s=n,o=0;do{var u=s.nextSibling;if(e.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(o===0){e.removeChild(u),Or(n);return}o--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")o++;else if(s==="html")Qo(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,Qo(s);for(var h=s.firstChild;h;){var S=h.nextSibling,R=h.nodeName;h[xs]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&h.rel.toLowerCase()==="stylesheet"||s.removeChild(h),h=S}}else s==="body"&&Qo(e.ownerDocument.body);s=u}while(s);Or(n)}function lg(e,n){var s=e;e=0;do{var o=s.nextSibling;if(s.nodeType===1?n?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(n?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),o&&o.nodeType===8)if(s=o.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=o}while(s)}function Oh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var s=n;switch(n=n.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Oh(s),_o(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function tM(e,n,s,o){for(;e.nodeType===1;){var u=s;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[xs])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=bi(e.nextSibling),e===null)break}return null}function eM(e,n,s){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=bi(e.nextSibling),e===null))return null;return e}function cg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=bi(e.nextSibling),e===null))return null;return e}function Ih(e){return e.data==="$?"||e.data==="$~"}function Ph(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function nM(e,n){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||s.readyState!=="loading")n();else{var o=function(){n(),s.removeEventListener("DOMContentLoaded",o)};s.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function bi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Fh=null;function ug(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(n===0)return bi(e.nextSibling);n--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||n++}e=e.nextSibling}return null}function fg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(n===0)return e;n--}else s!=="/$"&&s!=="/&"||n++}e=e.previousSibling}return null}function hg(e,n,s){switch(n=wc(s),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Qo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);_o(e)}var Ai=new Map,dg=new Set;function Dc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ta=z.d;z.d={f:iM,r:aM,D:sM,C:rM,L:oM,m:lM,X:uM,S:cM,M:fM};function iM(){var e=Ta.f(),n=Sc();return e||n}function aM(e){var n=Fa(e);n!==null&&n.tag===5&&n.type==="form"?D_(n):Ta.r(e)}var Nr=typeof document>"u"?null:document;function pg(e,n,s){var o=Nr;if(o&&typeof n=="string"&&n){var u=se(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),dg.has(u)||(dg.add(u),e={rel:e,crossOrigin:s,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Pn(n,"link",e),C(n),o.head.appendChild(n)))}}function sM(e){Ta.D(e),pg("dns-prefetch",e,null)}function rM(e,n){Ta.C(e,n),pg("preconnect",e,n)}function oM(e,n,s){Ta.L(e,n,s);var o=Nr;if(o&&e&&n){var u='link[rel="preload"][as="'+se(n)+'"]';n==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+se(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+se(s.imageSizes)+'"]')):u+='[href="'+se(e)+'"]';var h=u;switch(n){case"style":h=Ur(e);break;case"script":h=Lr(e)}Ai.has(h)||(e=g({rel:"preload",href:n==="image"&&s&&s.imageSrcSet?void 0:e,as:n},s),Ai.set(h,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Jo(h))||n==="script"&&o.querySelector($o(h))||(n=o.createElement("link"),Pn(n,"link",e),C(n),o.head.appendChild(n)))}}function lM(e,n){Ta.m(e,n);var s=Nr;if(s&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+se(o)+'"][href="'+se(e)+'"]',h=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Lr(e)}if(!Ai.has(h)&&(e=g({rel:"modulepreload",href:e},n),Ai.set(h,e),s.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector($o(h)))return}o=s.createElement("link"),Pn(o,"link",e),C(o),s.head.appendChild(o)}}}function cM(e,n,s){Ta.S(e,n,s);var o=Nr;if(o&&e){var u=Ba(o).hoistableStyles,h=Ur(e);n=n||"default";var S=u.get(h);if(!S){var R={loading:0,preload:null};if(S=o.querySelector(Jo(h)))R.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":n},s),(s=Ai.get(h))&&Bh(e,s);var H=S=o.createElement("link");C(H),Pn(H,"link",e),H._p=new Promise(function(nt,pt){H.onload=nt,H.onerror=pt}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Nc(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:R},u.set(h,S)}}}function uM(e,n){Ta.X(e,n);var s=Nr;if(s&&e){var o=Ba(s).hoistableScripts,u=Lr(e),h=o.get(u);h||(h=s.querySelector($o(u)),h||(e=g({src:e,async:!0},n),(n=Ai.get(u))&&zh(e,n),h=s.createElement("script"),C(h),Pn(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function fM(e,n){Ta.M(e,n);var s=Nr;if(s&&e){var o=Ba(s).hoistableScripts,u=Lr(e),h=o.get(u);h||(h=s.querySelector($o(u)),h||(e=g({src:e,async:!0,type:"module"},n),(n=Ai.get(u))&&zh(e,n),h=s.createElement("script"),C(h),Pn(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},o.set(u,h))}}function mg(e,n,s,o){var u=(u=it.current)?Dc(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(n=Ur(s.href),s=Ba(u).hoistableStyles,o=s.get(n),o||(o={type:"style",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=Ur(s.href);var h=Ba(u).hoistableStyles,S=h.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,S),(h=u.querySelector(Jo(e)))&&!h._p&&(S.instance=h,S.state.loading=5),Ai.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Ai.set(e,s),h||hM(u,e,s,S.state))),n&&o===null)throw Error(r(528,""));return S}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=s.async,s=s.src,typeof s=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Lr(s),s=Ba(u).hoistableScripts,o=s.get(n),o||(o={type:"script",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Ur(e){return'href="'+se(e)+'"'}function Jo(e){return'link[rel="stylesheet"]['+e+"]"}function _g(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function hM(e,n,s,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Pn(n,"link",s),C(n),e.head.appendChild(n))}function Lr(e){return'[src="'+se(e)+'"]'}function $o(e){return"script[async]"+e}function gg(e,n,s){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+se(s.href)+'"]');if(o)return n.instance=o,C(o),o;var u=g({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),C(o),Pn(o,"style",u),Nc(o,s.precedence,e),n.instance=o;case"stylesheet":u=Ur(s.href);var h=e.querySelector(Jo(u));if(h)return n.state.loading|=4,n.instance=h,C(h),h;o=_g(s),(u=Ai.get(u))&&Bh(o,u),h=(e.ownerDocument||e).createElement("link"),C(h);var S=h;return S._p=new Promise(function(R,H){S.onload=R,S.onerror=H}),Pn(h,"link",o),n.state.loading|=4,Nc(h,s.precedence,e),n.instance=h;case"script":return h=Lr(s.src),(u=e.querySelector($o(h)))?(n.instance=u,C(u),u):(o=s,(u=Ai.get(h))&&(o=g({},s),zh(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),C(u),Pn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Nc(o,s.precedence,e));return n.instance}function Nc(e,n,s){for(var o=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,h=u,S=0;S<o.length;S++){var R=o[S];if(R.dataset.precedence===n)h=R;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=s.nodeType===9?s.head:s,n.insertBefore(e,n.firstChild))}function Bh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function zh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Uc=null;function vg(e,n,s){if(Uc===null){var o=new Map,u=Uc=new Map;u.set(s,o)}else u=Uc,o=u.get(s),o||(o=new Map,u.set(s,o));if(o.has(e))return o;for(o.set(e,null),s=s.getElementsByTagName(e),u=0;u<s.length;u++){var h=s[u];if(!(h[xs]||h[hn]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var S=h.getAttribute(n)||"";S=e+S;var R=o.get(S);R?R.push(h):o.set(S,[h])}}return o}function xg(e,n,s){e=e.ownerDocument||e,e.head.insertBefore(s,n==="title"?e.querySelector("head > title"):null)}function dM(e,n,s){if(s===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Eg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function pM(e,n,s,o){if(s.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=Ur(o.href),h=n.querySelector(Jo(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Lc.bind(e),n.then(e,e)),s.state.loading|=4,s.instance=h,C(h);return}h=n.ownerDocument||n,o=_g(o),(u=Ai.get(u))&&Bh(o,u),h=h.createElement("link"),C(h);var S=h;S._p=new Promise(function(R,H){S.onload=R,S.onerror=H}),Pn(h,"link",o),s.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,n),(n=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=Lc.bind(e),n.addEventListener("load",s),n.addEventListener("error",s))}}var Hh=0;function mM(e,n){return e.stylesheets&&e.count===0&&Ic(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var o=setTimeout(function(){if(e.stylesheets&&Ic(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&Hh===0&&(Hh=62500*Zy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ic(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Hh?50:800)+n);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Lc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Ic(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Oc=null;function Ic(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Oc=new Map,n.forEach(_M,e),Oc=null,Lc.call(e))}function _M(e,n){if(!(n.state.loading&4)){var s=Oc.get(e);if(s)var o=s.get(null);else{s=new Map,Oc.set(e,s);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var S=u[h];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(s.set(S.dataset.precedence,S),o=S)}o&&s.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),h=s.get(S)||o,h===o&&s.set(null,u),s.set(S,u),this.count++,o=Lc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var tl={$$typeof:U,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function gM(e,n,s,o,u,h,S,R,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Te(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Te(0),this.hiddenUpdates=Te(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function Sg(e,n,s,o,u,h,S,R,H,nt,pt,vt){return e=new gM(e,n,s,S,H,nt,pt,vt,R),n=1,h===!0&&(n|=24),h=ci(3,null,null,n),e.current=h,h.stateNode=e,n=xf(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:o,isDehydrated:s,cache:n},Mf(h),e}function yg(e){return e?(e=ur,e):ur}function Mg(e,n,s,o,u,h){u=yg(u),o.context===null?o.context=u:o.pendingContext=u,o=Ya(n),o.payload={element:s},h=h===void 0?null:h,h!==null&&(o.callback=h),s=Wa(e,o,n),s!==null&&(ai(s,e,n),Uo(s,e,n))}function Tg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<n?s:n}}function Gh(e,n){Tg(e,n),(e=e.alternate)&&Tg(e,n)}function bg(e){if(e.tag===13||e.tag===31){var n=Ts(e,67108864);n!==null&&ai(n,e,67108864),Gh(e,67108864)}}function Ag(e){if(e.tag===13||e.tag===31){var n=pi();n=ho(n);var s=Ts(e,n);s!==null&&ai(s,e,n),Gh(e,n)}}var Pc=!0;function vM(e,n,s,o){var u=B.T;B.T=null;var h=z.p;try{z.p=2,Vh(e,n,s,o)}finally{z.p=h,B.T=u}}function xM(e,n,s,o){var u=B.T;B.T=null;var h=z.p;try{z.p=8,Vh(e,n,s,o)}finally{z.p=h,B.T=u}}function Vh(e,n,s,o){if(Pc){var u=kh(o);if(u===null)Ch(e,n,o,Fc,s),Cg(e,o);else if(SM(u,e,n,s,o))o.stopPropagation();else if(Cg(e,o),n&4&&-1<EM.indexOf(e)){for(;u!==null;){var h=Fa(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var S=yt(h.pendingLanes);if(S!==0){var R=h;for(R.pendingLanes|=2,R.entangledLanes|=2;S;){var H=1<<31-Pt(S);R.entanglements[1]|=H,S&=~H}Zi(h),(Le&6)===0&&(xc=T()+500,jo(0))}}break;case 31:case 13:R=Ts(h,2),R!==null&&ai(R,h,2),Sc(),Gh(h,2)}if(h=kh(o),h===null&&Ch(e,n,o,Fc,s),h===u)break;u=h}u!==null&&o.stopPropagation()}else Ch(e,n,o,null,s)}}function kh(e){return e=Xu(e),Xh(e)}var Fc=null;function Xh(e){if(Fc=null,e=Pa(e),e!==null){var n=c(e);if(n===null)e=null;else{var s=n.tag;if(s===13){if(e=f(n),e!==null)return e;e=null}else if(s===31){if(e=d(n),e!==null)return e;e=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Fc=e,null}function Rg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case _t:return 2;case Et:return 8;case ht:case Kt:return 32;case wt:return 268435456;default:return 32}default:return 32}}var Yh=!1,is=null,as=null,ss=null,el=new Map,nl=new Map,rs=[],EM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cg(e,n){switch(e){case"focusin":case"focusout":is=null;break;case"dragenter":case"dragleave":as=null;break;case"mouseover":case"mouseout":ss=null;break;case"pointerover":case"pointerout":el.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nl.delete(n.pointerId)}}function il(e,n,s,o,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:s,eventSystemFlags:o,nativeEvent:h,targetContainers:[u]},n!==null&&(n=Fa(n),n!==null&&bg(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function SM(e,n,s,o,u){switch(n){case"focusin":return is=il(is,e,n,s,o,u),!0;case"dragenter":return as=il(as,e,n,s,o,u),!0;case"mouseover":return ss=il(ss,e,n,s,o,u),!0;case"pointerover":var h=u.pointerId;return el.set(h,il(el.get(h)||null,e,n,s,o,u)),!0;case"gotpointercapture":return h=u.pointerId,nl.set(h,il(nl.get(h)||null,e,n,s,o,u)),!0}return!1}function wg(e){var n=Pa(e.target);if(n!==null){var s=c(n);if(s!==null){if(n=s.tag,n===13){if(n=f(s),n!==null){e.blockedOn=n,Yi(e.priority,function(){Ag(s)});return}}else if(n===31){if(n=d(s),n!==null){e.blockedOn=n,Yi(e.priority,function(){Ag(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var s=kh(e.nativeEvent);if(s===null){s=e.nativeEvent;var o=new s.constructor(s.type,s);ku=o,s.target.dispatchEvent(o),ku=null}else return n=Fa(s),n!==null&&bg(n),e.blockedOn=s,!1;n.shift()}return!0}function Dg(e,n,s){Bc(e)&&s.delete(n)}function yM(){Yh=!1,is!==null&&Bc(is)&&(is=null),as!==null&&Bc(as)&&(as=null),ss!==null&&Bc(ss)&&(ss=null),el.forEach(Dg),nl.forEach(Dg)}function zc(e,n){e.blockedOn===n&&(e.blockedOn=null,Yh||(Yh=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,yM)))}var Hc=null;function Ng(e){Hc!==e&&(Hc=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Hc===e&&(Hc=null);for(var n=0;n<e.length;n+=3){var s=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(Xh(o||s)===null)continue;break}var h=Fa(s);h!==null&&(e.splice(n,3),n-=3,kf(h,{pending:!0,data:u,method:s.method,action:o},o,u))}}))}function Or(e){function n(H){return zc(H,e)}is!==null&&zc(is,e),as!==null&&zc(as,e),ss!==null&&zc(ss,e),el.forEach(n),nl.forEach(n);for(var s=0;s<rs.length;s++){var o=rs[s];o.blockedOn===e&&(o.blockedOn=null)}for(;0<rs.length&&(s=rs[0],s.blockedOn===null);)wg(s),s.blockedOn===null&&rs.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(o=0;o<s.length;o+=3){var u=s[o],h=s[o+1],S=u[Rn]||null;if(typeof h=="function")S||Ng(s);else if(S){var R=null;if(h&&h.hasAttribute("formAction")){if(u=h,S=h[Rn]||null)R=S.formAction;else if(Xh(u)!==null)continue}else R=S.action;typeof R=="function"?s[o+1]=R:(s.splice(o,3),o-=3),Ng(s)}}}function Ug(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(s,20)}function s(){if(!o&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(s,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Wh(e){this._internalRoot=e}Gc.prototype.render=Wh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var s=n.current,o=pi();Mg(s,o,e,n,null,null)},Gc.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Mg(e.current,2,null,e,null,null),Sc(),n[Oi]=null}};function Gc(e){this._internalRoot=e}Gc.prototype.unstable_scheduleHydration=function(e){if(e){var n=po();e={blockedOn:null,target:e,priority:n};for(var s=0;s<rs.length&&n!==0&&n<rs[s].priority;s++);rs.splice(s,0,e),s===0&&wg(e)}};var Lg=t.version;if(Lg!=="19.2.3")throw Error(r(527,Lg,"19.2.3"));z.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var MM={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vc.isDisabled&&Vc.supportsFiber)try{Mt=Vc.inject(MM),Tt=Vc}catch{}}return sl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var s=!1,o="",u=H_,h=G_,S=V_;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=Sg(e,1,!1,null,null,s,o,null,u,h,S,Ug),e[Oi]=n.current,Rh(e),new Wh(n)},sl.hydrateRoot=function(e,n,s){if(!l(e))throw Error(r(299));var o=!1,u="",h=H_,S=G_,R=V_,H=null;return s!=null&&(s.unstable_strictMode===!0&&(o=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(h=s.onUncaughtError),s.onCaughtError!==void 0&&(S=s.onCaughtError),s.onRecoverableError!==void 0&&(R=s.onRecoverableError),s.formState!==void 0&&(H=s.formState)),n=Sg(e,1,!0,n,s??null,o,u,H,h,S,R,Ug),n.context=yg(null),s=n.current,o=pi(),o=ho(o),u=Ya(o),u.callback=null,Wa(s,u,o),s=o,n.current.lanes=s,Gn(n,s),Zi(n),e[Oi]=n.current,Rh(e),new Gc(n)},sl.version="19.2.3",sl}var kg;function OM(){if(kg)return Zh.exports;kg=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(t){console.error(t)}}return a(),Zh.exports=LM(),Zh.exports}var IM=OM();const PM=gE(IM);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="182",to={ROTATE:0,DOLLY:1,PAN:2},Qr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},FM=0,Xg=1,BM=2,Su=1,zM=2,gl=3,vs=0,oi=1,Vi=2,Ua=0,eo=1,Yg=2,Wg=3,qg=4,HM=5,Ws=100,GM=101,VM=102,kM=103,XM=104,YM=200,WM=201,qM=202,jM=203,Fd=204,Bd=205,ZM=206,KM=207,QM=208,JM=209,$M=210,tT=211,eT=212,nT=213,iT=214,zd=0,Hd=1,Gd=2,ao=3,Vd=4,kd=5,Xd=6,Yd=7,vE=0,aT=1,sT=2,ea=0,xE=1,EE=2,SE=3,yE=4,ME=5,TE=6,bE=7,AE=300,Qs=301,so=302,Wd=303,qd=304,Iu=306,jd=1e3,Na=1001,Zd=1002,Bn=1003,rT=1004,kc=1005,qn=1006,$h=1007,Zs=1008,Di=1009,RE=1010,CE=1011,Ml=1012,zp=1013,aa=1014,$i=1015,Oa=1016,Hp=1017,Gp=1018,Tl=1020,wE=35902,DE=35899,NE=1021,UE=1022,Xi=1023,Ia=1026,Ks=1027,LE=1028,Vp=1029,ro=1030,kp=1031,Xp=1033,yu=33776,Mu=33777,Tu=33778,bu=33779,Kd=35840,Qd=35841,Jd=35842,$d=35843,tp=36196,ep=37492,np=37496,ip=37488,ap=37489,sp=37490,rp=37491,op=37808,lp=37809,cp=37810,up=37811,fp=37812,hp=37813,dp=37814,pp=37815,mp=37816,_p=37817,gp=37818,vp=37819,xp=37820,Ep=37821,Sp=36492,yp=36494,Mp=36495,Tp=36283,bp=36284,Ap=36285,Rp=36286,oT=3200,lT=0,cT=1,_s="",Ci="srgb",oo="srgb-linear",wu="linear",Ge="srgb",Ir=7680,jg=519,uT=512,fT=513,hT=514,Yp=515,dT=516,pT=517,Wp=518,mT=519,Zg=35044,Kg="300 es",ta=2e3,Du=2001;function OE(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function bl(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function _T(){const a=bl("canvas");return a.style.display="block",a}const Qg={};function Jg(...a){const t="THREE."+a.shift();console.log(t,...a)}function ie(...a){const t="THREE."+a.shift();console.warn(t,...a)}function be(...a){const t="THREE."+a.shift();console.error(t,...a)}function Al(...a){const t=a.join(" ");t in Qg||(Qg[t]=!0,ie(...a))}function gT(a,t,i){return new Promise(function(r,l){function c(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}class Js{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,Cp=180/Math.PI;function Cl(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kn[a&255]+kn[a>>8&255]+kn[a>>16&255]+kn[a>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]).toLowerCase()}function ve(a,t,i){return Math.max(t,Math.min(i,a))}function vT(a,t){return(a%t+t)%t}function td(a,t,i){return(1-i)*a+i*t}function rl(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function si(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const xT={DEG2RAD:Au};class le{constructor(t=0,i=0){le.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=ve(this.x,t.x,i.x),this.y=ve(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=ve(this.x,t,i),this.y=ve(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(ve(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*r-f*l+t.x,this.y=c*l+f*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,f,d){let m=r[l+0],p=r[l+1],_=r[l+2],g=r[l+3],v=c[f+0],E=c[f+1],M=c[f+2],b=c[f+3];if(d<=0){t[i+0]=m,t[i+1]=p,t[i+2]=_,t[i+3]=g;return}if(d>=1){t[i+0]=v,t[i+1]=E,t[i+2]=M,t[i+3]=b;return}if(g!==b||m!==v||p!==E||_!==M){let y=m*v+p*E+_*M+g*b;y<0&&(v=-v,E=-E,M=-M,b=-b,y=-y);let x=1-d;if(y<.9995){const w=Math.acos(y),U=Math.sin(w);x=Math.sin(x*w)/U,d=Math.sin(d*w)/U,m=m*x+v*d,p=p*x+E*d,_=_*x+M*d,g=g*x+b*d}else{m=m*x+v*d,p=p*x+E*d,_=_*x+M*d,g=g*x+b*d;const w=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=w,p*=w,_*=w,g*=w}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,r,l,c,f){const d=r[l],m=r[l+1],p=r[l+2],_=r[l+3],g=c[f],v=c[f+1],E=c[f+2],M=c[f+3];return t[i]=d*M+_*g+m*E-p*v,t[i+1]=m*M+_*v+p*g-d*E,t[i+2]=p*M+_*E+d*v-m*g,t[i+3]=_*M-d*g-m*v-p*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,m=Math.sin,p=d(r/2),_=d(l/2),g=d(c/2),v=m(r/2),E=m(l/2),M=m(c/2);switch(f){case"XYZ":this._x=v*_*g+p*E*M,this._y=p*E*g-v*_*M,this._z=p*_*M+v*E*g,this._w=p*_*g-v*E*M;break;case"YXZ":this._x=v*_*g+p*E*M,this._y=p*E*g-v*_*M,this._z=p*_*M-v*E*g,this._w=p*_*g+v*E*M;break;case"ZXY":this._x=v*_*g-p*E*M,this._y=p*E*g+v*_*M,this._z=p*_*M+v*E*g,this._w=p*_*g-v*E*M;break;case"ZYX":this._x=v*_*g-p*E*M,this._y=p*E*g+v*_*M,this._z=p*_*M-v*E*g,this._w=p*_*g+v*E*M;break;case"YZX":this._x=v*_*g+p*E*M,this._y=p*E*g+v*_*M,this._z=p*_*M-v*E*g,this._w=p*_*g-v*E*M;break;case"XZY":this._x=v*_*g-p*E*M,this._y=p*E*g-v*_*M,this._z=p*_*M+v*E*g,this._w=p*_*g+v*E*M;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],f=i[1],d=i[5],m=i[9],p=i[2],_=i[6],g=i[10],v=r+d+g;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(_-m)*E,this._y=(c-p)*E,this._z=(f-l)*E}else if(r>d&&r>g){const E=2*Math.sqrt(1+r-d-g);this._w=(_-m)/E,this._x=.25*E,this._y=(l+f)/E,this._z=(c+p)/E}else if(d>g){const E=2*Math.sqrt(1+d-r-g);this._w=(c-p)/E,this._x=(l+f)/E,this._y=.25*E,this._z=(m+_)/E}else{const E=2*Math.sqrt(1+g-r-d);this._w=(f-l)/E,this._x=(c+p)/E,this._y=(m+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,f=t._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+f*d+l*p-c*m,this._y=l*_+f*m+c*d-r*p,this._z=c*_+f*p+r*m-l*d,this._w=f*_-r*d-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i<=0)return this;if(i>=1)return this.copy(t);let r=t._x,l=t._y,c=t._z,f=t._w,d=this.dot(t);d<0&&(r=-r,l=-l,c=-c,f=-f,d=-d);let m=1-i;if(d<.9995){const p=Math.acos(d),_=Math.sin(p);m=Math.sin(m*p)/_,i=Math.sin(i*p)/_,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,i=0,r=0){k.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion($g.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion($g.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,f=t.y,d=t.z,m=t.w,p=2*(f*l-d*r),_=2*(d*i-c*l),g=2*(c*r-f*i);return this.x=i+m*p+f*g-d*_,this.y=r+m*_+d*p-c*g,this.z=l+m*g+c*_-f*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=ve(this.x,t.x,i.x),this.y=ve(this.y,t.y,i.y),this.z=ve(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=ve(this.x,t,i),this.y=ve(this.y,t,i),this.z=ve(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,f=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*f-r*m,this.z=r*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ed.copy(this).projectOnVector(t),this.sub(ed)}reflect(t){return this.sub(ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(ve(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ed=new k,$g=new Fn;class he{constructor(t,i,r,l,c,f,d,m,p){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,d,m,p)}set(t,i,r,l,c,f,d,m,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=r,_[7]=f,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],d=r[3],m=r[6],p=r[1],_=r[4],g=r[7],v=r[2],E=r[5],M=r[8],b=l[0],y=l[3],x=l[6],w=l[1],U=l[4],N=l[7],O=l[2],F=l[5],I=l[8];return c[0]=f*b+d*w+m*O,c[3]=f*y+d*U+m*F,c[6]=f*x+d*N+m*I,c[1]=p*b+_*w+g*O,c[4]=p*y+_*U+g*F,c[7]=p*x+_*N+g*I,c[2]=v*b+E*w+M*O,c[5]=v*y+E*U+M*F,c[8]=v*x+E*N+M*I,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],m=t[6],p=t[7],_=t[8];return i*f*_-i*d*p-r*c*_+r*d*m+l*c*p-l*f*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],m=t[6],p=t[7],_=t[8],g=_*f-d*p,v=d*m-_*c,E=p*c-f*m,M=i*g+r*v+l*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/M;return t[0]=g*b,t[1]=(l*p-_*r)*b,t[2]=(d*r-l*f)*b,t[3]=v*b,t[4]=(_*i-l*m)*b,t[5]=(l*c-d*i)*b,t[6]=E*b,t[7]=(r*m-p*i)*b,t[8]=(f*i-r*c)*b,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,f,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*f+p*d)+f+t,-l*p,l*m,-l*(-p*f+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(nd.makeScale(t,i)),this}rotate(t){return this.premultiply(nd.makeRotation(-t)),this}translate(t,i){return this.premultiply(nd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nd=new he,tv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ev=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ET(){const a={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===Ge&&(l.r=La(l.r),l.g=La(l.g),l.b=La(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Ge&&(l.r=no(l.r),l.g=no(l.g),l.b=no(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?wu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Al("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Al("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return a.define({[oo]:{primaries:t,whitePoint:r,transfer:wu,toXYZ:tv,fromXYZ:ev,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:tv,fromXYZ:ev,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),a}const Ae=ET();function La(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function no(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Pr;class ST{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Pr===void 0&&(Pr=bl("canvas")),Pr.width=t.width,Pr.height=t.height;const l=Pr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=Pr}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=bl("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=La(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yT=0;class qp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Cl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayHeight,i.displayWidth,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(id(l[f].image)):c.push(id(l[f]))}else c=id(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function id(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?ST.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let MT=0;const ad=new k;class jn extends Js{constructor(t=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,r=Na,l=Na,c=qn,f=Zs,d=Xi,m=Di,p=jn.DEFAULT_ANISOTROPY,_=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=Cl(),this.name="",this.source=new qp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ad).x}get height(){return this.source.getSize(ad).y}get depth(){return this.source.getSize(ad).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==AE)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jd:t.x=t.x-Math.floor(t.x);break;case Na:t.x=t.x<0?0:1;break;case Zd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jd:t.y=t.y-Math.floor(t.y);break;case Na:t.y=t.y<0?0:1;break;case Zd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=AE;jn.DEFAULT_ANISOTROPY=1;class fn{constructor(t=0,i=0,r=0,l=1){fn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const m=t.elements,p=m[0],_=m[4],g=m[8],v=m[1],E=m[5],M=m[9],b=m[2],y=m[6],x=m[10];if(Math.abs(_-v)<.01&&Math.abs(g-b)<.01&&Math.abs(M-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+b)<.1&&Math.abs(M+y)<.1&&Math.abs(p+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,N=(E+1)/2,O=(x+1)/2,F=(_+v)/4,I=(g+b)/4,X=(M+y)/4;return U>N&&U>O?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=F/r,c=I/r):N>O?N<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),r=F/l,c=X/l):O<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(O),r=I/c,l=X/c),this.set(r,l,c,i),this}let w=Math.sqrt((y-M)*(y-M)+(g-b)*(g-b)+(v-_)*(v-_));return Math.abs(w)<.001&&(w=1),this.x=(y-M)/w,this.y=(g-b)/w,this.z=(v-_)/w,this.w=Math.acos((p+E+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=ve(this.x,t.x,i.x),this.y=ve(this.y,t.y,i.y),this.z=ve(this.z,t.z,i.z),this.w=ve(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=ve(this.x,t,i),this.y=ve(this.y,t,i),this.z=ve(this.z,t,i),this.w=ve(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TT extends Js{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,t,i),this.scissorTest=!1,this.viewport=new fn(0,0,t,i);const l={width:t,height:i,depth:r.depth},c=new jn(l);this.textures=[];const f=r.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){const i={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new qp(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class na extends TT{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class IE extends jn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bT extends jn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl{constructor(t=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(zi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,zi):zi.fromBufferAttribute(c,f),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Xc.copy(r.boundingBox)),Xc.applyMatrix4(t.matrixWorld),this.union(Xc)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ol),Yc.subVectors(this.max,ol),Fr.subVectors(t.a,ol),Br.subVectors(t.b,ol),zr.subVectors(t.c,ol),ls.subVectors(Br,Fr),cs.subVectors(zr,Br),Fs.subVectors(Fr,zr);let i=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Fs.z,Fs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Fs.z,0,-Fs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Fs.y,Fs.x,0];return!sd(i,Fr,Br,zr,Yc)||(i=[1,0,0,0,1,0,0,0,1],!sd(i,Fr,Br,zr,Yc))?!1:(Wc.crossVectors(ls,cs),i=[Wc.x,Wc.y,Wc.z],sd(i,Fr,Br,zr,Yc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ba),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ba=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,Xc=new wl,Fr=new k,Br=new k,zr=new k,ls=new k,cs=new k,Fs=new k,ol=new k,Yc=new k,Wc=new k,Bs=new k;function sd(a,t,i,r,l){for(let c=0,f=a.length-3;c<=f;c+=3){Bs.fromArray(a,c);const d=l.x*Math.abs(Bs.x)+l.y*Math.abs(Bs.y)+l.z*Math.abs(Bs.z),m=t.dot(Bs),p=i.dot(Bs),_=r.dot(Bs);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const AT=new wl,ll=new k,rd=new k;class Pu{constructor(t=new k,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):AT.setFromPoints(t).getCenter(r);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ll.subVectors(t,this.center);const i=ll.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ll,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ll.copy(t.center).add(rd)),this.expandByPoint(ll.copy(t.center).sub(rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Aa=new k,od=new k,qc=new k,us=new k,ld=new k,jc=new k,cd=new k;class Fu{constructor(t=new k,i=new k(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Aa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Aa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){od.copy(t).add(i).multiplyScalar(.5),qc.copy(i).sub(t).normalize(),us.copy(this.origin).sub(od);const c=t.distanceTo(i)*.5,f=-this.direction.dot(qc),d=us.dot(this.direction),m=-us.dot(qc),p=us.lengthSq(),_=Math.abs(1-f*f);let g,v,E,M;if(_>0)if(g=f*m-d,v=f*d-m,M=c*_,g>=0)if(v>=-M)if(v<=M){const b=1/_;g*=b,v*=b,E=g*(g+f*v+2*d)+v*(f*g+v+2*m)+p}else v=c,g=Math.max(0,-(f*v+d)),E=-g*g+v*(v+2*m)+p;else v=-c,g=Math.max(0,-(f*v+d)),E=-g*g+v*(v+2*m)+p;else v<=-M?(g=Math.max(0,-(-f*c+d)),v=g>0?-c:Math.min(Math.max(-c,-m),c),E=-g*g+v*(v+2*m)+p):v<=M?(g=0,v=Math.min(Math.max(-c,-m),c),E=v*(v+2*m)+p):(g=Math.max(0,-(f*c+d)),v=g>0?c:Math.min(Math.max(-c,-m),c),E=-g*g+v*(v+2*m)+p);else v=f>0?-c:c,g=Math.max(0,-(f*v+d)),E=-g*g+v*(v+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(od).addScaledVector(qc,v),E}intersectSphere(t,i){Aa.subVectors(t.center,this.origin);const r=Aa.dot(this.direction),l=Aa.dot(Aa)-r*r,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=r-f,m=r+f;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,f,d,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return p>=0?(r=(t.min.x-v.x)*p,l=(t.max.x-v.x)*p):(r=(t.max.x-v.x)*p,l=(t.min.x-v.x)*p),_>=0?(c=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(c=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),g>=0?(d=(t.min.z-v.z)*g,m=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,m=(t.min.z-v.z)*g),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Aa)!==null}intersectTriangle(t,i,r,l,c){ld.subVectors(i,t),jc.subVectors(r,t),cd.crossVectors(ld,jc);let f=this.direction.dot(cd),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;us.subVectors(this.origin,t);const m=d*this.direction.dot(jc.crossVectors(us,jc));if(m<0)return null;const p=d*this.direction.dot(ld.cross(us));if(p<0||m+p>f)return null;const _=-d*us.dot(cd);return _<0?null:this.at(_/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(t,i,r,l,c,f,d,m,p,_,g,v,E,M,b,y){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,f,d,m,p,_,g,v,E,M,b,y)}set(t,i,r,l,c,f,d,m,p,_,g,v,E,M,b,y){const x=this.elements;return x[0]=t,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=f,x[9]=d,x[13]=m,x[2]=p,x[6]=_,x[10]=g,x[14]=v,x[3]=E,x[7]=M,x[11]=b,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinant()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const i=this.elements,r=t.elements,l=1/Hr.setFromMatrixColumn(t,0).length(),c=1/Hr.setFromMatrixColumn(t,1).length(),f=1/Hr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,f=Math.cos(r),d=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const v=f*_,E=f*g,M=d*_,b=d*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=E+M*p,i[5]=v-b*p,i[9]=-d*m,i[2]=b-v*p,i[6]=M+E*p,i[10]=f*m}else if(t.order==="YXZ"){const v=m*_,E=m*g,M=p*_,b=p*g;i[0]=v+b*d,i[4]=M*d-E,i[8]=f*p,i[1]=f*g,i[5]=f*_,i[9]=-d,i[2]=E*d-M,i[6]=b+v*d,i[10]=f*m}else if(t.order==="ZXY"){const v=m*_,E=m*g,M=p*_,b=p*g;i[0]=v-b*d,i[4]=-f*g,i[8]=M+E*d,i[1]=E+M*d,i[5]=f*_,i[9]=b-v*d,i[2]=-f*p,i[6]=d,i[10]=f*m}else if(t.order==="ZYX"){const v=f*_,E=f*g,M=d*_,b=d*g;i[0]=m*_,i[4]=M*p-E,i[8]=v*p+b,i[1]=m*g,i[5]=b*p+v,i[9]=E*p-M,i[2]=-p,i[6]=d*m,i[10]=f*m}else if(t.order==="YZX"){const v=f*m,E=f*p,M=d*m,b=d*p;i[0]=m*_,i[4]=b-v*g,i[8]=M*g+E,i[1]=g,i[5]=f*_,i[9]=-d*_,i[2]=-p*_,i[6]=E*g+M,i[10]=v-b*g}else if(t.order==="XZY"){const v=f*m,E=f*p,M=d*m,b=d*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=v*g+b,i[5]=f*_,i[9]=E*g-M,i[2]=M*g-E,i[6]=d*_,i[10]=b*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(RT,t,CT)}lookAt(t,i,r){const l=this.elements;return mi.subVectors(t,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),fs.crossVectors(r,mi),fs.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),fs.crossVectors(r,mi)),fs.normalize(),Zc.crossVectors(mi,fs),l[0]=fs.x,l[4]=Zc.x,l[8]=mi.x,l[1]=fs.y,l[5]=Zc.y,l[9]=mi.y,l[2]=fs.z,l[6]=Zc.z,l[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,f=r[0],d=r[4],m=r[8],p=r[12],_=r[1],g=r[5],v=r[9],E=r[13],M=r[2],b=r[6],y=r[10],x=r[14],w=r[3],U=r[7],N=r[11],O=r[15],F=l[0],I=l[4],X=l[8],A=l[12],D=l[1],G=l[5],Z=l[9],J=l[13],ot=l[2],rt=l[6],B=l[10],z=l[14],$=l[3],ct=l[7],dt=l[11],L=l[15];return c[0]=f*F+d*D+m*ot+p*$,c[4]=f*I+d*G+m*rt+p*ct,c[8]=f*X+d*Z+m*B+p*dt,c[12]=f*A+d*J+m*z+p*L,c[1]=_*F+g*D+v*ot+E*$,c[5]=_*I+g*G+v*rt+E*ct,c[9]=_*X+g*Z+v*B+E*dt,c[13]=_*A+g*J+v*z+E*L,c[2]=M*F+b*D+y*ot+x*$,c[6]=M*I+b*G+y*rt+x*ct,c[10]=M*X+b*Z+y*B+x*dt,c[14]=M*A+b*J+y*z+x*L,c[3]=w*F+U*D+N*ot+O*$,c[7]=w*I+U*G+N*rt+O*ct,c[11]=w*X+U*Z+N*B+O*dt,c[15]=w*A+U*J+N*z+O*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],f=t[1],d=t[5],m=t[9],p=t[13],_=t[2],g=t[6],v=t[10],E=t[14],M=t[3],b=t[7],y=t[11],x=t[15],w=m*E-p*v,U=d*E-p*g,N=d*v-m*g,O=f*E-p*_,F=f*v-m*_,I=f*g-d*_;return i*(b*w-y*U+x*N)-r*(M*w-y*O+x*F)+l*(M*U-b*O+x*I)-c*(M*N-b*F+y*I)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],f=t[4],d=t[5],m=t[6],p=t[7],_=t[8],g=t[9],v=t[10],E=t[11],M=t[12],b=t[13],y=t[14],x=t[15],w=g*y*p-b*v*p+b*m*E-d*y*E-g*m*x+d*v*x,U=M*v*p-_*y*p-M*m*E+f*y*E+_*m*x-f*v*x,N=_*b*p-M*g*p+M*d*E-f*b*E-_*d*x+f*g*x,O=M*g*m-_*b*m-M*d*v+f*b*v+_*d*y-f*g*y,F=i*w+r*U+l*N+c*O;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/F;return t[0]=w*I,t[1]=(b*v*c-g*y*c-b*l*E+r*y*E+g*l*x-r*v*x)*I,t[2]=(d*y*c-b*m*c+b*l*p-r*y*p-d*l*x+r*m*x)*I,t[3]=(g*m*c-d*v*c-g*l*p+r*v*p+d*l*E-r*m*E)*I,t[4]=U*I,t[5]=(_*y*c-M*v*c+M*l*E-i*y*E-_*l*x+i*v*x)*I,t[6]=(M*m*c-f*y*c-M*l*p+i*y*p+f*l*x-i*m*x)*I,t[7]=(f*v*c-_*m*c+_*l*p-i*v*p-f*l*E+i*m*E)*I,t[8]=N*I,t[9]=(M*g*c-_*b*c-M*r*E+i*b*E+_*r*x-i*g*x)*I,t[10]=(f*b*c-M*d*c+M*r*p-i*b*p-f*r*x+i*d*x)*I,t[11]=(_*d*c-f*g*c-_*r*p+i*g*p+f*r*E-i*d*E)*I,t[12]=O*I,t[13]=(_*b*l-M*g*l+M*r*v-i*b*v-_*r*y+i*g*y)*I,t[14]=(M*d*l-f*b*l-M*r*m+i*b*m+f*r*y-i*d*y)*I,t[15]=(f*g*l-_*d*l+_*r*m-i*g*m-f*r*v+i*d*v)*I,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=t.x,d=t.y,m=t.z,p=c*f,_=c*d;return this.set(p*f+r,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+r,_*m-l*f,0,p*m-l*d,_*m+l*f,c*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,f){return this.set(1,r,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,f=i._y,d=i._z,m=i._w,p=c+c,_=f+f,g=d+d,v=c*p,E=c*_,M=c*g,b=f*_,y=f*g,x=d*g,w=m*p,U=m*_,N=m*g,O=r.x,F=r.y,I=r.z;return l[0]=(1-(b+x))*O,l[1]=(E+N)*O,l[2]=(M-U)*O,l[3]=0,l[4]=(E-N)*F,l[5]=(1-(v+x))*F,l[6]=(y+w)*F,l[7]=0,l[8]=(M+U)*I,l[9]=(y-w)*I,l[10]=(1-(v+b))*I,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;if(t.x=l[12],t.y=l[13],t.z=l[14],this.determinant()===0)return r.set(1,1,1),i.identity(),this;let c=Hr.set(l[0],l[1],l[2]).length();const f=Hr.set(l[4],l[5],l[6]).length(),d=Hr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),Hi.copy(this);const p=1/c,_=1/f,g=1/d;return Hi.elements[0]*=p,Hi.elements[1]*=p,Hi.elements[2]*=p,Hi.elements[4]*=_,Hi.elements[5]*=_,Hi.elements[6]*=_,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),r.x=c,r.y=f,r.z=d,this}makePerspective(t,i,r,l,c,f,d=ta,m=!1){const p=this.elements,_=2*c/(i-t),g=2*c/(r-l),v=(i+t)/(i-t),E=(r+l)/(r-l);let M,b;if(m)M=c/(f-c),b=f*c/(f-c);else if(d===ta)M=-(f+c)/(f-c),b=-2*f*c/(f-c);else if(d===Du)M=-f/(f-c),b=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,c,f,d=ta,m=!1){const p=this.elements,_=2/(i-t),g=2/(r-l),v=-(i+t)/(i-t),E=-(r+l)/(r-l);let M,b;if(m)M=1/(f-c),b=f/(f-c);else if(d===ta)M=-2/(f-c),b=-(f+c)/(f-c);else if(d===Du)M=-1/(f-c),b=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=g,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const Hr=new k,Hi=new nn,RT=new k(0,0,0),CT=new k(1,1,1),fs=new k,Zc=new k,mi=new k,nv=new nn,iv=new Fn;class sa{constructor(t=0,i=0,r=0,l=sa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],m=l[1],p=l[5],_=l[9],g=l[2],v=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(ve(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,E),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(ve(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,E),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return nv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return iv.setFromEuler(this),this.setFromQuaternion(iv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sa.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wT=0;const av=new k,Gr=new Fn,Ra=new nn,Kc=new k,cl=new k,DT=new k,NT=new Fn,sv=new k(1,0,0),rv=new k(0,1,0),ov=new k(0,0,1),lv={type:"added"},UT={type:"removed"},Vr={type:"childadded",child:null},ud={type:"childremoved",child:null};class An extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new k,i=new sa,r=new Fn,l=new k(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new he}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Gr.setFromAxisAngle(t,i),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(t,i){return Gr.setFromAxisAngle(t,i),this.quaternion.premultiply(Gr),this}rotateX(t){return this.rotateOnAxis(sv,t)}rotateY(t){return this.rotateOnAxis(rv,t)}rotateZ(t){return this.rotateOnAxis(ov,t)}translateOnAxis(t,i){return av.copy(t).applyQuaternion(this.quaternion),this.position.add(av.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(sv,t)}translateY(t){return this.translateOnAxis(rv,t)}translateZ(t){return this.translateOnAxis(ov,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Kc.copy(t):Kc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(cl,Kc,this.up):Ra.lookAt(Kc,cl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),Gr.setFromRotationMatrix(Ra),this.quaternion.premultiply(Gr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lv),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(UT),ud.child=t,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lv),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,t,DT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,NT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];c(t.shapes,g)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(t.animations,m))}}if(i){const d=f(t.geometries),m=f(t.materials),p=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),E=f(t.animations),M=f(t.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=l,r;function f(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}An.DEFAULT_UP=new k(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gi=new k,Ca=new k,fd=new k,wa=new k,kr=new k,Xr=new k,cv=new k,hd=new k,dd=new k,pd=new k,md=new fn,_d=new fn,gd=new fn;class ki{constructor(t=new k,i=new k,r=new k){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Gi.subVectors(t,i),l.cross(Gi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Gi.subVectors(l,i),Ca.subVectors(r,i),fd.subVectors(t,i);const f=Gi.dot(Gi),d=Gi.dot(Ca),m=Gi.dot(fd),p=Ca.dot(Ca),_=Ca.dot(fd),g=f*p-d*d;if(g===0)return c.set(0,0,0),null;const v=1/g,E=(p*m-d*_)*v,M=(f*_-d*m)*v;return c.set(1-E-M,M,E)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,r,l,c,f,d,m){return this.getBarycoord(t,i,r,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,wa.x),m.addScaledVector(f,wa.y),m.addScaledVector(d,wa.z),m)}static getInterpolatedAttribute(t,i,r,l,c,f){return md.setScalar(0),_d.setScalar(0),gd.setScalar(0),md.fromBufferAttribute(t,i),_d.fromBufferAttribute(t,r),gd.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(md,c.x),f.addScaledVector(_d,c.y),f.addScaledVector(gd,c.z),f}static isFrontFacing(t,i,r,l){return Gi.subVectors(r,i),Ca.subVectors(t,i),Gi.cross(Ca).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Gi.cross(Ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ki.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return ki.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let f,d;kr.subVectors(l,r),Xr.subVectors(c,r),hd.subVectors(t,r);const m=kr.dot(hd),p=Xr.dot(hd);if(m<=0&&p<=0)return i.copy(r);dd.subVectors(t,l);const _=kr.dot(dd),g=Xr.dot(dd);if(_>=0&&g<=_)return i.copy(l);const v=m*g-_*p;if(v<=0&&m>=0&&_<=0)return f=m/(m-_),i.copy(r).addScaledVector(kr,f);pd.subVectors(t,c);const E=kr.dot(pd),M=Xr.dot(pd);if(M>=0&&E<=M)return i.copy(c);const b=E*p-m*M;if(b<=0&&p>=0&&M<=0)return d=p/(p-M),i.copy(r).addScaledVector(Xr,d);const y=_*M-E*g;if(y<=0&&g-_>=0&&E-M>=0)return cv.subVectors(c,l),d=(g-_)/(g-_+(E-M)),i.copy(l).addScaledVector(cv,d);const x=1/(y+b+v);return f=b*x,d=v*x,i.copy(r).addScaledVector(kr,f).addScaledVector(Xr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const PE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Qc={h:0,s:0,l:0};function vd(a,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?a+(t-a)*6*i:i<1/2?t:i<2/3?a+(t-a)*6*(2/3-i):a}class we{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Ae.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ae.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Ae.workingColorSpace){if(t=vT(t,1),i=ve(i,0,1),r=ve(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=vd(f,c,t+1/3),this.g=vd(f,c,t),this.b=vd(f,c,t-1/3)}return Ae.colorSpaceToWorking(this,l),this}setStyle(t,i=Ci){function r(c){c!==void 0&&parseFloat(c)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ie("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ci){const r=PE[t.toLowerCase()];return r!==void 0?this.setHex(r,i):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Ae.workingToColorSpace(Xn.copy(this),t),Math.round(ve(Xn.r*255,0,255))*65536+Math.round(ve(Xn.g*255,0,255))*256+Math.round(ve(Xn.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ae.workingColorSpace){Ae.workingToColorSpace(Xn.copy(this),i);const r=Xn.r,l=Xn.g,c=Xn.b,f=Math.max(r,l,c),d=Math.min(r,l,c);let m,p;const _=(d+f)/2;if(d===f)m=0,p=0;else{const g=f-d;switch(p=_<=.5?g/(f+d):g/(2-f-d),f){case r:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-r)/g+2;break;case c:m=(r-l)/g+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=Ae.workingColorSpace){return Ae.workingToColorSpace(Xn.copy(this),i),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Ci){Ae.workingToColorSpace(Xn.copy(this),t);const i=Xn.r,r=Xn.g,l=Xn.b;return t!==Ci?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+i,hs.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(hs),t.getHSL(Qc);const r=td(hs.h,Qc.h,i),l=td(hs.s,Qc.s,i),c=td(hs.l,Qc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new we;we.NAMES=PE;let LT=0;class Dl extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=eo,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=Bd,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){ie(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(r.blending=this.blending),this.side!==vs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Fd&&(r.blendSrc=this.blendSrc),this.blendDst!==Bd&&(r.blendDst=this.blendDst),this.blendEquation!==Ws&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const d in c){const m=c[d];delete m.metadata,f.push(m)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Nl extends Dl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sa,this.combine=vE,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new k,Jc=new le;let OT=0;class ia{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Zg,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Jc.fromBufferAttribute(this,i),Jc.applyMatrix3(t),this.setXY(i,Jc.x,Jc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=rl(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=si(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=rl(i,this.array)),i}setX(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=rl(i,this.array)),i}setY(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=rl(i,this.array)),i}setZ(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=rl(i,this.array)),i}setW(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array),c=si(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zg&&(t.usage=this.usage),t}}class FE extends ia{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class BE extends ia{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class je extends ia{constructor(t,i,r){super(new Float32Array(t),i,r)}}let IT=0;const Ri=new nn,xd=new An,Yr=new k,_i=new wl,ul=new wl,bn=new k;class zn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(OE(t)?BE:FE)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new he().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,r){return Ri.makeTranslation(t,i,r),this.applyMatrix4(Ri),this}scale(t,i,r){return Ri.makeScale(t,i,r),this.applyMatrix4(Ri),this}lookAt(t){return xd.lookAt(t),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new je(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];_i.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const r=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];ul.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(_i.min,ul.min),_i.expandByPoint(bn),bn.addVectors(_i.max,ul.max),_i.expandByPoint(bn)):(_i.expandByPoint(ul.min),_i.expandByPoint(ul.max))}_i.getCenter(r);let l=0;for(let c=0,f=t.count;c<f;c++)bn.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)bn.fromBufferAttribute(d,p),m&&(Yr.fromBufferAttribute(t,p),bn.add(Yr)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ia(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),d=[],m=[];for(let X=0;X<r.count;X++)d[X]=new k,m[X]=new k;const p=new k,_=new k,g=new k,v=new le,E=new le,M=new le,b=new k,y=new k;function x(X,A,D){p.fromBufferAttribute(r,X),_.fromBufferAttribute(r,A),g.fromBufferAttribute(r,D),v.fromBufferAttribute(c,X),E.fromBufferAttribute(c,A),M.fromBufferAttribute(c,D),_.sub(p),g.sub(p),E.sub(v),M.sub(v);const G=1/(E.x*M.y-M.x*E.y);isFinite(G)&&(b.copy(_).multiplyScalar(M.y).addScaledVector(g,-E.y).multiplyScalar(G),y.copy(g).multiplyScalar(E.x).addScaledVector(_,-M.x).multiplyScalar(G),d[X].add(b),d[A].add(b),d[D].add(b),m[X].add(y),m[A].add(y),m[D].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let X=0,A=w.length;X<A;++X){const D=w[X],G=D.start,Z=D.count;for(let J=G,ot=G+Z;J<ot;J+=3)x(t.getX(J+0),t.getX(J+1),t.getX(J+2))}const U=new k,N=new k,O=new k,F=new k;function I(X){O.fromBufferAttribute(l,X),F.copy(O);const A=d[X];U.copy(A),U.sub(O.multiplyScalar(O.dot(A))).normalize(),N.crossVectors(F,A);const G=N.dot(m[X])<0?-1:1;f.setXYZW(X,U.x,U.y,U.z,G)}for(let X=0,A=w.length;X<A;++X){const D=w[X],G=D.start,Z=D.count;for(let J=G,ot=G+Z;J<ot;J+=3)I(t.getX(J+0)),I(t.getX(J+1)),I(t.getX(J+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ia(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const l=new k,c=new k,f=new k,d=new k,m=new k,p=new k,_=new k,g=new k;if(t)for(let v=0,E=t.count;v<E;v+=3){const M=t.getX(v+0),b=t.getX(v+1),y=t.getX(v+2);l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),_.subVectors(f,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,y),d.add(_),m.add(_),p.add(_),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(b,m.x,m.y,m.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let v=0,E=i.count;v<E;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,c),g.subVectors(l,c),_.cross(g),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)bn.fromBufferAttribute(t,i),bn.normalize(),t.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function t(d,m){const p=d.array,_=d.itemSize,g=d.normalized,v=new p.constructor(m.length*_);let E=0,M=0;for(let b=0,y=m.length;b<y;b++){d.isInterleavedBufferAttribute?E=m[b]*d.data.stride+d.offset:E=m[b]*_;for(let x=0;x<_;x++)v[M++]=p[E++]}return new ia(v,_,g)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new zn,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,g=p.length;_<g;_++){const v=p[_],E=t(v,r);m.push(E)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,m=f.length;d<m;d++){const p=f[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,v=p.length;g<v;g++){const E=p[g];_.push(E.toJSON(t.data))}_.length>0&&(l[m]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=t.morphAttributes;for(const p in c){const _=[],g=c[p];for(let v=0,E=g.length;v<E;v++)_.push(g[v].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let p=0,_=f.length;p<_;p++){const g=f[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uv=new nn,zs=new Fu,$c=new Pu,fv=new k,tu=new k,eu=new k,nu=new k,Ed=new k,iu=new k,hv=new k,au=new k;class Ht extends An{constructor(t=new zn,i=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){iu.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],g=c[m];_!==0&&(Ed.fromBufferAttribute(g,t),f?iu.addScaledVector(Ed,_):iu.addScaledVector(Ed.sub(i),_))}i.add(iu)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),$c.copy(r.boundingSphere),$c.applyMatrix4(c),zs.copy(t.ray).recast(t.near),!($c.containsPoint(zs.origin)===!1&&(zs.intersectSphere($c,fv)===null||zs.origin.distanceToSquared(fv)>(t.far-t.near)**2))&&(uv.copy(c).invert(),zs.copy(t.ray).applyMatrix4(uv),!(r.boundingBox!==null&&zs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,zs)))}_computeIntersections(t,i,r){let l;const c=this.geometry,f=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,v=c.groups,E=c.drawRange;if(d!==null)if(Array.isArray(f))for(let M=0,b=v.length;M<b;M++){const y=v[M],x=f[y.materialIndex],w=Math.max(y.start,E.start),U=Math.min(d.count,Math.min(y.start+y.count,E.start+E.count));for(let N=w,O=U;N<O;N+=3){const F=d.getX(N),I=d.getX(N+1),X=d.getX(N+2);l=su(this,x,t,r,p,_,g,F,I,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const M=Math.max(0,E.start),b=Math.min(d.count,E.start+E.count);for(let y=M,x=b;y<x;y+=3){const w=d.getX(y),U=d.getX(y+1),N=d.getX(y+2);l=su(this,f,t,r,p,_,g,w,U,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let M=0,b=v.length;M<b;M++){const y=v[M],x=f[y.materialIndex],w=Math.max(y.start,E.start),U=Math.min(m.count,Math.min(y.start+y.count,E.start+E.count));for(let N=w,O=U;N<O;N+=3){const F=N,I=N+1,X=N+2;l=su(this,x,t,r,p,_,g,F,I,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const M=Math.max(0,E.start),b=Math.min(m.count,E.start+E.count);for(let y=M,x=b;y<x;y+=3){const w=y,U=y+1,N=y+2;l=su(this,f,t,r,p,_,g,w,U,N),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function PT(a,t,i,r,l,c,f,d){let m;if(t.side===oi?m=r.intersectTriangle(f,c,l,!0,d):m=r.intersectTriangle(l,c,f,t.side===vs,d),m===null)return null;au.copy(d),au.applyMatrix4(a.matrixWorld);const p=i.ray.origin.distanceTo(au);return p<i.near||p>i.far?null:{distance:p,point:au.clone(),object:a}}function su(a,t,i,r,l,c,f,d,m,p){a.getVertexPosition(d,tu),a.getVertexPosition(m,eu),a.getVertexPosition(p,nu);const _=PT(a,t,i,r,tu,eu,nu,hv);if(_){const g=new k;ki.getBarycoord(hv,tu,eu,nu,g),l&&(_.uv=ki.getInterpolatedAttribute(l,d,m,p,g,new le)),c&&(_.uv1=ki.getInterpolatedAttribute(c,d,m,p,g,new le)),f&&(_.normal=ki.getInterpolatedAttribute(f,d,m,p,g,new k),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:m,c:p,normal:new k,materialIndex:0};ki.getNormal(tu,eu,nu,v.normal),_.face=v,_.barycoord=g}return _}class vn extends zn{constructor(t=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const m=[],p=[],_=[],g=[];let v=0,E=0;M("z","y","x",-1,-1,r,i,t,f,c,0),M("z","y","x",1,-1,r,i,-t,f,c,1),M("x","z","y",1,1,t,r,i,l,f,2),M("x","z","y",1,-1,t,r,-i,l,f,3),M("x","y","z",1,-1,t,i,r,l,c,4),M("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2));function M(b,y,x,w,U,N,O,F,I,X,A){const D=N/I,G=O/X,Z=N/2,J=O/2,ot=F/2,rt=I+1,B=X+1;let z=0,$=0;const ct=new k;for(let dt=0;dt<B;dt++){const L=dt*G-J;for(let tt=0;tt<rt;tt++){const mt=tt*D-Z;ct[b]=mt*w,ct[y]=L*U,ct[x]=ot,p.push(ct.x,ct.y,ct.z),ct[b]=0,ct[y]=0,ct[x]=F>0?1:-1,_.push(ct.x,ct.y,ct.z),g.push(tt/I),g.push(1-dt/X),z+=1}}for(let dt=0;dt<X;dt++)for(let L=0;L<I;L++){const tt=v+L+rt*dt,mt=v+L+rt*(dt+1),St=v+(L+1)+rt*(dt+1),Ot=v+(L+1)+rt*dt;m.push(tt,mt,Ot),m.push(mt,St,Ot),$+=6}d.addGroup(E,$,A),E+=$,v+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lo(a){const t={};for(const i in a){t[i]={};for(const r in a[i]){const l=a[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Kn(a){const t={};for(let i=0;i<a.length;i++){const r=lo(a[i]);for(const l in r)t[l]=r[l]}return t}function FT(a){const t=[];for(let i=0;i<a.length;i++)t.push(a[i].clone());return t}function zE(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const BT={clone:lo,merge:Kn};var zT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ra extends Dl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zT,this.fragmentShader=HT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lo(t.uniforms),this.uniformsGroups=FT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class HE extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new k,dv=new le,pv=new le;class wi extends HE{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Cp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cp*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,i){return this.getViewBounds(t,dv,pv),i.subVectors(pv,dv)}setViewOffset(t,i,r,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Au*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;c+=f.offsetX*l/m,i-=f.offsetY*r/p,l*=f.width/m,r*=f.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Wr=-90,qr=1;class GT extends An{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(Wr,qr,t,i);l.layers=this.layers,this.add(l);const c=new wi(Wr,qr,t,i);c.layers=this.layers,this.add(c);const f=new wi(Wr,qr,t,i);f.layers=this.layers,this.add(f);const d=new wi(Wr,qr,t,i);d.layers=this.layers,this.add(d);const m=new wi(Wr,qr,t,i);m.layers=this.layers,this.add(m);const p=new wi(Wr,qr,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,d,m]=i;for(const p of i)this.remove(p);if(t===ta)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Du)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,m,p,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,f),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,m),t.setRenderTarget(r,4,l),t.render(i,p),r.texture.generateMipmaps=b,t.setRenderTarget(r,5,l),t.render(i,_),t.setRenderTarget(g,v,E),t.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class GE extends jn{constructor(t=[],i=Qs,r,l,c,f,d,m,p,_){super(t,i,r,l,c,f,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class VE extends na{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new GE(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new vn(5,5,5),c=new ra({name:"CubemapFromEquirect",uniforms:lo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:oi,blending:Ua});c.uniforms.tEquirect.value=i;const f=new Ht(l,c),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=qn),new GT(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,r,l);t.setRenderTarget(c)}}class ru extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VT={type:"move"};class Sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ru,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ru,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ru,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,f=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){f=!0;for(const b of t.hand.values()){const y=i.getJointPose(b,r),x=this._getHandJoint(p,b);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],v=_.position.distanceTo(g.position),E=.02,M=.005;p.inputState.pinching&&v>E+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=E-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(VT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new ru;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}class kT extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sa,this.environmentIntensity=1,this.environmentRotation=new sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class XT extends jn{constructor(t=null,i=1,r=1,l,c,f,d,m,p=Bn,_=Bn,g,v){super(null,f,d,m,p,_,l,c,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yd=new k,YT=new k,WT=new he;class ms{constructor(t=new k(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=yd.subVectors(r,i).cross(YT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(yd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||WT.getNormalMatrix(t),l=this.coplanarPoint(yd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new Pu,qT=new le(.5,.5),ou=new k;class kE{constructor(t=new ms,i=new ms,r=new ms,l=new ms,c=new ms,f=new ms){this.planes=[t,i,r,l,c,f]}set(t,i,r,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=ta,r=!1){const l=this.planes,c=t.elements,f=c[0],d=c[1],m=c[2],p=c[3],_=c[4],g=c[5],v=c[6],E=c[7],M=c[8],b=c[9],y=c[10],x=c[11],w=c[12],U=c[13],N=c[14],O=c[15];if(l[0].setComponents(p-f,E-_,x-M,O-w).normalize(),l[1].setComponents(p+f,E+_,x+M,O+w).normalize(),l[2].setComponents(p+d,E+g,x+b,O+U).normalize(),l[3].setComponents(p-d,E-g,x-b,O-U).normalize(),r)l[4].setComponents(m,v,y,N).normalize(),l[5].setComponents(p-m,E-v,x-y,O-N).normalize();else if(l[4].setComponents(p-m,E-v,x-y,O-N).normalize(),i===ta)l[5].setComponents(p+m,E+v,x+y,O+N).normalize();else if(i===Du)l[5].setComponents(m,v,y,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);const i=qT.distanceTo(t.center);return Hs.radius=.7071067811865476+i,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(ou.x=l.normal.x>0?t.max.x:t.min.x,ou.y=l.normal.y>0?t.max.y:t.min.y,ou.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(ou)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zp extends Dl{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Nu=new k,Uu=new k,mv=new nn,fl=new Fu,lu=new Pu,Md=new k,_v=new k;class Da extends An{constructor(t=new zn,i=new Zp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Nu.fromBufferAttribute(i,l-1),Uu.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Nu.distanceTo(Uu);t.setAttribute("lineDistance",new je(r,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),lu.copy(r.boundingSphere),lu.applyMatrix4(l),lu.radius+=c,t.ray.intersectsSphere(lu)===!1)return;mv.copy(l).invert(),fl.copy(t.ray).applyMatrix4(mv);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,_=r.index,v=r.attributes.position;if(_!==null){const E=Math.max(0,f.start),M=Math.min(_.count,f.start+f.count);for(let b=E,y=M-1;b<y;b+=p){const x=_.getX(b),w=_.getX(b+1),U=cu(this,t,fl,m,x,w,b);U&&i.push(U)}if(this.isLineLoop){const b=_.getX(M-1),y=_.getX(E),x=cu(this,t,fl,m,b,y,M-1);x&&i.push(x)}}else{const E=Math.max(0,f.start),M=Math.min(v.count,f.start+f.count);for(let b=E,y=M-1;b<y;b+=p){const x=cu(this,t,fl,m,b,b+1,b);x&&i.push(x)}if(this.isLineLoop){const b=cu(this,t,fl,m,M-1,E,M-1);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function cu(a,t,i,r,l,c,f){const d=a.geometry.attributes.position;if(Nu.fromBufferAttribute(d,l),Uu.fromBufferAttribute(d,c),i.distanceSqToSegment(Nu,Uu,Md,_v)>r)return;Md.applyMatrix4(a.matrixWorld);const p=t.ray.origin.distanceTo(Md);if(!(p<t.near||p>t.far))return{distance:p,point:_v.clone().applyMatrix4(a.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:a}}const gv=new k,vv=new k;class jT extends Da{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)gv.fromBufferAttribute(i,l),vv.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+gv.distanceTo(vv);t.setAttribute("lineDistance",new je(r,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rl extends jn{constructor(t,i,r=aa,l,c,f,d=Bn,m=Bn,p,_=Ia,g=1){if(_!==Ia&&_!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,c,f,d,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ZT extends Rl{constructor(t,i=aa,r=Qs,l,c,f=Bn,d=Bn,m,p=Ia){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,r,l,c,f,d,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class XE extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yn extends zn{constructor(t=1,i=1,r=1,l=32,c=1,f=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],g=[],v=[],E=[];let M=0;const b=[],y=r/2;let x=0;w(),f===!1&&(t>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(E,2));function w(){const N=new k,O=new k;let F=0;const I=(i-t)/r;for(let X=0;X<=c;X++){const A=[],D=X/c,G=D*(i-t)+t;for(let Z=0;Z<=l;Z++){const J=Z/l,ot=J*m+d,rt=Math.sin(ot),B=Math.cos(ot);O.x=G*rt,O.y=-D*r+y,O.z=G*B,g.push(O.x,O.y,O.z),N.set(rt,I,B).normalize(),v.push(N.x,N.y,N.z),E.push(J,1-D),A.push(M++)}b.push(A)}for(let X=0;X<l;X++)for(let A=0;A<c;A++){const D=b[A][X],G=b[A+1][X],Z=b[A+1][X+1],J=b[A][X+1];(t>0||A!==0)&&(_.push(D,G,J),F+=3),(i>0||A!==c-1)&&(_.push(G,Z,J),F+=3)}p.addGroup(x,F,0),x+=F}function U(N){const O=M,F=new le,I=new k;let X=0;const A=N===!0?t:i,D=N===!0?1:-1;for(let Z=1;Z<=l;Z++)g.push(0,y*D,0),v.push(0,D,0),E.push(.5,.5),M++;const G=M;for(let Z=0;Z<=l;Z++){const ot=Z/l*m+d,rt=Math.cos(ot),B=Math.sin(ot);I.x=A*B,I.y=y*D,I.z=A*rt,g.push(I.x,I.y,I.z),v.push(0,D,0),F.x=rt*.5+.5,F.y=B*.5*D+.5,E.push(F.x,F.y),M++}for(let Z=0;Z<l;Z++){const J=O+Z,ot=G+Z;N===!0?_.push(ot,ot+1,J):_.push(ot+1,ot,J),X+=3}p.addGroup(x,X,N===!0?1:2),x+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kp extends zn{constructor(t=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:l};const c=[],f=[];d(l),p(r),_(),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(c.slice(),3)),this.setAttribute("uv",new je(f,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(w){const U=new k,N=new k,O=new k;for(let F=0;F<i.length;F+=3)E(i[F+0],U),E(i[F+1],N),E(i[F+2],O),m(U,N,O,w)}function m(w,U,N,O){const F=O+1,I=[];for(let X=0;X<=F;X++){I[X]=[];const A=w.clone().lerp(N,X/F),D=U.clone().lerp(N,X/F),G=F-X;for(let Z=0;Z<=G;Z++)Z===0&&X===F?I[X][Z]=A:I[X][Z]=A.clone().lerp(D,Z/G)}for(let X=0;X<F;X++)for(let A=0;A<2*(F-X)-1;A++){const D=Math.floor(A/2);A%2===0?(v(I[X][D+1]),v(I[X+1][D]),v(I[X][D])):(v(I[X][D+1]),v(I[X+1][D+1]),v(I[X+1][D]))}}function p(w){const U=new k;for(let N=0;N<c.length;N+=3)U.x=c[N+0],U.y=c[N+1],U.z=c[N+2],U.normalize().multiplyScalar(w),c[N+0]=U.x,c[N+1]=U.y,c[N+2]=U.z}function _(){const w=new k;for(let U=0;U<c.length;U+=3){w.x=c[U+0],w.y=c[U+1],w.z=c[U+2];const N=y(w)/2/Math.PI+.5,O=x(w)/Math.PI+.5;f.push(N,1-O)}M(),g()}function g(){for(let w=0;w<f.length;w+=6){const U=f[w+0],N=f[w+2],O=f[w+4],F=Math.max(U,N,O),I=Math.min(U,N,O);F>.9&&I<.1&&(U<.2&&(f[w+0]+=1),N<.2&&(f[w+2]+=1),O<.2&&(f[w+4]+=1))}}function v(w){c.push(w.x,w.y,w.z)}function E(w,U){const N=w*3;U.x=t[N+0],U.y=t[N+1],U.z=t[N+2]}function M(){const w=new k,U=new k,N=new k,O=new k,F=new le,I=new le,X=new le;for(let A=0,D=0;A<c.length;A+=9,D+=6){w.set(c[A+0],c[A+1],c[A+2]),U.set(c[A+3],c[A+4],c[A+5]),N.set(c[A+6],c[A+7],c[A+8]),F.set(f[D+0],f[D+1]),I.set(f[D+2],f[D+3]),X.set(f[D+4],f[D+5]),O.copy(w).add(U).add(N).divideScalar(3);const G=y(O);b(F,D+0,w,G),b(I,D+2,U,G),b(X,D+4,N,G)}}function b(w,U,N,O){O<0&&w.x===1&&(f[U]=w.x-1),N.x===0&&N.z===0&&(f[U]=O/2/Math.PI+.5)}function y(w){return Math.atan2(w.z,-w.x)}function x(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kp(t.vertices,t.indices,t.radius,t.detail)}}class Jr extends Kp{constructor(t=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Jr(t.radius,t.detail)}}class co extends zn{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(r),m=Math.floor(l),p=d+1,_=m+1,g=t/d,v=i/m,E=[],M=[],b=[],y=[];for(let x=0;x<_;x++){const w=x*v-f;for(let U=0;U<p;U++){const N=U*g-c;M.push(N,-w,0),b.push(0,0,1),y.push(U/d),y.push(1-x/m)}}for(let x=0;x<m;x++)for(let w=0;w<d;w++){const U=w+p*x,N=w+p*(x+1),O=w+1+p*(x+1),F=w+1+p*x;E.push(U,N,F),E.push(N,O,F)}this.setIndex(E),this.setAttribute("position",new je(M,3)),this.setAttribute("normal",new je(b,3)),this.setAttribute("uv",new je(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new co(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qp extends zn{constructor(t=1,i=32,r=16,l=0,c=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const m=Math.min(f+d,Math.PI);let p=0;const _=[],g=new k,v=new k,E=[],M=[],b=[],y=[];for(let x=0;x<=r;x++){const w=[],U=x/r;let N=0;x===0&&f===0?N=.5/i:x===r&&m===Math.PI&&(N=-.5/i);for(let O=0;O<=i;O++){const F=O/i;g.x=-t*Math.cos(l+F*c)*Math.sin(f+U*d),g.y=t*Math.cos(f+U*d),g.z=t*Math.sin(l+F*c)*Math.sin(f+U*d),M.push(g.x,g.y,g.z),v.copy(g).normalize(),b.push(v.x,v.y,v.z),y.push(F+N,1-U),w.push(p++)}_.push(w)}for(let x=0;x<r;x++)for(let w=0;w<i;w++){const U=_[x][w+1],N=_[x][w],O=_[x+1][w],F=_[x+1][w+1];(x!==0||f>0)&&E.push(U,N,F),(x!==r-1||m<Math.PI)&&E.push(N,O,F)}this.setIndex(E),this.setAttribute("position",new je(M,3)),this.setAttribute("normal",new je(b,3)),this.setAttribute("uv",new je(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qs extends zn{constructor(t=1,i=.4,r=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:l,arc:c},r=Math.floor(r),l=Math.floor(l);const f=[],d=[],m=[],p=[],_=new k,g=new k,v=new k;for(let E=0;E<=r;E++)for(let M=0;M<=l;M++){const b=M/l*c,y=E/r*Math.PI*2;g.x=(t+i*Math.cos(y))*Math.cos(b),g.y=(t+i*Math.cos(y))*Math.sin(b),g.z=i*Math.sin(y),d.push(g.x,g.y,g.z),_.x=t*Math.cos(b),_.y=t*Math.sin(b),v.subVectors(g,_).normalize(),m.push(v.x,v.y,v.z),p.push(M/l),p.push(E/r)}for(let E=1;E<=r;E++)for(let M=1;M<=l;M++){const b=(l+1)*E+M-1,y=(l+1)*(E-1)+M-1,x=(l+1)*(E-1)+M,w=(l+1)*E+M;f.push(b,y,w),f.push(y,x,w)}this.setIndex(f),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(m,3)),this.setAttribute("uv",new je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class KT extends ra{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class QT extends Dl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class JT extends Dl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Td={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class $T{constructor(t,i,r){const l=this;let c=!1,f=0,d=0,m;const p=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=r,this._abortController=null,this.itemStart=function(_){d++,c===!1&&l.onStart!==void 0&&l.onStart(_,f,d),c=!0},this.itemEnd=function(_){f++,l.onProgress!==void 0&&l.onProgress(_,f,d),f===d&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return m?m(_):_},this.setURLModifier=function(_){return m=_,this},this.addHandler=function(_,g){return p.push(_,g),this},this.removeHandler=function(_){const g=p.indexOf(_);return g!==-1&&p.splice(g,2),this},this.getHandler=function(_){for(let g=0,v=p.length;g<v;g+=2){const E=p[g],M=p[g+1];if(E.global&&(E.lastIndex=0),E.test(_))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const tb=new $T;class Jp{constructor(t){this.manager=t!==void 0?t:tb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const r=this;return new Promise(function(l,c){r.load(t,l,i,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Jp.DEFAULT_MATERIAL_NAME="__DEFAULT";const jr=new WeakMap;class eb extends Jp{constructor(t){super(t)}load(t,i,r,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,f=Td.get(`image:${t}`);if(f!==void 0){if(f.complete===!0)c.manager.itemStart(t),setTimeout(function(){i&&i(f),c.manager.itemEnd(t)},0);else{let g=jr.get(f);g===void 0&&(g=[],jr.set(f,g)),g.push({onLoad:i,onError:l})}return f}const d=bl("img");function m(){_(),i&&i(this);const g=jr.get(this)||[];for(let v=0;v<g.length;v++){const E=g[v];E.onLoad&&E.onLoad(this)}jr.delete(this),c.manager.itemEnd(t)}function p(g){_(),l&&l(g),Td.remove(`image:${t}`);const v=jr.get(this)||[];for(let E=0;E<v.length;E++){const M=v[E];M.onError&&M.onError(g)}jr.delete(this),c.manager.itemError(t),c.manager.itemEnd(t)}function _(){d.removeEventListener("load",m,!1),d.removeEventListener("error",p,!1)}return d.addEventListener("load",m,!1),d.addEventListener("error",p,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Td.add(`image:${t}`,d),c.manager.itemStart(t),d.src=t,d}}class nb extends Jp{constructor(t){super(t)}load(t,i,r,l){const c=new jn,f=new eb(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(t,function(d){c.image=d,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}class ib extends An{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new we(t),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class YE extends HE{constructor(t=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,f=r+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,f=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ab extends ib{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class sb extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const xv=new nn;class rb{constructor(t,i,r=0,l=1/0){this.ray=new Fu(t,i),this.near=r,this.far=l,this.camera=null,this.layers=new jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):be("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return xv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xv),this}intersectObject(t,i=!0,r=[]){return wp(t,this,r,i),r.sort(Ev),r}intersectObjects(t,i=!0,r=[]){for(let l=0,c=t.length;l<c;l++)wp(t[l],this,r,i);return r.sort(Ev),r}}function Ev(a,t){return a.distance-t.distance}function wp(a,t,i,r){let l=!0;if(a.layers.test(t.layers)&&a.raycast(t,i)===!1&&(l=!1),l===!0&&r===!0){const c=a.children;for(let f=0,d=c.length;f<d;f++)wp(c[f],t,i,!0)}}class Sv{constructor(t=1,i=0,r=0){this.radius=t,this.phi=i,this.theta=r}set(t,i,r){return this.radius=t,this.phi=i,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,r){return this.radius=Math.sqrt(t*t+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(ve(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ob extends jT{constructor(t=10,i=10,r=4473924,l=8947848){r=new we(r),l=new we(l);const c=i/2,f=t/i,d=t/2,m=[],p=[];for(let v=0,E=0,M=-d;v<=i;v++,M+=f){m.push(-d,0,M,d,0,M),m.push(M,0,-d,M,0,d);const b=v===c?r:l;b.toArray(p,E),E+=3,b.toArray(p,E),E+=3,b.toArray(p,E),E+=3,b.toArray(p,E),E+=3}const _=new zn;_.setAttribute("position",new je(m,3)),_.setAttribute("color",new je(p,3));const g=new Zp({vertexColors:!0,toneMapped:!1});super(_,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class WE extends Js{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){ie("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function yv(a,t,i,r){const l=lb(r);switch(i){case NE:return a*t;case LE:return a*t/l.components*l.byteLength;case Vp:return a*t/l.components*l.byteLength;case ro:return a*t*2/l.components*l.byteLength;case kp:return a*t*2/l.components*l.byteLength;case UE:return a*t*3/l.components*l.byteLength;case Xi:return a*t*4/l.components*l.byteLength;case Xp:return a*t*4/l.components*l.byteLength;case yu:case Mu:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Tu:case bu:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Qd:case $d:return Math.max(a,16)*Math.max(t,8)/4;case Kd:case Jd:return Math.max(a,8)*Math.max(t,8)/2;case tp:case ep:case ip:case ap:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case np:case sp:case rp:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case op:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case lp:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case cp:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case up:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case fp:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case hp:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case dp:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case pp:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case mp:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case _p:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case gp:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case vp:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case xp:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Ep:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Sp:case yp:case Mp:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Tp:case bp:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Ap:case Rp:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function lb(a){switch(a){case Di:case RE:return{byteLength:1,components:1};case Ml:case CE:case Oa:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case aa:case zp:case $i:return{byteLength:4,components:1};case wE:case DE:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qE(){let a=null,t=!1,i=null,r=null;function l(c,f){i(c,f),r=a.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=a.requestAnimationFrame(l),t=!0)},stop:function(){a.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){a=c}}}function cb(a){const t=new WeakMap;function i(d,m){const p=d.array,_=d.usage,g=p.byteLength,v=a.createBuffer();a.bindBuffer(m,v),a.bufferData(m,p,_),d.onUploadCallback();let E;if(p instanceof Float32Array)E=a.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=a.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?E=a.HALF_FLOAT:E=a.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=a.SHORT;else if(p instanceof Uint32Array)E=a.UNSIGNED_INT;else if(p instanceof Int32Array)E=a.INT;else if(p instanceof Int8Array)E=a.BYTE;else if(p instanceof Uint8Array)E=a.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,m,p){const _=m.array,g=m.updateRanges;if(a.bindBuffer(p,d),g.length===0)a.bufferSubData(p,0,_);else{g.sort((E,M)=>E.start-M.start);let v=0;for(let E=1;E<g.length;E++){const M=g[v],b=g[E];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++v,g[v]=b)}g.length=v+1;for(let E=0,M=g.length;E<M;E++){const b=g[E];a.bufferSubData(p,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(a.deleteBuffer(m.buffer),t.delete(d))}function f(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:f}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_b=`#ifdef USE_AOMAP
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
#endif`,gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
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
#endif`,Tb=`#ifdef USE_BUMPMAP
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ib=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qb=`#ifdef USE_GRADIENTMAP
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
}`,Jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eA=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,nA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,iA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oA=`PhysicalMaterial material;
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
#endif`,lA=`uniform sampler2D dfgLUT;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
}`,cA=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,fA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_A=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xA=`#if defined( USE_POINTS_UV )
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
#endif`,EA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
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
#endif`,AA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,UA=`#ifdef USE_NORMALMAP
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
#endif`,LA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,WA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,jA=`float getShadowMask() {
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
}`,ZA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KA=`#ifdef USE_SKINNING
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
#endif`,QA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JA=`#ifdef USE_SKINNING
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
#endif`,$A=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
void main () {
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,R1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,D1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,U1=`#define PHONG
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,L1=`#define STANDARD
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
}`,O1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,P1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:ub,alphahash_pars_fragment:fb,alphamap_fragment:hb,alphamap_pars_fragment:db,alphatest_fragment:pb,alphatest_pars_fragment:mb,aomap_fragment:_b,aomap_pars_fragment:gb,batching_pars_vertex:vb,batching_vertex:xb,begin_vertex:Eb,beginnormal_vertex:Sb,bsdfs:yb,iridescence_fragment:Mb,bumpmap_pars_fragment:Tb,clipping_planes_fragment:bb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Rb,clipping_planes_vertex:Cb,color_fragment:wb,color_pars_fragment:Db,color_pars_vertex:Nb,color_vertex:Ub,common:Lb,cube_uv_reflection_fragment:Ob,defaultnormal_vertex:Ib,displacementmap_pars_vertex:Pb,displacementmap_vertex:Fb,emissivemap_fragment:Bb,emissivemap_pars_fragment:zb,colorspace_fragment:Hb,colorspace_pars_fragment:Gb,envmap_fragment:Vb,envmap_common_pars_fragment:kb,envmap_pars_fragment:Xb,envmap_pars_vertex:Yb,envmap_physical_pars_fragment:nA,envmap_vertex:Wb,fog_vertex:qb,fog_pars_vertex:jb,fog_fragment:Zb,fog_pars_fragment:Kb,gradientmap_pars_fragment:Qb,lightmap_pars_fragment:Jb,lights_lambert_fragment:$b,lights_lambert_pars_fragment:tA,lights_pars_begin:eA,lights_toon_fragment:iA,lights_toon_pars_fragment:aA,lights_phong_fragment:sA,lights_phong_pars_fragment:rA,lights_physical_fragment:oA,lights_physical_pars_fragment:lA,lights_fragment_begin:cA,lights_fragment_maps:uA,lights_fragment_end:fA,logdepthbuf_fragment:hA,logdepthbuf_pars_fragment:dA,logdepthbuf_pars_vertex:pA,logdepthbuf_vertex:mA,map_fragment:_A,map_pars_fragment:gA,map_particle_fragment:vA,map_particle_pars_fragment:xA,metalnessmap_fragment:EA,metalnessmap_pars_fragment:SA,morphinstance_vertex:yA,morphcolor_vertex:MA,morphnormal_vertex:TA,morphtarget_pars_vertex:bA,morphtarget_vertex:AA,normal_fragment_begin:RA,normal_fragment_maps:CA,normal_pars_fragment:wA,normal_pars_vertex:DA,normal_vertex:NA,normalmap_pars_fragment:UA,clearcoat_normal_fragment_begin:LA,clearcoat_normal_fragment_maps:OA,clearcoat_pars_fragment:IA,iridescence_pars_fragment:PA,opaque_fragment:FA,packing:BA,premultiplied_alpha_fragment:zA,project_vertex:HA,dithering_fragment:GA,dithering_pars_fragment:VA,roughnessmap_fragment:kA,roughnessmap_pars_fragment:XA,shadowmap_pars_fragment:YA,shadowmap_pars_vertex:WA,shadowmap_vertex:qA,shadowmask_pars_fragment:jA,skinbase_vertex:ZA,skinning_pars_vertex:KA,skinning_vertex:QA,skinnormal_vertex:JA,specularmap_fragment:$A,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:a1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:o1,worldpos_vertex:l1,background_vert:c1,background_frag:u1,backgroundCube_vert:f1,backgroundCube_frag:h1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:_1,distance_vert:g1,distance_frag:v1,equirect_vert:x1,equirect_frag:E1,linedashed_vert:S1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:T1,meshlambert_vert:b1,meshlambert_frag:A1,meshmatcap_vert:R1,meshmatcap_frag:C1,meshnormal_vert:w1,meshnormal_frag:D1,meshphong_vert:N1,meshphong_frag:U1,meshphysical_vert:L1,meshphysical_frag:O1,meshtoon_vert:I1,meshtoon_frag:P1,points_vert:F1,points_frag:B1,shadow_vert:z1,shadow_frag:H1,sprite_vert:G1,sprite_frag:V1},It={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ji={basic:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new we(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Kn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Kn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Kn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new we(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Kn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Kn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Kn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Kn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Kn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Kn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Kn([It.lights,It.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ji.physical={uniforms:Kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const uu={r:0,b:0,g:0},Gs=new sa,k1=new nn;function X1(a,t,i,r,l,c,f){const d=new we(0);let m=c===!0?0:1,p,_,g=null,v=0,E=null;function M(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:t).get(N)),N}function b(U){let N=!1;const O=M(U);O===null?x(d,m):O&&O.isColor&&(x(O,1),N=!0);const F=a.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(a.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function y(U,N){const O=M(N);O&&(O.isCubeTexture||O.mapping===Iu)?(_===void 0&&(_=new Ht(new vn(1,1,1),new ra({name:"BackgroundCubeMaterial",uniforms:lo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,I,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Gs.copy(N.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),_.material.uniforms.envMap.value=O,_.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(Gs)),_.material.toneMapped=Ae.getTransfer(O.colorSpace)!==Ge,(g!==O||v!==O.version||E!==a.toneMapping)&&(_.material.needsUpdate=!0,g=O,v=O.version,E=a.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):O&&O.isTexture&&(p===void 0&&(p=new Ht(new co(2,2),new ra({name:"BackgroundMaterial",uniforms:lo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=O,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ae.getTransfer(O.colorSpace)!==Ge,O.matrixAutoUpdate===!0&&O.updateMatrix(),p.material.uniforms.uvTransform.value.copy(O.matrix),(g!==O||v!==O.version||E!==a.toneMapping)&&(p.material.needsUpdate=!0,g=O,v=O.version,E=a.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function x(U,N){U.getRGB(uu,zE(a)),r.buffers.color.setClear(uu.r,uu.g,uu.b,N,f)}function w(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,N=1){d.set(U),m=N,x(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,x(d,m)},render:b,addToRenderList:y,dispose:w}}function Y1(a,t){const i=a.getParameter(a.MAX_VERTEX_ATTRIBS),r={},l=v(null);let c=l,f=!1;function d(D,G,Z,J,ot){let rt=!1;const B=g(J,Z,G);c!==B&&(c=B,p(c.object)),rt=E(D,J,Z,ot),rt&&M(D,J,Z,ot),ot!==null&&t.update(ot,a.ELEMENT_ARRAY_BUFFER),(rt||f)&&(f=!1,N(D,G,Z,J),ot!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function m(){return a.createVertexArray()}function p(D){return a.bindVertexArray(D)}function _(D){return a.deleteVertexArray(D)}function g(D,G,Z){const J=Z.wireframe===!0;let ot=r[D.id];ot===void 0&&(ot={},r[D.id]=ot);let rt=ot[G.id];rt===void 0&&(rt={},ot[G.id]=rt);let B=rt[J];return B===void 0&&(B=v(m()),rt[J]=B),B}function v(D){const G=[],Z=[],J=[];for(let ot=0;ot<i;ot++)G[ot]=0,Z[ot]=0,J[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Z,attributeDivisors:J,object:D,attributes:{},index:null}}function E(D,G,Z,J){const ot=c.attributes,rt=G.attributes;let B=0;const z=Z.getAttributes();for(const $ in z)if(z[$].location>=0){const dt=ot[$];let L=rt[$];if(L===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(L=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(L=D.instanceColor)),dt===void 0||dt.attribute!==L||L&&dt.data!==L.data)return!0;B++}return c.attributesNum!==B||c.index!==J}function M(D,G,Z,J){const ot={},rt=G.attributes;let B=0;const z=Z.getAttributes();for(const $ in z)if(z[$].location>=0){let dt=rt[$];dt===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor));const L={};L.attribute=dt,dt&&dt.data&&(L.data=dt.data),ot[$]=L,B++}c.attributes=ot,c.attributesNum=B,c.index=J}function b(){const D=c.newAttributes;for(let G=0,Z=D.length;G<Z;G++)D[G]=0}function y(D){x(D,0)}function x(D,G){const Z=c.newAttributes,J=c.enabledAttributes,ot=c.attributeDivisors;Z[D]=1,J[D]===0&&(a.enableVertexAttribArray(D),J[D]=1),ot[D]!==G&&(a.vertexAttribDivisor(D,G),ot[D]=G)}function w(){const D=c.newAttributes,G=c.enabledAttributes;for(let Z=0,J=G.length;Z<J;Z++)G[Z]!==D[Z]&&(a.disableVertexAttribArray(Z),G[Z]=0)}function U(D,G,Z,J,ot,rt,B){B===!0?a.vertexAttribIPointer(D,G,Z,ot,rt):a.vertexAttribPointer(D,G,Z,J,ot,rt)}function N(D,G,Z,J){b();const ot=J.attributes,rt=Z.getAttributes(),B=G.defaultAttributeValues;for(const z in rt){const $=rt[z];if($.location>=0){let ct=ot[z];if(ct===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor)),ct!==void 0){const dt=ct.normalized,L=ct.itemSize,tt=t.get(ct);if(tt===void 0)continue;const mt=tt.buffer,St=tt.type,Ot=tt.bytesPerElement,it=St===a.INT||St===a.UNSIGNED_INT||ct.gpuType===zp;if(ct.isInterleavedBufferAttribute){const ft=ct.data,Rt=ft.stride,Xt=ct.offset;if(ft.isInstancedInterleavedBuffer){for(let Gt=0;Gt<$.locationSize;Gt++)x($.location+Gt,ft.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<$.locationSize;Gt++)y($.location+Gt);a.bindBuffer(a.ARRAY_BUFFER,mt);for(let Gt=0;Gt<$.locationSize;Gt++)U($.location+Gt,L/$.locationSize,St,dt,Rt*Ot,(Xt+L/$.locationSize*Gt)*Ot,it)}else{if(ct.isInstancedBufferAttribute){for(let ft=0;ft<$.locationSize;ft++)x($.location+ft,ct.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ft=0;ft<$.locationSize;ft++)y($.location+ft);a.bindBuffer(a.ARRAY_BUFFER,mt);for(let ft=0;ft<$.locationSize;ft++)U($.location+ft,L/$.locationSize,St,dt,L*Ot,L/$.locationSize*ft*Ot,it)}}else if(B!==void 0){const dt=B[z];if(dt!==void 0)switch(dt.length){case 2:a.vertexAttrib2fv($.location,dt);break;case 3:a.vertexAttrib3fv($.location,dt);break;case 4:a.vertexAttrib4fv($.location,dt);break;default:a.vertexAttrib1fv($.location,dt)}}}}w()}function O(){X();for(const D in r){const G=r[D];for(const Z in G){const J=G[Z];for(const ot in J)_(J[ot].object),delete J[ot];delete G[Z]}delete r[D]}}function F(D){if(r[D.id]===void 0)return;const G=r[D.id];for(const Z in G){const J=G[Z];for(const ot in J)_(J[ot].object),delete J[ot];delete G[Z]}delete r[D.id]}function I(D){for(const G in r){const Z=r[G];if(Z[D.id]===void 0)continue;const J=Z[D.id];for(const ot in J)_(J[ot].object),delete J[ot];delete Z[D.id]}}function X(){A(),f=!0,c!==l&&(c=l,p(c.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:F,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:y,disableUnusedAttributes:w}}function W1(a,t,i){let r;function l(p){r=p}function c(p,_){a.drawArrays(r,p,_),i.update(_,r,1)}function f(p,_,g){g!==0&&(a.drawArraysInstanced(r,p,_,g),i.update(_,r,g))}function d(p,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,g);let E=0;for(let M=0;M<g;M++)E+=_[M];i.update(E,r,1)}function m(p,_,g,v){if(g===0)return;const E=t.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<p.length;M++)f(p[M],_[M],v[M]);else{E.multiDrawArraysInstancedWEBGL(r,p,0,_,0,v,0,g);let M=0;for(let b=0;b<g;b++)M+=_[b]*v[b];i.update(M,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function q1(a,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");l=a.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(I){return!(I!==Xi&&r.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const X=I===Oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Di&&r.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==$i&&!X)}function m(I){if(I==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(ie("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),E=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),M=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_TEXTURE_SIZE),y=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),x=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),U=a.getParameter(a.MAX_VARYING_VECTORS),N=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),O=a.getParameter(a.MAX_SAMPLES),F=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:E,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:N,maxSamples:O,samples:F}}function j1(a){const t=this;let i=null,r=0,l=!1,c=!1;const f=new ms,d=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const E=g.length!==0||v||r!==0||l;return l=v,r=g.length,E},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,E){const M=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,x=a.get(g);if(!l||M===null||M.length===0||c&&!y)c?_(null):p();else{const w=c?0:r,U=w*4;let N=x.clippingState||null;m.value=N,N=_(M,v,U,E);for(let O=0;O!==U;++O)N[O]=i[O];x.clippingState=N,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(g,v,E,M){const b=g!==null?g.length:0;let y=null;if(b!==0){if(y=m.value,M!==!0||y===null){const x=E+b*4,w=v.matrixWorldInverse;d.getNormalMatrix(w),(y===null||y.length<x)&&(y=new Float32Array(x));for(let U=0,N=E;U!==b;++U,N+=4)f.copy(g[U]).applyMatrix4(w,d),f.normal.toArray(y,N),y[N+3]=f.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,y}}function Z1(a){let t=new WeakMap;function i(f,d){return d===Wd?f.mapping=Qs:d===qd&&(f.mapping=so),f}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Wd||d===qd)if(t.has(f)){const m=t.get(f).texture;return i(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new VE(m.height);return p.fromEquirectangularTexture(a,f),t.set(f,p),f.addEventListener("dispose",l),i(p.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}const gs=4,Mv=[.125,.215,.35,.446,.526,.582],js=20,K1=256,hl=new YE,Tv=new we;let bd=null,Ad=0,Rd=0,Cd=!1;const Q1=new k;class bv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,r=.1,l=100,c={}){const{size:f=256,position:d=Q1}=c;bd=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,r,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(bd,Ad,Rd),this._renderer.xr.enabled=Cd,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Qs||t.mapping===so?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bd=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Oa,format:Xi,colorSpace:oo,depthBuffer:!1},l=Av(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Av(t,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=J1(c)),this._blurMaterial=tR(c,t,i),this._ggxMaterial=$1(c,t,i)}return l}_compileMaterial(t){const i=new Ht(new zn,t);this._renderer.compile(i,hl)}_sceneToCubeUV(t,i,r,l,c){const m=new wi(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,E=g.toneMapping;g.getClearColor(Tv),g.toneMapping=ea,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new vn,new Nl({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,y=b.material;let x=!1;const w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,x=!0):(y.color.copy(Tv),x=!0);for(let U=0;U<6;U++){const N=U%3;N===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+_[U],c.y,c.z)):N===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+_[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+_[U]));const O=this._cubeSize;Zr(l,N*O,U>2?O:0,O,O),g.setRenderTarget(l),x&&g.render(b,m),g.render(t,m)}g.toneMapping=E,g.autoClear=v,t.background=w}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Qs||t.mapping===so;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;Zr(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,hl)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(t,c-1,c);i.autoClear=r}_applyGGXFilter(t,i,r){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,d=this._lodMeshes[r];d.material=f;const m=f.uniforms,p=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),g=Math.sqrt(p*p-_*_),v=0+p*1.25,E=g*v,{_lodMax:M}=this,b=this._sizeLods[r],y=3*b*(r>M-gs?r-M+gs:0),x=4*(this._cubeSize-b);m.envMap.value=t.texture,m.roughness.value=E,m.mipInt.value=M-i,Zr(c,y,x,3*b,2*b),l.setRenderTarget(c),l.render(d,hl),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=M-r,Zr(t,y,x,3*b,2*b),l.setRenderTarget(t),l.render(d,hl)}_blur(t,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,r,l,"latitudinal",c),this._halfBlur(f,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,f,d){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&be("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[l];g.material=p;const v=p.uniforms,E=this._sizeLods[r]-1,M=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*js-1),b=c/M,y=isFinite(c)?1+Math.floor(_*b):js;y>js&&ie(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${js}`);const x=[];let w=0;for(let I=0;I<js;++I){const X=I/b,A=Math.exp(-X*X/2);x.push(A),I===0?w+=A:I<y&&(w+=2*A)}for(let I=0;I<x.length;I++)x[I]=x[I]/w;v.envMap.value=t.texture,v.samples.value=y,v.weights.value=x,v.latitudinal.value=f==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:U}=this;v.dTheta.value=M,v.mipInt.value=U-r;const N=this._sizeLods[l],O=3*N*(l>U-gs?l-U+gs:0),F=4*(this._cubeSize-N);Zr(i,O,F,3*N,2*N),m.setRenderTarget(i),m.render(g,hl)}}function J1(a){const t=[],i=[],r=[];let l=a;const c=a-gs+1+Mv.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);t.push(d);let m=1/d;f>a-gs?m=Mv[f-a+gs-1]:f===0&&(m=0),i.push(m);const p=1/(d-2),_=-p,g=1+p,v=[_,_,g,_,g,g,_,_,g,g,_,g],E=6,M=6,b=3,y=2,x=1,w=new Float32Array(b*M*E),U=new Float32Array(y*M*E),N=new Float32Array(x*M*E);for(let F=0;F<E;F++){const I=F%3*2/3-1,X=F>2?0:-1,A=[I,X,0,I+2/3,X,0,I+2/3,X+1,0,I,X,0,I+2/3,X+1,0,I,X+1,0];w.set(A,b*M*F),U.set(v,y*M*F);const D=[F,F,F,F,F,F];N.set(D,x*M*F)}const O=new zn;O.setAttribute("position",new ia(w,b)),O.setAttribute("uv",new ia(U,y)),O.setAttribute("faceIndex",new ia(N,x)),r.push(new Ht(O,null)),l>gs&&l--}return{lodMeshes:r,sizeLods:t,sigmas:i}}function Av(a,t,i){const r=new na(a,t,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zr(a,t,i,r,l){a.viewport.set(t,i,r,l),a.scissor.set(t,i,r,l)}function $1(a,t,i){return new ra({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:K1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bu(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function tR(a,t,i){const r=new Float32Array(js),l=new k(0,1,0);return new ra({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Rv(){return new ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Cv(){return new ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function eR(a){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===Wd||m===qd,_=m===Qs||m===so;if(p||_){let g=t.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new bv(a)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const E=d.image;return p&&E&&E.height>0||_&&E&&l(E)?(i===null&&(i=new bv(a)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function nR(a){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=a.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Al("WebGLRenderer: "+r+" extension not supported."),l}}}function iR(a,t,i,r){const l={},c=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const M in v.attributes)t.remove(v.attributes[M]);v.removeEventListener("dispose",f),delete l[v.id];const E=c.get(v);E&&(t.remove(E),c.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(g,v){return l[v.id]===!0||(v.addEventListener("dispose",f),l[v.id]=!0,i.memory.geometries++),v}function m(g){const v=g.attributes;for(const E in v)t.update(v[E],a.ARRAY_BUFFER)}function p(g){const v=[],E=g.index,M=g.attributes.position;let b=0;if(E!==null){const w=E.array;b=E.version;for(let U=0,N=w.length;U<N;U+=3){const O=w[U+0],F=w[U+1],I=w[U+2];v.push(O,F,F,I,I,O)}}else if(M!==void 0){const w=M.array;b=M.version;for(let U=0,N=w.length/3-1;U<N;U+=3){const O=U+0,F=U+1,I=U+2;v.push(O,F,F,I,I,O)}}else return;const y=new(OE(v)?BE:FE)(v,1);y.version=b;const x=c.get(g);x&&t.remove(x),c.set(g,y)}function _(g){const v=c.get(g);if(v){const E=g.index;E!==null&&v.version<E.version&&p(g)}else p(g);return c.get(g)}return{get:d,update:m,getWireframeAttribute:_}}function aR(a,t,i){let r;function l(v){r=v}let c,f;function d(v){c=v.type,f=v.bytesPerElement}function m(v,E){a.drawElements(r,E,c,v*f),i.update(E,r,1)}function p(v,E,M){M!==0&&(a.drawElementsInstanced(r,E,c,v*f,M),i.update(E,r,M))}function _(v,E,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,c,v,0,M);let y=0;for(let x=0;x<M;x++)y+=E[x];i.update(y,r,1)}function g(v,E,M,b){if(M===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<v.length;x++)p(v[x]/f,E[x],b[x]);else{y.multiDrawElementsInstancedWEBGL(r,E,0,c,v,0,b,0,M);let x=0;for(let w=0;w<M;w++)x+=E[w]*b[w];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function sR(a){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,d){switch(i.calls++,f){case a.TRIANGLES:i.triangles+=d*(c/3);break;case a.LINES:i.lines+=d*(c/2);break;case a.LINE_STRIP:i.lines+=d*(c-1);break;case a.LINE_LOOP:i.lines+=d*c;break;case a.POINTS:i.points+=d*c;break;default:be("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function rR(a,t,i){const r=new WeakMap,l=new fn;function c(f,d,m){const p=f.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=r.get(d);if(v===void 0||v.count!==g){let D=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",D)};var E=D;v!==void 0&&v.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let N=0;M===!0&&(N=1),b===!0&&(N=2),y===!0&&(N=3);let O=d.attributes.position.count*N,F=1;O>t.maxTextureSize&&(F=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const I=new Float32Array(O*F*4*g),X=new IE(I,O,F,g);X.type=$i,X.needsUpdate=!0;const A=N*4;for(let G=0;G<g;G++){const Z=x[G],J=w[G],ot=U[G],rt=O*F*4*G;for(let B=0;B<Z.count;B++){const z=B*A;M===!0&&(l.fromBufferAttribute(Z,B),I[rt+z+0]=l.x,I[rt+z+1]=l.y,I[rt+z+2]=l.z,I[rt+z+3]=0),b===!0&&(l.fromBufferAttribute(J,B),I[rt+z+4]=l.x,I[rt+z+5]=l.y,I[rt+z+6]=l.z,I[rt+z+7]=0),y===!0&&(l.fromBufferAttribute(ot,B),I[rt+z+8]=l.x,I[rt+z+9]=l.y,I[rt+z+10]=l.z,I[rt+z+11]=ot.itemSize===4?l.w:1)}}v={count:g,texture:X,size:new le(O,F)},r.set(d,v),d.addEventListener("dispose",D)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(a,"morphTexture",f.morphTexture,i);else{let M=0;for(let y=0;y<p.length;y++)M+=p[y];const b=d.morphTargetsRelative?1:1-M;m.getUniforms().setValue(a,"morphTargetBaseInfluence",b),m.getUniforms().setValue(a,"morphTargetInfluences",p)}m.getUniforms().setValue(a,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(a,"morphTargetsTextureSize",v.size)}return{update:c}}function oR(a,t,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,_=m.geometry,g=t.get(m,_);if(l.get(g)!==p&&(t.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,a.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,a.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const v=m.skeleton;l.get(v)!==p&&(v.update(),l.set(v,p))}return g}function f(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:f}}const lR={[xE]:"LINEAR_TONE_MAPPING",[EE]:"REINHARD_TONE_MAPPING",[SE]:"CINEON_TONE_MAPPING",[yE]:"ACES_FILMIC_TONE_MAPPING",[TE]:"AGX_TONE_MAPPING",[bE]:"NEUTRAL_TONE_MAPPING",[ME]:"CUSTOM_TONE_MAPPING"};function cR(a,t,i,r,l){const c=new na(t,i,{type:a,depthBuffer:r,stencilBuffer:l}),f=new na(t,i,{type:Oa,depthBuffer:!1,stencilBuffer:!1}),d=new zn;d.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new je([0,2,0,0,2,0],2));const m=new KT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ht(d,m),_=new YE(-1,1,1,-1,0,1);let g=null,v=null,E=!1,M,b=null,y=[],x=!1;this.setSize=function(w,U){c.setSize(w,U),f.setSize(w,U);for(let N=0;N<y.length;N++){const O=y[N];O.setSize&&O.setSize(w,U)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const U=c.width,N=c.height;for(let O=0;O<y.length;O++){const F=y[O];F.setSize&&F.setSize(U,N)}},this.begin=function(w,U){if(E||w.toneMapping===ea&&y.length===0)return!1;if(b=U,U!==null){const N=U.width,O=U.height;(c.width!==N||c.height!==O)&&this.setSize(N,O)}return x===!1&&w.setRenderTarget(c),M=w.toneMapping,w.toneMapping=ea,!0},this.hasRenderPass=function(){return x},this.end=function(w,U){w.toneMapping=M,E=!0;let N=c,O=f;for(let F=0;F<y.length;F++){const I=y[F];if(I.enabled!==!1&&(I.render(w,O,N,U),I.needsSwap!==!1)){const X=N;N=O,O=X}}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,m.defines={},Ae.getTransfer(g)===Ge&&(m.defines.SRGB_TRANSFER="");const F=lR[v];F&&(m.defines[F]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(b),w.render(p,_),b=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){c.dispose(),f.dispose(),d.dispose(),m.dispose()}}const jE=new jn,Dp=new Rl(1,1),ZE=new IE,KE=new bT,QE=new GE,wv=[],Dv=[],Nv=new Float32Array(16),Uv=new Float32Array(9),Lv=new Float32Array(4);function uo(a,t,i){const r=a[0];if(r<=0||r>0)return a;const l=t*i;let c=wv[l];if(c===void 0&&(c=new Float32Array(l),wv[l]=c),t!==0){r.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,a[f].toArray(c,d)}return c}function yn(a,t){if(a.length!==t.length)return!1;for(let i=0,r=a.length;i<r;i++)if(a[i]!==t[i])return!1;return!0}function Mn(a,t){for(let i=0,r=t.length;i<r;i++)a[i]=t[i]}function zu(a,t){let i=Dv[t];i===void 0&&(i=new Int32Array(t),Dv[t]=i);for(let r=0;r!==t;++r)i[r]=a.allocateTextureUnit();return i}function uR(a,t){const i=this.cache;i[0]!==t&&(a.uniform1f(this.addr,t),i[0]=t)}function fR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;a.uniform2fv(this.addr,t),Mn(i,t)}}function hR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yn(i,t))return;a.uniform3fv(this.addr,t),Mn(i,t)}}function dR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;a.uniform4fv(this.addr,t),Mn(i,t)}}function pR(a,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;a.uniformMatrix2fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,r))return;Lv.set(r),a.uniformMatrix2fv(this.addr,!1,Lv),Mn(i,r)}}function mR(a,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;a.uniformMatrix3fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,r))return;Uv.set(r),a.uniformMatrix3fv(this.addr,!1,Uv),Mn(i,r)}}function _R(a,t){const i=this.cache,r=t.elements;if(r===void 0){if(yn(i,t))return;a.uniformMatrix4fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,r))return;Nv.set(r),a.uniformMatrix4fv(this.addr,!1,Nv),Mn(i,r)}}function gR(a,t){const i=this.cache;i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t)}function vR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;a.uniform2iv(this.addr,t),Mn(i,t)}}function xR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;a.uniform3iv(this.addr,t),Mn(i,t)}}function ER(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;a.uniform4iv(this.addr,t),Mn(i,t)}}function SR(a,t){const i=this.cache;i[0]!==t&&(a.uniform1ui(this.addr,t),i[0]=t)}function yR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;a.uniform2uiv(this.addr,t),Mn(i,t)}}function MR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;a.uniform3uiv(this.addr,t),Mn(i,t)}}function TR(a,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;a.uniform4uiv(this.addr,t),Mn(i,t)}}function bR(a,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(a.uniform1i(this.addr,l),r[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(Dp.compareFunction=i.isReversedDepthBuffer()?Wp:Yp,c=Dp):c=jE,i.setTexture2D(t||c,l)}function AR(a,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(a.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||KE,l)}function RR(a,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(a.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||QE,l)}function CR(a,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(a.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||ZE,l)}function wR(a){switch(a){case 5126:return uR;case 35664:return fR;case 35665:return hR;case 35666:return dR;case 35674:return pR;case 35675:return mR;case 35676:return _R;case 5124:case 35670:return gR;case 35667:case 35671:return vR;case 35668:case 35672:return xR;case 35669:case 35673:return ER;case 5125:return SR;case 36294:return yR;case 36295:return MR;case 36296:return TR;case 35678:case 36198:case 36298:case 36306:case 35682:return bR;case 35679:case 36299:case 36307:return AR;case 35680:case 36300:case 36308:case 36293:return RR;case 36289:case 36303:case 36311:case 36292:return CR}}function DR(a,t){a.uniform1fv(this.addr,t)}function NR(a,t){const i=uo(t,this.size,2);a.uniform2fv(this.addr,i)}function UR(a,t){const i=uo(t,this.size,3);a.uniform3fv(this.addr,i)}function LR(a,t){const i=uo(t,this.size,4);a.uniform4fv(this.addr,i)}function OR(a,t){const i=uo(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,i)}function IR(a,t){const i=uo(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,i)}function PR(a,t){const i=uo(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,i)}function FR(a,t){a.uniform1iv(this.addr,t)}function BR(a,t){a.uniform2iv(this.addr,t)}function zR(a,t){a.uniform3iv(this.addr,t)}function HR(a,t){a.uniform4iv(this.addr,t)}function GR(a,t){a.uniform1uiv(this.addr,t)}function VR(a,t){a.uniform2uiv(this.addr,t)}function kR(a,t){a.uniform3uiv(this.addr,t)}function XR(a,t){a.uniform4uiv(this.addr,t)}function YR(a,t,i){const r=this.cache,l=t.length,c=zu(i,l);yn(r,c)||(a.uniform1iv(this.addr,c),Mn(r,c));let f;this.type===a.SAMPLER_2D_SHADOW?f=Dp:f=jE;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||f,c[d])}function WR(a,t,i){const r=this.cache,l=t.length,c=zu(i,l);yn(r,c)||(a.uniform1iv(this.addr,c),Mn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||KE,c[f])}function qR(a,t,i){const r=this.cache,l=t.length,c=zu(i,l);yn(r,c)||(a.uniform1iv(this.addr,c),Mn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||QE,c[f])}function jR(a,t,i){const r=this.cache,l=t.length,c=zu(i,l);yn(r,c)||(a.uniform1iv(this.addr,c),Mn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||ZE,c[f])}function ZR(a){switch(a){case 5126:return DR;case 35664:return NR;case 35665:return UR;case 35666:return LR;case 35674:return OR;case 35675:return IR;case 35676:return PR;case 5124:case 35670:return FR;case 35667:case 35671:return BR;case 35668:case 35672:return zR;case 35669:case 35673:return HR;case 5125:return GR;case 36294:return VR;case 36295:return kR;case 36296:return XR;case 35678:case 36198:case 36298:case 36306:case 35682:return YR;case 35679:case 36299:case 36307:return WR;case 35680:case 36300:case 36308:case 36293:return qR;case 36289:case 36303:case 36311:case 36292:return jR}}class KR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=wR(i.type)}}class QR{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ZR(i.type)}}class JR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const wd=/(\w+)(\])?(\[|\.)?/g;function Ov(a,t){a.seq.push(t),a.map[t.id]=t}function $R(a,t,i){const r=a.name,l=r.length;for(wd.lastIndex=0;;){const c=wd.exec(r),f=wd.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&f+2===l){Ov(i,p===void 0?new KR(d,a,t):new QR(d,a,t));break}else{let g=i.map[d];g===void 0&&(g=new JR(d),Ov(i,g)),i=g}}}class Ru{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const d=t.getActiveUniform(i,f),m=t.getUniformLocation(i,d.name);$R(d,m,this)}const l=[],c=[];for(const f of this.seq)f.type===t.SAMPLER_2D_SHADOW||f.type===t.SAMPLER_CUBE_SHADOW||f.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&r.push(f)}return r}}function Iv(a,t,i){const r=a.createShader(t);return a.shaderSource(r,i),a.compileShader(r),r}const tC=37297;let eC=0;function nC(a,t){const i=a.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;r.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return r.join(`
`)}const Pv=new he;function iC(a){Ae._getMatrix(Pv,Ae.workingColorSpace,a);const t=`mat3( ${Pv.elements.map(i=>i.toFixed(4))} )`;switch(Ae.getTransfer(a)){case wu:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Fv(a,t,i){const r=a.getShaderParameter(t,a.COMPILE_STATUS),c=(a.getShaderInfoLog(t)||"").trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+nC(a.getShaderSource(t),d)}else return c}function aC(a,t){const i=iC(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const sC={[xE]:"Linear",[EE]:"Reinhard",[SE]:"Cineon",[yE]:"ACESFilmic",[TE]:"AgX",[bE]:"Neutral",[ME]:"Custom"};function rC(a,t){const i=sC[t];return i===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const fu=new k;function oC(){Ae.getLuminanceCoefficients(fu);const a=fu.x.toFixed(4),t=fu.y.toFixed(4),i=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lC(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function cC(a){const t=[];for(const i in a){const r=a[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function uC(a,t){const i={},r=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=a.getActiveAttrib(t,l),f=c.name;let d=1;c.type===a.FLOAT_MAT2&&(d=2),c.type===a.FLOAT_MAT3&&(d=3),c.type===a.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:a.getAttribLocation(t,f),locationSize:d}}return i}function vl(a){return a!==""}function Bv(a,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zv(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Np(a){return a.replace(fC,dC)}const hC=new Map;function dC(a,t){let i=de[t];if(i===void 0){const r=hC.get(t);if(r!==void 0)i=de[r],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Np(i)}const pC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hv(a){return a.replace(pC,mC)}function mC(a,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Gv(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const _C={[Su]:"SHADOWMAP_TYPE_PCF",[gl]:"SHADOWMAP_TYPE_VSM"};function gC(a){return _C[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vC={[Qs]:"ENVMAP_TYPE_CUBE",[so]:"ENVMAP_TYPE_CUBE",[Iu]:"ENVMAP_TYPE_CUBE_UV"};function xC(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":vC[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const EC={[so]:"ENVMAP_MODE_REFRACTION"};function SC(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":EC[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yC={[vE]:"ENVMAP_BLENDING_MULTIPLY",[aT]:"ENVMAP_BLENDING_MIX",[sT]:"ENVMAP_BLENDING_ADD"};function MC(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":yC[a.combine]||"ENVMAP_BLENDING_NONE"}function TC(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function bC(a,t,i,r){const l=a.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const m=gC(i),p=xC(i),_=SC(i),g=MC(i),v=TC(i),E=lC(i),M=cC(c),b=l.createProgram();let y,x,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(vl).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(vl).join(`
`),x.length>0&&(x+=`
`)):(y=[Gv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),x=[Gv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ea?"#define TONE_MAPPING":"",i.toneMapping!==ea?de.tonemapping_pars_fragment:"",i.toneMapping!==ea?rC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,aC("linearToOutputTexel",i.outputColorSpace),oC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),f=Np(f),f=Bv(f,i),f=zv(f,i),d=Np(d),d=Bv(d,i),d=zv(d,i),f=Hv(f),d=Hv(d),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===Kg?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Kg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const U=w+y+f,N=w+x+d,O=Iv(l,l.VERTEX_SHADER,U),F=Iv(l,l.FRAGMENT_SHADER,N);l.attachShader(b,O),l.attachShader(b,F),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function I(G){if(a.debug.checkShaderErrors){const Z=l.getProgramInfoLog(b)||"",J=l.getShaderInfoLog(O)||"",ot=l.getShaderInfoLog(F)||"",rt=Z.trim(),B=J.trim(),z=ot.trim();let $=!0,ct=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if($=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,b,O,F);else{const dt=Fv(l,O,"vertex"),L=Fv(l,F,"fragment");be("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+rt+`
`+dt+`
`+L)}else rt!==""?ie("WebGLProgram: Program Info Log:",rt):(B===""||z==="")&&(ct=!1);ct&&(G.diagnostics={runnable:$,programLog:rt,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:x}})}l.deleteShader(O),l.deleteShader(F),X=new Ru(l,b),A=uC(l,b)}let X;this.getUniforms=function(){return X===void 0&&I(this),X};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(b,tC)),D},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=eC++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=F,this}let AC=0;class RC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new CC(t),i.set(t,r)),r}}class CC{constructor(t){this.id=AC++,this.code=t,this.usedTimes=0}}function wC(a,t,i,r,l,c,f){const d=new jp,m=new RC,p=new Set,_=[],g=new Map,v=l.logarithmicDepthBuffer;let E=l.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return p.add(A),A===0?"uv":`uv${A}`}function y(A,D,G,Z,J){const ot=Z.fog,rt=J.geometry,B=A.isMeshStandardMaterial?Z.environment:null,z=(A.isMeshStandardMaterial?i:t).get(A.envMap||B),$=z&&z.mapping===Iu?z.image.height:null,ct=M[A.type];A.precision!==null&&(E=l.getMaxPrecision(A.precision),E!==A.precision&&ie("WebGLProgram.getParameters:",A.precision,"not supported, using",E,"instead."));const dt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,L=dt!==void 0?dt.length:0;let tt=0;rt.morphAttributes.position!==void 0&&(tt=1),rt.morphAttributes.normal!==void 0&&(tt=2),rt.morphAttributes.color!==void 0&&(tt=3);let mt,St,Ot,it;if(ct){const Te=Ji[ct];mt=Te.vertexShader,St=Te.fragmentShader}else mt=A.vertexShader,St=A.fragmentShader,m.update(A),Ot=m.getVertexShaderID(A),it=m.getFragmentShaderID(A);const ft=a.getRenderTarget(),Rt=a.state.buffers.depth.getReversed(),Xt=J.isInstancedMesh===!0,Gt=J.isBatchedMesh===!0,pe=!!A.map,sn=!!A.matcap,xe=!!z,me=!!A.aoMap,De=!!A.lightMap,oe=!!A.bumpMap,rn=!!A.normalMap,V=!!A.displacementMap,Je=!!A.emissiveMap,Me=!!A.metalnessMap,Ie=!!A.roughnessMap,jt=A.anisotropy>0,P=A.clearcoat>0,T=A.dispersion>0,q=A.iridescence>0,_t=A.sheen>0,Et=A.transmission>0,ht=jt&&!!A.anisotropyMap,Kt=P&&!!A.clearcoatMap,wt=P&&!!A.clearcoatNormalMap,Yt=P&&!!A.clearcoatRoughnessMap,ne=q&&!!A.iridescenceMap,Mt=q&&!!A.iridescenceThicknessMap,Tt=_t&&!!A.sheenColorMap,Bt=_t&&!!A.sheenRoughnessMap,Pt=!!A.specularMap,Dt=!!A.specularColorMap,ue=!!A.specularIntensityMap,W=Et&&!!A.transmissionMap,Ut=Et&&!!A.thicknessMap,bt=!!A.gradientMap,Ft=!!A.alphaMap,yt=A.alphaTest>0,xt=!!A.alphaHash,At=!!A.extensions;let ae=ea;A.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ae=a.toneMapping);const Fe={shaderID:ct,shaderType:A.type,shaderName:A.name,vertexShader:mt,fragmentShader:St,defines:A.defines,customVertexShaderID:Ot,customFragmentShaderID:it,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:E,batching:Gt,batchingColor:Gt&&J._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&J.instanceColor!==null,instancingMorph:Xt&&J.morphTexture!==null,outputColorSpace:ft===null?a.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:oo,alphaToCoverage:!!A.alphaToCoverage,map:pe,matcap:sn,envMap:xe,envMapMode:xe&&z.mapping,envMapCubeUVHeight:$,aoMap:me,lightMap:De,bumpMap:oe,normalMap:rn,displacementMap:V,emissiveMap:Je,normalMapObjectSpace:rn&&A.normalMapType===cT,normalMapTangentSpace:rn&&A.normalMapType===lT,metalnessMap:Me,roughnessMap:Ie,anisotropy:jt,anisotropyMap:ht,clearcoat:P,clearcoatMap:Kt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Yt,dispersion:T,iridescence:q,iridescenceMap:ne,iridescenceThicknessMap:Mt,sheen:_t,sheenColorMap:Tt,sheenRoughnessMap:Bt,specularMap:Pt,specularColorMap:Dt,specularIntensityMap:ue,transmission:Et,transmissionMap:W,thicknessMap:Ut,gradientMap:bt,opaque:A.transparent===!1&&A.blending===eo&&A.alphaToCoverage===!1,alphaMap:Ft,alphaTest:yt,alphaHash:xt,combine:A.combine,mapUv:pe&&b(A.map.channel),aoMapUv:me&&b(A.aoMap.channel),lightMapUv:De&&b(A.lightMap.channel),bumpMapUv:oe&&b(A.bumpMap.channel),normalMapUv:rn&&b(A.normalMap.channel),displacementMapUv:V&&b(A.displacementMap.channel),emissiveMapUv:Je&&b(A.emissiveMap.channel),metalnessMapUv:Me&&b(A.metalnessMap.channel),roughnessMapUv:Ie&&b(A.roughnessMap.channel),anisotropyMapUv:ht&&b(A.anisotropyMap.channel),clearcoatMapUv:Kt&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:wt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&b(A.sheenRoughnessMap.channel),specularMapUv:Pt&&b(A.specularMap.channel),specularColorMapUv:Dt&&b(A.specularColorMap.channel),specularIntensityMapUv:ue&&b(A.specularIntensityMap.channel),transmissionMapUv:W&&b(A.transmissionMap.channel),thicknessMapUv:Ut&&b(A.thicknessMap.channel),alphaMapUv:Ft&&b(A.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(rn||jt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!rt.attributes.uv&&(pe||Ft),fog:!!ot,useFog:A.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Rt,skinning:J.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:tt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:A.dithering,shadowMapEnabled:a.shadowMap.enabled&&G.length>0,shadowMapType:a.shadowMap.type,toneMapping:ae,decodeVideoTexture:pe&&A.map.isVideoTexture===!0&&Ae.getTransfer(A.map.colorSpace)===Ge,decodeVideoTextureEmissive:Je&&A.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(A.emissiveMap.colorSpace)===Ge,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Vi,flipSided:A.side===oi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:At&&A.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&A.extensions.multiDraw===!0||Gt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Fe.vertexUv1s=p.has(1),Fe.vertexUv2s=p.has(2),Fe.vertexUv3s=p.has(3),p.clear(),Fe}function x(A){const D=[];if(A.shaderID?D.push(A.shaderID):(D.push(A.customVertexShaderID),D.push(A.customFragmentShaderID)),A.defines!==void 0)for(const G in A.defines)D.push(G),D.push(A.defines[G]);return A.isRawShaderMaterial===!1&&(w(D,A),U(D,A),D.push(a.outputColorSpace)),D.push(A.customProgramCacheKey),D.join()}function w(A,D){A.push(D.precision),A.push(D.outputColorSpace),A.push(D.envMapMode),A.push(D.envMapCubeUVHeight),A.push(D.mapUv),A.push(D.alphaMapUv),A.push(D.lightMapUv),A.push(D.aoMapUv),A.push(D.bumpMapUv),A.push(D.normalMapUv),A.push(D.displacementMapUv),A.push(D.emissiveMapUv),A.push(D.metalnessMapUv),A.push(D.roughnessMapUv),A.push(D.anisotropyMapUv),A.push(D.clearcoatMapUv),A.push(D.clearcoatNormalMapUv),A.push(D.clearcoatRoughnessMapUv),A.push(D.iridescenceMapUv),A.push(D.iridescenceThicknessMapUv),A.push(D.sheenColorMapUv),A.push(D.sheenRoughnessMapUv),A.push(D.specularMapUv),A.push(D.specularColorMapUv),A.push(D.specularIntensityMapUv),A.push(D.transmissionMapUv),A.push(D.thicknessMapUv),A.push(D.combine),A.push(D.fogExp2),A.push(D.sizeAttenuation),A.push(D.morphTargetsCount),A.push(D.morphAttributeCount),A.push(D.numDirLights),A.push(D.numPointLights),A.push(D.numSpotLights),A.push(D.numSpotLightMaps),A.push(D.numHemiLights),A.push(D.numRectAreaLights),A.push(D.numDirLightShadows),A.push(D.numPointLightShadows),A.push(D.numSpotLightShadows),A.push(D.numSpotLightShadowsWithMaps),A.push(D.numLightProbes),A.push(D.shadowMapType),A.push(D.toneMapping),A.push(D.numClippingPlanes),A.push(D.numClipIntersection),A.push(D.depthPacking)}function U(A,D){d.disableAll(),D.instancing&&d.enable(0),D.instancingColor&&d.enable(1),D.instancingMorph&&d.enable(2),D.matcap&&d.enable(3),D.envMap&&d.enable(4),D.normalMapObjectSpace&&d.enable(5),D.normalMapTangentSpace&&d.enable(6),D.clearcoat&&d.enable(7),D.iridescence&&d.enable(8),D.alphaTest&&d.enable(9),D.vertexColors&&d.enable(10),D.vertexAlphas&&d.enable(11),D.vertexUv1s&&d.enable(12),D.vertexUv2s&&d.enable(13),D.vertexUv3s&&d.enable(14),D.vertexTangents&&d.enable(15),D.anisotropy&&d.enable(16),D.alphaHash&&d.enable(17),D.batching&&d.enable(18),D.dispersion&&d.enable(19),D.batchingColor&&d.enable(20),D.gradientMap&&d.enable(21),A.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.reversedDepthBuffer&&d.enable(4),D.skinning&&d.enable(5),D.morphTargets&&d.enable(6),D.morphNormals&&d.enable(7),D.morphColors&&d.enable(8),D.premultipliedAlpha&&d.enable(9),D.shadowMapEnabled&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),D.decodeVideoTextureEmissive&&d.enable(20),D.alphaToCoverage&&d.enable(21),A.push(d.mask)}function N(A){const D=M[A.type];let G;if(D){const Z=Ji[D];G=BT.clone(Z.uniforms)}else G=A.uniforms;return G}function O(A,D){let G=g.get(D);return G!==void 0?++G.usedTimes:(G=new bC(a,D,A,c),_.push(G),g.set(D,G)),G}function F(A){if(--A.usedTimes===0){const D=_.indexOf(A);_[D]=_[_.length-1],_.pop(),g.delete(A.cacheKey),A.destroy()}}function I(A){m.remove(A)}function X(){m.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:N,acquireProgram:O,releaseProgram:F,releaseShaderCache:I,programs:_,dispose:X}}function DC(){let a=new WeakMap;function t(f){return a.has(f)}function i(f){let d=a.get(f);return d===void 0&&(d={},a.set(f,d)),d}function r(f){a.delete(f)}function l(f,d,m){a.get(f)[d]=m}function c(){a=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function NC(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Vv(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function kv(){const a=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function f(g,v,E,M,b,y){let x=a[t];return x===void 0?(x={id:g.id,object:g,geometry:v,material:E,groupOrder:M,renderOrder:g.renderOrder,z:b,group:y},a[t]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=E,x.groupOrder=M,x.renderOrder=g.renderOrder,x.z=b,x.group=y),t++,x}function d(g,v,E,M,b,y){const x=f(g,v,E,M,b,y);E.transmission>0?r.push(x):E.transparent===!0?l.push(x):i.push(x)}function m(g,v,E,M,b,y){const x=f(g,v,E,M,b,y);E.transmission>0?r.unshift(x):E.transparent===!0?l.unshift(x):i.unshift(x)}function p(g,v){i.length>1&&i.sort(g||NC),r.length>1&&r.sort(v||Vv),l.length>1&&l.sort(v||Vv)}function _(){for(let g=t,v=a.length;g<v;g++){const E=a[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function UC(){let a=new WeakMap;function t(r,l){const c=a.get(r);let f;return c===void 0?(f=new kv,a.set(r,[f])):l>=c.length?(f=new kv,c.push(f)):f=c[l],f}function i(){a=new WeakMap}return{get:t,dispose:i}}function LC(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new k,color:new we};break;case"SpotLight":i={position:new k,direction:new k,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new k,halfWidth:new k,halfHeight:new k};break}return a[t.id]=i,i}}}function OC(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=i,i}}}let IC=0;function PC(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function FC(a){const t=new LC,i=OC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new k);const l=new k,c=new nn,f=new nn;function d(p){let _=0,g=0,v=0;for(let A=0;A<9;A++)r.probe[A].set(0,0,0);let E=0,M=0,b=0,y=0,x=0,w=0,U=0,N=0,O=0,F=0,I=0;p.sort(PC);for(let A=0,D=p.length;A<D;A++){const G=p[A],Z=G.color,J=G.intensity,ot=G.distance;let rt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===ro?rt=G.shadow.map.texture:rt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=Z.r*J,g+=Z.g*J,v+=Z.b*J;else if(G.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(G.sh.coefficients[B],J);I++}else if(G.isDirectionalLight){const B=t.get(G);if(B.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const z=G.shadow,$=i.get(G);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,r.directionalShadow[E]=$,r.directionalShadowMap[E]=rt,r.directionalShadowMatrix[E]=G.shadow.matrix,w++}r.directional[E]=B,E++}else if(G.isSpotLight){const B=t.get(G);B.position.setFromMatrixPosition(G.matrixWorld),B.color.copy(Z).multiplyScalar(J),B.distance=ot,B.coneCos=Math.cos(G.angle),B.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),B.decay=G.decay,r.spot[b]=B;const z=G.shadow;if(G.map&&(r.spotLightMap[O]=G.map,O++,z.updateMatrices(G),G.castShadow&&F++),r.spotLightMatrix[b]=z.matrix,G.castShadow){const $=i.get(G);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,r.spotShadow[b]=$,r.spotShadowMap[b]=rt,N++}b++}else if(G.isRectAreaLight){const B=t.get(G);B.color.copy(Z).multiplyScalar(J),B.halfWidth.set(G.width*.5,0,0),B.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=B,y++}else if(G.isPointLight){const B=t.get(G);if(B.color.copy(G.color).multiplyScalar(G.intensity),B.distance=G.distance,B.decay=G.decay,G.castShadow){const z=G.shadow,$=i.get(G);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,r.pointShadow[M]=$,r.pointShadowMap[M]=rt,r.pointShadowMatrix[M]=G.shadow.matrix,U++}r.point[M]=B,M++}else if(G.isHemisphereLight){const B=t.get(G);B.skyColor.copy(G.color).multiplyScalar(J),B.groundColor.copy(G.groundColor).multiplyScalar(J),r.hemi[x]=B,x++}}y>0&&(a.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=It.LTC_FLOAT_1,r.rectAreaLTC2=It.LTC_FLOAT_2):(r.rectAreaLTC1=It.LTC_HALF_1,r.rectAreaLTC2=It.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=v;const X=r.hash;(X.directionalLength!==E||X.pointLength!==M||X.spotLength!==b||X.rectAreaLength!==y||X.hemiLength!==x||X.numDirectionalShadows!==w||X.numPointShadows!==U||X.numSpotShadows!==N||X.numSpotMaps!==O||X.numLightProbes!==I)&&(r.directional.length=E,r.spot.length=b,r.rectArea.length=y,r.point.length=M,r.hemi.length=x,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=N+O-F,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=I,X.directionalLength=E,X.pointLength=M,X.spotLength=b,X.rectAreaLength=y,X.hemiLength=x,X.numDirectionalShadows=w,X.numPointShadows=U,X.numSpotShadows=N,X.numSpotMaps=O,X.numLightProbes=I,r.version=IC++)}function m(p,_){let g=0,v=0,E=0,M=0,b=0;const y=_.matrixWorldInverse;for(let x=0,w=p.length;x<w;x++){const U=p[x];if(U.isDirectionalLight){const N=r.directional[g];N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),g++}else if(U.isSpotLight){const N=r.spot[E];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),E++}else if(U.isRectAreaLight){const N=r.rectArea[M];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(y),f.identity(),c.copy(U.matrixWorld),c.premultiply(y),f.extractRotation(c),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(f),N.halfHeight.applyMatrix4(f),M++}else if(U.isPointLight){const N=r.point[v];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(y),v++}else if(U.isHemisphereLight){const N=r.hemi[b];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(y),b++}}}return{setup:d,setupView:m,state:r}}function Xv(a){const t=new FC(a),i=[],r=[];function l(_){p.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function f(_){r.push(_)}function d(){t.setup(i)}function m(_){t.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:f}}function BC(a){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new Xv(a),t.set(l,[d])):c>=f.length?(d=new Xv(a),f.push(d)):d=f[c],d}function r(){t=new WeakMap}return{get:i,dispose:r}}const zC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HC=`uniform sampler2D shadow_pass;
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
}`,GC=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],VC=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Yv=new nn,dl=new k,Dd=new k;function kC(a,t,i){let r=new kE;const l=new le,c=new le,f=new fn,d=new QT,m=new JT,p={},_=i.maxTextureSize,g={[vs]:oi,[oi]:vs,[Vi]:Vi},v=new ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:zC,fragmentShader:HC}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const M=new zn;M.setAttribute("position",new ia(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ht(M,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let x=this.type;this.render=function(F,I,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;F.type===zM&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),F.type=Su);const A=a.getRenderTarget(),D=a.getActiveCubeFace(),G=a.getActiveMipmapLevel(),Z=a.state;Z.setBlending(Ua),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const J=x!==this.type;J&&I.traverse(function(ot){ot.material&&(Array.isArray(ot.material)?ot.material.forEach(rt=>rt.needsUpdate=!0):ot.material.needsUpdate=!0)});for(let ot=0,rt=F.length;ot<rt;ot++){const B=F[ot],z=B.shadow;if(z===void 0){ie("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;l.copy(z.mapSize);const $=z.getFrameExtents();if(l.multiply($),c.copy(z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/$.x),l.x=c.x*$.x,z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/$.y),l.y=c.y*$.y,z.mapSize.y=c.y)),z.map===null||J===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===gl){if(B.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new na(l.x,l.y,{format:ro,type:Oa,minFilter:qn,magFilter:qn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Rl(l.x,l.y,$i),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ia,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bn,z.map.depthTexture.magFilter=Bn}else{B.isPointLight?(z.map=new VE(l.x),z.map.depthTexture=new ZT(l.x,aa)):(z.map=new na(l.x,l.y),z.map.depthTexture=new Rl(l.x,l.y,aa)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ia;const dt=a.state.buffers.depth.getReversed();this.type===Su?(z.map.depthTexture.compareFunction=dt?Wp:Yp,z.map.depthTexture.minFilter=qn,z.map.depthTexture.magFilter=qn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bn,z.map.depthTexture.magFilter=Bn)}z.camera.updateProjectionMatrix()}const ct=z.map.isWebGLCubeRenderTarget?6:1;for(let dt=0;dt<ct;dt++){if(z.map.isWebGLCubeRenderTarget)a.setRenderTarget(z.map,dt),a.clear();else{dt===0&&(a.setRenderTarget(z.map),a.clear());const L=z.getViewport(dt);f.set(c.x*L.x,c.y*L.y,c.x*L.z,c.y*L.w),Z.viewport(f)}if(B.isPointLight){const L=z.camera,tt=z.matrix,mt=B.distance||L.far;mt!==L.far&&(L.far=mt,L.updateProjectionMatrix()),dl.setFromMatrixPosition(B.matrixWorld),L.position.copy(dl),Dd.copy(L.position),Dd.add(GC[dt]),L.up.copy(VC[dt]),L.lookAt(Dd),L.updateMatrixWorld(),tt.makeTranslation(-dl.x,-dl.y,-dl.z),Yv.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Yv,L.coordinateSystem,L.reversedDepth)}else z.updateMatrices(B);r=z.getFrustum(),N(I,X,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===gl&&w(z,X),z.needsUpdate=!1}x=this.type,y.needsUpdate=!1,a.setRenderTarget(A,D,G)};function w(F,I){const X=t.update(b);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,E.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new na(l.x,l.y,{format:ro,type:Oa})),v.uniforms.shadow_pass.value=F.map.depthTexture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,a.setRenderTarget(F.mapPass),a.clear(),a.renderBufferDirect(I,null,X,v,b,null),E.uniforms.shadow_pass.value=F.mapPass.texture,E.uniforms.resolution.value=F.mapSize,E.uniforms.radius.value=F.radius,a.setRenderTarget(F.map),a.clear(),a.renderBufferDirect(I,null,X,E,b,null)}function U(F,I,X,A){let D=null;const G=X.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)D=G;else if(D=X.isPointLight===!0?m:d,a.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Z=D.uuid,J=I.uuid;let ot=p[Z];ot===void 0&&(ot={},p[Z]=ot);let rt=ot[J];rt===void 0&&(rt=D.clone(),ot[J]=rt,I.addEventListener("dispose",O)),D=rt}if(D.visible=I.visible,D.wireframe=I.wireframe,A===gl?D.side=I.shadowSide!==null?I.shadowSide:I.side:D.side=I.shadowSide!==null?I.shadowSide:g[I.side],D.alphaMap=I.alphaMap,D.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,D.map=I.map,D.clipShadows=I.clipShadows,D.clippingPlanes=I.clippingPlanes,D.clipIntersection=I.clipIntersection,D.displacementMap=I.displacementMap,D.displacementScale=I.displacementScale,D.displacementBias=I.displacementBias,D.wireframeLinewidth=I.wireframeLinewidth,D.linewidth=I.linewidth,X.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const Z=a.properties.get(D);Z.light=X}return D}function N(F,I,X,A,D){if(F.visible===!1)return;if(F.layers.test(I.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&D===gl)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,F.matrixWorld);const J=t.update(F),ot=F.material;if(Array.isArray(ot)){const rt=J.groups;for(let B=0,z=rt.length;B<z;B++){const $=rt[B],ct=ot[$.materialIndex];if(ct&&ct.visible){const dt=U(F,ct,A,D);F.onBeforeShadow(a,F,I,X,J,dt,$),a.renderBufferDirect(X,null,J,dt,F,$),F.onAfterShadow(a,F,I,X,J,dt,$)}}}else if(ot.visible){const rt=U(F,ot,A,D);F.onBeforeShadow(a,F,I,X,J,rt,null),a.renderBufferDirect(X,null,J,rt,F,null),F.onAfterShadow(a,F,I,X,J,rt,null)}}const Z=F.children;for(let J=0,ot=Z.length;J<ot;J++)N(Z[J],I,X,A,D)}function O(F){F.target.removeEventListener("dispose",O);for(const X in p){const A=p[X],D=F.target.uuid;D in A&&(A[D].dispose(),delete A[D])}}}const XC={[zd]:Hd,[Gd]:Xd,[Vd]:Yd,[ao]:kd,[Hd]:zd,[Xd]:Gd,[Yd]:Vd,[kd]:ao};function YC(a,t){function i(){let W=!1;const Ut=new fn;let bt=null;const Ft=new fn(0,0,0,0);return{setMask:function(yt){bt!==yt&&!W&&(a.colorMask(yt,yt,yt,yt),bt=yt)},setLocked:function(yt){W=yt},setClear:function(yt,xt,At,ae,Fe){Fe===!0&&(yt*=ae,xt*=ae,At*=ae),Ut.set(yt,xt,At,ae),Ft.equals(Ut)===!1&&(a.clearColor(yt,xt,At,ae),Ft.copy(Ut))},reset:function(){W=!1,bt=null,Ft.set(-1,0,0,0)}}}function r(){let W=!1,Ut=!1,bt=null,Ft=null,yt=null;return{setReversed:function(xt){if(Ut!==xt){const At=t.get("EXT_clip_control");xt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),Ut=xt;const ae=yt;yt=null,this.setClear(ae)}},getReversed:function(){return Ut},setTest:function(xt){xt?ft(a.DEPTH_TEST):Rt(a.DEPTH_TEST)},setMask:function(xt){bt!==xt&&!W&&(a.depthMask(xt),bt=xt)},setFunc:function(xt){if(Ut&&(xt=XC[xt]),Ft!==xt){switch(xt){case zd:a.depthFunc(a.NEVER);break;case Hd:a.depthFunc(a.ALWAYS);break;case Gd:a.depthFunc(a.LESS);break;case ao:a.depthFunc(a.LEQUAL);break;case Vd:a.depthFunc(a.EQUAL);break;case kd:a.depthFunc(a.GEQUAL);break;case Xd:a.depthFunc(a.GREATER);break;case Yd:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Ft=xt}},setLocked:function(xt){W=xt},setClear:function(xt){yt!==xt&&(Ut&&(xt=1-xt),a.clearDepth(xt),yt=xt)},reset:function(){W=!1,bt=null,Ft=null,yt=null,Ut=!1}}}function l(){let W=!1,Ut=null,bt=null,Ft=null,yt=null,xt=null,At=null,ae=null,Fe=null;return{setTest:function(Te){W||(Te?ft(a.STENCIL_TEST):Rt(a.STENCIL_TEST))},setMask:function(Te){Ut!==Te&&!W&&(a.stencilMask(Te),Ut=Te)},setFunc:function(Te,Gn,Li){(bt!==Te||Ft!==Gn||yt!==Li)&&(a.stencilFunc(Te,Gn,Li),bt=Te,Ft=Gn,yt=Li)},setOp:function(Te,Gn,Li){(xt!==Te||At!==Gn||ae!==Li)&&(a.stencilOp(Te,Gn,Li),xt=Te,At=Gn,ae=Li)},setLocked:function(Te){W=Te},setClear:function(Te){Fe!==Te&&(a.clearStencil(Te),Fe=Te)},reset:function(){W=!1,Ut=null,bt=null,Ft=null,yt=null,xt=null,At=null,ae=null,Fe=null}}}const c=new i,f=new r,d=new l,m=new WeakMap,p=new WeakMap;let _={},g={},v=new WeakMap,E=[],M=null,b=!1,y=null,x=null,w=null,U=null,N=null,O=null,F=null,I=new we(0,0,0),X=0,A=!1,D=null,G=null,Z=null,J=null,ot=null;const rt=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const $=a.getParameter(a.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),B=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=z>=2);let ct=null,dt={};const L=a.getParameter(a.SCISSOR_BOX),tt=a.getParameter(a.VIEWPORT),mt=new fn().fromArray(L),St=new fn().fromArray(tt);function Ot(W,Ut,bt,Ft){const yt=new Uint8Array(4),xt=a.createTexture();a.bindTexture(W,xt),a.texParameteri(W,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(W,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let At=0;At<bt;At++)W===a.TEXTURE_3D||W===a.TEXTURE_2D_ARRAY?a.texImage3D(Ut,0,a.RGBA,1,1,Ft,0,a.RGBA,a.UNSIGNED_BYTE,yt):a.texImage2D(Ut+At,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,yt);return xt}const it={};it[a.TEXTURE_2D]=Ot(a.TEXTURE_2D,a.TEXTURE_2D,1),it[a.TEXTURE_CUBE_MAP]=Ot(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[a.TEXTURE_2D_ARRAY]=Ot(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),it[a.TEXTURE_3D]=Ot(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),ft(a.DEPTH_TEST),f.setFunc(ao),oe(!1),rn(Xg),ft(a.CULL_FACE),me(Ua);function ft(W){_[W]!==!0&&(a.enable(W),_[W]=!0)}function Rt(W){_[W]!==!1&&(a.disable(W),_[W]=!1)}function Xt(W,Ut){return g[W]!==Ut?(a.bindFramebuffer(W,Ut),g[W]=Ut,W===a.DRAW_FRAMEBUFFER&&(g[a.FRAMEBUFFER]=Ut),W===a.FRAMEBUFFER&&(g[a.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Gt(W,Ut){let bt=E,Ft=!1;if(W){bt=v.get(Ut),bt===void 0&&(bt=[],v.set(Ut,bt));const yt=W.textures;if(bt.length!==yt.length||bt[0]!==a.COLOR_ATTACHMENT0){for(let xt=0,At=yt.length;xt<At;xt++)bt[xt]=a.COLOR_ATTACHMENT0+xt;bt.length=yt.length,Ft=!0}}else bt[0]!==a.BACK&&(bt[0]=a.BACK,Ft=!0);Ft&&a.drawBuffers(bt)}function pe(W){return M!==W?(a.useProgram(W),M=W,!0):!1}const sn={[Ws]:a.FUNC_ADD,[GM]:a.FUNC_SUBTRACT,[VM]:a.FUNC_REVERSE_SUBTRACT};sn[kM]=a.MIN,sn[XM]=a.MAX;const xe={[YM]:a.ZERO,[WM]:a.ONE,[qM]:a.SRC_COLOR,[Fd]:a.SRC_ALPHA,[$M]:a.SRC_ALPHA_SATURATE,[QM]:a.DST_COLOR,[ZM]:a.DST_ALPHA,[jM]:a.ONE_MINUS_SRC_COLOR,[Bd]:a.ONE_MINUS_SRC_ALPHA,[JM]:a.ONE_MINUS_DST_COLOR,[KM]:a.ONE_MINUS_DST_ALPHA,[tT]:a.CONSTANT_COLOR,[eT]:a.ONE_MINUS_CONSTANT_COLOR,[nT]:a.CONSTANT_ALPHA,[iT]:a.ONE_MINUS_CONSTANT_ALPHA};function me(W,Ut,bt,Ft,yt,xt,At,ae,Fe,Te){if(W===Ua){b===!0&&(Rt(a.BLEND),b=!1);return}if(b===!1&&(ft(a.BLEND),b=!0),W!==HM){if(W!==y||Te!==A){if((x!==Ws||N!==Ws)&&(a.blendEquation(a.FUNC_ADD),x=Ws,N=Ws),Te)switch(W){case eo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Yg:a.blendFunc(a.ONE,a.ONE);break;case Wg:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case qg:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:be("WebGLState: Invalid blending: ",W);break}else switch(W){case eo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Yg:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Wg:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qg:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",W);break}w=null,U=null,O=null,F=null,I.set(0,0,0),X=0,y=W,A=Te}return}yt=yt||Ut,xt=xt||bt,At=At||Ft,(Ut!==x||yt!==N)&&(a.blendEquationSeparate(sn[Ut],sn[yt]),x=Ut,N=yt),(bt!==w||Ft!==U||xt!==O||At!==F)&&(a.blendFuncSeparate(xe[bt],xe[Ft],xe[xt],xe[At]),w=bt,U=Ft,O=xt,F=At),(ae.equals(I)===!1||Fe!==X)&&(a.blendColor(ae.r,ae.g,ae.b,Fe),I.copy(ae),X=Fe),y=W,A=!1}function De(W,Ut){W.side===Vi?Rt(a.CULL_FACE):ft(a.CULL_FACE);let bt=W.side===oi;Ut&&(bt=!bt),oe(bt),W.blending===eo&&W.transparent===!1?me(Ua):me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),f.setFunc(W.depthFunc),f.setTest(W.depthTest),f.setMask(W.depthWrite),c.setMask(W.colorWrite);const Ft=W.stencilWrite;d.setTest(Ft),Ft&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Je(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ft(a.SAMPLE_ALPHA_TO_COVERAGE):Rt(a.SAMPLE_ALPHA_TO_COVERAGE)}function oe(W){D!==W&&(W?a.frontFace(a.CW):a.frontFace(a.CCW),D=W)}function rn(W){W!==FM?(ft(a.CULL_FACE),W!==G&&(W===Xg?a.cullFace(a.BACK):W===BM?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Rt(a.CULL_FACE),G=W}function V(W){W!==Z&&(B&&a.lineWidth(W),Z=W)}function Je(W,Ut,bt){W?(ft(a.POLYGON_OFFSET_FILL),(J!==Ut||ot!==bt)&&(a.polygonOffset(Ut,bt),J=Ut,ot=bt)):Rt(a.POLYGON_OFFSET_FILL)}function Me(W){W?ft(a.SCISSOR_TEST):Rt(a.SCISSOR_TEST)}function Ie(W){W===void 0&&(W=a.TEXTURE0+rt-1),ct!==W&&(a.activeTexture(W),ct=W)}function jt(W,Ut,bt){bt===void 0&&(ct===null?bt=a.TEXTURE0+rt-1:bt=ct);let Ft=dt[bt];Ft===void 0&&(Ft={type:void 0,texture:void 0},dt[bt]=Ft),(Ft.type!==W||Ft.texture!==Ut)&&(ct!==bt&&(a.activeTexture(bt),ct=bt),a.bindTexture(W,Ut||it[W]),Ft.type=W,Ft.texture=Ut)}function P(){const W=dt[ct];W!==void 0&&W.type!==void 0&&(a.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{a.compressedTexImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function q(){try{a.compressedTexImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function _t(){try{a.texSubImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function Et(){try{a.texSubImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function ht(){try{a.compressedTexSubImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function Kt(){try{a.compressedTexSubImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function wt(){try{a.texStorage2D(...arguments)}catch(W){be("WebGLState:",W)}}function Yt(){try{a.texStorage3D(...arguments)}catch(W){be("WebGLState:",W)}}function ne(){try{a.texImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function Mt(){try{a.texImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function Tt(W){mt.equals(W)===!1&&(a.scissor(W.x,W.y,W.z,W.w),mt.copy(W))}function Bt(W){St.equals(W)===!1&&(a.viewport(W.x,W.y,W.z,W.w),St.copy(W))}function Pt(W,Ut){let bt=p.get(Ut);bt===void 0&&(bt=new WeakMap,p.set(Ut,bt));let Ft=bt.get(W);Ft===void 0&&(Ft=a.getUniformBlockIndex(Ut,W.name),bt.set(W,Ft))}function Dt(W,Ut){const Ft=p.get(Ut).get(W);m.get(Ut)!==Ft&&(a.uniformBlockBinding(Ut,Ft,W.__bindingPointIndex),m.set(Ut,Ft))}function ue(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),f.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),_={},ct=null,dt={},g={},v=new WeakMap,E=[],M=null,b=!1,y=null,x=null,w=null,U=null,N=null,O=null,F=null,I=new we(0,0,0),X=0,A=!1,D=null,G=null,Z=null,J=null,ot=null,mt.set(0,0,a.canvas.width,a.canvas.height),St.set(0,0,a.canvas.width,a.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:ft,disable:Rt,bindFramebuffer:Xt,drawBuffers:Gt,useProgram:pe,setBlending:me,setMaterial:De,setFlipSided:oe,setCullFace:rn,setLineWidth:V,setPolygonOffset:Je,setScissorTest:Me,activeTexture:Ie,bindTexture:jt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:ne,texImage3D:Mt,updateUBOMapping:Pt,uniformBlockBinding:Dt,texStorage2D:wt,texStorage3D:Yt,texSubImage2D:_t,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:Kt,scissor:Tt,viewport:Bt,reset:ue}}function WC(a,t,i,r,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new le,_=new WeakMap;let g;const v=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,T){return E?new OffscreenCanvas(P,T):bl("canvas")}function b(P,T,q){let _t=1;const Et=jt(P);if((Et.width>q||Et.height>q)&&(_t=q/Math.max(Et.width,Et.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ht=Math.floor(_t*Et.width),Kt=Math.floor(_t*Et.height);g===void 0&&(g=M(ht,Kt));const wt=T?M(ht,Kt):g;return wt.width=ht,wt.height=Kt,wt.getContext("2d").drawImage(P,0,0,ht,Kt),ie("WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+ht+"x"+Kt+")."),wt}else return"data"in P&&ie("WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){a.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function U(P,T,q,_t,Et=!1){if(P!==null){if(a[P]!==void 0)return a[P];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht=T;if(T===a.RED&&(q===a.FLOAT&&(ht=a.R32F),q===a.HALF_FLOAT&&(ht=a.R16F),q===a.UNSIGNED_BYTE&&(ht=a.R8)),T===a.RED_INTEGER&&(q===a.UNSIGNED_BYTE&&(ht=a.R8UI),q===a.UNSIGNED_SHORT&&(ht=a.R16UI),q===a.UNSIGNED_INT&&(ht=a.R32UI),q===a.BYTE&&(ht=a.R8I),q===a.SHORT&&(ht=a.R16I),q===a.INT&&(ht=a.R32I)),T===a.RG&&(q===a.FLOAT&&(ht=a.RG32F),q===a.HALF_FLOAT&&(ht=a.RG16F),q===a.UNSIGNED_BYTE&&(ht=a.RG8)),T===a.RG_INTEGER&&(q===a.UNSIGNED_BYTE&&(ht=a.RG8UI),q===a.UNSIGNED_SHORT&&(ht=a.RG16UI),q===a.UNSIGNED_INT&&(ht=a.RG32UI),q===a.BYTE&&(ht=a.RG8I),q===a.SHORT&&(ht=a.RG16I),q===a.INT&&(ht=a.RG32I)),T===a.RGB_INTEGER&&(q===a.UNSIGNED_BYTE&&(ht=a.RGB8UI),q===a.UNSIGNED_SHORT&&(ht=a.RGB16UI),q===a.UNSIGNED_INT&&(ht=a.RGB32UI),q===a.BYTE&&(ht=a.RGB8I),q===a.SHORT&&(ht=a.RGB16I),q===a.INT&&(ht=a.RGB32I)),T===a.RGBA_INTEGER&&(q===a.UNSIGNED_BYTE&&(ht=a.RGBA8UI),q===a.UNSIGNED_SHORT&&(ht=a.RGBA16UI),q===a.UNSIGNED_INT&&(ht=a.RGBA32UI),q===a.BYTE&&(ht=a.RGBA8I),q===a.SHORT&&(ht=a.RGBA16I),q===a.INT&&(ht=a.RGBA32I)),T===a.RGB&&(q===a.UNSIGNED_INT_5_9_9_9_REV&&(ht=a.RGB9_E5),q===a.UNSIGNED_INT_10F_11F_11F_REV&&(ht=a.R11F_G11F_B10F)),T===a.RGBA){const Kt=Et?wu:Ae.getTransfer(_t);q===a.FLOAT&&(ht=a.RGBA32F),q===a.HALF_FLOAT&&(ht=a.RGBA16F),q===a.UNSIGNED_BYTE&&(ht=Kt===Ge?a.SRGB8_ALPHA8:a.RGBA8),q===a.UNSIGNED_SHORT_4_4_4_4&&(ht=a.RGBA4),q===a.UNSIGNED_SHORT_5_5_5_1&&(ht=a.RGB5_A1)}return(ht===a.R16F||ht===a.R32F||ht===a.RG16F||ht===a.RG32F||ht===a.RGBA16F||ht===a.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function N(P,T){let q;return P?T===null||T===aa||T===Tl?q=a.DEPTH24_STENCIL8:T===$i?q=a.DEPTH32F_STENCIL8:T===Ml&&(q=a.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===aa||T===Tl?q=a.DEPTH_COMPONENT24:T===$i?q=a.DEPTH_COMPONENT32F:T===Ml&&(q=a.DEPTH_COMPONENT16),q}function O(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function F(P){const T=P.target;T.removeEventListener("dispose",F),X(T),T.isVideoTexture&&_.delete(T)}function I(P){const T=P.target;T.removeEventListener("dispose",I),D(T)}function X(P){const T=r.get(P);if(T.__webglInit===void 0)return;const q=P.source,_t=v.get(q);if(_t){const Et=_t[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&A(P),Object.keys(_t).length===0&&v.delete(q)}r.remove(P)}function A(P){const T=r.get(P);a.deleteTexture(T.__webglTexture);const q=P.source,_t=v.get(q);delete _t[T.__cacheKey],f.memory.textures--}function D(P){const T=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let Et=0;Et<T.__webglFramebuffer[_t].length;Et++)a.deleteFramebuffer(T.__webglFramebuffer[_t][Et]);else a.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)a.deleteFramebuffer(T.__webglFramebuffer[_t]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=P.textures;for(let _t=0,Et=q.length;_t<Et;_t++){const ht=r.get(q[_t]);ht.__webglTexture&&(a.deleteTexture(ht.__webglTexture),f.memory.textures--),r.remove(q[_t])}r.remove(P)}let G=0;function Z(){G=0}function J(){const P=G;return P>=l.maxTextures&&ie("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),G+=1,P}function ot(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function rt(P,T){const q=r.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const _t=P.image;if(_t===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(a.TEXTURE_2D,q.__webglTexture,a.TEXTURE0+T)}function B(P,T){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(a.TEXTURE_2D_ARRAY,q.__webglTexture,a.TEXTURE0+T)}function z(P,T){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,T);return}i.bindTexture(a.TEXTURE_3D,q.__webglTexture,a.TEXTURE0+T)}function $(P,T){const q=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){ft(q,P,T);return}i.bindTexture(a.TEXTURE_CUBE_MAP,q.__webglTexture,a.TEXTURE0+T)}const ct={[jd]:a.REPEAT,[Na]:a.CLAMP_TO_EDGE,[Zd]:a.MIRRORED_REPEAT},dt={[Bn]:a.NEAREST,[rT]:a.NEAREST_MIPMAP_NEAREST,[kc]:a.NEAREST_MIPMAP_LINEAR,[qn]:a.LINEAR,[$h]:a.LINEAR_MIPMAP_NEAREST,[Zs]:a.LINEAR_MIPMAP_LINEAR},L={[uT]:a.NEVER,[mT]:a.ALWAYS,[fT]:a.LESS,[Yp]:a.LEQUAL,[hT]:a.EQUAL,[Wp]:a.GEQUAL,[dT]:a.GREATER,[pT]:a.NOTEQUAL};function tt(P,T){if(T.type===$i&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===$h||T.magFilter===kc||T.magFilter===Zs||T.minFilter===qn||T.minFilter===$h||T.minFilter===kc||T.minFilter===Zs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ct[T.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ct[T.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ct[T.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,dt[T.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,L[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==kc&&T.minFilter!==Zs||T.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function mt(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",F));const _t=T.source;let Et=v.get(_t);Et===void 0&&(Et={},v.set(_t,Et));const ht=ot(T);if(ht!==P.__cacheKey){Et[ht]===void 0&&(Et[ht]={texture:a.createTexture(),usedTimes:0},f.memory.textures++,q=!0),Et[ht].usedTimes++;const Kt=Et[P.__cacheKey];Kt!==void 0&&(Et[P.__cacheKey].usedTimes--,Kt.usedTimes===0&&A(T)),P.__cacheKey=ht,P.__webglTexture=Et[ht].texture}return q}function St(P,T,q){return Math.floor(Math.floor(P/q)/T)}function Ot(P,T,q,_t){const ht=P.updateRanges;if(ht.length===0)i.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,q,_t,T.data);else{ht.sort((Mt,Tt)=>Mt.start-Tt.start);let Kt=0;for(let Mt=1;Mt<ht.length;Mt++){const Tt=ht[Kt],Bt=ht[Mt],Pt=Tt.start+Tt.count,Dt=St(Bt.start,T.width,4),ue=St(Tt.start,T.width,4);Bt.start<=Pt+1&&Dt===ue&&St(Bt.start+Bt.count-1,T.width,4)===Dt?Tt.count=Math.max(Tt.count,Bt.start+Bt.count-Tt.start):(++Kt,ht[Kt]=Bt)}ht.length=Kt+1;const wt=a.getParameter(a.UNPACK_ROW_LENGTH),Yt=a.getParameter(a.UNPACK_SKIP_PIXELS),ne=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let Mt=0,Tt=ht.length;Mt<Tt;Mt++){const Bt=ht[Mt],Pt=Math.floor(Bt.start/4),Dt=Math.ceil(Bt.count/4),ue=Pt%T.width,W=Math.floor(Pt/T.width),Ut=Dt,bt=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,ue),a.pixelStorei(a.UNPACK_SKIP_ROWS,W),i.texSubImage2D(a.TEXTURE_2D,0,ue,W,Ut,bt,q,_t,T.data)}P.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,wt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Yt),a.pixelStorei(a.UNPACK_SKIP_ROWS,ne)}}function it(P,T,q){let _t=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=a.TEXTURE_3D);const Et=mt(P,T),ht=T.source;i.bindTexture(_t,P.__webglTexture,a.TEXTURE0+q);const Kt=r.get(ht);if(ht.version!==Kt.__version||Et===!0){i.activeTexture(a.TEXTURE0+q);const wt=Ae.getPrimaries(Ae.workingColorSpace),Yt=T.colorSpace===_s?null:Ae.getPrimaries(T.colorSpace),ne=T.colorSpace===_s||wt===Yt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Mt=b(T.image,!1,l.maxTextureSize);Mt=Ie(T,Mt);const Tt=c.convert(T.format,T.colorSpace),Bt=c.convert(T.type);let Pt=U(T.internalFormat,Tt,Bt,T.colorSpace,T.isVideoTexture);tt(_t,T);let Dt;const ue=T.mipmaps,W=T.isVideoTexture!==!0,Ut=Kt.__version===void 0||Et===!0,bt=ht.dataReady,Ft=O(T,Mt);if(T.isDepthTexture)Pt=N(T.format===Ks,T.type),Ut&&(W?i.texStorage2D(a.TEXTURE_2D,1,Pt,Mt.width,Mt.height):i.texImage2D(a.TEXTURE_2D,0,Pt,Mt.width,Mt.height,0,Tt,Bt,null));else if(T.isDataTexture)if(ue.length>0){W&&Ut&&i.texStorage2D(a.TEXTURE_2D,Ft,Pt,ue[0].width,ue[0].height);for(let yt=0,xt=ue.length;yt<xt;yt++)Dt=ue[yt],W?bt&&i.texSubImage2D(a.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Tt,Bt,Dt.data):i.texImage2D(a.TEXTURE_2D,yt,Pt,Dt.width,Dt.height,0,Tt,Bt,Dt.data);T.generateMipmaps=!1}else W?(Ut&&i.texStorage2D(a.TEXTURE_2D,Ft,Pt,Mt.width,Mt.height),bt&&Ot(T,Mt,Tt,Bt)):i.texImage2D(a.TEXTURE_2D,0,Pt,Mt.width,Mt.height,0,Tt,Bt,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&Ut&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Ft,Pt,ue[0].width,ue[0].height,Mt.depth);for(let yt=0,xt=ue.length;yt<xt;yt++)if(Dt=ue[yt],T.format!==Xi)if(Tt!==null)if(W){if(bt)if(T.layerUpdates.size>0){const At=yv(Dt.width,Dt.height,T.format,T.type);for(const ae of T.layerUpdates){const Fe=Dt.data.subarray(ae*At/Dt.data.BYTES_PER_ELEMENT,(ae+1)*At/Dt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,yt,0,0,ae,Dt.width,Dt.height,1,Tt,Fe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,yt,0,0,0,Dt.width,Dt.height,Mt.depth,Tt,Dt.data)}else i.compressedTexImage3D(a.TEXTURE_2D_ARRAY,yt,Pt,Dt.width,Dt.height,Mt.depth,0,Dt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?bt&&i.texSubImage3D(a.TEXTURE_2D_ARRAY,yt,0,0,0,Dt.width,Dt.height,Mt.depth,Tt,Bt,Dt.data):i.texImage3D(a.TEXTURE_2D_ARRAY,yt,Pt,Dt.width,Dt.height,Mt.depth,0,Tt,Bt,Dt.data)}else{W&&Ut&&i.texStorage2D(a.TEXTURE_2D,Ft,Pt,ue[0].width,ue[0].height);for(let yt=0,xt=ue.length;yt<xt;yt++)Dt=ue[yt],T.format!==Xi?Tt!==null?W?bt&&i.compressedTexSubImage2D(a.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Tt,Dt.data):i.compressedTexImage2D(a.TEXTURE_2D,yt,Pt,Dt.width,Dt.height,0,Dt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?bt&&i.texSubImage2D(a.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Tt,Bt,Dt.data):i.texImage2D(a.TEXTURE_2D,yt,Pt,Dt.width,Dt.height,0,Tt,Bt,Dt.data)}else if(T.isDataArrayTexture)if(W){if(Ut&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Ft,Pt,Mt.width,Mt.height,Mt.depth),bt)if(T.layerUpdates.size>0){const yt=yv(Mt.width,Mt.height,T.format,T.type);for(const xt of T.layerUpdates){const At=Mt.data.subarray(xt*yt/Mt.data.BYTES_PER_ELEMENT,(xt+1)*yt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Tt,Bt,At)}T.clearLayerUpdates()}else i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Bt,Mt.data)}else i.texImage3D(a.TEXTURE_2D_ARRAY,0,Pt,Mt.width,Mt.height,Mt.depth,0,Tt,Bt,Mt.data);else if(T.isData3DTexture)W?(Ut&&i.texStorage3D(a.TEXTURE_3D,Ft,Pt,Mt.width,Mt.height,Mt.depth),bt&&i.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Tt,Bt,Mt.data)):i.texImage3D(a.TEXTURE_3D,0,Pt,Mt.width,Mt.height,Mt.depth,0,Tt,Bt,Mt.data);else if(T.isFramebufferTexture){if(Ut)if(W)i.texStorage2D(a.TEXTURE_2D,Ft,Pt,Mt.width,Mt.height);else{let yt=Mt.width,xt=Mt.height;for(let At=0;At<Ft;At++)i.texImage2D(a.TEXTURE_2D,At,Pt,yt,xt,0,Tt,Bt,null),yt>>=1,xt>>=1}}else if(ue.length>0){if(W&&Ut){const yt=jt(ue[0]);i.texStorage2D(a.TEXTURE_2D,Ft,Pt,yt.width,yt.height)}for(let yt=0,xt=ue.length;yt<xt;yt++)Dt=ue[yt],W?bt&&i.texSubImage2D(a.TEXTURE_2D,yt,0,0,Tt,Bt,Dt):i.texImage2D(a.TEXTURE_2D,yt,Pt,Tt,Bt,Dt);T.generateMipmaps=!1}else if(W){if(Ut){const yt=jt(Mt);i.texStorage2D(a.TEXTURE_2D,Ft,Pt,yt.width,yt.height)}bt&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,Tt,Bt,Mt)}else i.texImage2D(a.TEXTURE_2D,0,Pt,Tt,Bt,Mt);y(T)&&x(_t),Kt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ft(P,T,q){if(T.image.length!==6)return;const _t=mt(P,T),Et=T.source;i.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+q);const ht=r.get(Et);if(Et.version!==ht.__version||_t===!0){i.activeTexture(a.TEXTURE0+q);const Kt=Ae.getPrimaries(Ae.workingColorSpace),wt=T.colorSpace===_s?null:Ae.getPrimaries(T.colorSpace),Yt=T.colorSpace===_s||Kt===wt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);const ne=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let xt=0;xt<6;xt++)!ne&&!Mt?Tt[xt]=b(T.image[xt],!0,l.maxCubemapSize):Tt[xt]=Mt?T.image[xt].image:T.image[xt],Tt[xt]=Ie(T,Tt[xt]);const Bt=Tt[0],Pt=c.convert(T.format,T.colorSpace),Dt=c.convert(T.type),ue=U(T.internalFormat,Pt,Dt,T.colorSpace),W=T.isVideoTexture!==!0,Ut=ht.__version===void 0||_t===!0,bt=Et.dataReady;let Ft=O(T,Bt);tt(a.TEXTURE_CUBE_MAP,T);let yt;if(ne){W&&Ut&&i.texStorage2D(a.TEXTURE_CUBE_MAP,Ft,ue,Bt.width,Bt.height);for(let xt=0;xt<6;xt++){yt=Tt[xt].mipmaps;for(let At=0;At<yt.length;At++){const ae=yt[At];T.format!==Xi?Pt!==null?W?bt&&i.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At,0,0,ae.width,ae.height,Pt,ae.data):i.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At,ue,ae.width,ae.height,0,ae.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?bt&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At,0,0,ae.width,ae.height,Pt,Dt,ae.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At,ue,ae.width,ae.height,0,Pt,Dt,ae.data)}}}else{if(yt=T.mipmaps,W&&Ut){yt.length>0&&Ft++;const xt=jt(Tt[0]);i.texStorage2D(a.TEXTURE_CUBE_MAP,Ft,ue,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){W?bt&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Tt[xt].width,Tt[xt].height,Pt,Dt,Tt[xt].data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ue,Tt[xt].width,Tt[xt].height,0,Pt,Dt,Tt[xt].data);for(let At=0;At<yt.length;At++){const Fe=yt[At].image[xt].image;W?bt&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At+1,0,0,Fe.width,Fe.height,Pt,Dt,Fe.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At+1,ue,Fe.width,Fe.height,0,Pt,Dt,Fe.data)}}else{W?bt&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Pt,Dt,Tt[xt]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ue,Pt,Dt,Tt[xt]);for(let At=0;At<yt.length;At++){const ae=yt[At];W?bt&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At+1,0,0,Pt,Dt,ae.image[xt]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At+1,ue,Pt,Dt,ae.image[xt])}}}y(T)&&x(a.TEXTURE_CUBE_MAP),ht.__version=Et.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,q,_t,Et,ht){const Kt=c.convert(q.format,q.colorSpace),wt=c.convert(q.type),Yt=U(q.internalFormat,Kt,wt,q.colorSpace),ne=r.get(T),Mt=r.get(q);if(Mt.__renderTarget=T,!ne.__hasExternalTextures){const Tt=Math.max(1,T.width>>ht),Bt=Math.max(1,T.height>>ht);Et===a.TEXTURE_3D||Et===a.TEXTURE_2D_ARRAY?i.texImage3D(Et,ht,Yt,Tt,Bt,T.depth,0,Kt,wt,null):i.texImage2D(Et,ht,Yt,Tt,Bt,0,Kt,wt,null)}i.bindFramebuffer(a.FRAMEBUFFER,P),Je(T)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,_t,Et,Mt.__webglTexture,0,V(T)):(Et===a.TEXTURE_2D||Et>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,_t,Et,Mt.__webglTexture,ht),i.bindFramebuffer(a.FRAMEBUFFER,null)}function Xt(P,T,q){if(a.bindRenderbuffer(a.RENDERBUFFER,P),T.depthBuffer){const _t=T.depthTexture,Et=_t&&_t.isDepthTexture?_t.type:null,ht=N(T.stencilBuffer,Et),Kt=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Je(T)?d.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,V(T),ht,T.width,T.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,V(T),ht,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,ht,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Kt,a.RENDERBUFFER,P)}else{const _t=T.textures;for(let Et=0;Et<_t.length;Et++){const ht=_t[Et],Kt=c.convert(ht.format,ht.colorSpace),wt=c.convert(ht.type),Yt=U(ht.internalFormat,Kt,wt,ht.colorSpace);Je(T)?d.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,V(T),Yt,T.width,T.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,V(T),Yt,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Yt,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Gt(P,T,q){const _t=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(a.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Et=r.get(T.depthTexture);if(Et.__renderTarget=T,(!Et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),_t){if(Et.__webglInit===void 0&&(Et.__webglInit=!0,T.depthTexture.addEventListener("dispose",F)),Et.__webglTexture===void 0){Et.__webglTexture=a.createTexture(),i.bindTexture(a.TEXTURE_CUBE_MAP,Et.__webglTexture),tt(a.TEXTURE_CUBE_MAP,T.depthTexture);const ne=c.convert(T.depthTexture.format),Mt=c.convert(T.depthTexture.type);let Tt;T.depthTexture.format===Ia?Tt=a.DEPTH_COMPONENT24:T.depthTexture.format===Ks&&(Tt=a.DEPTH24_STENCIL8);for(let Bt=0;Bt<6;Bt++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Tt,T.width,T.height,0,ne,Mt,null)}}else rt(T.depthTexture,0);const ht=Et.__webglTexture,Kt=V(T),wt=_t?a.TEXTURE_CUBE_MAP_POSITIVE_X+q:a.TEXTURE_2D,Yt=T.depthTexture.format===Ks?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ia)Je(T)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Yt,wt,ht,0,Kt):a.framebufferTexture2D(a.FRAMEBUFFER,Yt,wt,ht,0);else if(T.depthTexture.format===Ks)Je(T)?d.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Yt,wt,ht,0,Kt):a.framebufferTexture2D(a.FRAMEBUFFER,Yt,wt,ht,0);else throw new Error("Unknown depthTexture format")}function pe(P){const T=r.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const _t=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",Et)};_t.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=_t}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let _t=0;_t<6;_t++)Gt(T.__webglFramebuffer[_t],P,_t);else{const _t=P.texture.mipmaps;_t&&_t.length>0?Gt(T.__webglFramebuffer[0],P,0):Gt(T.__webglFramebuffer,P,0)}else if(q){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=a.createRenderbuffer(),Xt(T.__webglDepthbuffer[_t],P,!1);else{const Et=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[_t];a.bindRenderbuffer(a.RENDERBUFFER,ht),a.framebufferRenderbuffer(a.FRAMEBUFFER,Et,a.RENDERBUFFER,ht)}}else{const _t=P.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),Xt(T.__webglDepthbuffer,P,!1);else{const Et=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ht),a.framebufferRenderbuffer(a.FRAMEBUFFER,Et,a.RENDERBUFFER,ht)}}i.bindFramebuffer(a.FRAMEBUFFER,null)}function sn(P,T,q){const _t=r.get(P);T!==void 0&&Rt(_t.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),q!==void 0&&pe(P)}function xe(P){const T=P.texture,q=r.get(P),_t=r.get(T);P.addEventListener("dispose",I);const Et=P.textures,ht=P.isWebGLCubeRenderTarget===!0,Kt=Et.length>1;if(Kt||(_t.__webglTexture===void 0&&(_t.__webglTexture=a.createTexture()),_t.__version=T.version,f.memory.textures++),ht){q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[wt]=[];for(let Yt=0;Yt<T.mipmaps.length;Yt++)q.__webglFramebuffer[wt][Yt]=a.createFramebuffer()}else q.__webglFramebuffer[wt]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)q.__webglFramebuffer[wt]=a.createFramebuffer()}else q.__webglFramebuffer=a.createFramebuffer();if(Kt)for(let wt=0,Yt=Et.length;wt<Yt;wt++){const ne=r.get(Et[wt]);ne.__webglTexture===void 0&&(ne.__webglTexture=a.createTexture(),f.memory.textures++)}if(P.samples>0&&Je(P)===!1){q.__webglMultisampledFramebuffer=a.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(a.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let wt=0;wt<Et.length;wt++){const Yt=Et[wt];q.__webglColorRenderbuffer[wt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,q.__webglColorRenderbuffer[wt]);const ne=c.convert(Yt.format,Yt.colorSpace),Mt=c.convert(Yt.type),Tt=U(Yt.internalFormat,ne,Mt,Yt.colorSpace,P.isXRRenderTarget===!0),Bt=V(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Bt,Tt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.RENDERBUFFER,q.__webglColorRenderbuffer[wt])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=a.createRenderbuffer(),Xt(q.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ht){i.bindTexture(a.TEXTURE_CUBE_MAP,_t.__webglTexture),tt(a.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Yt=0;Yt<T.mipmaps.length;Yt++)Rt(q.__webglFramebuffer[wt][Yt],P,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt);else Rt(q.__webglFramebuffer[wt],P,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(T)&&x(a.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let wt=0,Yt=Et.length;wt<Yt;wt++){const ne=Et[wt],Mt=r.get(ne);let Tt=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(Tt,Mt.__webglTexture),tt(Tt,ne),Rt(q.__webglFramebuffer,P,ne,a.COLOR_ATTACHMENT0+wt,Tt,0),y(ne)&&x(Tt)}i.unbindTexture()}else{let wt=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(wt,_t.__webglTexture),tt(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Yt=0;Yt<T.mipmaps.length;Yt++)Rt(q.__webglFramebuffer[Yt],P,T,a.COLOR_ATTACHMENT0,wt,Yt);else Rt(q.__webglFramebuffer,P,T,a.COLOR_ATTACHMENT0,wt,0);y(T)&&x(wt),i.unbindTexture()}P.depthBuffer&&pe(P)}function me(P){const T=P.textures;for(let q=0,_t=T.length;q<_t;q++){const Et=T[q];if(y(Et)){const ht=w(P),Kt=r.get(Et).__webglTexture;i.bindTexture(ht,Kt),x(ht),i.unbindTexture()}}}const De=[],oe=[];function rn(P){if(P.samples>0){if(Je(P)===!1){const T=P.textures,q=P.width,_t=P.height;let Et=a.COLOR_BUFFER_BIT;const ht=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Kt=r.get(P),wt=T.length>1;if(wt)for(let ne=0;ne<T.length;ne++)i.bindFramebuffer(a.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.RENDERBUFFER,null),i.bindFramebuffer(a.FRAMEBUFFER,Kt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.TEXTURE_2D,null,0);i.bindFramebuffer(a.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const Yt=P.texture.mipmaps;Yt&&Yt.length>0?i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ne=0;ne<T.length;ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Et|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Et|=a.STENCIL_BUFFER_BIT)),wt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Kt.__webglColorRenderbuffer[ne]);const Mt=r.get(T[ne]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Mt,0)}a.blitFramebuffer(0,0,q,_t,0,0,q,_t,Et,a.NEAREST),m===!0&&(De.length=0,oe.length=0,De.push(a.COLOR_ATTACHMENT0+ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(De.push(ht),oe.push(ht),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,oe)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,De))}if(i.bindFramebuffer(a.READ_FRAMEBUFFER,null),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),wt)for(let ne=0;ne<T.length;ne++){i.bindFramebuffer(a.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.RENDERBUFFER,Kt.__webglColorRenderbuffer[ne]);const Mt=r.get(T[ne]).__webglTexture;i.bindFramebuffer(a.FRAMEBUFFER,Kt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ne,a.TEXTURE_2D,Mt,0)}i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const T=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function V(P){return Math.min(l.maxSamples,P.samples)}function Je(P){const T=r.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(P){const T=f.render.frame;_.get(P)!==T&&(_.set(P,T),P.update())}function Ie(P,T){const q=P.colorSpace,_t=P.format,Et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==oo&&q!==_s&&(Ae.getTransfer(q)===Ge?(_t!==Xi||Et!==Di)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",q)),T}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=J,this.resetTextureUnits=Z,this.setTexture2D=rt,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=$,this.rebindTextures=sn,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function qC(a,t){function i(r,l=_s){let c;const f=Ae.getTransfer(l);if(r===Di)return a.UNSIGNED_BYTE;if(r===Hp)return a.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return a.UNSIGNED_SHORT_5_5_5_1;if(r===wE)return a.UNSIGNED_INT_5_9_9_9_REV;if(r===DE)return a.UNSIGNED_INT_10F_11F_11F_REV;if(r===RE)return a.BYTE;if(r===CE)return a.SHORT;if(r===Ml)return a.UNSIGNED_SHORT;if(r===zp)return a.INT;if(r===aa)return a.UNSIGNED_INT;if(r===$i)return a.FLOAT;if(r===Oa)return a.HALF_FLOAT;if(r===NE)return a.ALPHA;if(r===UE)return a.RGB;if(r===Xi)return a.RGBA;if(r===Ia)return a.DEPTH_COMPONENT;if(r===Ks)return a.DEPTH_STENCIL;if(r===LE)return a.RED;if(r===Vp)return a.RED_INTEGER;if(r===ro)return a.RG;if(r===kp)return a.RG_INTEGER;if(r===Xp)return a.RGBA_INTEGER;if(r===yu||r===Mu||r===Tu||r===bu)if(f===Ge)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===yu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===yu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kd||r===Qd||r===Jd||r===$d)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Kd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$d)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tp||r===ep||r===np||r===ip||r===ap||r===sp||r===rp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===tp||r===ep)return f===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===np)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===ip)return c.COMPRESSED_R11_EAC;if(r===ap)return c.COMPRESSED_SIGNED_R11_EAC;if(r===sp)return c.COMPRESSED_RG11_EAC;if(r===rp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===op||r===lp||r===cp||r===up||r===fp||r===hp||r===dp||r===pp||r===mp||r===_p||r===gp||r===vp||r===xp||r===Ep)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===op)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===up)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===dp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_p)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xp)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ep)return f===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sp||r===yp||r===Mp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===Sp)return f===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tp||r===bp||r===Ap||r===Rp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===Tp)return c.COMPRESSED_RED_RGTC1_EXT;if(r===bp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ap)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Tl?a.UNSIGNED_INT_24_8:a[r]!==void 0?a[r]:null}return{convert:i}}const jC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZC=`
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

}`;class KC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new XE(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new ra({vertexShader:jC,fragmentShader:ZC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ht(new co(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class QC extends Js{constructor(t,i){super();const r=this;let l=null,c=1,f=null,d="local-floor",m=1,p=null,_=null,g=null,v=null,E=null,M=null;const b=typeof XRWebGLBinding<"u",y=new KC,x={},w=i.getContextAttributes();let U=null,N=null;const O=[],F=[],I=new le;let X=null;const A=new wi;A.viewport=new fn;const D=new wi;D.viewport=new fn;const G=[A,D],Z=new sb;let J=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ft=O[it];return ft===void 0&&(ft=new Sd,O[it]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(it){let ft=O[it];return ft===void 0&&(ft=new Sd,O[it]=ft),ft.getGripSpace()},this.getHand=function(it){let ft=O[it];return ft===void 0&&(ft=new Sd,O[it]=ft),ft.getHandSpace()};function rt(it){const ft=F.indexOf(it.inputSource);if(ft===-1)return;const Rt=O[ft];Rt!==void 0&&(Rt.update(it.inputSource,it.frame,p||f),Rt.dispatchEvent({type:it.type,data:it.inputSource}))}function B(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",B),l.removeEventListener("inputsourceschange",z);for(let it=0;it<O.length;it++){const ft=F[it];ft!==null&&(F[it]=null,O[it].disconnect(ft))}J=null,ot=null,y.reset();for(const it in x)delete x[it];t.setRenderTarget(U),E=null,v=null,g=null,l=null,N=null,Ot.stop(),r.isPresenting=!1,t.setPixelRatio(X),t.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){c=it,r.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){d=it,r.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(it){p=it},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(it){if(l=it,l!==null){if(U=t.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",B),l.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await i.makeXRCompatible(),X=t.getPixelRatio(),t.getSize(I),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Xt=null,Gt=null;w.depth&&(Gt=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Rt=w.stencil?Ks:Ia,Xt=w.stencil?Tl:aa);const pe={colorFormat:i.RGBA8,depthFormat:Gt,scaleFactor:c};g=this.getBinding(),v=g.createProjectionLayer(pe),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),N=new na(v.textureWidth,v.textureHeight,{format:Xi,type:Di,depthTexture:new Rl(v.textureWidth,v.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,Rt),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),N=new na(E.framebufferWidth,E.framebufferHeight,{format:Xi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await l.requestReferenceSpace(d),Ot.setContext(l),Ot.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(it){for(let ft=0;ft<it.removed.length;ft++){const Rt=it.removed[ft],Xt=F.indexOf(Rt);Xt>=0&&(F[Xt]=null,O[Xt].disconnect(Rt))}for(let ft=0;ft<it.added.length;ft++){const Rt=it.added[ft];let Xt=F.indexOf(Rt);if(Xt===-1){for(let pe=0;pe<O.length;pe++)if(pe>=F.length){F.push(Rt),Xt=pe;break}else if(F[pe]===null){F[pe]=Rt,Xt=pe;break}if(Xt===-1)break}const Gt=O[Xt];Gt&&Gt.connect(Rt)}}const $=new k,ct=new k;function dt(it,ft,Rt){$.setFromMatrixPosition(ft.matrixWorld),ct.setFromMatrixPosition(Rt.matrixWorld);const Xt=$.distanceTo(ct),Gt=ft.projectionMatrix.elements,pe=Rt.projectionMatrix.elements,sn=Gt[14]/(Gt[10]-1),xe=Gt[14]/(Gt[10]+1),me=(Gt[9]+1)/Gt[5],De=(Gt[9]-1)/Gt[5],oe=(Gt[8]-1)/Gt[0],rn=(pe[8]+1)/pe[0],V=sn*oe,Je=sn*rn,Me=Xt/(-oe+rn),Ie=Me*-oe;if(ft.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Ie),it.translateZ(Me),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Gt[10]===-1)it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const jt=sn+Me,P=xe+Me,T=V-Ie,q=Je+(Xt-Ie),_t=me*xe/P*jt,Et=De*xe/P*jt;it.projectionMatrix.makePerspective(T,q,_t,Et,jt,P),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function L(it,ft){ft===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ft.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(l===null)return;let ft=it.near,Rt=it.far;y.texture!==null&&(y.depthNear>0&&(ft=y.depthNear),y.depthFar>0&&(Rt=y.depthFar)),Z.near=D.near=A.near=ft,Z.far=D.far=A.far=Rt,(J!==Z.near||ot!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),J=Z.near,ot=Z.far),Z.layers.mask=it.layers.mask|6,A.layers.mask=Z.layers.mask&3,D.layers.mask=Z.layers.mask&5;const Xt=it.parent,Gt=Z.cameras;L(Z,Xt);for(let pe=0;pe<Gt.length;pe++)L(Gt[pe],Xt);Gt.length===2?dt(Z,A,D):Z.projectionMatrix.copy(A.projectionMatrix),tt(it,Z,Xt)};function tt(it,ft,Rt){Rt===null?it.matrix.copy(ft.matrixWorld):(it.matrix.copy(Rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ft.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Cp*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(v===null&&E===null))return m},this.setFoveation=function(it){m=it,v!==null&&(v.fixedFoveation=it),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=it)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(it){return x[it]};let mt=null;function St(it,ft){if(_=ft.getViewerPose(p||f),M=ft,_!==null){const Rt=_.views;E!==null&&(t.setRenderTargetFramebuffer(N,E.framebuffer),t.setRenderTarget(N));let Xt=!1;Rt.length!==Z.cameras.length&&(Z.cameras.length=0,Xt=!0);for(let xe=0;xe<Rt.length;xe++){const me=Rt[xe];let De=null;if(E!==null)De=E.getViewport(me);else{const rn=g.getViewSubImage(v,me);De=rn.viewport,xe===0&&(t.setRenderTargetTextures(N,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(N))}let oe=G[xe];oe===void 0&&(oe=new wi,oe.layers.enable(xe),oe.viewport=new fn,G[xe]=oe),oe.matrix.fromArray(me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(De.x,De.y,De.width,De.height),xe===0&&(Z.matrix.copy(oe.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Xt===!0&&Z.cameras.push(oe)}const Gt=l.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&b){g=r.getBinding();const xe=g.getDepthInformation(Rt[0]);xe&&xe.isValid&&xe.texture&&y.init(xe,l.renderState)}if(Gt&&Gt.includes("camera-access")&&b){t.state.unbindTexture(),g=r.getBinding();for(let xe=0;xe<Rt.length;xe++){const me=Rt[xe].camera;if(me){let De=x[me];De||(De=new XE,x[me]=De);const oe=g.getCameraImage(me);De.sourceTexture=oe}}}}for(let Rt=0;Rt<O.length;Rt++){const Xt=F[Rt],Gt=O[Rt];Xt!==null&&Gt!==void 0&&Gt.update(Xt,ft,p||f)}mt&&mt(it,ft),ft.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ft}),M=null}const Ot=new qE;Ot.setAnimationLoop(St),this.setAnimationLoop=function(it){mt=it},this.dispose=function(){}}}const Vs=new sa,JC=new nn;function $C(a,t){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,zE(a)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function l(y,x,w,U,N){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(y,x):x.isMeshToonMaterial?(c(y,x),g(y,x)):x.isMeshPhongMaterial?(c(y,x),_(y,x)):x.isMeshStandardMaterial?(c(y,x),v(y,x),x.isMeshPhysicalMaterial&&E(y,x,N)):x.isMeshMatcapMaterial?(c(y,x),M(y,x)):x.isMeshDepthMaterial?c(y,x):x.isMeshDistanceMaterial?(c(y,x),b(y,x)):x.isMeshNormalMaterial?c(y,x):x.isLineBasicMaterial?(f(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?m(y,x,w,U):x.isSpriteMaterial?p(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===oi&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===oi&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const w=t.get(x),U=w.envMap,N=w.envMapRotation;U&&(y.envMap.value=U,Vs.copy(N),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),y.envMapRotation.value.setFromMatrix4(JC.makeRotationFromEuler(Vs)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function f(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function m(y,x,w,U){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*w,y.scale.value=U*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function _(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function v(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function E(y,x,w){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===oi&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,x){x.matcap&&(y.matcap.value=x.matcap)}function b(y,x){const w=t.get(x).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function tw(a,t,i,r){let l={},c={},f=[];const d=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,U){const N=U.program;r.uniformBlockBinding(w,N)}function p(w,U){let N=l[w.id];N===void 0&&(M(w),N=_(w),l[w.id]=N,w.addEventListener("dispose",y));const O=U.program;r.updateUBOMapping(w,O);const F=t.render.frame;c[w.id]!==F&&(v(w),c[w.id]=F)}function _(w){const U=g();w.__bindingPointIndex=U;const N=a.createBuffer(),O=w.__size,F=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,N),a.bufferData(a.UNIFORM_BUFFER,O,F),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,U,N),N}function g(){for(let w=0;w<d;w++)if(f.indexOf(w)===-1)return f.push(w),w;return be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(w){const U=l[w.id],N=w.uniforms,O=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,U);for(let F=0,I=N.length;F<I;F++){const X=Array.isArray(N[F])?N[F]:[N[F]];for(let A=0,D=X.length;A<D;A++){const G=X[A];if(E(G,F,A,O)===!0){const Z=G.__offset,J=Array.isArray(G.value)?G.value:[G.value];let ot=0;for(let rt=0;rt<J.length;rt++){const B=J[rt],z=b(B);typeof B=="number"||typeof B=="boolean"?(G.__data[0]=B,a.bufferSubData(a.UNIFORM_BUFFER,Z+ot,G.__data)):B.isMatrix3?(G.__data[0]=B.elements[0],G.__data[1]=B.elements[1],G.__data[2]=B.elements[2],G.__data[3]=0,G.__data[4]=B.elements[3],G.__data[5]=B.elements[4],G.__data[6]=B.elements[5],G.__data[7]=0,G.__data[8]=B.elements[6],G.__data[9]=B.elements[7],G.__data[10]=B.elements[8],G.__data[11]=0):(B.toArray(G.__data,ot),ot+=z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,Z,G.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function E(w,U,N,O){const F=w.value,I=U+"_"+N;if(O[I]===void 0)return typeof F=="number"||typeof F=="boolean"?O[I]=F:O[I]=F.clone(),!0;{const X=O[I];if(typeof F=="number"||typeof F=="boolean"){if(X!==F)return O[I]=F,!0}else if(X.equals(F)===!1)return X.copy(F),!0}return!1}function M(w){const U=w.uniforms;let N=0;const O=16;for(let I=0,X=U.length;I<X;I++){const A=Array.isArray(U[I])?U[I]:[U[I]];for(let D=0,G=A.length;D<G;D++){const Z=A[D],J=Array.isArray(Z.value)?Z.value:[Z.value];for(let ot=0,rt=J.length;ot<rt;ot++){const B=J[ot],z=b(B),$=N%O,ct=$%z.boundary,dt=$+ct;N+=ct,dt!==0&&O-dt<z.storage&&(N+=O-dt),Z.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=N,N+=z.storage}}}const F=N%O;return F>0&&(N+=O-F),w.__size=N,w.__cache={},this}function b(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ie("WebGLRenderer: Unsupported uniform value type.",w),U}function y(w){const U=w.target;U.removeEventListener("dispose",y);const N=f.indexOf(U.__bindingPointIndex);f.splice(N,1),a.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function x(){for(const w in l)a.deleteBuffer(l[w]);f=[],l={},c={}}return{bind:m,update:p,dispose:x}}const ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function nw(){return Ki===null&&(Ki=new XT(ew,16,16,ro,Oa),Ki.name="DFG_LUT",Ki.minFilter=qn,Ki.magFilter=qn,Ki.wrapS=Na,Ki.wrapT=Na,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class iw{constructor(t={}){const{canvas:i=_T(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Di}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=f;const b=E,y=new Set([Xp,kp,Vp]),x=new Set([Di,aa,Ml,Tl,Hp,Gp]),w=new Uint32Array(4),U=new Int32Array(4);let N=null,O=null;const F=[],I=[];let X=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ea,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1;this._outputColorSpace=Ci;let G=0,Z=0,J=null,ot=-1,rt=null;const B=new fn,z=new fn;let $=null;const ct=new we(0);let dt=0,L=i.width,tt=i.height,mt=1,St=null,Ot=null;const it=new fn(0,0,L,tt),ft=new fn(0,0,L,tt);let Rt=!1;const Xt=new kE;let Gt=!1,pe=!1;const sn=new nn,xe=new k,me=new fn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function rn(){return J===null?mt:1}let V=r;function Je(C,j){return i.getContext(C,j)}try{const C={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",ae,!1),i.addEventListener("webglcontextrestored",Fe,!1),i.addEventListener("webglcontextcreationerror",Te,!1),V===null){const j="webgl2";if(V=Je(j,C),V===null)throw Je(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw be("WebGLRenderer: "+C.message),C}let Me,Ie,jt,P,T,q,_t,Et,ht,Kt,wt,Yt,ne,Mt,Tt,Bt,Pt,Dt,ue,W,Ut,bt,Ft,yt;function xt(){Me=new nR(V),Me.init(),bt=new qC(V,Me),Ie=new q1(V,Me,t,bt),jt=new YC(V,Me),Ie.reversedDepthBuffer&&v&&jt.buffers.depth.setReversed(!0),P=new sR(V),T=new DC,q=new WC(V,Me,jt,T,Ie,bt,P),_t=new Z1(A),Et=new eR(A),ht=new cb(V),Ft=new Y1(V,ht),Kt=new iR(V,ht,P,Ft),wt=new oR(V,Kt,ht,P),ue=new rR(V,Ie,q),Bt=new j1(T),Yt=new wC(A,_t,Et,Me,Ie,Ft,Bt),ne=new $C(A,T),Mt=new UC,Tt=new BC(Me),Dt=new X1(A,_t,Et,jt,wt,M,m),Pt=new kC(A,wt,Ie),yt=new tw(V,P,Ie,jt),W=new W1(V,Me,P),Ut=new aR(V,Me,P),P.programs=Yt.programs,A.capabilities=Ie,A.extensions=Me,A.properties=T,A.renderLists=Mt,A.shadowMap=Pt,A.state=jt,A.info=P}xt(),b!==Di&&(X=new cR(b,i.width,i.height,l,c));const At=new QC(A,V);this.xr=At,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(C){C!==void 0&&(mt=C,this.setSize(L,tt,!1))},this.getSize=function(C){return C.set(L,tt)},this.setSize=function(C,j,lt=!0){if(At.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,tt=j,i.width=Math.floor(C*mt),i.height=Math.floor(j*mt),lt===!0&&(i.style.width=C+"px",i.style.height=j+"px"),X!==null&&X.setSize(i.width,i.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(L*mt,tt*mt).floor()},this.setDrawingBufferSize=function(C,j,lt){L=C,tt=j,mt=lt,i.width=Math.floor(C*lt),i.height=Math.floor(j*lt),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(b===Di){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,j,lt,at){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,j,lt,at),jt.viewport(B.copy(it).multiplyScalar(mt).round())},this.getScissor=function(C){return C.copy(ft)},this.setScissor=function(C,j,lt,at){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,j,lt,at),jt.scissor(z.copy(ft).multiplyScalar(mt).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(C){jt.setScissorTest(Rt=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Ot=C},this.getClearColor=function(C){return C.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,lt=!0){let at=0;if(C){let Q=!1;if(J!==null){const Nt=J.texture.format;Q=y.has(Nt)}if(Q){const Nt=J.texture.type,zt=x.has(Nt),Lt=Dt.getClearColor(),Vt=Dt.getClearAlpha(),Wt=Lt.r,$t=Lt.g,qt=Lt.b;zt?(w[0]=Wt,w[1]=$t,w[2]=qt,w[3]=Vt,V.clearBufferuiv(V.COLOR,0,w)):(U[0]=Wt,U[1]=$t,U[2]=qt,U[3]=Vt,V.clearBufferiv(V.COLOR,0,U))}else at|=V.COLOR_BUFFER_BIT}j&&(at|=V.DEPTH_BUFFER_BIT),lt&&(at|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",ae,!1),i.removeEventListener("webglcontextrestored",Fe,!1),i.removeEventListener("webglcontextcreationerror",Te,!1),Dt.dispose(),Mt.dispose(),Tt.dispose(),T.dispose(),_t.dispose(),Et.dispose(),wt.dispose(),Ft.dispose(),yt.dispose(),Yt.dispose(),At.dispose(),At.removeEventListener("sessionstart",tr),At.removeEventListener("sessionend",po),Yi.stop()};function ae(C){C.preventDefault(),Jg("WebGLRenderer: Context Lost."),D=!0}function Fe(){Jg("WebGLRenderer: Context Restored."),D=!1;const C=P.autoReset,j=Pt.enabled,lt=Pt.autoUpdate,at=Pt.needsUpdate,Q=Pt.type;xt(),P.autoReset=C,Pt.enabled=j,Pt.autoUpdate=lt,Pt.needsUpdate=at,Pt.type=Q}function Te(C){be("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Gn(C){const j=C.target;j.removeEventListener("dispose",Gn),Li(j)}function Li(C){Ul(C),T.remove(C)}function Ul(C){const j=T.get(C).programs;j!==void 0&&(j.forEach(function(lt){Yt.releaseProgram(lt)}),C.isShaderMaterial&&Yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,lt,at,Q,Nt){j===null&&(j=De);const zt=Q.isMesh&&Q.matrixWorld.determinant()<0,Lt=xs(C,j,lt,at,Q);jt.setMaterial(at,zt);let Vt=lt.index,Wt=1;if(at.wireframe===!0){if(Vt=Kt.getWireframeAttribute(lt),Vt===void 0)return;Wt=2}const $t=lt.drawRange,qt=lt.attributes.position;let te=$t.start*Wt,Ne=($t.start+$t.count)*Wt;Nt!==null&&(te=Math.max(te,Nt.start*Wt),Ne=Math.min(Ne,(Nt.start+Nt.count)*Wt)),Vt!==null?(te=Math.max(te,0),Ne=Math.min(Ne,Vt.count)):qt!=null&&(te=Math.max(te,0),Ne=Math.min(Ne,qt.count));const $e=Ne-te;if($e<0||$e===1/0)return;Ft.setup(Q,at,Lt,lt,Vt);let Ze,Pe=W;if(Vt!==null&&(Ze=ht.get(Vt),Pe=Ut,Pe.setIndex(Ze)),Q.isMesh)at.wireframe===!0?(jt.setLineWidth(at.wireframeLinewidth*rn()),Pe.setMode(V.LINES)):Pe.setMode(V.TRIANGLES);else if(Q.isLine){let Qt=at.linewidth;Qt===void 0&&(Qt=1),jt.setLineWidth(Qt*rn()),Q.isLineSegments?Pe.setMode(V.LINES):Q.isLineLoop?Pe.setMode(V.LINE_LOOP):Pe.setMode(V.LINE_STRIP)}else Q.isPoints?Pe.setMode(V.POINTS):Q.isSprite&&Pe.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Al("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Ue=Q._multiDrawCounts,se=Q._multiDrawCount,Cn=Vt?ht.get(Vt).bytesPerElement:1,oa=T.get(at).currentProgram.getUniforms();for(let wn=0;wn<se;wn++)oa.setValue(V,"_gl_DrawID",wn),Pe.render(Qt[wn]/Cn,Ue[wn])}else if(Q.isInstancedMesh)Pe.renderInstances(te,$e,Q.count);else if(lt.isInstancedBufferGeometry){const Qt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ue=Math.min(lt.instanceCount,Qt);Pe.renderInstances(te,$e,Ue)}else Pe.render(te,$e)};function fo(C,j,lt){C.transparent===!0&&C.side===Vi&&C.forceSinglePass===!1?(C.side=oi,C.needsUpdate=!0,nr(C,j,lt),C.side=vs,C.needsUpdate=!0,nr(C,j,lt),C.side=Vi):nr(C,j,lt)}this.compile=function(C,j,lt=null){lt===null&&(lt=C),O=Tt.get(lt),O.init(j),I.push(O),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(O.pushLight(Q),Q.castShadow&&O.pushShadow(Q))}),C!==lt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(O.pushLight(Q),Q.castShadow&&O.pushShadow(Q))}),O.setupLights();const at=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Nt=Q.material;if(Nt)if(Array.isArray(Nt))for(let zt=0;zt<Nt.length;zt++){const Lt=Nt[zt];fo(Lt,lt,Q),at.add(Lt)}else fo(Nt,lt,Q),at.add(Nt)}),O=I.pop(),at},this.compileAsync=function(C,j,lt=null){const at=this.compile(C,j,lt);return new Promise(Q=>{function Nt(){if(at.forEach(function(zt){T.get(zt).currentProgram.isReady()&&at.delete(zt)}),at.size===0){Q(C);return}setTimeout(Nt,10)}Me.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let $s=null;function ho(C){$s&&$s(C)}function tr(){Yi.stop()}function po(){Yi.start()}const Yi=new qE;Yi.setAnimationLoop(ho),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(C){$s=C,At.setAnimationLoop(C),C===null?Yi.stop():Yi.start()},At.addEventListener("sessionstart",tr),At.addEventListener("sessionend",po),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;const lt=At.enabled===!0&&At.isPresenting===!0,at=X!==null&&(J===null||lt)&&X.begin(A,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(j),j=At.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,j,J),O=Tt.get(C,I.length),O.init(j),I.push(O),sn.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Xt.setFromProjectionMatrix(sn,ta,j.reversedDepth),pe=this.localClippingEnabled,Gt=Bt.init(this.clippingPlanes,pe),N=Mt.get(C,F.length),N.init(),F.push(N),At.enabled===!0&&At.isPresenting===!0){const zt=A.xr.getDepthSensingMesh();zt!==null&&gi(zt,j,-1/0,A.sortObjects)}gi(C,j,0,A.sortObjects),N.finish(),A.sortObjects===!0&&N.sort(St,Ot),oe=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,oe&&Dt.addToRenderList(N,C),this.info.render.frame++,Gt===!0&&Bt.beginShadows();const Q=O.state.shadowsArray;if(Pt.render(Q,C,j),Gt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(at&&X.hasRenderPass())===!1){const zt=N.opaque,Lt=N.transmissive;if(O.setupLights(),j.isArrayCamera){const Vt=j.cameras;if(Lt.length>0)for(let Wt=0,$t=Vt.length;Wt<$t;Wt++){const qt=Vt[Wt];Rn(zt,Lt,C,qt)}oe&&Dt.render(C);for(let Wt=0,$t=Vt.length;Wt<$t;Wt++){const qt=Vt[Wt];hn(N,C,qt,qt.viewport)}}else Lt.length>0&&Rn(zt,Lt,C,j),oe&&Dt.render(C),hn(N,C,j)}J!==null&&Z===0&&(q.updateMultisampleRenderTarget(J),q.updateRenderTargetMipmap(J)),at&&X.end(A),C.isScene===!0&&C.onAfterRender(A,C,j),Ft.resetDefaultState(),ot=-1,rt=null,I.pop(),I.length>0?(O=I[I.length-1],Gt===!0&&Bt.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,F.pop(),F.length>0?N=F[F.length-1]:N=null};function gi(C,j,lt,at){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)O.pushLight(C),C.castShadow&&O.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Xt.intersectsSprite(C)){at&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(sn);const zt=wt.update(C),Lt=C.material;Lt.visible&&N.push(C,zt,Lt,lt,me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Xt.intersectsObject(C))){const zt=wt.update(C),Lt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),me.copy(zt.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4(sn)),Array.isArray(Lt)){const Vt=zt.groups;for(let Wt=0,$t=Vt.length;Wt<$t;Wt++){const qt=Vt[Wt],te=Lt[qt.materialIndex];te&&te.visible&&N.push(C,zt,te,lt,me.z,qt)}}else Lt.visible&&N.push(C,zt,Lt,lt,me.z,null)}}const Nt=C.children;for(let zt=0,Lt=Nt.length;zt<Lt;zt++)gi(Nt[zt],j,lt,at)}function hn(C,j,lt,at){const{opaque:Q,transmissive:Nt,transparent:zt}=C;O.setupLightsView(lt),Gt===!0&&Bt.setGlobalState(A.clippingPlanes,lt),at&&jt.viewport(B.copy(at)),Q.length>0&&Oi(Q,j,lt),Nt.length>0&&Oi(Nt,j,lt),zt.length>0&&Oi(zt,j,lt),jt.buffers.depth.setTest(!0),jt.buffers.depth.setMask(!0),jt.buffers.color.setMask(!0),jt.setPolygonOffset(!1)}function Rn(C,j,lt,at){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[at.id]===void 0){const te=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[at.id]=new na(1,1,{generateMipmaps:!0,type:te?Oa:Di,minFilter:Zs,samples:Ie.samples,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}const Nt=O.state.transmissionRenderTarget[at.id],zt=at.viewport||B;Nt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);const Lt=A.getRenderTarget(),Vt=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(Nt),A.getClearColor(ct),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Dt.render(lt);const $t=A.toneMapping;A.toneMapping=ea;const qt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),O.setupLightsView(at),Gt===!0&&Bt.setGlobalState(A.clippingPlanes,at),Oi(C,lt,at),q.updateMultisampleRenderTarget(Nt),q.updateRenderTargetMipmap(Nt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ne=0,$e=j.length;Ne<$e;Ne++){const Ze=j[Ne],{object:Pe,geometry:Qt,material:Ue,group:se}=Ze;if(Ue.side===Vi&&Pe.layers.test(at.layers)){const Cn=Ue.side;Ue.side=oi,Ue.needsUpdate=!0,er(Pe,lt,at,Qt,Ue,se),Ue.side=Cn,Ue.needsUpdate=!0,te=!0}}te===!0&&(q.updateMultisampleRenderTarget(Nt),q.updateRenderTargetMipmap(Nt))}A.setRenderTarget(Lt,Vt,Wt),A.setClearColor(ct,dt),qt!==void 0&&(at.viewport=qt),A.toneMapping=$t}function Oi(C,j,lt){const at=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Nt=C.length;Q<Nt;Q++){const zt=C[Q],{object:Lt,geometry:Vt,group:Wt}=zt;let $t=zt.material;$t.allowOverride===!0&&at!==null&&($t=at),Lt.layers.test(lt.layers)&&er(Lt,j,lt,Vt,$t,Wt)}}function er(C,j,lt,at,Q,Nt){C.onBeforeRender(A,j,lt,at,Q,Nt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(A,j,lt,at,C,Nt),Q.transparent===!0&&Q.side===Vi&&Q.forceSinglePass===!1?(Q.side=oi,Q.needsUpdate=!0,A.renderBufferDirect(lt,j,at,Q,C,Nt),Q.side=vs,Q.needsUpdate=!0,A.renderBufferDirect(lt,j,at,Q,C,Nt),Q.side=Vi):A.renderBufferDirect(lt,j,at,Q,C,Nt),C.onAfterRender(A,j,lt,at,Q,Nt)}function nr(C,j,lt){j.isScene!==!0&&(j=De);const at=T.get(C),Q=O.state.lights,Nt=O.state.shadowsArray,zt=Q.state.version,Lt=Yt.getParameters(C,Q.state,Nt,j,lt),Vt=Yt.getProgramCacheKey(Lt);let Wt=at.programs;at.environment=C.isMeshStandardMaterial?j.environment:null,at.fog=j.fog,at.envMap=(C.isMeshStandardMaterial?Et:_t).get(C.envMap||at.environment),at.envMapRotation=at.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Gn),Wt=new Map,at.programs=Wt);let $t=Wt.get(Vt);if($t!==void 0){if(at.currentProgram===$t&&at.lightsStateVersion===zt)return mo(C,Lt),$t}else Lt.uniforms=Yt.getUniforms(C),C.onBeforeCompile(Lt,A),$t=Yt.acquireProgram(Lt,Vt),Wt.set(Vt,$t),at.uniforms=Lt.uniforms;const qt=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=Bt.uniform),mo(C,Lt),at.needsLights=Pa(C),at.lightsStateVersion=zt,at.needsLights&&(qt.ambientLightColor.value=Q.state.ambient,qt.lightProbe.value=Q.state.probe,qt.directionalLights.value=Q.state.directional,qt.directionalLightShadows.value=Q.state.directionalShadow,qt.spotLights.value=Q.state.spot,qt.spotLightShadows.value=Q.state.spotShadow,qt.rectAreaLights.value=Q.state.rectArea,qt.ltc_1.value=Q.state.rectAreaLTC1,qt.ltc_2.value=Q.state.rectAreaLTC2,qt.pointLights.value=Q.state.point,qt.pointLightShadows.value=Q.state.pointShadow,qt.hemisphereLights.value=Q.state.hemi,qt.directionalShadowMap.value=Q.state.directionalShadowMap,qt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,qt.spotShadowMap.value=Q.state.spotShadowMap,qt.spotLightMatrix.value=Q.state.spotLightMatrix,qt.spotLightMap.value=Q.state.spotLightMap,qt.pointShadowMap.value=Q.state.pointShadowMap,qt.pointShadowMatrix.value=Q.state.pointShadowMatrix),at.currentProgram=$t,at.uniformsList=null,$t}function Ll(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=Ru.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function mo(C,j){const lt=T.get(C);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function xs(C,j,lt,at,Q){j.isScene!==!0&&(j=De),q.resetTextureUnits();const Nt=j.fog,zt=at.isMeshStandardMaterial?j.environment:null,Lt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oo,Vt=(at.isMeshStandardMaterial?Et:_t).get(at.envMap||zt),Wt=at.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,$t=!!lt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),qt=!!lt.morphAttributes.position,te=!!lt.morphAttributes.normal,Ne=!!lt.morphAttributes.color;let $e=ea;at.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=A.toneMapping);const Ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Pe=Ze!==void 0?Ze.length:0,Qt=T.get(at),Ue=O.state.lights;if(Gt===!0&&(pe===!0||C!==rt)){const Nn=C===rt&&at.id===ot;Bt.setState(at,C,Nn)}let se=!1;at.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ue.state.version||Qt.outputColorSpace!==Lt||Q.isBatchedMesh&&Qt.batching===!1||!Q.isBatchedMesh&&Qt.batching===!0||Q.isBatchedMesh&&Qt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Qt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Qt.instancing===!1||!Q.isInstancedMesh&&Qt.instancing===!0||Q.isSkinnedMesh&&Qt.skinning===!1||!Q.isSkinnedMesh&&Qt.skinning===!0||Q.isInstancedMesh&&Qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Qt.instancingMorph===!1&&Q.morphTexture!==null||Qt.envMap!==Vt||at.fog===!0&&Qt.fog!==Nt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Bt.numPlanes||Qt.numIntersection!==Bt.numIntersection)||Qt.vertexAlphas!==Wt||Qt.vertexTangents!==$t||Qt.morphTargets!==qt||Qt.morphNormals!==te||Qt.morphColors!==Ne||Qt.toneMapping!==$e||Qt.morphTargetsCount!==Pe)&&(se=!0):(se=!0,Qt.__version=at.version);let Cn=Qt.currentProgram;se===!0&&(Cn=nr(at,j,Q));let oa=!1,wn=!1,vi=!1;const Be=Cn.getUniforms(),Dn=Qt.uniforms;if(jt.useProgram(Cn.program)&&(oa=!0,wn=!0,vi=!0),at.id!==ot&&(ot=at.id,wn=!0),oa||rt!==C){jt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Be.setValue(V,"projectionMatrix",C.projectionMatrix),Be.setValue(V,"viewMatrix",C.matrixWorldInverse);const Un=Be.map.cameraPosition;Un!==void 0&&Un.setValue(V,xe.setFromMatrixPosition(C.matrixWorld)),Ie.logarithmicDepthBuffer&&Be.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Be.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),rt!==C&&(rt=C,wn=!0,vi=!0)}if(Qt.needsLights&&(Ue.state.directionalShadowMap.length>0&&Be.setValue(V,"directionalShadowMap",Ue.state.directionalShadowMap,q),Ue.state.spotShadowMap.length>0&&Be.setValue(V,"spotShadowMap",Ue.state.spotShadowMap,q),Ue.state.pointShadowMap.length>0&&Be.setValue(V,"pointShadowMap",Ue.state.pointShadowMap,q)),Q.isSkinnedMesh){Be.setOptional(V,Q,"bindMatrix"),Be.setOptional(V,Q,"bindMatrixInverse");const Nn=Q.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Be.setValue(V,"boneTexture",Nn.boneTexture,q))}Q.isBatchedMesh&&(Be.setOptional(V,Q,"batchingTexture"),Be.setValue(V,"batchingTexture",Q._matricesTexture,q),Be.setOptional(V,Q,"batchingIdTexture"),Be.setValue(V,"batchingIdTexture",Q._indirectTexture,q),Be.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Be.setValue(V,"batchingColorTexture",Q._colorsTexture,q));const xn=lt.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ue.update(Q,lt,Cn),(wn||Qt.receiveShadow!==Q.receiveShadow)&&(Qt.receiveShadow=Q.receiveShadow,Be.setValue(V,"receiveShadow",Q.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Dn.envMap.value=Vt,Dn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&j.environment!==null&&(Dn.envMapIntensity.value=j.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=nw()),wn&&(Be.setValue(V,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&_o(Dn,vi),Nt&&at.fog===!0&&ne.refreshFogUniforms(Dn,Nt),ne.refreshMaterialUniforms(Dn,at,mt,tt,O.state.transmissionRenderTarget[C.id]),Ru.upload(V,Ll(Qt),Dn,q)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ru.upload(V,Ll(Qt),Dn,q),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Be.setValue(V,"center",Q.center),Be.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Be.setValue(V,"normalMatrix",Q.normalMatrix),Be.setValue(V,"modelMatrix",Q.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const Nn=at.uniformsGroups;for(let Un=0,ir=Nn.length;Un<ir;Un++){const Ii=Nn[Un];yt.update(Ii,Cn),yt.bind(Ii,Cn)}}return Cn}function _o(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function Pa(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,j,lt){const at=T.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),T.get(C.texture).__webglTexture=j,T.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:lt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const lt=T.get(C);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0};const Fa=V.createFramebuffer();this.setRenderTarget=function(C,j=0,lt=0){J=C,G=j,Z=lt;let at=null,Q=!1,Nt=!1;if(C){const Lt=T.get(C);if(Lt.__useDefaultFramebuffer!==void 0){jt.bindFramebuffer(V.FRAMEBUFFER,Lt.__webglFramebuffer),B.copy(C.viewport),z.copy(C.scissor),$=C.scissorTest,jt.viewport(B),jt.scissor(z),jt.setScissorTest($),ot=-1;return}else if(Lt.__webglFramebuffer===void 0)q.setupRenderTarget(C);else if(Lt.__hasExternalTextures)q.rebindTextures(C,T.get(C.texture).__webglTexture,T.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const $t=C.depthTexture;if(Lt.__boundDepthTexture!==$t){if($t!==null&&T.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(C)}}const Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Nt=!0);const Wt=T.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[j])?at=Wt[j][lt]:at=Wt[j],Q=!0):C.samples>0&&q.useMultisampledRTT(C)===!1?at=T.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?at=Wt[lt]:at=Wt,B.copy(C.viewport),z.copy(C.scissor),$=C.scissorTest}else B.copy(it).multiplyScalar(mt).floor(),z.copy(ft).multiplyScalar(mt).floor(),$=Rt;if(lt!==0&&(at=Fa),jt.bindFramebuffer(V.FRAMEBUFFER,at)&&jt.drawBuffers(C,at),jt.viewport(B),jt.scissor(z),jt.setScissorTest($),Q){const Lt=T.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Lt.__webglTexture,lt)}else if(Nt){const Lt=j;for(let Vt=0;Vt<C.textures.length;Vt++){const Wt=T.get(C.textures[Vt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,lt,Lt)}}else if(C!==null&&lt!==0){const Lt=T.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,lt)}ot=-1},this.readRenderTargetPixels=function(C,j,lt,at,Q,Nt,zt,Lt=0){if(!(C&&C.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=T.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){jt.bindFramebuffer(V.FRAMEBUFFER,Vt);try{const Wt=C.textures[Lt],$t=Wt.format,qt=Wt.type;if(!Ie.textureFormatReadable($t)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(qt)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-at&&lt>=0&&lt<=C.height-Q&&(C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Lt),V.readPixels(j,lt,at,Q,bt.convert($t),bt.convert(qt),Nt))}finally{const Wt=J!==null?T.get(J).__webglFramebuffer:null;jt.bindFramebuffer(V.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,j,lt,at,Q,Nt,zt,Lt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=T.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt)if(j>=0&&j<=C.width-at&&lt>=0&&lt<=C.height-Q){jt.bindFramebuffer(V.FRAMEBUFFER,Vt);const Wt=C.textures[Lt],$t=Wt.format,qt=Wt.type;if(!Ie.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,te),V.bufferData(V.PIXEL_PACK_BUFFER,Nt.byteLength,V.STREAM_READ),C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Lt),V.readPixels(j,lt,at,Q,bt.convert($t),bt.convert(qt),0);const Ne=J!==null?T.get(J).__webglFramebuffer:null;jt.bindFramebuffer(V.FRAMEBUFFER,Ne);const $e=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await gT(V,$e,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,te),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Nt),V.deleteBuffer(te),V.deleteSync($e),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,lt=0){const at=Math.pow(2,-lt),Q=Math.floor(C.image.width*at),Nt=Math.floor(C.image.height*at),zt=j!==null?j.x:0,Lt=j!==null?j.y:0;q.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,zt,Lt,Q,Nt),jt.unbindTexture()};const Es=V.createFramebuffer(),Ba=V.createFramebuffer();this.copyTextureToTexture=function(C,j,lt=null,at=null,Q=0,Nt=null){Nt===null&&(Q!==0?(Al("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Nt=Q,Q=0):Nt=0);let zt,Lt,Vt,Wt,$t,qt,te,Ne,$e;const Ze=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(lt!==null)zt=lt.max.x-lt.min.x,Lt=lt.max.y-lt.min.y,Vt=lt.isBox3?lt.max.z-lt.min.z:1,Wt=lt.min.x,$t=lt.min.y,qt=lt.isBox3?lt.min.z:0;else{const xn=Math.pow(2,-Q);zt=Math.floor(Ze.width*xn),Lt=Math.floor(Ze.height*xn),C.isDataArrayTexture?Vt=Ze.depth:C.isData3DTexture?Vt=Math.floor(Ze.depth*xn):Vt=1,Wt=0,$t=0,qt=0}at!==null?(te=at.x,Ne=at.y,$e=at.z):(te=0,Ne=0,$e=0);const Pe=bt.convert(j.format),Qt=bt.convert(j.type);let Ue;j.isData3DTexture?(q.setTexture3D(j,0),Ue=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(q.setTexture2DArray(j,0),Ue=V.TEXTURE_2D_ARRAY):(q.setTexture2D(j,0),Ue=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const se=V.getParameter(V.UNPACK_ROW_LENGTH),Cn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),oa=V.getParameter(V.UNPACK_SKIP_PIXELS),wn=V.getParameter(V.UNPACK_SKIP_ROWS),vi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ze.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ze.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Wt),V.pixelStorei(V.UNPACK_SKIP_ROWS,$t),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);const Be=C.isDataArrayTexture||C.isData3DTexture,Dn=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const xn=T.get(C),Nn=T.get(j),Un=T.get(xn.__renderTarget),ir=T.get(Nn.__renderTarget);jt.bindFramebuffer(V.READ_FRAMEBUFFER,Un.__webglFramebuffer),jt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let Ii=0;Ii<Vt;Ii++)Be&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,T.get(C).__webglTexture,Q,qt+Ii),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,T.get(j).__webglTexture,Nt,$e+Ii)),V.blitFramebuffer(Wt,$t,zt,Lt,te,Ne,zt,Lt,V.DEPTH_BUFFER_BIT,V.NEAREST);jt.bindFramebuffer(V.READ_FRAMEBUFFER,null),jt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||T.has(C)){const xn=T.get(C),Nn=T.get(j);jt.bindFramebuffer(V.READ_FRAMEBUFFER,Es),jt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ba);for(let Un=0;Un<Vt;Un++)Be?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,Q,qt+Un):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,Q),Dn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nn.__webglTexture,Nt,$e+Un):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nn.__webglTexture,Nt),Q!==0?V.blitFramebuffer(Wt,$t,zt,Lt,te,Ne,zt,Lt,V.COLOR_BUFFER_BIT,V.NEAREST):Dn?V.copyTexSubImage3D(Ue,Nt,te,Ne,$e+Un,Wt,$t,zt,Lt):V.copyTexSubImage2D(Ue,Nt,te,Ne,Wt,$t,zt,Lt);jt.bindFramebuffer(V.READ_FRAMEBUFFER,null),jt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Dn?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Ue,Nt,te,Ne,$e,zt,Lt,Vt,Pe,Qt,Ze.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Ue,Nt,te,Ne,$e,zt,Lt,Vt,Pe,Ze.data):V.texSubImage3D(Ue,Nt,te,Ne,$e,zt,Lt,Vt,Pe,Qt,Ze):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Nt,te,Ne,zt,Lt,Pe,Qt,Ze.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Nt,te,Ne,Ze.width,Ze.height,Pe,Ze.data):V.texSubImage2D(V.TEXTURE_2D,Nt,te,Ne,zt,Lt,Pe,Qt,Ze);V.pixelStorei(V.UNPACK_ROW_LENGTH,se),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Cn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,oa),V.pixelStorei(V.UNPACK_SKIP_ROWS,wn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,vi),Nt===0&&j.generateMipmaps&&V.generateMipmap(Ue),jt.unbindTexture()},this.initRenderTarget=function(C){T.get(C).__webglFramebuffer===void 0&&q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),jt.unbindTexture()},this.resetState=function(){G=0,Z=0,J=null,jt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ae._getUnpackColorSpace()}}const Wv={type:"change"},$p={type:"start"},JE={type:"end"},hu=new Fu,qv=new ms,aw=Math.cos(70*xT.DEG2RAD),Sn=new k,ri=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nd=1e-6;class sw extends WE{constructor(t,i=null){super(t,i),this.state=Ye.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:Qr.ROTATE,TWO:Qr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Fn,this._lastTargetPosition=new k,this._quat=new Fn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sv,this._sphericalDelta=new Sv,this._scale=1,this._panOffset=new k,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new k,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ow.bind(this),this._onPointerDown=rw.bind(this),this._onPointerUp=lw.bind(this),this._onContextMenu=mw.bind(this),this._onMouseWheel=fw.bind(this),this._onKeyDown=hw.bind(this),this._onTouchStart=dw.bind(this),this._onTouchMove=pw.bind(this),this._onMouseDown=cw.bind(this),this._onMouseMove=uw.bind(this),this._interceptControlDown=_w.bind(this),this._interceptControlUp=gw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wv),this.update(),this.state=Ye.NONE}update(t=null){const i=this.object.position;Sn.copy(i).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ri:r>Math.PI&&(r-=ri),l<-Math.PI?l+=ri:l>Math.PI&&(l-=ri),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const d=Sn.length();f=this._clampDistance(d*this._scale);const m=d-f;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),c=!!m}else if(this.object.isOrthographicCamera){const d=new k(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=m!==this.object.zoom;const p=new k(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),f=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(hu.origin.copy(this.object.position),hu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hu.direction))<aw?this.object.lookAt(this.target):(qv.setFromNormalAndCoplanarPoint(this.object.up,this.target),hu.intersectPlane(qv,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nd||this._lastTargetPosition.distanceToSquared(this.target)>Nd?(this.dispatchEvent(Wv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ri/60*this.autoRotateSpeed*t:ri/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Sn.setFromMatrixColumn(i,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,i){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(i,1):(Sn.setFromMatrixColumn(i,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Sn.copy(l).sub(this.target);let c=Sn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/r.clientHeight,this.object.matrix),this._panUp(2*i*c/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=t-r.left,c=i-r.top,f=r.width,d=r.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/i.clientHeight),this._rotateUp(ri*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),r=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(r*r+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const r=this._getSecondPointerPosition(t),l=.5*(t.pageX+r.x),c=.5*(t.pageY+r.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/i.clientHeight),this._rotateUp(ri*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),r=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(f,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new le,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function rw(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function ow(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function lw(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(JE),this.state=Ye.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function cw(a){let t;switch(a.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=Ye.DOLLY;break;case to.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Ye.ROTATE}break;case to.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent($p)}function uw(a){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function fw(a){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(a.preventDefault(),this.dispatchEvent($p),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(JE))}function hw(a){this.enabled!==!1&&this._handleKeyDown(a)}function dw(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Qr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=Ye.TOUCH_ROTATE;break;case Qr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case Qr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=Ye.TOUCH_DOLLY_PAN;break;case Qr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent($p)}function pw(a){switch(this._trackPointer(a),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=Ye.NONE}}function mw(a){this.enabled!==!1&&a.preventDefault()}function _w(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gw(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ks=new rb,Wn=new k,ps=new k,en=new Fn,jv={X:new k(1,0,0),Y:new k(0,1,0),Z:new k(0,0,1)},Ud={type:"change"},Zv={type:"mouseDown",mode:null},Kv={type:"mouseUp",mode:null},Qv={type:"objectChange"};class vw extends WE{constructor(t,i=null){super(void 0,i);const r=new Tw(this);this._root=r;const l=new bw;this._gizmo=l,r.add(l);const c=new Aw;this._plane=c,r.add(c);const f=this;function d(U,N){let O=N;Object.defineProperty(f,U,{get:function(){return O!==void 0?O:N},set:function(F){O!==F&&(O=F,c[U]=F,l[U]=F,f.dispatchEvent({type:U+"-changed",value:F}),f.dispatchEvent(Ud))}}),f[U]=N,c[U]=N,l[U]=N}d("camera",t),d("object",void 0),d("enabled",!0),d("axis",null),d("mode","translate"),d("translationSnap",null),d("rotationSnap",null),d("scaleSnap",null),d("space","world"),d("size",1),d("dragging",!1),d("showX",!0),d("showY",!0),d("showZ",!0),d("minX",-1/0),d("maxX",1/0),d("minY",-1/0),d("maxY",1/0),d("minZ",-1/0),d("maxZ",1/0);const m=new k,p=new k,_=new Fn,g=new Fn,v=new k,E=new Fn,M=new k,b=new k,y=new k,x=0,w=new k;d("worldPosition",m),d("worldPositionStart",p),d("worldQuaternion",_),d("worldQuaternionStart",g),d("cameraPosition",v),d("cameraQuaternion",E),d("pointStart",M),d("pointEnd",b),d("rotationAxis",y),d("rotationAngle",x),d("eye",w),this._offset=new k,this._startNorm=new k,this._endNorm=new k,this._cameraScale=new k,this._parentPosition=new k,this._parentQuaternion=new Fn,this._parentQuaternionInv=new Fn,this._parentScale=new k,this._worldScaleStart=new k,this._worldQuaternionInv=new Fn,this._worldScale=new k,this._positionStart=new k,this._quaternionStart=new Fn,this._scaleStart=new k,this._getPointer=xw.bind(this),this._onPointerDown=Sw.bind(this),this._onPointerHover=Ew.bind(this),this._onPointerMove=yw.bind(this),this._onPointerUp=Mw.bind(this),i!==null&&this.connect(i)}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&ks.setFromCamera(t,this.camera);const i=Ld(this._gizmo.picker[this.mode],ks);i?this.axis=i.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&ks.setFromCamera(t,this.camera);const i=Ld(this._plane,ks,!0);i&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(i.point).sub(this.worldPositionStart)),this.dragging=!0,Zv.mode=this.mode,this.dispatchEvent(Zv)}}pointerMove(t){const i=this.axis,r=this.mode,l=this.object;let c=this.space;if(r==="scale"?c="local":(i==="E"||i==="XYZE"||i==="XYZ")&&(c="world"),l===void 0||i===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&ks.setFromCamera(t,this.camera);const f=Ld(this._plane,ks,!0);if(f){if(this.pointEnd.copy(f.point).sub(this.worldPositionStart),r==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),c==="local"&&i!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),i.indexOf("X")===-1&&(this._offset.x=0),i.indexOf("Y")===-1&&(this._offset.y=0),i.indexOf("Z")===-1&&(this._offset.z=0),c==="local"&&i!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),l.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(c==="local"&&(l.position.applyQuaternion(en.copy(this._quaternionStart).invert()),i.search("X")!==-1&&(l.position.x=Math.round(l.position.x/this.translationSnap)*this.translationSnap),i.search("Y")!==-1&&(l.position.y=Math.round(l.position.y/this.translationSnap)*this.translationSnap),i.search("Z")!==-1&&(l.position.z=Math.round(l.position.z/this.translationSnap)*this.translationSnap),l.position.applyQuaternion(this._quaternionStart)),c==="world"&&(l.parent&&l.position.add(Wn.setFromMatrixPosition(l.parent.matrixWorld)),i.search("X")!==-1&&(l.position.x=Math.round(l.position.x/this.translationSnap)*this.translationSnap),i.search("Y")!==-1&&(l.position.y=Math.round(l.position.y/this.translationSnap)*this.translationSnap),i.search("Z")!==-1&&(l.position.z=Math.round(l.position.z/this.translationSnap)*this.translationSnap),l.parent&&l.position.sub(Wn.setFromMatrixPosition(l.parent.matrixWorld)))),l.position.x=Math.max(this.minX,Math.min(this.maxX,l.position.x)),l.position.y=Math.max(this.minY,Math.min(this.maxY,l.position.y)),l.position.z=Math.max(this.minZ,Math.min(this.maxZ,l.position.z));else if(r==="scale"){if(i.search("XYZ")!==-1){let d=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(d*=-1),ps.set(d,d,d)}else Wn.copy(this.pointStart),ps.copy(this.pointEnd),Wn.applyQuaternion(this._worldQuaternionInv),ps.applyQuaternion(this._worldQuaternionInv),ps.divide(Wn),i.search("X")===-1&&(ps.x=1),i.search("Y")===-1&&(ps.y=1),i.search("Z")===-1&&(ps.z=1);l.scale.copy(this._scaleStart).multiply(ps),this.scaleSnap&&(i.search("X")!==-1&&(l.scale.x=Math.round(l.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),i.search("Y")!==-1&&(l.scale.y=Math.round(l.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),i.search("Z")!==-1&&(l.scale.z=Math.round(l.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(r==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const d=20/this.worldPosition.distanceTo(Wn.setFromMatrixPosition(this.camera.matrixWorld));let m=!1;i==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Wn.copy(this.rotationAxis).cross(this.eye))*d):(i==="X"||i==="Y"||i==="Z")&&(this.rotationAxis.copy(jv[i]),Wn.copy(jv[i]),c==="local"&&Wn.applyQuaternion(this.worldQuaternion),Wn.cross(this.eye),Wn.length()===0?m=!0:this.rotationAngle=this._offset.dot(Wn.normalize())*d),(i==="E"||m)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),c==="local"&&i!=="E"&&i!=="XYZE"?(l.quaternion.copy(this._quaternionStart),l.quaternion.multiply(en.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),l.quaternion.copy(en.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),l.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Ud),this.dispatchEvent(Qv)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Kv.mode=this.mode,this.dispatchEvent(Kv)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Ud),this.dispatchEvent(Qv),this.pointStart.copy(this.pointEnd))}getRaycaster(){return ks}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}setColors(t,i,r,l){const c=this._gizmo.materialLib;c.xAxis.color.set(t),c.yAxis.color.set(i),c.zAxis.color.set(r),c.active.color.set(l),c.xAxisTransparent.color.set(t),c.yAxisTransparent.color.set(i),c.zAxisTransparent.color.set(r),c.activeTransparent.color.set(l),c.xAxis._color&&c.xAxis._color.set(t),c.yAxis._color&&c.yAxis._color.set(i),c.zAxis._color&&c.zAxis._color.set(r),c.active._color&&c.active._color.set(l),c.xAxisTransparent._color&&c.xAxisTransparent._color.set(t),c.yAxisTransparent._color&&c.yAxisTransparent._color.set(i),c.zAxisTransparent._color&&c.zAxisTransparent._color.set(r),c.activeTransparent._color&&c.activeTransparent._color.set(l)}}function xw(a){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:a.button};{const t=this.domElement.getBoundingClientRect();return{x:(a.clientX-t.left)/t.width*2-1,y:-(a.clientY-t.top)/t.height*2+1,button:a.button}}}function Ew(a){if(this.enabled)switch(a.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(a));break}}function Sw(a){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(a)),this.pointerDown(this._getPointer(a)))}function yw(a){this.enabled&&this.pointerMove(this._getPointer(a))}function Mw(a){this.enabled&&(this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(a)))}function Ld(a,t,i){const r=t.intersectObject(a,!0);for(let l=0;l<r.length;l++)if(r[l].object.visible||i)return r[l];return!1}const du=new sa,qe=new k(0,1,0),Jv=new k(0,0,0),$v=new nn,pu=new Fn,Cu=new Fn,Qi=new k,tx=new nn,xl=new k(1,0,0),Xs=new k(0,1,0),El=new k(0,0,1),mu=new k,pl=new k,ml=new k;class Tw extends An{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const i=this.controls;i.object!==void 0&&(i.object.updateMatrixWorld(),i.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):i.object.parent.matrixWorld.decompose(i._parentPosition,i._parentQuaternion,i._parentScale),i.object.matrixWorld.decompose(i.worldPosition,i.worldQuaternion,i._worldScale),i._parentQuaternionInv.copy(i._parentQuaternion).invert(),i._worldQuaternionInv.copy(i.worldQuaternion).invert()),i.camera.updateMatrixWorld(),i.camera.matrixWorld.decompose(i.cameraPosition,i.cameraQuaternion,i._cameraScale),i.camera.isOrthographicCamera?i.camera.getWorldDirection(i.eye).negate():i.eye.copy(i.cameraPosition).sub(i.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class bw extends An{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new Nl({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=new Zp({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),r=t.clone();r.opacity=.15;const l=i.clone();l.opacity=.5;const c=t.clone();c.color.setHex(16711680);const f=t.clone();f.color.setHex(65280);const d=t.clone();d.color.setHex(255);const m=t.clone();m.color.setHex(16711680),m.opacity=.5;const p=t.clone();p.color.setHex(65280),p.opacity=.5;const _=t.clone();_.color.setHex(255),_.opacity=.5;const g=t.clone();g.opacity=.25;const v=t.clone();v.color.setHex(16776960),v.opacity=.25;const E=t.clone();E.color.setHex(16776960);const M=t.clone();M.color.setHex(7895160),this.materialLib={xAxis:c,yAxis:f,zAxis:d,active:E,xAxisTransparent:m,yAxisTransparent:p,zAxisTransparent:_,activeTransparent:v};const b=new Yn(0,.04,.1,12);b.translate(0,.05,0);const y=new vn(.08,.08,.08);y.translate(0,.04,0);const x=new zn;x.setAttribute("position",new je([0,0,0,1,0,0],3));const w=new Yn(.0075,.0075,.5,3);w.translate(0,.25,0);function U(rt,B){const z=new qs(rt,.0075,3,64,B*Math.PI*2);return z.rotateY(Math.PI/2),z.rotateX(Math.PI/2),z}function N(){const rt=new zn;return rt.setAttribute("position",new je([0,0,0,1,1,1],3)),rt}const O={X:[[new Ht(b,c),[.5,0,0],[0,0,-Math.PI/2]],[new Ht(b,c),[-.5,0,0],[0,0,Math.PI/2]],[new Ht(w,c),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Ht(b,f),[0,.5,0]],[new Ht(b,f),[0,-.5,0],[Math.PI,0,0]],[new Ht(w,f)]],Z:[[new Ht(b,d),[0,0,.5],[Math.PI/2,0,0]],[new Ht(b,d),[0,0,-.5],[-Math.PI/2,0,0]],[new Ht(w,d),null,[Math.PI/2,0,0]]],XYZ:[[new Ht(new Jr(.1,0),g),[0,0,0]]],XY:[[new Ht(new vn(.15,.15,.01),_),[.15,.15,0]]],YZ:[[new Ht(new vn(.15,.15,.01),m),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ht(new vn(.15,.15,.01),p),[.15,0,.15],[-Math.PI/2,0,0]]]},F={X:[[new Ht(new Yn(.2,0,.6,4),r),[.3,0,0],[0,0,-Math.PI/2]],[new Ht(new Yn(.2,0,.6,4),r),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Ht(new Yn(.2,0,.6,4),r),[0,.3,0]],[new Ht(new Yn(.2,0,.6,4),r),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Ht(new Yn(.2,0,.6,4),r),[0,0,.3],[Math.PI/2,0,0]],[new Ht(new Yn(.2,0,.6,4),r),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new Ht(new Jr(.2,0),r)]],XY:[[new Ht(new vn(.2,.2,.01),r),[.15,.15,0]]],YZ:[[new Ht(new vn(.2,.2,.01),r),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ht(new vn(.2,.2,.01),r),[.15,0,.15],[-Math.PI/2,0,0]]]},I={START:[[new Ht(new Jr(.01,2),l),null,null,null,"helper"]],END:[[new Ht(new Jr(.01,2),l),null,null,null,"helper"]],DELTA:[[new Da(N(),l),null,null,null,"helper"]],X:[[new Da(x,l),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Da(x,l),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Da(x,l),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},X={XYZE:[[new Ht(U(.5,1),M),null,[0,Math.PI/2,0]]],X:[[new Ht(U(.5,.5),c)]],Y:[[new Ht(U(.5,.5),f),null,[0,0,-Math.PI/2]]],Z:[[new Ht(U(.5,.5),d),null,[0,Math.PI/2,0]]],E:[[new Ht(U(.75,1),v),null,[0,Math.PI/2,0]]]},A={AXIS:[[new Da(x,l),[-1e3,0,0],null,[1e6,1,1],"helper"]]},D={XYZE:[[new Ht(new Qp(.25,10,8),r)]],X:[[new Ht(new qs(.5,.1,4,24),r),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Ht(new qs(.5,.1,4,24),r),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Ht(new qs(.5,.1,4,24),r),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Ht(new qs(.75,.1,2,24),r)]]},G={X:[[new Ht(y,c),[.5,0,0],[0,0,-Math.PI/2]],[new Ht(w,c),[0,0,0],[0,0,-Math.PI/2]],[new Ht(y,c),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new Ht(y,f),[0,.5,0]],[new Ht(w,f)],[new Ht(y,f),[0,-.5,0],[0,0,Math.PI]]],Z:[[new Ht(y,d),[0,0,.5],[Math.PI/2,0,0]],[new Ht(w,d),[0,0,0],[Math.PI/2,0,0]],[new Ht(y,d),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new Ht(new vn(.15,.15,.01),_),[.15,.15,0]]],YZ:[[new Ht(new vn(.15,.15,.01),m),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ht(new vn(.15,.15,.01),p),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Ht(new vn(.1,.1,.1),g)]]},Z={X:[[new Ht(new Yn(.2,0,.6,4),r),[.3,0,0],[0,0,-Math.PI/2]],[new Ht(new Yn(.2,0,.6,4),r),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Ht(new Yn(.2,0,.6,4),r),[0,.3,0]],[new Ht(new Yn(.2,0,.6,4),r),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Ht(new Yn(.2,0,.6,4),r),[0,0,.3],[Math.PI/2,0,0]],[new Ht(new Yn(.2,0,.6,4),r),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new Ht(new vn(.2,.2,.01),r),[.15,.15,0]]],YZ:[[new Ht(new vn(.2,.2,.01),r),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ht(new vn(.2,.2,.01),r),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Ht(new vn(.2,.2,.2),r),[0,0,0]]]},J={X:[[new Da(x,l),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Da(x,l),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Da(x,l),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function ot(rt){const B=new An;for(const z in rt)for(let $=rt[z].length;$--;){const ct=rt[z][$][0].clone(),dt=rt[z][$][1],L=rt[z][$][2],tt=rt[z][$][3],mt=rt[z][$][4];ct.name=z,ct.tag=mt,dt&&ct.position.set(dt[0],dt[1],dt[2]),L&&ct.rotation.set(L[0],L[1],L[2]),tt&&ct.scale.set(tt[0],tt[1],tt[2]),ct.updateMatrix();const St=ct.geometry.clone();St.applyMatrix4(ct.matrix),ct.geometry=St,ct.renderOrder=1/0,ct.position.set(0,0,0),ct.rotation.set(0,0,0),ct.scale.set(1,1,1),B.add(ct)}return B}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=ot(O)),this.add(this.gizmo.rotate=ot(X)),this.add(this.gizmo.scale=ot(G)),this.add(this.picker.translate=ot(F)),this.add(this.picker.rotate=ot(D)),this.add(this.picker.scale=ot(Z)),this.add(this.helper.translate=ot(I)),this.add(this.helper.rotate=ot(A)),this.add(this.helper.scale=ot(J)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const r=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Cu;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let l=[];l=l.concat(this.picker[this.mode].children),l=l.concat(this.gizmo[this.mode].children),l=l.concat(this.helper[this.mode].children);for(let c=0;c<l.length;c++){const f=l[c];f.visible=!0,f.rotation.set(0,0,0),f.position.copy(this.worldPosition);let d;if(this.camera.isOrthographicCamera?d=(this.camera.top-this.camera.bottom)/this.camera.zoom:d=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),f.scale.set(1,1,1).multiplyScalar(d*this.size/4),f.tag==="helper"){f.visible=!1,f.name==="AXIS"?(f.visible=!!this.axis,this.axis==="X"&&(en.setFromEuler(du.set(0,0,0)),f.quaternion.copy(r).multiply(en),Math.abs(qe.copy(xl).applyQuaternion(r).dot(this.eye))>.9&&(f.visible=!1)),this.axis==="Y"&&(en.setFromEuler(du.set(0,0,Math.PI/2)),f.quaternion.copy(r).multiply(en),Math.abs(qe.copy(Xs).applyQuaternion(r).dot(this.eye))>.9&&(f.visible=!1)),this.axis==="Z"&&(en.setFromEuler(du.set(0,Math.PI/2,0)),f.quaternion.copy(r).multiply(en),Math.abs(qe.copy(El).applyQuaternion(r).dot(this.eye))>.9&&(f.visible=!1)),this.axis==="XYZE"&&(en.setFromEuler(du.set(0,Math.PI/2,0)),qe.copy(this.rotationAxis),f.quaternion.setFromRotationMatrix($v.lookAt(Jv,qe,Xs)),f.quaternion.multiply(en),f.visible=this.dragging),this.axis==="E"&&(f.visible=!1)):f.name==="START"?(f.position.copy(this.worldPositionStart),f.visible=this.dragging):f.name==="END"?(f.position.copy(this.worldPosition),f.visible=this.dragging):f.name==="DELTA"?(f.position.copy(this.worldPositionStart),f.quaternion.copy(this.worldQuaternionStart),Wn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Wn.applyQuaternion(this.worldQuaternionStart.clone().invert()),f.scale.copy(Wn),f.visible=this.dragging):(f.quaternion.copy(r),this.dragging?f.position.copy(this.worldPositionStart):f.position.copy(this.worldPosition),this.axis&&(f.visible=this.axis.search(f.name)!==-1));continue}f.quaternion.copy(r),this.mode==="translate"||this.mode==="scale"?(f.name==="X"&&Math.abs(qe.copy(xl).applyQuaternion(r).dot(this.eye))>.99&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1),f.name==="Y"&&Math.abs(qe.copy(Xs).applyQuaternion(r).dot(this.eye))>.99&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1),f.name==="Z"&&Math.abs(qe.copy(El).applyQuaternion(r).dot(this.eye))>.99&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1),f.name==="XY"&&Math.abs(qe.copy(El).applyQuaternion(r).dot(this.eye))<.2&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1),f.name==="YZ"&&Math.abs(qe.copy(xl).applyQuaternion(r).dot(this.eye))<.2&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1),f.name==="XZ"&&Math.abs(qe.copy(Xs).applyQuaternion(r).dot(this.eye))<.2&&(f.scale.set(1e-10,1e-10,1e-10),f.visible=!1)):this.mode==="rotate"&&(pu.copy(r),qe.copy(this.eye).applyQuaternion(en.copy(r).invert()),f.name.search("E")!==-1&&f.quaternion.setFromRotationMatrix($v.lookAt(this.eye,Jv,Xs)),f.name==="X"&&(en.setFromAxisAngle(xl,Math.atan2(-qe.y,qe.z)),en.multiplyQuaternions(pu,en),f.quaternion.copy(en)),f.name==="Y"&&(en.setFromAxisAngle(Xs,Math.atan2(qe.x,qe.z)),en.multiplyQuaternions(pu,en),f.quaternion.copy(en)),f.name==="Z"&&(en.setFromAxisAngle(El,Math.atan2(qe.y,qe.x)),en.multiplyQuaternions(pu,en),f.quaternion.copy(en))),f.visible=f.visible&&(f.name.indexOf("X")===-1||this.showX),f.visible=f.visible&&(f.name.indexOf("Y")===-1||this.showY),f.visible=f.visible&&(f.name.indexOf("Z")===-1||this.showZ),f.visible=f.visible&&(f.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),f.material._color=f.material._color||f.material.color.clone(),f.material._opacity=f.material._opacity||f.material.opacity,f.material.color.copy(f.material._color),f.material.opacity=f.material._opacity,this.enabled&&this.axis&&(f.name===this.axis?(f.material.color.copy(this.materialLib.active.color),f.material.opacity=1):this.axis.split("").some(function(m){return f.name===m})&&(f.material.color.copy(this.materialLib.active.color),f.material.opacity=1))}super.updateMatrixWorld(t)}}class Aw extends Ht{constructor(){super(new co(1e5,1e5,2,2),new Nl({visible:!1,wireframe:!0,side:Vi,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let i=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(i="local"),mu.copy(xl).applyQuaternion(i==="local"?this.worldQuaternion:Cu),pl.copy(Xs).applyQuaternion(i==="local"?this.worldQuaternion:Cu),ml.copy(El).applyQuaternion(i==="local"?this.worldQuaternion:Cu),qe.copy(pl),this.mode){case"translate":case"scale":switch(this.axis){case"X":qe.copy(this.eye).cross(mu),Qi.copy(mu).cross(qe);break;case"Y":qe.copy(this.eye).cross(pl),Qi.copy(pl).cross(qe);break;case"Z":qe.copy(this.eye).cross(ml),Qi.copy(ml).cross(qe);break;case"XY":Qi.copy(ml);break;case"YZ":Qi.copy(mu);break;case"XZ":qe.copy(ml),Qi.copy(pl);break;case"XYZ":case"E":Qi.set(0,0,0);break}break;case"rotate":default:Qi.set(0,0,0)}Qi.length()===0?this.quaternion.copy(this.cameraQuaternion):(tx.lookAt(Wn.set(0,0,0),Qi,qe),this.quaternion.setFromRotationMatrix(tx)),super.updateMatrixWorld(t)}}/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Cw=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase()),ex=a=>{const t=Cw(a);return t.charAt(0).toUpperCase()+t.slice(1)},$E=(...a)=>a.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim(),ww=a=>{for(const t in a)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=Oe.forwardRef(({color:a="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:f,...d},m)=>Oe.createElement("svg",{ref:m,...Dw,width:t,height:t,stroke:a,strokeWidth:r?Number(i)*24/Number(t):i,className:$E("lucide",l),...!c&&!ww(d)&&{"aria-hidden":"true"},...d},[...f.map(([p,_])=>Oe.createElement(p,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ui=(a,t)=>{const i=Oe.forwardRef(({className:r,...l},c)=>Oe.createElement(Nw,{ref:c,iconNode:t,className:$E(`lucide-${Rw(ex(a))}`,`lucide-${a}`,r),...l}));return i.displayName=ex(a),i};/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],Lw=Ui("box",Uw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Iw=Ui("eye-off",Ow);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Fw=Ui("eye",Pw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],nx=Ui("lock-open",Bw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Hw=Ui("lock",zw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],ix=Ui("maximize",Gw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],kw=Ui("minimize-2",Vw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],ax=Ui("plus",Xw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],Od=Ui("smartphone",Yw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],qw=Ui("sparkles",Ww);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],Zw=Ui("upload",jw);/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],sx=Ui("x",Kw);var Qw={};/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var rx;(function(a){a.OUTCOME_UNSPECIFIED="OUTCOME_UNSPECIFIED",a.OUTCOME_OK="OUTCOME_OK",a.OUTCOME_FAILED="OUTCOME_FAILED",a.OUTCOME_DEADLINE_EXCEEDED="OUTCOME_DEADLINE_EXCEEDED"})(rx||(rx={}));var ox;(function(a){a.LANGUAGE_UNSPECIFIED="LANGUAGE_UNSPECIFIED",a.PYTHON="PYTHON"})(ox||(ox={}));var lx;(function(a){a.SCHEDULING_UNSPECIFIED="SCHEDULING_UNSPECIFIED",a.SILENT="SILENT",a.WHEN_IDLE="WHEN_IDLE",a.INTERRUPT="INTERRUPT"})(lx||(lx={}));var cx;(function(a){a.TYPE_UNSPECIFIED="TYPE_UNSPECIFIED",a.STRING="STRING",a.NUMBER="NUMBER",a.INTEGER="INTEGER",a.BOOLEAN="BOOLEAN",a.ARRAY="ARRAY",a.OBJECT="OBJECT",a.NULL="NULL"})(cx||(cx={}));var ux;(function(a){a.MODE_UNSPECIFIED="MODE_UNSPECIFIED",a.MODE_DYNAMIC="MODE_DYNAMIC"})(ux||(ux={}));var fx;(function(a){a.API_SPEC_UNSPECIFIED="API_SPEC_UNSPECIFIED",a.SIMPLE_SEARCH="SIMPLE_SEARCH",a.ELASTIC_SEARCH="ELASTIC_SEARCH"})(fx||(fx={}));var hx;(function(a){a.AUTH_TYPE_UNSPECIFIED="AUTH_TYPE_UNSPECIFIED",a.NO_AUTH="NO_AUTH",a.API_KEY_AUTH="API_KEY_AUTH",a.HTTP_BASIC_AUTH="HTTP_BASIC_AUTH",a.GOOGLE_SERVICE_ACCOUNT_AUTH="GOOGLE_SERVICE_ACCOUNT_AUTH",a.OAUTH="OAUTH",a.OIDC_AUTH="OIDC_AUTH"})(hx||(hx={}));var dx;(function(a){a.HTTP_IN_UNSPECIFIED="HTTP_IN_UNSPECIFIED",a.HTTP_IN_QUERY="HTTP_IN_QUERY",a.HTTP_IN_HEADER="HTTP_IN_HEADER",a.HTTP_IN_PATH="HTTP_IN_PATH",a.HTTP_IN_BODY="HTTP_IN_BODY",a.HTTP_IN_COOKIE="HTTP_IN_COOKIE"})(dx||(dx={}));var px;(function(a){a.PHISH_BLOCK_THRESHOLD_UNSPECIFIED="PHISH_BLOCK_THRESHOLD_UNSPECIFIED",a.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",a.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",a.BLOCK_HIGH_AND_ABOVE="BLOCK_HIGH_AND_ABOVE",a.BLOCK_HIGHER_AND_ABOVE="BLOCK_HIGHER_AND_ABOVE",a.BLOCK_VERY_HIGH_AND_ABOVE="BLOCK_VERY_HIGH_AND_ABOVE",a.BLOCK_ONLY_EXTREMELY_HIGH="BLOCK_ONLY_EXTREMELY_HIGH"})(px||(px={}));var mx;(function(a){a.THINKING_LEVEL_UNSPECIFIED="THINKING_LEVEL_UNSPECIFIED",a.LOW="LOW",a.MEDIUM="MEDIUM",a.HIGH="HIGH",a.MINIMAL="MINIMAL"})(mx||(mx={}));var _x;(function(a){a.HARM_CATEGORY_UNSPECIFIED="HARM_CATEGORY_UNSPECIFIED",a.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",a.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",a.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",a.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT",a.HARM_CATEGORY_CIVIC_INTEGRITY="HARM_CATEGORY_CIVIC_INTEGRITY",a.HARM_CATEGORY_IMAGE_HATE="HARM_CATEGORY_IMAGE_HATE",a.HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT="HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",a.HARM_CATEGORY_IMAGE_HARASSMENT="HARM_CATEGORY_IMAGE_HARASSMENT",a.HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT="HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",a.HARM_CATEGORY_JAILBREAK="HARM_CATEGORY_JAILBREAK"})(_x||(_x={}));var gx;(function(a){a.HARM_BLOCK_METHOD_UNSPECIFIED="HARM_BLOCK_METHOD_UNSPECIFIED",a.SEVERITY="SEVERITY",a.PROBABILITY="PROBABILITY"})(gx||(gx={}));var vx;(function(a){a.HARM_BLOCK_THRESHOLD_UNSPECIFIED="HARM_BLOCK_THRESHOLD_UNSPECIFIED",a.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",a.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",a.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",a.BLOCK_NONE="BLOCK_NONE",a.OFF="OFF"})(vx||(vx={}));var xx;(function(a){a.FINISH_REASON_UNSPECIFIED="FINISH_REASON_UNSPECIFIED",a.STOP="STOP",a.MAX_TOKENS="MAX_TOKENS",a.SAFETY="SAFETY",a.RECITATION="RECITATION",a.LANGUAGE="LANGUAGE",a.OTHER="OTHER",a.BLOCKLIST="BLOCKLIST",a.PROHIBITED_CONTENT="PROHIBITED_CONTENT",a.SPII="SPII",a.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",a.IMAGE_SAFETY="IMAGE_SAFETY",a.UNEXPECTED_TOOL_CALL="UNEXPECTED_TOOL_CALL",a.IMAGE_PROHIBITED_CONTENT="IMAGE_PROHIBITED_CONTENT",a.NO_IMAGE="NO_IMAGE",a.IMAGE_RECITATION="IMAGE_RECITATION",a.IMAGE_OTHER="IMAGE_OTHER"})(xx||(xx={}));var Ex;(function(a){a.HARM_PROBABILITY_UNSPECIFIED="HARM_PROBABILITY_UNSPECIFIED",a.NEGLIGIBLE="NEGLIGIBLE",a.LOW="LOW",a.MEDIUM="MEDIUM",a.HIGH="HIGH"})(Ex||(Ex={}));var Sx;(function(a){a.HARM_SEVERITY_UNSPECIFIED="HARM_SEVERITY_UNSPECIFIED",a.HARM_SEVERITY_NEGLIGIBLE="HARM_SEVERITY_NEGLIGIBLE",a.HARM_SEVERITY_LOW="HARM_SEVERITY_LOW",a.HARM_SEVERITY_MEDIUM="HARM_SEVERITY_MEDIUM",a.HARM_SEVERITY_HIGH="HARM_SEVERITY_HIGH"})(Sx||(Sx={}));var yx;(function(a){a.URL_RETRIEVAL_STATUS_UNSPECIFIED="URL_RETRIEVAL_STATUS_UNSPECIFIED",a.URL_RETRIEVAL_STATUS_SUCCESS="URL_RETRIEVAL_STATUS_SUCCESS",a.URL_RETRIEVAL_STATUS_ERROR="URL_RETRIEVAL_STATUS_ERROR",a.URL_RETRIEVAL_STATUS_PAYWALL="URL_RETRIEVAL_STATUS_PAYWALL",a.URL_RETRIEVAL_STATUS_UNSAFE="URL_RETRIEVAL_STATUS_UNSAFE"})(yx||(yx={}));var Mx;(function(a){a.BLOCKED_REASON_UNSPECIFIED="BLOCKED_REASON_UNSPECIFIED",a.SAFETY="SAFETY",a.OTHER="OTHER",a.BLOCKLIST="BLOCKLIST",a.PROHIBITED_CONTENT="PROHIBITED_CONTENT",a.IMAGE_SAFETY="IMAGE_SAFETY",a.MODEL_ARMOR="MODEL_ARMOR",a.JAILBREAK="JAILBREAK"})(Mx||(Mx={}));var Tx;(function(a){a.TRAFFIC_TYPE_UNSPECIFIED="TRAFFIC_TYPE_UNSPECIFIED",a.ON_DEMAND="ON_DEMAND",a.PROVISIONED_THROUGHPUT="PROVISIONED_THROUGHPUT"})(Tx||(Tx={}));var bx;(function(a){a.MODALITY_UNSPECIFIED="MODALITY_UNSPECIFIED",a.TEXT="TEXT",a.IMAGE="IMAGE",a.AUDIO="AUDIO"})(bx||(bx={}));var Ax;(function(a){a.MEDIA_RESOLUTION_UNSPECIFIED="MEDIA_RESOLUTION_UNSPECIFIED",a.MEDIA_RESOLUTION_LOW="MEDIA_RESOLUTION_LOW",a.MEDIA_RESOLUTION_MEDIUM="MEDIA_RESOLUTION_MEDIUM",a.MEDIA_RESOLUTION_HIGH="MEDIA_RESOLUTION_HIGH"})(Ax||(Ax={}));var Rx;(function(a){a.TUNING_MODE_UNSPECIFIED="TUNING_MODE_UNSPECIFIED",a.TUNING_MODE_FULL="TUNING_MODE_FULL",a.TUNING_MODE_PEFT_ADAPTER="TUNING_MODE_PEFT_ADAPTER"})(Rx||(Rx={}));var Cx;(function(a){a.ADAPTER_SIZE_UNSPECIFIED="ADAPTER_SIZE_UNSPECIFIED",a.ADAPTER_SIZE_ONE="ADAPTER_SIZE_ONE",a.ADAPTER_SIZE_TWO="ADAPTER_SIZE_TWO",a.ADAPTER_SIZE_FOUR="ADAPTER_SIZE_FOUR",a.ADAPTER_SIZE_EIGHT="ADAPTER_SIZE_EIGHT",a.ADAPTER_SIZE_SIXTEEN="ADAPTER_SIZE_SIXTEEN",a.ADAPTER_SIZE_THIRTY_TWO="ADAPTER_SIZE_THIRTY_TWO"})(Cx||(Cx={}));var wx;(function(a){a.JOB_STATE_UNSPECIFIED="JOB_STATE_UNSPECIFIED",a.JOB_STATE_QUEUED="JOB_STATE_QUEUED",a.JOB_STATE_PENDING="JOB_STATE_PENDING",a.JOB_STATE_RUNNING="JOB_STATE_RUNNING",a.JOB_STATE_SUCCEEDED="JOB_STATE_SUCCEEDED",a.JOB_STATE_FAILED="JOB_STATE_FAILED",a.JOB_STATE_CANCELLING="JOB_STATE_CANCELLING",a.JOB_STATE_CANCELLED="JOB_STATE_CANCELLED",a.JOB_STATE_PAUSED="JOB_STATE_PAUSED",a.JOB_STATE_EXPIRED="JOB_STATE_EXPIRED",a.JOB_STATE_UPDATING="JOB_STATE_UPDATING",a.JOB_STATE_PARTIALLY_SUCCEEDED="JOB_STATE_PARTIALLY_SUCCEEDED"})(wx||(wx={}));var Dx;(function(a){a.TUNING_TASK_UNSPECIFIED="TUNING_TASK_UNSPECIFIED",a.TUNING_TASK_I2V="TUNING_TASK_I2V",a.TUNING_TASK_T2V="TUNING_TASK_T2V",a.TUNING_TASK_R2V="TUNING_TASK_R2V"})(Dx||(Dx={}));var Nx;(function(a){a.MEDIA_RESOLUTION_UNSPECIFIED="MEDIA_RESOLUTION_UNSPECIFIED",a.MEDIA_RESOLUTION_LOW="MEDIA_RESOLUTION_LOW",a.MEDIA_RESOLUTION_MEDIUM="MEDIA_RESOLUTION_MEDIUM",a.MEDIA_RESOLUTION_HIGH="MEDIA_RESOLUTION_HIGH",a.MEDIA_RESOLUTION_ULTRA_HIGH="MEDIA_RESOLUTION_ULTRA_HIGH"})(Nx||(Nx={}));var Ux;(function(a){a.FEATURE_SELECTION_PREFERENCE_UNSPECIFIED="FEATURE_SELECTION_PREFERENCE_UNSPECIFIED",a.PRIORITIZE_QUALITY="PRIORITIZE_QUALITY",a.BALANCED="BALANCED",a.PRIORITIZE_COST="PRIORITIZE_COST"})(Ux||(Ux={}));var Lx;(function(a){a.UNSPECIFIED="UNSPECIFIED",a.BLOCKING="BLOCKING",a.NON_BLOCKING="NON_BLOCKING"})(Lx||(Lx={}));var Ox;(function(a){a.MODE_UNSPECIFIED="MODE_UNSPECIFIED",a.MODE_DYNAMIC="MODE_DYNAMIC"})(Ox||(Ox={}));var Ix;(function(a){a.ENVIRONMENT_UNSPECIFIED="ENVIRONMENT_UNSPECIFIED",a.ENVIRONMENT_BROWSER="ENVIRONMENT_BROWSER"})(Ix||(Ix={}));var Px;(function(a){a.MODE_UNSPECIFIED="MODE_UNSPECIFIED",a.AUTO="AUTO",a.ANY="ANY",a.NONE="NONE",a.VALIDATED="VALIDATED"})(Px||(Px={}));var Fx;(function(a){a.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",a.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",a.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",a.BLOCK_NONE="BLOCK_NONE"})(Fx||(Fx={}));var Bx;(function(a){a.DONT_ALLOW="DONT_ALLOW",a.ALLOW_ADULT="ALLOW_ADULT",a.ALLOW_ALL="ALLOW_ALL"})(Bx||(Bx={}));var zx;(function(a){a.auto="auto",a.en="en",a.ja="ja",a.ko="ko",a.hi="hi",a.zh="zh",a.pt="pt",a.es="es"})(zx||(zx={}));var Hx;(function(a){a.MASK_MODE_DEFAULT="MASK_MODE_DEFAULT",a.MASK_MODE_USER_PROVIDED="MASK_MODE_USER_PROVIDED",a.MASK_MODE_BACKGROUND="MASK_MODE_BACKGROUND",a.MASK_MODE_FOREGROUND="MASK_MODE_FOREGROUND",a.MASK_MODE_SEMANTIC="MASK_MODE_SEMANTIC"})(Hx||(Hx={}));var Gx;(function(a){a.CONTROL_TYPE_DEFAULT="CONTROL_TYPE_DEFAULT",a.CONTROL_TYPE_CANNY="CONTROL_TYPE_CANNY",a.CONTROL_TYPE_SCRIBBLE="CONTROL_TYPE_SCRIBBLE",a.CONTROL_TYPE_FACE_MESH="CONTROL_TYPE_FACE_MESH"})(Gx||(Gx={}));var Vx;(function(a){a.SUBJECT_TYPE_DEFAULT="SUBJECT_TYPE_DEFAULT",a.SUBJECT_TYPE_PERSON="SUBJECT_TYPE_PERSON",a.SUBJECT_TYPE_ANIMAL="SUBJECT_TYPE_ANIMAL",a.SUBJECT_TYPE_PRODUCT="SUBJECT_TYPE_PRODUCT"})(Vx||(Vx={}));var kx;(function(a){a.EDIT_MODE_DEFAULT="EDIT_MODE_DEFAULT",a.EDIT_MODE_INPAINT_REMOVAL="EDIT_MODE_INPAINT_REMOVAL",a.EDIT_MODE_INPAINT_INSERTION="EDIT_MODE_INPAINT_INSERTION",a.EDIT_MODE_OUTPAINT="EDIT_MODE_OUTPAINT",a.EDIT_MODE_CONTROLLED_EDITING="EDIT_MODE_CONTROLLED_EDITING",a.EDIT_MODE_STYLE="EDIT_MODE_STYLE",a.EDIT_MODE_BGSWAP="EDIT_MODE_BGSWAP",a.EDIT_MODE_PRODUCT_IMAGE="EDIT_MODE_PRODUCT_IMAGE"})(kx||(kx={}));var Xx;(function(a){a.FOREGROUND="FOREGROUND",a.BACKGROUND="BACKGROUND",a.PROMPT="PROMPT",a.SEMANTIC="SEMANTIC",a.INTERACTIVE="INTERACTIVE"})(Xx||(Xx={}));var Yx;(function(a){a.ASSET="ASSET",a.STYLE="STYLE"})(Yx||(Yx={}));var Wx;(function(a){a.INSERT="INSERT",a.REMOVE="REMOVE",a.REMOVE_STATIC="REMOVE_STATIC",a.OUTPAINT="OUTPAINT"})(Wx||(Wx={}));var qx;(function(a){a.OPTIMIZED="OPTIMIZED",a.LOSSLESS="LOSSLESS"})(qx||(qx={}));var jx;(function(a){a.SUPERVISED_FINE_TUNING="SUPERVISED_FINE_TUNING",a.PREFERENCE_TUNING="PREFERENCE_TUNING"})(jx||(jx={}));var Zx;(function(a){a.STATE_UNSPECIFIED="STATE_UNSPECIFIED",a.STATE_PENDING="STATE_PENDING",a.STATE_ACTIVE="STATE_ACTIVE",a.STATE_FAILED="STATE_FAILED"})(Zx||(Zx={}));var Kx;(function(a){a.STATE_UNSPECIFIED="STATE_UNSPECIFIED",a.PROCESSING="PROCESSING",a.ACTIVE="ACTIVE",a.FAILED="FAILED"})(Kx||(Kx={}));var Qx;(function(a){a.SOURCE_UNSPECIFIED="SOURCE_UNSPECIFIED",a.UPLOADED="UPLOADED",a.GENERATED="GENERATED"})(Qx||(Qx={}));var Jx;(function(a){a.TURN_COMPLETE_REASON_UNSPECIFIED="TURN_COMPLETE_REASON_UNSPECIFIED",a.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL",a.RESPONSE_REJECTED="RESPONSE_REJECTED",a.NEED_MORE_INPUT="NEED_MORE_INPUT"})(Jx||(Jx={}));var $x;(function(a){a.MODALITY_UNSPECIFIED="MODALITY_UNSPECIFIED",a.TEXT="TEXT",a.IMAGE="IMAGE",a.VIDEO="VIDEO",a.AUDIO="AUDIO",a.DOCUMENT="DOCUMENT"})($x||($x={}));var tE;(function(a){a.VAD_SIGNAL_TYPE_UNSPECIFIED="VAD_SIGNAL_TYPE_UNSPECIFIED",a.VAD_SIGNAL_TYPE_SOS="VAD_SIGNAL_TYPE_SOS",a.VAD_SIGNAL_TYPE_EOS="VAD_SIGNAL_TYPE_EOS"})(tE||(tE={}));var eE;(function(a){a.START_SENSITIVITY_UNSPECIFIED="START_SENSITIVITY_UNSPECIFIED",a.START_SENSITIVITY_HIGH="START_SENSITIVITY_HIGH",a.START_SENSITIVITY_LOW="START_SENSITIVITY_LOW"})(eE||(eE={}));var nE;(function(a){a.END_SENSITIVITY_UNSPECIFIED="END_SENSITIVITY_UNSPECIFIED",a.END_SENSITIVITY_HIGH="END_SENSITIVITY_HIGH",a.END_SENSITIVITY_LOW="END_SENSITIVITY_LOW"})(nE||(nE={}));var iE;(function(a){a.ACTIVITY_HANDLING_UNSPECIFIED="ACTIVITY_HANDLING_UNSPECIFIED",a.START_OF_ACTIVITY_INTERRUPTS="START_OF_ACTIVITY_INTERRUPTS",a.NO_INTERRUPTION="NO_INTERRUPTION"})(iE||(iE={}));var aE;(function(a){a.TURN_COVERAGE_UNSPECIFIED="TURN_COVERAGE_UNSPECIFIED",a.TURN_INCLUDES_ONLY_ACTIVITY="TURN_INCLUDES_ONLY_ACTIVITY",a.TURN_INCLUDES_ALL_INPUT="TURN_INCLUDES_ALL_INPUT"})(aE||(aE={}));var sE;(function(a){a.SCALE_UNSPECIFIED="SCALE_UNSPECIFIED",a.C_MAJOR_A_MINOR="C_MAJOR_A_MINOR",a.D_FLAT_MAJOR_B_FLAT_MINOR="D_FLAT_MAJOR_B_FLAT_MINOR",a.D_MAJOR_B_MINOR="D_MAJOR_B_MINOR",a.E_FLAT_MAJOR_C_MINOR="E_FLAT_MAJOR_C_MINOR",a.E_MAJOR_D_FLAT_MINOR="E_MAJOR_D_FLAT_MINOR",a.F_MAJOR_D_MINOR="F_MAJOR_D_MINOR",a.G_FLAT_MAJOR_E_FLAT_MINOR="G_FLAT_MAJOR_E_FLAT_MINOR",a.G_MAJOR_E_MINOR="G_MAJOR_E_MINOR",a.A_FLAT_MAJOR_F_MINOR="A_FLAT_MAJOR_F_MINOR",a.A_MAJOR_G_FLAT_MINOR="A_MAJOR_G_FLAT_MINOR",a.B_FLAT_MAJOR_G_MINOR="B_FLAT_MAJOR_G_MINOR",a.B_MAJOR_A_FLAT_MINOR="B_MAJOR_A_FLAT_MINOR"})(sE||(sE={}));var rE;(function(a){a.MUSIC_GENERATION_MODE_UNSPECIFIED="MUSIC_GENERATION_MODE_UNSPECIFIED",a.QUALITY="QUALITY",a.DIVERSITY="DIVERSITY",a.VOCALIZATION="VOCALIZATION"})(rE||(rE={}));var oE;(function(a){a.PLAYBACK_CONTROL_UNSPECIFIED="PLAYBACK_CONTROL_UNSPECIFIED",a.PLAY="PLAY",a.PAUSE="PAUSE",a.STOP="STOP",a.RESET_CONTEXT="RESET_CONTEXT"})(oE||(oE={}));/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var lE;(function(a){a.PAGED_ITEM_BATCH_JOBS="batchJobs",a.PAGED_ITEM_MODELS="models",a.PAGED_ITEM_TUNING_JOBS="tuningJobs",a.PAGED_ITEM_FILES="files",a.PAGED_ITEM_CACHED_CONTENTS="cachedContents",a.PAGED_ITEM_FILE_SEARCH_STORES="fileSearchStores",a.PAGED_ITEM_DOCUMENTS="documents"})(lE||(lE={}));function Lu(a,t){var i={};for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&t.indexOf(r)<0&&(i[r]=a[r]);if(a!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,r=Object.getOwnPropertySymbols(a);l<r.length;l++)t.indexOf(r[l])<0&&Object.prototype.propertyIsEnumerable.call(a,r[l])&&(i[r[l]]=a[r[l]]);return i}function cE(a){var t=typeof Symbol=="function"&&Symbol.iterator,i=t&&a[t],r=0;if(i)return i.call(a);if(a&&typeof a.length=="number")return{next:function(){return a&&r>=a.length&&(a=void 0),{value:a&&a[r++],done:!a}}};throw new TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function an(a){return this instanceof an?(this.v=a,this):new an(a)}function yl(a,t,i){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=i.apply(a,t||[]),l,c=[];return l=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),d("next"),d("throw"),d("return",f),l[Symbol.asyncIterator]=function(){return this},l;function f(E){return function(M){return Promise.resolve(M).then(E,g)}}function d(E,M){r[E]&&(l[E]=function(b){return new Promise(function(y,x){c.push([E,b,y,x])>1||m(E,b)})},M&&(l[E]=M(l[E])))}function m(E,M){try{p(r[E](M))}catch(b){v(c[0][3],b)}}function p(E){E.value instanceof an?Promise.resolve(E.value.v).then(_,g):v(c[0][2],E)}function _(E){m("next",E)}function g(E){m("throw",E)}function v(E,M){E(M),c.shift(),c.length&&m(c[0][0],c[0][1])}}function io(a){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var t=a[Symbol.asyncIterator],i;return t?t.call(a):(a=typeof cE=="function"?cE(a):a[Symbol.iterator](),i={},r("next"),r("throw"),r("return"),i[Symbol.asyncIterator]=function(){return this},i);function r(c){i[c]=a[c]&&function(f){return new Promise(function(d,m){f=a[c](f),l(d,m,f.done,f.value)})}}function l(c,f,d,m){Promise.resolve(m).then(function(p){c({value:p,done:d})},f)}}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let tS=function(){const{crypto:a}=globalThis;if(a!=null&&a.randomUUID)return tS=a.randomUUID.bind(a),a.randomUUID();const t=new Uint8Array(1),i=a?()=>a.getRandomValues(t)[0]:()=>Math.random()*255&255;return"10000000-1000-4000-8000-100000000000".replace(/[018]/g,r=>(+r^i()&15>>+r/4).toString(16))};const Jw=()=>tS();/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function Up(a){return typeof a=="object"&&a!==null&&("name"in a&&a.name==="AbortError"||"message"in a&&String(a.message).includes("FetchRequestCanceledException"))}const Lp=a=>{if(a instanceof Error)return a;if(typeof a=="object"&&a!==null){try{if(Object.prototype.toString.call(a)==="[object Error]"){const t=new Error(a.message,a.cause?{cause:a.cause}:{});return a.stack&&(t.stack=a.stack),a.cause&&!t.cause&&(t.cause=a.cause),a.name&&(t.name=a.name),t}}catch{}try{return new Error(JSON.stringify(a))}catch{}}return new Error(a)};/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Ni extends Error{}class Jn extends Ni{constructor(t,i,r,l){super(`${Jn.makeMessage(t,i,r)}`),this.status=t,this.headers=l,this.error=i}static makeMessage(t,i,r){const l=i!=null&&i.message?typeof i.message=="string"?i.message:JSON.stringify(i.message):i?JSON.stringify(i):r;return t&&l?`${t} ${l}`:t?`${t} status code (no body)`:l||"(no status code or body)"}static generate(t,i,r,l){if(!t||!l)return new Hu({message:r,cause:Lp(i)});const c=i;return t===400?new nS(t,c,r,l):t===401?new iS(t,c,r,l):t===403?new aS(t,c,r,l):t===404?new sS(t,c,r,l):t===409?new rS(t,c,r,l):t===422?new oS(t,c,r,l):t===429?new lS(t,c,r,l):t>=500?new cS(t,c,r,l):new Jn(t,c,r,l)}}class Op extends Jn{constructor({message:t}={}){super(void 0,void 0,t||"Request was aborted.",void 0)}}class Hu extends Jn{constructor({message:t,cause:i}){super(void 0,void 0,t||"Connection error.",void 0),i&&(this.cause=i)}}class eS extends Hu{constructor({message:t}={}){super({message:t??"Request timed out."})}}class nS extends Jn{}class iS extends Jn{}class aS extends Jn{}class sS extends Jn{}class rS extends Jn{}class oS extends Jn{}class lS extends Jn{}class cS extends Jn{}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const $w=/^[a-z][a-z0-9+.-]*:/i,tD=a=>$w.test(a);let Ip=a=>(Ip=Array.isArray,Ip(a));const eD=Ip;let nD=eD;const uE=nD;function iD(a){if(!a)return!0;for(const t in a)return!1;return!0}function aD(a,t){return Object.prototype.hasOwnProperty.call(a,t)}const sD=(a,t)=>{if(typeof t!="number"||!Number.isInteger(t))throw new Ni(`${a} must be an integer`);if(t<0)throw new Ni(`${a} must be a positive integer`);return t},rD=a=>{try{return JSON.parse(a)}catch{return}};/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const oD=a=>new Promise(t=>setTimeout(t,a));/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Kr="0.0.1";/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function lD(){return typeof Deno<"u"&&Deno.build!=null?"deno":typeof EdgeRuntime<"u"?"edge":Object.prototype.toString.call(typeof globalThis.process<"u"?globalThis.process:0)==="[object process]"?"node":"unknown"}const cD=()=>{var a,t,i,r,l;const c=lD();if(c==="deno")return{"X-Stainless-Lang":"js","X-Stainless-Package-Version":Kr,"X-Stainless-OS":hE(Deno.build.os),"X-Stainless-Arch":fE(Deno.build.arch),"X-Stainless-Runtime":"deno","X-Stainless-Runtime-Version":typeof Deno.version=="string"?Deno.version:(t=(a=Deno.version)===null||a===void 0?void 0:a.deno)!==null&&t!==void 0?t:"unknown"};if(typeof EdgeRuntime<"u")return{"X-Stainless-Lang":"js","X-Stainless-Package-Version":Kr,"X-Stainless-OS":"Unknown","X-Stainless-Arch":`other:${EdgeRuntime}`,"X-Stainless-Runtime":"edge","X-Stainless-Runtime-Version":globalThis.process.version};if(c==="node")return{"X-Stainless-Lang":"js","X-Stainless-Package-Version":Kr,"X-Stainless-OS":hE((i=globalThis.process.platform)!==null&&i!==void 0?i:"unknown"),"X-Stainless-Arch":fE((r=globalThis.process.arch)!==null&&r!==void 0?r:"unknown"),"X-Stainless-Runtime":"node","X-Stainless-Runtime-Version":(l=globalThis.process.version)!==null&&l!==void 0?l:"unknown"};const f=uD();return f?{"X-Stainless-Lang":"js","X-Stainless-Package-Version":Kr,"X-Stainless-OS":"Unknown","X-Stainless-Arch":"unknown","X-Stainless-Runtime":`browser:${f.browser}`,"X-Stainless-Runtime-Version":f.version}:{"X-Stainless-Lang":"js","X-Stainless-Package-Version":Kr,"X-Stainless-OS":"Unknown","X-Stainless-Arch":"unknown","X-Stainless-Runtime":"unknown","X-Stainless-Runtime-Version":"unknown"}};function uD(){if(typeof navigator>"u"||!navigator)return null;const a=[{key:"edge",pattern:/Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/},{key:"ie",pattern:/MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/},{key:"ie",pattern:/Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/},{key:"chrome",pattern:/Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/},{key:"firefox",pattern:/Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/},{key:"safari",pattern:/(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/}];for(const{key:t,pattern:i}of a){const r=i.exec(navigator.userAgent);if(r){const l=r[1]||0,c=r[2]||0,f=r[3]||0;return{browser:t,version:`${l}.${c}.${f}`}}}return null}const fE=a=>a==="x32"?"x32":a==="x86_64"||a==="x64"?"x64":a==="arm"?"arm":a==="aarch64"||a==="arm64"?"arm64":a?`other:${a}`:"unknown",hE=a=>(a=a.toLowerCase(),a.includes("ios")?"iOS":a==="android"?"Android":a==="darwin"?"MacOS":a==="win32"?"Windows":a==="freebsd"?"FreeBSD":a==="openbsd"?"OpenBSD":a==="linux"?"Linux":a?`Other:${a}`:"Unknown");let _u;const fD=()=>_u??(_u=cD());/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function hD(){if(typeof fetch<"u")return fetch;throw new Error("`fetch` is not defined as a global; Either pass `fetch` to the client, `new GeminiNextGenAPIClient({ fetch })` or polyfill the global, `globalThis.fetch = fetch`")}function uS(...a){const t=globalThis.ReadableStream;if(typeof t>"u")throw new Error("`ReadableStream` is not defined as a global; You will need to polyfill it, `globalThis.ReadableStream = ReadableStream`");return new t(...a)}function dD(a){let t=Symbol.asyncIterator in a?a[Symbol.asyncIterator]():a[Symbol.iterator]();return uS({start(){},async pull(i){const{done:r,value:l}=await t.next();r?i.close():i.enqueue(l)},async cancel(){var i;await((i=t.return)===null||i===void 0?void 0:i.call(t))}})}function fS(a){if(a[Symbol.asyncIterator])return a;const t=a.getReader();return{async next(){try{const i=await t.read();return i!=null&&i.done&&t.releaseLock(),i}catch(i){throw t.releaseLock(),i}},async return(){const i=t.cancel();return t.releaseLock(),await i,{done:!0,value:void 0}},[Symbol.asyncIterator](){return this}}}async function pD(a){var t,i;if(a===null||typeof a!="object")return;if(a[Symbol.asyncIterator]){await((i=(t=a[Symbol.asyncIterator]()).return)===null||i===void 0?void 0:i.call(t));return}const r=a.getReader(),l=r.cancel();r.releaseLock(),await l}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const mD=({headers:a,body:t})=>({bodyHeaders:{"content-type":"application/json"},body:JSON.stringify(t)});/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const hS=()=>{var a;if(typeof File>"u"){const{process:t}=globalThis,i=typeof((a=t==null?void 0:t.versions)===null||a===void 0?void 0:a.node)=="string"&&parseInt(t.versions.node.split("."))<20;throw new Error("`File` is not defined as a global, which is required for file uploads."+(i?" Update to Node 20 LTS or newer, or set `globalThis.File` to `import('node:buffer').File`.":""))}};function Id(a,t,i){return hS(),new File(a,t??"unknown_file",i)}function _D(a){return(typeof a=="object"&&a!==null&&("name"in a&&a.name&&String(a.name)||"url"in a&&a.url&&String(a.url)||"filename"in a&&a.filename&&String(a.filename)||"path"in a&&a.path&&String(a.path))||"").split(/[\\/]/).pop()||void 0}const gD=a=>a!=null&&typeof a=="object"&&typeof a[Symbol.asyncIterator]=="function";/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const dS=a=>a!=null&&typeof a=="object"&&typeof a.size=="number"&&typeof a.type=="string"&&typeof a.text=="function"&&typeof a.slice=="function"&&typeof a.arrayBuffer=="function",vD=a=>a!=null&&typeof a=="object"&&typeof a.name=="string"&&typeof a.lastModified=="number"&&dS(a),xD=a=>a!=null&&typeof a=="object"&&typeof a.url=="string"&&typeof a.blob=="function";async function ED(a,t,i){if(hS(),a=await a,vD(a))return a instanceof File?a:Id([await a.arrayBuffer()],a.name);if(xD(a)){const l=await a.blob();return t||(t=new URL(a.url).pathname.split(/[\\/]/).pop()),Id(await Pp(l),t,i)}const r=await Pp(a);if(t||(t=_D(a)),!(i!=null&&i.type)){const l=r.find(c=>typeof c=="object"&&"type"in c&&c.type);typeof l=="string"&&(i=Object.assign(Object.assign({},i),{type:l}))}return Id(r,t,i)}async function Pp(a){var t,i,r,l,c;let f=[];if(typeof a=="string"||ArrayBuffer.isView(a)||a instanceof ArrayBuffer)f.push(a);else if(dS(a))f.push(a instanceof Blob?a:await a.arrayBuffer());else if(gD(a))try{for(var d=!0,m=io(a),p;p=await m.next(),t=p.done,!t;d=!0){l=p.value,d=!1;const _=l;f.push(...await Pp(_))}}catch(_){i={error:_}}finally{try{!d&&!t&&(r=m.return)&&await r.call(m)}finally{if(i)throw i.error}}else{const _=(c=a==null?void 0:a.constructor)===null||c===void 0?void 0:c.name;throw new Error(`Unexpected data type: ${typeof a}${_?`; constructor: ${_}`:""}${SD(a)}`)}return f}function SD(a){return typeof a!="object"||a===null?"":`; props: [${Object.getOwnPropertyNames(a).map(i=>`"${i}"`).join(", ")}]`}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class pS{constructor(t){this._client=t}}pS._key=[];/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function mS(a){return a.replace(/[^A-Za-z0-9\-._~!$&'()*+,;=:@]+/g,encodeURIComponent)}const dE=Object.freeze(Object.create(null)),yD=(a=mS)=>(function(i,...r){if(i.length===1)return i[0];let l=!1;const c=[],f=i.reduce((_,g,v)=>{var E,M,b;/[?#]/.test(g)&&(l=!0);const y=r[v];let x=(l?encodeURIComponent:a)(""+y);return v!==r.length&&(y==null||typeof y=="object"&&y.toString===((b=Object.getPrototypeOf((M=Object.getPrototypeOf((E=y.hasOwnProperty)!==null&&E!==void 0?E:dE))!==null&&M!==void 0?M:dE))===null||b===void 0?void 0:b.toString))&&(x=y+"",c.push({start:_.length+g.length,length:x.length,error:`Value of type ${Object.prototype.toString.call(y).slice(8,-1)} is not a valid path parameter`})),_+g+(v===r.length?"":x)},""),d=f.split(/[?#]/,1)[0],m=new RegExp("(?<=^|\\/)(?:\\.|%2e){1,2}(?=\\/|$)","gi");let p;for(;(p=m.exec(d))!==null;)c.push({start:p.index,length:p[0].length,error:`Value "${p[0]}" can't be safely passed as a path parameter`});if(c.sort((_,g)=>_.start-g.start),c.length>0){let _=0;const g=c.reduce((v,E)=>{const M=" ".repeat(E.start-_),b="^".repeat(E.length);return _=E.start+E.length,v+M+b},"");throw new Ni(`Path parameters result in path with invalid segments:
${c.map(v=>v.error).join(`
`)}
${f}
${g}`)}return f}),gu=yD(mS);/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class _S extends pS{create(t,i){var r;const{api_version:l=this._client.apiVersion}=t,c=Lu(t,["api_version"]);if("model"in c&&"agent_config"in c)throw new Ni("Invalid request: specified `model` and `agent_config`. If specifying `model`, use `generation_config`.");if("agent"in c&&"generation_config"in c)throw new Ni("Invalid request: specified `agent` and `generation_config`. If specifying `agent`, use `agent_config`.");return this._client.post(gu`/${l}/interactions`,Object.assign(Object.assign({body:c},i),{stream:(r=t.stream)!==null&&r!==void 0?r:!1}))}delete(t,i={},r){const{api_version:l=this._client.apiVersion}=i??{};return this._client.delete(gu`/${l}/interactions/${t}`,r)}cancel(t,i={},r){const{api_version:l=this._client.apiVersion}=i??{};return this._client.post(gu`/${l}/interactions/${t}/cancel`,r)}get(t,i={},r){var l;const c=i??{},{api_version:f=this._client.apiVersion}=c,d=Lu(c,["api_version"]);return this._client.get(gu`/${f}/interactions/${t}`,Object.assign(Object.assign({query:d},r),{stream:(l=i==null?void 0:i.stream)!==null&&l!==void 0?l:!1}))}}_S._key=Object.freeze(["interactions"]);class gS extends _S{}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */function MD(a){let t=0;for(const l of a)t+=l.length;const i=new Uint8Array(t);let r=0;for(const l of a)i.set(l,r),r+=l.length;return i}let vu;function tm(a){let t;return(vu??(t=new globalThis.TextEncoder,vu=t.encode.bind(t)))(a)}let xu;function pE(a){let t;return(xu??(t=new globalThis.TextDecoder,xu=t.decode.bind(t)))(a)}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class Gu{constructor(){this.buffer=new Uint8Array,this.carriageReturnIndex=null}decode(t){if(t==null)return[];const i=t instanceof ArrayBuffer?new Uint8Array(t):typeof t=="string"?tm(t):t;this.buffer=MD([this.buffer,i]);const r=[];let l;for(;(l=TD(this.buffer,this.carriageReturnIndex))!=null;){if(l.carriage&&this.carriageReturnIndex==null){this.carriageReturnIndex=l.index;continue}if(this.carriageReturnIndex!=null&&(l.index!==this.carriageReturnIndex+1||l.carriage)){r.push(pE(this.buffer.subarray(0,this.carriageReturnIndex-1))),this.buffer=this.buffer.subarray(this.carriageReturnIndex),this.carriageReturnIndex=null;continue}const c=this.carriageReturnIndex!==null?l.preceding-1:l.preceding,f=pE(this.buffer.subarray(0,c));r.push(f),this.buffer=this.buffer.subarray(l.index),this.carriageReturnIndex=null}return r}flush(){return this.buffer.length?this.decode(`
`):[]}}Gu.NEWLINE_CHARS=new Set([`
`,"\r"]);Gu.NEWLINE_REGEXP=/\r\n|[\n\r]/g;function TD(a,t){for(let l=t??0;l<a.length;l++){if(a[l]===10)return{preceding:l,index:l+1,carriage:!1};if(a[l]===13)return{preceding:l,index:l+1,carriage:!0}}return null}function bD(a){for(let r=0;r<a.length-1;r++){if(a[r]===10&&a[r+1]===10||a[r]===13&&a[r+1]===13)return r+2;if(a[r]===13&&a[r+1]===10&&r+3<a.length&&a[r+2]===13&&a[r+3]===10)return r+4}return-1}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Ou={off:0,error:200,warn:300,info:400,debug:500},mE=(a,t,i)=>{if(a){if(aD(Ou,a))return a;Qn(i).warn(`${t} was set to ${JSON.stringify(a)}, expected one of ${JSON.stringify(Object.keys(Ou))}`)}};function Sl(){}function Eu(a,t,i){return!t||Ou[a]>Ou[i]?Sl:t[a].bind(t)}const AD={error:Sl,warn:Sl,info:Sl,debug:Sl};let _E=new WeakMap;function Qn(a){var t;const i=a.logger,r=(t=a.logLevel)!==null&&t!==void 0?t:"off";if(!i)return AD;const l=_E.get(i);if(l&&l[0]===r)return l[1];const c={error:Eu("error",i,r),warn:Eu("warn",i,r),info:Eu("info",i,r),debug:Eu("debug",i,r)};return _E.set(i,[r,c]),c}const Ys=a=>(a.options&&(a.options=Object.assign({},a.options),delete a.options.headers),a.headers&&(a.headers=Object.fromEntries((a.headers instanceof Headers?[...a.headers]:Object.entries(a.headers)).map(([t,i])=>[t,t.toLowerCase()==="x-goog-api-key"||t.toLowerCase()==="authorization"||t.toLowerCase()==="cookie"||t.toLowerCase()==="set-cookie"?"***":i]))),"retryOfRequestLogID"in a&&(a.retryOfRequestLogID&&(a.retryOf=a.retryOfRequestLogID),delete a.retryOfRequestLogID),a);/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class $r{constructor(t,i,r){this.iterator=t,this.controller=i,this.client=r}static fromSSEResponse(t,i,r){let l=!1;const c=r?Qn(r):console;function f(){return yl(this,arguments,function*(){var m,p,_,g;if(l)throw new Ni("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");l=!0;let v=!1;try{try{for(var E=!0,M=io(RD(t,i)),b;b=yield an(M.next()),m=b.done,!m;E=!0){g=b.value,E=!1;const y=g;if(!v)if(y.data.startsWith("[DONE]")){v=!0;continue}else try{yield yield an(JSON.parse(y.data))}catch(x){throw c.error("Could not parse message into JSON:",y.data),c.error("From chunk:",y.raw),x}}}catch(y){p={error:y}}finally{try{!E&&!m&&(_=M.return)&&(yield an(_.call(M)))}finally{if(p)throw p.error}}v=!0}catch(y){if(Up(y))return yield an(void 0);throw y}finally{v||i.abort()}})}return new $r(f,i,r)}static fromReadableStream(t,i,r){let l=!1;function c(){return yl(this,arguments,function*(){var m,p,_,g;const v=new Gu,E=fS(t);try{for(var M=!0,b=io(E),y;y=yield an(b.next()),m=y.done,!m;M=!0){g=y.value,M=!1;const x=g;for(const w of v.decode(x))yield yield an(w)}}catch(x){p={error:x}}finally{try{!M&&!m&&(_=b.return)&&(yield an(_.call(b)))}finally{if(p)throw p.error}}for(const x of v.flush())yield yield an(x)})}function f(){return yl(this,arguments,function*(){var m,p,_,g;if(l)throw new Ni("Cannot iterate over a consumed stream, use `.tee()` to split the stream.");l=!0;let v=!1;try{try{for(var E=!0,M=io(c()),b;b=yield an(M.next()),m=b.done,!m;E=!0){g=b.value,E=!1;const y=g;v||y&&(yield yield an(JSON.parse(y)))}}catch(y){p={error:y}}finally{try{!E&&!m&&(_=M.return)&&(yield an(_.call(M)))}finally{if(p)throw p.error}}v=!0}catch(y){if(Up(y))return yield an(void 0);throw y}finally{v||i.abort()}})}return new $r(f,i,r)}[Symbol.asyncIterator](){return this.iterator()}tee(){const t=[],i=[],r=this.iterator(),l=c=>({next:()=>{if(c.length===0){const f=r.next();t.push(f),i.push(f)}return c.shift()}});return[new $r(()=>l(t),this.controller,this.client),new $r(()=>l(i),this.controller,this.client)]}toReadableStream(){const t=this;let i;return uS({async start(){i=t[Symbol.asyncIterator]()},async pull(r){try{const{value:l,done:c}=await i.next();if(c)return r.close();const f=tm(JSON.stringify(l)+`
`);r.enqueue(f)}catch(l){r.error(l)}},async cancel(){var r;await((r=i.return)===null||r===void 0?void 0:r.call(i))}})}}function RD(a,t){return yl(this,arguments,function*(){var r,l,c,f;if(!a.body)throw t.abort(),typeof globalThis.navigator<"u"&&globalThis.navigator.product==="ReactNative"?new Ni("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api"):new Ni("Attempted to iterate over a response with no body");const d=new wD,m=new Gu,p=fS(a.body);try{for(var _=!0,g=io(CD(p)),v;v=yield an(g.next()),r=v.done,!r;_=!0){f=v.value,_=!1;const E=f;for(const M of m.decode(E)){const b=d.decode(M);b&&(yield yield an(b))}}}catch(E){l={error:E}}finally{try{!_&&!r&&(c=g.return)&&(yield an(c.call(g)))}finally{if(l)throw l.error}}for(const E of m.flush()){const M=d.decode(E);M&&(yield yield an(M))}})}function CD(a){return yl(this,arguments,function*(){var i,r,l,c;let f=new Uint8Array;try{for(var d=!0,m=io(a),p;p=yield an(m.next()),i=p.done,!i;d=!0){c=p.value,d=!1;const _=c;if(_==null)continue;const g=_ instanceof ArrayBuffer?new Uint8Array(_):typeof _=="string"?tm(_):_;let v=new Uint8Array(f.length+g.length);v.set(f),v.set(g,f.length),f=v;let E;for(;(E=bD(f))!==-1;)yield yield an(f.slice(0,E)),f=f.slice(E)}}catch(_){r={error:_}}finally{try{!d&&!i&&(l=m.return)&&(yield an(l.call(m)))}finally{if(r)throw r.error}}f.length>0&&(yield yield an(f))})}class wD{constructor(){this.event=null,this.data=[],this.chunks=[]}decode(t){if(t.endsWith("\r")&&(t=t.substring(0,t.length-1)),!t){if(!this.event&&!this.data.length)return null;const c={event:this.event,data:this.data.join(`
`),raw:this.chunks};return this.event=null,this.data=[],this.chunks=[],c}if(this.chunks.push(t),t.startsWith(":"))return null;let[i,r,l]=DD(t,":");return l.startsWith(" ")&&(l=l.substring(1)),i==="event"?this.event=l:i==="data"&&this.data.push(l),null}}function DD(a,t){const i=a.indexOf(t);return i!==-1?[a.substring(0,i),t,a.substring(i+t.length)]:[a,"",""]}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */async function ND(a,t){const{response:i,requestLogID:r,retryOfRequestLogID:l,startTime:c}=t,f=await(async()=>{var d;if(t.options.stream)return Qn(a).debug("response",i.status,i.url,i.headers,i.body),t.options.__streamClass?t.options.__streamClass.fromSSEResponse(i,t.controller,a):$r.fromSSEResponse(i,t.controller,a);if(i.status===204)return null;if(t.options.__binaryResponse)return i;const m=i.headers.get("content-type"),p=(d=m==null?void 0:m.split(";")[0])===null||d===void 0?void 0:d.trim();return(p==null?void 0:p.includes("application/json"))||(p==null?void 0:p.endsWith("+json"))?await i.json():await i.text()})();return Qn(a).debug(`[${r}] response parsed`,Ys({retryOfRequestLogID:l,url:i.url,status:i.status,body:f,durationMs:Date.now()-c})),f}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class em extends Promise{constructor(t,i,r=ND){super(l=>{l(null)}),this.responsePromise=i,this.parseResponse=r,this.client=t}_thenUnwrap(t){return new em(this.client,this.responsePromise,async(i,r)=>t(await this.parseResponse(i,r),r))}asResponse(){return this.responsePromise.then(t=>t.response)}async withResponse(){const[t,i]=await Promise.all([this.parse(),this.asResponse()]);return{data:t,response:i}}parse(){return this.parsedPromise||(this.parsedPromise=this.responsePromise.then(t=>this.parseResponse(this.client,t))),this.parsedPromise}then(t,i){return this.parse().then(t,i)}catch(t){return this.parse().catch(t)}finally(t){return this.parse().finally(t)}}/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const vS=Symbol("brand.privateNullableHeaders");function*UD(a){if(!a)return;if(vS in a){const{values:r,nulls:l}=a;yield*r.entries();for(const c of l)yield[c,null];return}let t=!1,i;a instanceof Headers?i=a.entries():uE(a)?i=a:(t=!0,i=Object.entries(a??{}));for(let r of i){const l=r[0];if(typeof l!="string")throw new TypeError("expected header name to be a string");const c=uE(r[1])?r[1]:[r[1]];let f=!1;for(const d of c)d!==void 0&&(t&&!f&&(f=!0,yield[l,null]),yield[l,d])}}const _l=a=>{const t=new Headers,i=new Set;for(const r of a){const l=new Set;for(const[c,f]of UD(r)){const d=c.toLowerCase();l.has(d)||(t.delete(c),l.add(d)),f===null?(t.delete(c),i.add(d)):(t.append(c,f),i.delete(d))}}return{[vS]:!0,values:t,nulls:i}};/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Pd=a=>{var t,i,r,l,c,f;if(typeof globalThis.process<"u")return(r=(i=(t=Qw)===null||t===void 0?void 0:t[a])===null||i===void 0?void 0:i.trim())!==null&&r!==void 0?r:void 0;if(typeof globalThis.Deno<"u")return(f=(c=(l=globalThis.Deno.env)===null||l===void 0?void 0:l.get)===null||c===void 0?void 0:c.call(l,a))===null||f===void 0?void 0:f.trim()};/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */var xS;class Vu{constructor(t){var i,r,l,c,f,d,m,{baseURL:p=Pd("GEMINI_NEXT_GEN_API_BASE_URL"),apiKey:_=(i=Pd("GEMINI_API_KEY"))!==null&&i!==void 0?i:null,apiVersion:g="v1beta"}=t,v=Lu(t,["baseURL","apiKey","apiVersion"]);const E=Object.assign(Object.assign({apiKey:_,apiVersion:g},v),{baseURL:p||"https://generativelanguage.googleapis.com"});this.baseURL=E.baseURL,this.timeout=(r=E.timeout)!==null&&r!==void 0?r:Vu.DEFAULT_TIMEOUT,this.logger=(l=E.logger)!==null&&l!==void 0?l:console;const M="warn";this.logLevel=M,this.logLevel=(f=(c=mE(E.logLevel,"ClientOptions.logLevel",this))!==null&&c!==void 0?c:mE(Pd("GEMINI_NEXT_GEN_API_LOG"),"process.env['GEMINI_NEXT_GEN_API_LOG']",this))!==null&&f!==void 0?f:M,this.fetchOptions=E.fetchOptions,this.maxRetries=(d=E.maxRetries)!==null&&d!==void 0?d:2,this.fetch=(m=E.fetch)!==null&&m!==void 0?m:hD(),this.encoder=mD,this._options=E,this.apiKey=_,this.apiVersion=g,this.clientAdapter=E.clientAdapter}withOptions(t){return new this.constructor(Object.assign(Object.assign(Object.assign({},this._options),{baseURL:this.baseURL,maxRetries:this.maxRetries,timeout:this.timeout,logger:this.logger,logLevel:this.logLevel,fetch:this.fetch,fetchOptions:this.fetchOptions,apiKey:this.apiKey,apiVersion:this.apiVersion}),t))}baseURLOverridden(){return this.baseURL!=="https://generativelanguage.googleapis.com"}defaultQuery(){return this._options.defaultQuery}validateHeaders({values:t,nulls:i}){if(!(t.has("authorization")||t.has("x-goog-api-key"))&&!(this.apiKey&&t.get("x-goog-api-key"))&&!i.has("x-goog-api-key"))throw new Error('Could not resolve authentication method. Expected the apiKey to be set. Or for the "x-goog-api-key" headers to be explicitly omitted')}async authHeaders(t){const i=_l([t.headers]);if(!(i.values.has("authorization")||i.values.has("x-goog-api-key"))){if(this.apiKey)return _l([{"x-goog-api-key":this.apiKey}]);if(this.clientAdapter.isVertexAI())return _l([await this.clientAdapter.getAuthHeaders()])}}stringifyQuery(t){return Object.entries(t).filter(([i,r])=>typeof r<"u").map(([i,r])=>{if(typeof r=="string"||typeof r=="number"||typeof r=="boolean")return`${encodeURIComponent(i)}=${encodeURIComponent(r)}`;if(r===null)return`${encodeURIComponent(i)}=`;throw new Ni(`Cannot stringify type ${typeof r}; Expected string, number, boolean, or null. If you need to pass nested query parameters, you can manually encode them, e.g. { query: { 'foo[key1]': value1, 'foo[key2]': value2 } }, and please open a GitHub issue requesting better support for your use case.`)}).join("&")}getUserAgent(){return`${this.constructor.name}/JS ${Kr}`}defaultIdempotencyKey(){return`stainless-node-retry-${Jw()}`}makeStatusError(t,i,r,l){return Jn.generate(t,i,r,l)}buildURL(t,i,r){const l=!this.baseURLOverridden()&&r||this.baseURL,c=tD(t)?new URL(t):new URL(l+(l.endsWith("/")&&t.startsWith("/")?t.slice(1):t)),f=this.defaultQuery();return iD(f)||(i=Object.assign(Object.assign({},f),i)),typeof i=="object"&&i&&!Array.isArray(i)&&(c.search=this.stringifyQuery(i)),c.toString()}async prepareOptions(t){if(this.clientAdapter&&this.clientAdapter.isVertexAI()&&!t.path.startsWith(`/${this.apiVersion}/projects/`)){const i=t.path.slice(this.apiVersion.length+1);t.path=`/${this.apiVersion}/projects/${this.clientAdapter.getProject()}/locations/${this.clientAdapter.getLocation()}${i}`}}async prepareRequest(t,{url:i,options:r}){}get(t,i){return this.methodRequest("get",t,i)}post(t,i){return this.methodRequest("post",t,i)}patch(t,i){return this.methodRequest("patch",t,i)}put(t,i){return this.methodRequest("put",t,i)}delete(t,i){return this.methodRequest("delete",t,i)}methodRequest(t,i,r){return this.request(Promise.resolve(r).then(l=>Object.assign({method:t,path:i},l)))}request(t,i=null){return new em(this,this.makeRequest(t,i,void 0))}async makeRequest(t,i,r){var l,c,f;const d=await t,m=(l=d.maxRetries)!==null&&l!==void 0?l:this.maxRetries;i==null&&(i=m),await this.prepareOptions(d);const{req:p,url:_,timeout:g}=await this.buildRequest(d,{retryCount:m-i});await this.prepareRequest(p,{url:_,options:d});const v="log_"+(Math.random()*(1<<24)|0).toString(16).padStart(6,"0"),E=r===void 0?"":`, retryOf: ${r}`,M=Date.now();if(Qn(this).debug(`[${v}] sending request`,Ys({retryOfRequestLogID:r,method:d.method,url:_,options:d,headers:p.headers})),!((c=d.signal)===null||c===void 0)&&c.aborted)throw new Op;const b=new AbortController,y=await this.fetchWithTimeout(_,p,g,b).catch(Lp),x=Date.now();if(y instanceof globalThis.Error){const U=`retrying, ${i} attempts remaining`;if(!((f=d.signal)===null||f===void 0)&&f.aborted)throw new Op;const N=Up(y)||/timed? ?out/i.test(String(y)+("cause"in y?String(y.cause):""));if(i)return Qn(this).info(`[${v}] connection ${N?"timed out":"failed"} - ${U}`),Qn(this).debug(`[${v}] connection ${N?"timed out":"failed"} (${U})`,Ys({retryOfRequestLogID:r,url:_,durationMs:x-M,message:y.message})),this.retryRequest(d,i,r??v);throw Qn(this).info(`[${v}] connection ${N?"timed out":"failed"} - error; no more retries left`),Qn(this).debug(`[${v}] connection ${N?"timed out":"failed"} (error; no more retries left)`,Ys({retryOfRequestLogID:r,url:_,durationMs:x-M,message:y.message})),N?new eS:new Hu({cause:y})}const w=`[${v}${E}] ${p.method} ${_} ${y.ok?"succeeded":"failed"} with status ${y.status} in ${x-M}ms`;if(!y.ok){const U=await this.shouldRetry(y);if(i&&U){const A=`retrying, ${i} attempts remaining`;return await pD(y.body),Qn(this).info(`${w} - ${A}`),Qn(this).debug(`[${v}] response error (${A})`,Ys({retryOfRequestLogID:r,url:y.url,status:y.status,headers:y.headers,durationMs:x-M})),this.retryRequest(d,i,r??v,y.headers)}const N=U?"error; no more retries left":"error; not retryable";Qn(this).info(`${w} - ${N}`);const O=await y.text().catch(A=>Lp(A).message),F=rD(O),I=F?void 0:O;throw Qn(this).debug(`[${v}] response error (${N})`,Ys({retryOfRequestLogID:r,url:y.url,status:y.status,headers:y.headers,message:I,durationMs:Date.now()-M})),this.makeStatusError(y.status,F,I,y.headers)}return Qn(this).info(w),Qn(this).debug(`[${v}] response start`,Ys({retryOfRequestLogID:r,url:y.url,status:y.status,headers:y.headers,durationMs:x-M})),{response:y,options:d,controller:b,requestLogID:v,retryOfRequestLogID:r,startTime:M}}async fetchWithTimeout(t,i,r,l){const c=i||{},{signal:f,method:d}=c,m=Lu(c,["signal","method"]);f&&f.addEventListener("abort",()=>l.abort());const p=setTimeout(()=>l.abort(),r),_=globalThis.ReadableStream&&m.body instanceof globalThis.ReadableStream||typeof m.body=="object"&&m.body!==null&&Symbol.asyncIterator in m.body,g=Object.assign(Object.assign(Object.assign({signal:l.signal},_?{duplex:"half"}:{}),{method:"GET"}),m);d&&(g.method=d.toUpperCase());try{return await this.fetch.call(void 0,t,g)}finally{clearTimeout(p)}}async shouldRetry(t){const i=t.headers.get("x-should-retry");return i==="true"?!0:i==="false"?!1:t.status===408||t.status===409||t.status===429||t.status>=500}async retryRequest(t,i,r,l){var c;let f;const d=l==null?void 0:l.get("retry-after-ms");if(d){const p=parseFloat(d);Number.isNaN(p)||(f=p)}const m=l==null?void 0:l.get("retry-after");if(m&&!f){const p=parseFloat(m);Number.isNaN(p)?f=Date.parse(m)-Date.now():f=p*1e3}if(!(f&&0<=f&&f<60*1e3)){const p=(c=t.maxRetries)!==null&&c!==void 0?c:this.maxRetries;f=this.calculateDefaultRetryTimeoutMillis(i,p)}return await oD(f),this.makeRequest(t,i-1,r)}calculateDefaultRetryTimeoutMillis(t,i){const c=i-t,f=Math.min(.5*Math.pow(2,c),8),d=1-Math.random()*.25;return f*d*1e3}async buildRequest(t,{retryCount:i=0}={}){var r,l,c;const f=Object.assign({},t),{method:d,path:m,query:p,defaultBaseURL:_}=f,g=this.buildURL(m,p,_);"timeout"in f&&sD("timeout",f.timeout),f.timeout=(r=f.timeout)!==null&&r!==void 0?r:this.timeout;const{bodyHeaders:v,body:E}=this.buildBody({options:f}),M=await this.buildHeaders({options:t,method:d,bodyHeaders:v,retryCount:i});return{req:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({method:d,headers:M},f.signal&&{signal:f.signal}),globalThis.ReadableStream&&E instanceof globalThis.ReadableStream&&{duplex:"half"}),E&&{body:E}),(l=this.fetchOptions)!==null&&l!==void 0?l:{}),(c=f.fetchOptions)!==null&&c!==void 0?c:{}),url:g,timeout:f.timeout}}async buildHeaders({options:t,method:i,bodyHeaders:r,retryCount:l}){let c={};this.idempotencyHeader&&i!=="get"&&(t.idempotencyKey||(t.idempotencyKey=this.defaultIdempotencyKey()),c[this.idempotencyHeader]=t.idempotencyKey);const f=await this.authHeaders(t);let d=_l([c,Object.assign(Object.assign({Accept:"application/json","User-Agent":this.getUserAgent(),"X-Stainless-Retry-Count":String(l)},t.timeout?{"X-Stainless-Timeout":String(Math.trunc(t.timeout/1e3))}:{}),fD()),this._options.defaultHeaders,r,t.headers,f]);return this.validateHeaders(d),d.values}buildBody({options:{body:t,headers:i}}){if(!t)return{bodyHeaders:void 0,body:void 0};const r=_l([i]);return ArrayBuffer.isView(t)||t instanceof ArrayBuffer||t instanceof DataView||typeof t=="string"&&r.values.has("content-type")||globalThis.Blob&&t instanceof globalThis.Blob||t instanceof FormData||t instanceof URLSearchParams||globalThis.ReadableStream&&t instanceof globalThis.ReadableStream?{bodyHeaders:void 0,body:t}:typeof t=="object"&&(Symbol.asyncIterator in t||Symbol.iterator in t&&"next"in t&&typeof t.next=="function")?{bodyHeaders:void 0,body:dD(t)}:this.encoder({body:t,headers:r})}}Vu.DEFAULT_TIMEOUT=6e4;class Hn extends Vu{constructor(){super(...arguments),this.interactions=new gS(this)}}xS=Hn;Hn.GeminiNextGenAPIClient=xS;Hn.GeminiNextGenAPIClientError=Ni;Hn.APIError=Jn;Hn.APIConnectionError=Hu;Hn.APIConnectionTimeoutError=eS;Hn.APIUserAbortError=Op;Hn.NotFoundError=sS;Hn.ConflictError=rS;Hn.RateLimitError=lS;Hn.BadRequestError=nS;Hn.AuthenticationError=iS;Hn.InternalServerError=cS;Hn.PermissionDeniedError=aS;Hn.UnprocessableEntityError=oS;Hn.toFile=ED;Hn.Interactions=gS;const LD=()=>{const[a,t]=Oe.useState("browse"),[i,r]=Oe.useState(null),[l,c]=Oe.useState(!1),[f,d]=Oe.useState(!0),[m,p]=Oe.useState(""),[_,g]=Oe.useState(""),[v,E]=Oe.useState(!1),[M,b]=Oe.useState(!1),[y,x]=Oe.useState(!1),[w,U]=Oe.useState({opacity:.5,scale:1,rotation:0,grayscale:!1,invert:!1,contrast:150,isLocked:!1,brightness:100,saturation:0}),N=Oe.useRef(null),O=Oe.useRef(null),F=Oe.useRef(null),I=Oe.useRef(null),X=Oe.useRef(null),A=Oe.useRef(null),D=Oe.useRef(null),G=Oe.useRef(null),Z=Oe.useRef(null),J=Oe.useRef(null),ot=Oe.useRef(null);Oe.useEffect(()=>{(async()=>{try{const dt=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:!1});N.current&&(N.current.srcObject=dt)}catch(dt){console.error("Camera access denied:",dt)}})()},[]),Oe.useEffect(()=>{if(!I.current)return;const ct=new kT;X.current=ct;const dt=new wi(75,window.innerWidth/window.innerHeight,.1,1e3);dt.position.z=5,A.current=dt;const L=new iw({antialias:!0,alpha:!0});L.setSize(window.innerWidth,window.innerHeight),L.setPixelRatio(Math.min(window.devicePixelRatio,2)),I.current.appendChild(L.domElement),D.current=L;const tt=new ab(16777215,2.5);ct.add(tt);const mt=new ob(20,40,65535,2236962);mt.rotation.x=Math.PI/2,ct.add(mt),ot.current=mt;const St=new sw(dt,L.domElement);St.enableDamping=!0,St.dampingFactor=.05,G.current=St;const Ot=new vw(dt,L.domElement);Ot.addEventListener("dragging-changed",Rt=>{St.enabled=!Rt.value&&!v}),ct.add(Ot.getHelper()),Z.current=Ot;const it=()=>{dt.aspect=window.innerWidth/window.innerHeight,dt.updateProjectionMatrix(),L.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",it);const ft=()=>{requestAnimationFrame(ft),G.current&&G.current.enabled&&G.current.update(),L.render(ct,dt)};return ft(),()=>{window.removeEventListener("resize",it),L.dispose(),I.current&&(I.current.innerHTML="")}},[]),Oe.useEffect(()=>{if(!i||!X.current||!Z.current)return;new nb().load(i,dt=>{var Ot,it,ft,Rt;J.current&&((Ot=X.current)==null||Ot.remove(J.current),(it=Z.current)==null||it.detach());const L=dt.image.width/dt.image.height,tt=new co(4*L,4),mt=new Nl({map:dt,transparent:!0,opacity:w.opacity,side:Vi}),St=new Ht(tt,mt);(ft=X.current)==null||ft.add(St),J.current=St,w.isLocked||(Rt=Z.current)==null||Rt.attach(St),x(!0),setTimeout(()=>x(!1),3e3)})},[i]),Oe.useEffect(()=>{J.current&&(J.current.material.opacity=w.opacity,D.current&&(D.current.domElement.style.filter=`
          ${w.invert?"invert(100%)":""} 
          contrast(${w.contrast}%)
          brightness(${w.brightness}%)
          saturate(${w.saturation}%)
        `)),G.current&&(G.current.enabled=!v),Z.current&&(w.isLocked?Z.current.detach():J.current&&Z.current.attach(J.current)),ot.current&&(ot.current.visible=!(v&&w.isLocked))},[w,v,i]);const rt=()=>{const ct=!(v&&w.isLocked);E(ct),U(dt=>({...dt,isLocked:ct})),ct&&d(!1)},B=()=>{var ct;document.fullscreenElement?(document.exitFullscreen(),b(!1)):((ct=F.current)==null||ct.requestFullscreen(),b(!0))},z=ct=>{var L;const dt=(L=ct.target.files)==null?void 0:L[0];if(dt){const tt=new FileReader;tt.onload=mt=>{var St;r((St=mt.target)==null?void 0:St.result),t("sketch")},tt.readAsDataURL(dt)}},$=v&&w.isLocked;return Ct.jsxs("div",{ref:F,className:"relative w-full h-screen bg-black overflow-hidden select-none",children:[Ct.jsx("video",{ref:N,autoPlay:!0,playsInline:!0,muted:!0,className:"absolute inset-0 w-full h-full object-cover z-0"}),Ct.jsx("div",{ref:I,className:`absolute inset-0 z-10 ${i?"":"pointer-events-none"}`}),Ct.jsxs("div",{className:`absolute top-0 left-0 right-0 p-4 z-50 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent transition-all duration-500 ${$?"opacity-0 pointer-events-none -translate-y-4":"opacity-100"}`,children:[Ct.jsxs("div",{className:"flex items-center gap-3",children:[Ct.jsx("button",{onClick:()=>d(!f),className:"bg-cyan-600 p-2.5 rounded-xl shadow-lg hover:bg-cyan-500 transition-all cursor-pointer",children:Ct.jsx(Lw,{className:`w-5 h-5 text-white ${$?"":"animate-pulse"}`})}),Ct.jsxs("div",{className:"hidden xs:block",children:[Ct.jsx("h1",{className:"text-white font-black text-xs tracking-widest uppercase",children:"AR ENGINE 3D"}),Ct.jsx("p",{className:"text-cyan-400 text-[8px] font-bold uppercase tracking-tight opacity-70",children:"Mobile Ready"})]})]}),Ct.jsxs("div",{className:"flex items-center gap-2 pointer-events-auto",children:[Ct.jsx("button",{onClick:B,className:"p-3 rounded-xl bg-zinc-900/90 border border-white/10 text-white hover:bg-white/20 transition-all backdrop-blur-md",title:"Pantalla Completa",children:M?Ct.jsx(kw,{className:"w-5 h-5"}):Ct.jsx(ix,{className:"w-5 h-5"})}),Ct.jsx("button",{onClick:()=>t(a==="browse"?"sketch":"browse"),className:"p-3 rounded-xl bg-zinc-900/90 border border-white/10 text-white hover:bg-cyan-500 transition-all shadow-xl backdrop-blur-md",children:a==="sketch"?Ct.jsx(ax,{className:"w-5 h-5"}):Ct.jsx(sx,{className:"w-5 h-5"})})]})]}),$&&Ct.jsxs("button",{onClick:rt,className:"absolute top-6 right-6 z-[100] p-4 bg-red-600 text-white rounded-full shadow-[0_0_30px_rgba(220,38,38,0.6)] animate-pulse hover:scale-110 transition-transform active:scale-95 flex items-center gap-2",children:[Ct.jsx(nx,{className:"w-6 h-6"}),Ct.jsx("span",{className:"text-[10px] font-black uppercase tracking-widest pr-2",children:"Unlock All"})]}),a==="browse"&&Ct.jsx("div",{className:"absolute inset-0 z-[60] flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl transition-all",children:Ct.jsxs("div",{className:"w-full max-w-lg bg-zinc-900/95 border border-white/10 rounded-[40px] p-8 xs:p-10 shadow-2xl space-y-8 animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto",children:[Ct.jsxs("div",{className:"flex justify-between items-center border-b border-white/5 pb-6",children:[Ct.jsxs("div",{className:"flex items-center gap-3",children:[Ct.jsx(qw,{className:"w-6 h-6 text-cyan-400"}),Ct.jsx("h2",{className:"text-xl font-black text-white uppercase italic",children:"Stencil Menu"})]}),Ct.jsx("button",{onClick:()=>t("sketch"),className:"text-zinc-500 hover:text-white",children:Ct.jsx(sx,{className:"w-8 h-8"})})]}),Ct.jsx("div",{className:"space-y-6",children:Ct.jsx("div",{className:"flex flex-col gap-4",children:Ct.jsxs("button",{onClick:()=>{var ct;return(ct=O.current)==null?void 0:ct.click()},className:"w-full py-6 bg-zinc-800/30 rounded-2xl border-2 border-dashed border-white/10 flex items-center justify-center gap-4 hover:border-cyan-500/50 transition-all",children:[Ct.jsx(Zw,{className:"w-6 h-6 text-cyan-400"}),Ct.jsx("span",{className:"text-sm font-black text-white uppercase",children:"Upload Image"})]})})}),Ct.jsx("input",{type:"file",ref:O,className:"hidden",accept:"image/*",onChange:z})]})}),i&&Ct.jsxs("div",{className:`absolute bottom-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${f&&!$?"translate-y-0":"translate-y-[calc(100%-48px)]"} ${$?"opacity-0 pointer-events-none":"opacity-100"}`,children:[Ct.jsxs("div",{onClick:()=>d(!f),className:"w-full h-12 bg-zinc-950/95 backdrop-blur-3xl flex flex-col items-center justify-center cursor-pointer rounded-t-[40px] border-t border-white/10",children:[Ct.jsx("div",{className:"w-12 h-1 bg-white/20 rounded-full mb-1"}),Ct.jsx("span",{className:"text-[8px] font-black text-white/40 uppercase tracking-[0.4em]",children:"Tools & Locks"})]}),Ct.jsxs("div",{className:"bg-zinc-950/95 backdrop-blur-3xl p-6 xs:p-8 space-y-6",children:[Ct.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[Ct.jsxs("button",{onClick:()=>E(!v),className:`p-4 rounded-2xl flex flex-col items-center gap-2 border transition-all ${v?"bg-amber-500 border-amber-400 text-white":"bg-zinc-900 border-white/5 text-zinc-400"}`,children:[v?Ct.jsx(Iw,{className:"w-5 h-5"}):Ct.jsx(Fw,{className:"w-5 h-5"}),Ct.jsx("span",{className:"text-[9px] font-black uppercase",children:"Lock View"})]}),Ct.jsxs("button",{onClick:()=>U(ct=>({...ct,isLocked:!ct.isLocked})),className:`p-4 rounded-2xl flex flex-col items-center gap-2 border transition-all ${w.isLocked?"bg-indigo-500 border-indigo-400 text-white":"bg-zinc-900 border-white/5 text-zinc-400"}`,children:[w.isLocked?Ct.jsx(Hw,{className:"w-5 h-5"}):Ct.jsx(nx,{className:"w-5 h-5"}),Ct.jsx("span",{className:"text-[9px] font-black uppercase",children:"Lock Stencil"})]})]}),Ct.jsxs("div",{className:"space-y-4",children:[Ct.jsxs("div",{className:"flex justify-between items-center px-1",children:[Ct.jsx("span",{className:"text-[9px] font-black text-zinc-500 uppercase tracking-widest",children:"Opacity"}),Ct.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-400",children:[Math.round(w.opacity*100),"%"]})]}),Ct.jsx("input",{type:"range",min:"0",max:"1",step:"0.01",value:w.opacity,onChange:ct=>U({...w,opacity:parseFloat(ct.target.value)}),className:"w-full accent-cyan-500 h-1.5 bg-white/5 rounded-full appearance-none"})]}),Ct.jsxs("div",{className:"space-y-4",children:[Ct.jsxs("div",{className:"flex justify-between items-center px-1",children:[Ct.jsx("span",{className:"text-[9px] font-black text-zinc-500 uppercase tracking-widest",children:"Saturation"}),Ct.jsxs("span",{className:"text-xs font-mono font-bold text-cyan-400",children:[w.saturation,"%"]})]}),Ct.jsx("input",{type:"range",min:"0",max:"200",step:"1",value:w.saturation,onChange:ct=>U({...w,saturation:parseInt(ct.target.value)}),className:"w-full accent-cyan-500 h-1.5 bg-white/5 rounded-full appearance-none"})]}),Ct.jsx("div",{className:"flex gap-4 pt-2",children:Ct.jsxs("button",{onClick:rt,className:"flex-1 bg-red-600 hover:bg-red-500 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3",children:[Ct.jsx(ix,{className:"w-5 h-5"}),"START TRACING"]})})]})]}),y&&Ct.jsx("div",{className:"absolute inset-0 z-[100] flex items-center justify-center pointer-events-none animate-out fade-out duration-1000 delay-2000",children:Ct.jsxs("div",{className:"bg-black/60 backdrop-blur-xl p-8 rounded-[40px] border border-cyan-500/30 flex flex-col items-center gap-6",children:[Ct.jsxs("div",{className:"flex gap-8",children:[Ct.jsxs("div",{className:"flex flex-col items-center gap-2",children:[Ct.jsx(Od,{className:"w-8 h-8 text-cyan-400 animate-bounce"}),Ct.jsx("span",{className:"text-[10px] font-black text-white/60 uppercase",children:"1 Finger: Orbit"})]}),Ct.jsxs("div",{className:"flex flex-col items-center gap-2",children:[Ct.jsxs("div",{className:"flex gap-1",children:[Ct.jsx(Od,{className:"w-8 h-8 text-cyan-400"}),Ct.jsx(Od,{className:"w-8 h-8 text-cyan-400"})]}),Ct.jsx("span",{className:"text-[10px] font-black text-white/60 uppercase",children:"2 Fingers: Zoom/Pan"})]})]}),Ct.jsx("p",{className:"text-cyan-400 text-xs font-black uppercase tracking-widest italic",children:"AR Engine Ready"})]})}),!$&&i&&Ct.jsxs("div",{className:"absolute top-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex gap-2",children:[v&&Ct.jsx("div",{className:"bg-amber-500 text-white px-4 py-1.5 rounded-full text-[9px] font-black shadow-lg uppercase",children:"View Locked"}),w.isLocked&&Ct.jsx("div",{className:"bg-indigo-500 text-white px-4 py-1.5 rounded-full text-[9px] font-black shadow-lg uppercase",children:"Stencil Locked"})]}),!i&&a==="sketch"&&Ct.jsx("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center p-8 pointer-events-none",children:Ct.jsxs("div",{className:"bg-zinc-950/20 backdrop-blur-sm p-12 rounded-[60px] border border-white/5",children:[Ct.jsx(ax,{className:"w-16 h-16 text-cyan-400/20 mx-auto mb-6"}),Ct.jsx("h3",{className:"text-4xl font-black text-white mb-2 tracking-tighter uppercase italic",children:"NO ASSET"}),Ct.jsx("p",{className:"text-white/30 text-[10px] font-bold uppercase tracking-widest",children:"Añade una imagen para comenzar"})]})})]})},ES=document.getElementById("root");if(!ES)throw new Error("Could not find root element to mount to");const OD=PM.createRoot(ES);OD.render(Ct.jsx(CM.StrictMode,{children:Ct.jsx(LD,{})}));

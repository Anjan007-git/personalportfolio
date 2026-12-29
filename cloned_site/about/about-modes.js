"use strict";(()=>{var t3=Object.create;var Xx=Object.defineProperty;var e3=Object.getOwnPropertyDescriptor;var n3=Object.getOwnPropertyNames;var i3=Object.getPrototypeOf,a3=Object.prototype.hasOwnProperty;var Ba=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var r3=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of n3(t))!a3.call(e,a)&&a!==n&&Xx(e,a,{get:()=>t[a],enumerable:!(i=e3(t,a))||i.enumerable});return e};var hn=(e,t,n)=>(n=e!=null?t3(i3(e)):{},r3(t||!e||!e.__esModule?Xx(n,"default",{value:e,enumerable:!0}):n,e));var t1=Ba(Ze=>{"use strict";function d0(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,a=e[i];if(0<sf(a,t))e[i]=t,e[n]=a,n=i;else break t}}function za(e){return e.length===0?null:e[0]}function lf(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,a=e.length,r=a>>>1;i<r;){var s=2*(i+1)-1,o=e[s],l=s+1,c=e[l];if(0>sf(o,n))l<a&&0>sf(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[s]=n,i=s);else if(l<a&&0>sf(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function sf(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Wx=performance,Ze.unstable_now=function(){return Wx.now()}):(u0=Date,qx=u0.now(),Ze.unstable_now=function(){return u0.now()-qx});var Wx,u0,qx,mr=[],ts=[],s3=1,na=null,Zn=3,p0=!1,Zc=!1,Jc=!1,m0=!1,Jx=typeof setTimeout=="function"?setTimeout:null,Kx=typeof clearTimeout=="function"?clearTimeout:null,Yx=typeof setImmediate<"u"?setImmediate:null;function of(e){for(var t=za(ts);t!==null;){if(t.callback===null)lf(ts);else if(t.startTime<=e)lf(ts),t.sortIndex=t.expirationTime,d0(mr,t);else break;t=za(ts)}}function g0(e){if(Jc=!1,of(e),!Zc)if(za(mr)!==null)Zc=!0,jo||(jo=!0,Qo());else{var t=za(ts);t!==null&&v0(g0,t.startTime-e)}}var jo=!1,Kc=-1,Qx=5,jx=-1;function $x(){return m0?!0:!(Ze.unstable_now()-jx<Qx)}function h0(){if(m0=!1,jo){var e=Ze.unstable_now();jx=e;var t=!0;try{t:{Zc=!1,Jc&&(Jc=!1,Kx(Kc),Kc=-1),p0=!0;var n=Zn;try{e:{for(of(e),na=za(mr);na!==null&&!(na.expirationTime>e&&$x());){var i=na.callback;if(typeof i=="function"){na.callback=null,Zn=na.priorityLevel;var a=i(na.expirationTime<=e);if(e=Ze.unstable_now(),typeof a=="function"){na.callback=a,of(e),t=!0;break e}na===za(mr)&&lf(mr),of(e)}else lf(mr);na=za(mr)}if(na!==null)t=!0;else{var r=za(ts);r!==null&&v0(g0,r.startTime-e),t=!1}}break t}finally{na=null,Zn=n,p0=!1}t=void 0}}finally{t?Qo():jo=!1}}}var Qo;typeof Yx=="function"?Qo=function(){Yx(h0)}:typeof MessageChannel<"u"?(f0=new MessageChannel,Zx=f0.port2,f0.port1.onmessage=h0,Qo=function(){Zx.postMessage(null)}):Qo=function(){Jx(h0,0)};var f0,Zx;function v0(e,t){Kc=Jx(function(){e(Ze.unstable_now())},t)}Ze.unstable_IdlePriority=5;Ze.unstable_ImmediatePriority=1;Ze.unstable_LowPriority=4;Ze.unstable_NormalPriority=3;Ze.unstable_Profiling=null;Ze.unstable_UserBlockingPriority=2;Ze.unstable_cancelCallback=function(e){e.callback=null};Ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qx=0<e?Math.floor(1e3/e):5};Ze.unstable_getCurrentPriorityLevel=function(){return Zn};Ze.unstable_next=function(e){switch(Zn){case 1:case 2:case 3:var t=3;break;default:t=Zn}var n=Zn;Zn=t;try{return e()}finally{Zn=n}};Ze.unstable_requestPaint=function(){m0=!0};Ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Zn;Zn=e;try{return t()}finally{Zn=n}};Ze.unstable_scheduleCallback=function(e,t,n){var i=Ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:s3++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>i?(e.sortIndex=n,d0(ts,e),za(mr)===null&&e===za(ts)&&(Jc?(Kx(Kc),Kc=-1):Jc=!0,v0(g0,n-i))):(e.sortIndex=a,d0(mr,e),Zc||p0||(Zc=!0,jo||(jo=!0,Qo()))),e};Ze.unstable_shouldYield=$x;Ze.unstable_wrapCallback=function(e){var t=Zn;return function(){var n=Zn;Zn=t;try{return e.apply(this,arguments)}finally{Zn=n}}}});var n1=Ba(($4,e1)=>{"use strict";e1.exports=t1()});var m1=Ba(Qt=>{"use strict";var x0=Symbol.for("react.transitional.element"),o3=Symbol.for("react.portal"),l3=Symbol.for("react.fragment"),c3=Symbol.for("react.strict_mode"),u3=Symbol.for("react.profiler"),h3=Symbol.for("react.consumer"),f3=Symbol.for("react.context"),d3=Symbol.for("react.forward_ref"),p3=Symbol.for("react.suspense"),m3=Symbol.for("react.memo"),o1=Symbol.for("react.lazy"),g3=Symbol.for("react.activity"),v3=Symbol.for("react.view_transition"),i1=Symbol.iterator;function _3(e){return e===null||typeof e!="object"?null:(e=i1&&e[i1]||e["@@iterator"],typeof e=="function"?e:null)}var l1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},c1=Object.assign,u1={};function tl(e,t,n){this.props=e,this.context=t,this.refs=u1,this.updater=n||l1}tl.prototype.isReactComponent={};tl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};tl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function h1(){}h1.prototype=tl.prototype;function b0(e,t,n){this.props=e,this.context=t,this.refs=u1,this.updater=n||l1}var S0=b0.prototype=new h1;S0.constructor=b0;c1(S0,tl.prototype);S0.isPureReactComponent=!0;var a1=Array.isArray;function y0(){}var He={H:null,A:null,T:null,S:null},f1=Object.prototype.hasOwnProperty;function M0(e,t,n){var i=n.ref;return{$$typeof:x0,type:e,key:t,ref:i!==void 0?i:null,props:n}}function y3(e,t){return M0(e.type,t,e.props)}function T0(e){return typeof e=="object"&&e!==null&&e.$$typeof===x0}function x3(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var r1=/\/+/g;function _0(e,t){return typeof e=="object"&&e!==null&&e.key!=null?x3(""+e.key):t.toString(36)}function b3(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(y0,y0):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $o(e,t,n,i,a){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case x0:case o3:s=!0;break;case o1:return s=e._init,$o(s(e._payload),t,n,i,a)}}if(s)return a=a(e),s=i===""?"."+_0(e,0):i,a1(a)?(n="",s!=null&&(n=s.replace(r1,"$&/")+"/"),$o(a,t,n,"",function(c){return c})):a!=null&&(T0(a)&&(a=y3(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(r1,"$&/")+"/")+s)),t.push(a)),1;s=0;var o=i===""?".":i+":";if(a1(e))for(var l=0;l<e.length;l++)i=e[l],r=o+_0(i,l),s+=$o(i,t,n,r,a);else if(l=_3(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=o+_0(i,l++),s+=$o(i,t,n,r,a);else if(r==="object"){if(typeof e.then=="function")return $o(b3(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return s}function cf(e,t,n){if(e==null)return e;var i=[],a=0;return $o(e,i,"","",function(r){return t.call(n,r,a++)}),i}function S3(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var s1=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function d1(e){var t=He.T,n={};n.types=t!==null?t.types:null,He.T=n;try{var i=e(),a=He.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(y0,s1)}catch(r){s1(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),He.T=t}}function p1(e){var t=He.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else d1(p1.bind(null,e))}var M3={map:cf,forEach:function(e,t,n){cf(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return cf(e,function(){t++}),t},toArray:function(e){return cf(e,function(t){return t})||[]},only:function(e){if(!T0(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Qt.Activity=g3;Qt.Children=M3;Qt.Component=tl;Qt.Fragment=l3;Qt.Profiler=u3;Qt.PureComponent=b0;Qt.StrictMode=c3;Qt.Suspense=p3;Qt.ViewTransition=v3;Qt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=He;Qt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return He.H.useMemoCache(e)}};Qt.addTransitionType=p1;Qt.cache=function(e){return function(){return e.apply(null,arguments)}};Qt.cacheSignal=function(){return null};Qt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=c1({},e.props),a=e.key;if(t!=null)for(r in t.key!==void 0&&(a=""+t.key),t)!f1.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var s=Array(r),o=0;o<r;o++)s[o]=arguments[o+2];i.children=s}return M0(e.type,a,i)};Qt.createContext=function(e){return e={$$typeof:f3,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:h3,_context:e},e};Qt.createElement=function(e,t,n){var i,a={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)f1.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var s=arguments.length-2;if(s===1)a.children=n;else if(1<s){for(var o=Array(s),l=0;l<s;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in s=e.defaultProps,s)a[i]===void 0&&(a[i]=s[i]);return M0(e,r,a)};Qt.createRef=function(){return{current:null}};Qt.forwardRef=function(e){return{$$typeof:d3,render:e}};Qt.isValidElement=T0;Qt.lazy=function(e){return{$$typeof:o1,_payload:{_status:-1,_result:e},_init:S3}};Qt.memo=function(e,t){return{$$typeof:m3,type:e,compare:t===void 0?null:t}};Qt.startTransition=d1;Qt.unstable_useCacheRefresh=function(){return He.H.useCacheRefresh()};Qt.use=function(e){return He.H.use(e)};Qt.useActionState=function(e,t,n){return He.H.useActionState(e,t,n)};Qt.useCallback=function(e,t){return He.H.useCallback(e,t)};Qt.useContext=function(e){return He.H.useContext(e)};Qt.useDebugValue=function(){};Qt.useDeferredValue=function(e,t){return He.H.useDeferredValue(e,t)};Qt.useEffect=function(e,t){return He.H.useEffect(e,t)};Qt.useEffectEvent=function(e){return He.H.useEffectEvent(e)};Qt.useId=function(){return He.H.useId()};Qt.useImperativeHandle=function(e,t,n){return He.H.useImperativeHandle(e,t,n)};Qt.useInsertionEffect=function(e,t){return He.H.useInsertionEffect(e,t)};Qt.useLayoutEffect=function(e,t){return He.H.useLayoutEffect(e,t)};Qt.useMemo=function(e,t){return He.H.useMemo(e,t)};Qt.useOptimistic=function(e,t){return He.H.useOptimistic(e,t)};Qt.useReducer=function(e,t,n){return He.H.useReducer(e,t,n)};Qt.useRef=function(e){return He.H.useRef(e)};Qt.useState=function(e){return He.H.useState(e)};Qt.useSyncExternalStore=function(e,t,n){return He.H.useSyncExternalStore(e,t,n)};Qt.useTransition=function(){return He.H.useTransition()};Qt.version="19.3.1"});var gr=Ba((eB,g1)=>{"use strict";g1.exports=m1()});var y1=Ba(Jn=>{"use strict";var T3=gr();function _1(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function es(){}var oi={d:{f:es,r:function(){throw Error(_1(522))},D:es,C:es,L:es,m:es,X:es,S:es,M:es},p:0,findDOMNode:null},E3=Symbol.for("react.portal"),w3=Symbol.for("react.recoverable"),v1=Symbol.for("react.optimistic_key");function A3(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:E3,key:i==null?null:i===v1?v1:""+i,children:e,containerInfo:t,implementation:n}}var Qc=T3.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function uf(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oi;Jn.browser=function(e){return{$$typeof:w3,_reason:e}};Jn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(_1(299));return A3(e,t,null,n)};Jn.flushSync=function(e){var t=Qc.T,n=oi.p;try{if(Qc.T=null,oi.p=2,e)return e()}finally{Qc.T=t,oi.p=n,oi.d.f()}};Jn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,oi.d.C(e,t))};Jn.prefetchDNS=function(e){typeof e=="string"&&oi.d.D(e)};Jn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=uf(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?oi.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:r}):n==="script"&&oi.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Jn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=uf(t.as,t.crossOrigin);oi.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&oi.d.M(e)};Jn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=uf(n,t.crossOrigin);oi.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Jn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=uf(t.as,t.crossOrigin);oi.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else oi.d.m(e)};Jn.requestFormReset=function(e){oi.d.r(e)};Jn.unstable_batchedUpdates=function(e,t){return e(t)};Jn.useFormState=function(e,t,n){return Qc.H.useFormState(e,t,n)};Jn.useFormStatus=function(){return Qc.H.useHostTransitionStatus()};Jn.version="19.3.1"});var S1=Ba((iB,b1)=>{"use strict";function x1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x1)}catch(e){console.error(e)}}x1(),b1.exports=y1()});var lE=Ba(Wd=>{"use strict";var Sn=n1(),oS=gr(),C3=S1();function st(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lS(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zu(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function cS(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function uS(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M1(e){if(zu(e)!==e)throw Error(st(188))}function R3(e){var t=e.alternate;if(!t){if(t=zu(e),t===null)throw Error(st(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===n)return M1(a),e;if(r===i)return M1(a),t;r=r.sibling}throw Error(st(188))}if(n.return!==i.return)n=a,i=r;else{for(var s=!1,o=a.child;o;){if(o===n){s=!0,n=a,i=r;break}if(o===i){s=!0,i=a,n=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===n){s=!0,n=r,i=a;break}if(o===i){s=!0,i=r,n=a;break}o=o.sibling}if(!s)throw Error(st(189))}}if(n.alternate!==i)throw Error(st(190))}if(n.tag!==3)throw Error(st(188));return n.stateNode.current===n?e:t}function hS(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=hS(e),t!==null)return t;e=e.sibling}return null}function Ti(e,t,n,i,a,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ti(e.child,t,n,i,a,r))return!0;e=e.sibling}return!1}function Eo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T1(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function fS(e){var t=[null,null],n=Eo(e);return n===null||dS(t,e,n.child,{foundSelf:!1}),t}function dS(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&dS(e,t,n.child,i))return!0;n=n.sibling}return!1}function bn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(st(559))}}var ol=null,ng=null;function N3(e,t,n){return e===n?!0:e===t?(ol=e,!0):!1}function D3(e,t,n){return e===n?(ng=e,!1):e===t?(ng!==null&&(ol=e),!0):!1}function E1(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ig(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var r=t;r;r=n(r))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var ze=Object.assign,L3=Symbol.for("react.element"),hf=Symbol.for("react.transitional.element"),au=Symbol.for("react.portal"),ll=Symbol.for("react.fragment"),pS=Symbol.for("react.strict_mode"),ag=Symbol.for("react.profiler"),mS=Symbol.for("react.consumer"),Xa=Symbol.for("react.context"),dv=Symbol.for("react.forward_ref"),rg=Symbol.for("react.suspense"),sg=Symbol.for("react.suspense_list"),pv=Symbol.for("react.memo"),rs=Symbol.for("react.lazy"),og=Symbol.for("react.activity"),O3=Symbol.for("react.legacy_hidden"),U3=Symbol.for("react.memo_cache_sentinel"),lg=Symbol.for("react.view_transition"),P3=Symbol.for("react.recoverable"),w1=Symbol.iterator;function jc(e){return e===null||typeof e!="object"?null:(e=w1&&e[w1]||e["@@iterator"],typeof e=="function"?e:null)}var I3=Symbol.for("react.client.reference");function cg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===I3?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ll:return"Fragment";case ag:return"Profiler";case pS:return"StrictMode";case rg:return"Suspense";case sg:return"SuspenseList";case og:return"Activity";case lg:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case au:return"Portal";case Xa:return e.displayName||"Context";case mS:return(e._context.displayName||"Context")+".Consumer";case dv:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pv:return t=e.displayName||null,t!==null?t:cg(e.type)||"Memo";case rs:t=e._payload,e=e._init;try{return cg(e(t))}catch{}}return null}var ru=Array.isArray,Wt=oS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te=C3.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ho={pending:!1,data:null,method:null,action:null},ug=[],cl=-1;function Qa(e){return{current:e}}function zn(e){0>cl||(e.current=ug[cl],ug[cl]=null,cl--)}function Xe(e,t){cl++,ug[cl]=e.current,e.current=t}var Za=Qa(null),Su=Qa(null),ps=Qa(null),Qf=Qa(null);function jf(e,t){switch(Xe(ps,t),Xe(Su,e),Xe(Za,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?kb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=kb(t),e=BT(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}zn(Za),Xe(Za,e)}function Rl(){zn(Za),zn(Su),zn(ps)}function hg(e){var t=e.memoizedState;t!==null&&(Fl._currentValue=t.memoizedState,Xe(Qf,e)),t=Za.current;var n=BT(t,e.type);t!==n&&(Xe(Su,e),Xe(Za,n))}function $f(e){Su.current===e&&(zn(Za),zn(Su)),Qf.current===e&&(zn(Qf),Fl._currentValue=ho)}var E0,A1;function is(e){if(E0===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);E0=t&&t[1]||"",A1=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+E0+e+A1}var w0=!1;function A0(e,t){if(!e||w0)return"";w0=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(_){var h=_}Reflect.construct(e,[],d)}else{try{d.call()}catch(_){h=_}d=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(_){h=_}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(_){if(_&&h&&typeof _.stack=="string")return[_.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var l=s.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=a);break}}}finally{w0=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?is(n):""}function B3(e,t){switch(e.tag){case 26:case 27:case 5:return is(e.type);case 16:return is("Lazy");case 13:return e.child!==t&&t!==null?is("Suspense Fallback"):is("Suspense");case 19:return is("SuspenseList");case 0:case 15:return A0(e.type,!1);case 11:return A0(e.type.render,!1);case 1:return A0(e.type,!0);case 31:return is("Activity");case 30:return is("ViewTransition");default:return""}}function C1(e){try{var t="",n=null;do t+=B3(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var fg=Object.prototype.hasOwnProperty,mv=Sn.unstable_scheduleCallback,C0=Sn.unstable_cancelCallback,z3=Sn.unstable_shouldYield,F3=Sn.unstable_requestPaint,ki=Sn.unstable_now,k3=Sn.unstable_getCurrentPriorityLevel,gS=Sn.unstable_ImmediatePriority,vS=Sn.unstable_UserBlockingPriority,td=Sn.unstable_NormalPriority,H3=Sn.unstable_LowPriority,_S=Sn.unstable_IdlePriority,G3=Sn.log,V3=Sn.unstable_setDisableYieldValue,Fu=null,Hi=null;function ls(e){if(typeof G3=="function"&&V3(e),Hi&&typeof Hi.setStrictMode=="function")try{Hi.setStrictMode(Fu,e)}catch{}}var Gi=Math.clz32?Math.clz32:q3,X3=Math.log,W3=Math.LN2;function q3(e){return e>>>=0,e===0?32:31-(X3(e)/W3|0)|0}var ff=256,df=262144,pf=4194304;function so(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function wd(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~r,i!==0?a=so(i):(s&=o,s!==0?a=so(s):n||(n=o&~e,n!==0&&(a=so(n))))):(o=i&~r,o!==0?a=so(o):s!==0?a=so(s):n||(n=i&~e,n!==0&&(a=so(n)))),a===0?0:t!==0&&t!==a&&(t&r)===0&&(r=a&-a,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:a}function ku(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yS(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Gi(n),a=1<<i;t|=e[i],n&=~a}return t}function Y3(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xS(){var e=pf;return pf<<=1,(pf&62914560)===0&&(pf=4194304),e}function R0(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Hu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Z3(e,t,n,i,a,r){var s=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=s&~n;0<n;){var u=31-Gi(n),d=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~d}i!==0&&bS(e,i,0),r!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~t))}function bS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Gi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function SS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Gi(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function MS(e,t){var n=t&-t;return n=(n&42)!==0?1:gv(n),(n&(e.suspendedLanes|t))!==0?0:n}function gv(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function vv(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function TS(){var e=Te.p;return e!==0?e:(e=window.event,e===void 0?32:rE(e.type))}function R1(e,t){var n=Te.p;try{return Te.p=e,t()}finally{Te.p=n}}var Rr=Math.random().toString(36).slice(2),In="__reactFiber$"+Rr,Ei="__reactProps$"+Rr,Gl="__reactContainer$"+Rr,N1="__reactEvents$"+Rr,J3="__reactListeners$"+Rr,K3="__reactHandles$"+Rr,D1="__reactResources$"+Rr,Gu="__reactMarker$"+Rr,ed="__reactLoad$"+Rr;function Ad(e){delete e[In],delete e[Ei],delete e[J3],delete e[K3]}function co(e){var t;if(t=e[In])return t;for(var n=e.parentNode;n;){if(t=n[Gl]||n[In]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Zb(e);e!==null;){if(n=e[In])return n;e=Zb(e)}return t}e=n,n=e.parentNode}return null}function Vl(e){if(e=e[In]||e[Gl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function su(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(st(33))}function yl(e){var t=e[D1];return t||(t=e[D1]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Rn(e){e[Gu]=!0}function ES(e){e[ed]=void 0}var wS=new Set,AS={};function wo(e,t){Nl(e,t),Nl(e+"Capture",t)}function Nl(e,t){for(AS[e]=t,e=0;e<t.length;e++)wS.add(t[e])}var Q3=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),L1={},O1={};function j3(e){return fg.call(O1,e)?!0:fg.call(L1,e)?!1:Q3.test(e)?O1[e]=!0:(L1[e]=!0,!1)}var be=!1;function U1(){var e=be;return be=!1,e}function Lf(e,t,n){if(j3(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function mf(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function vr(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function Ii(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function CS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $3(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,r.call(this,s)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dg(e){if(!e._valueTracker){var t=CS(e)?"checked":"value";e._valueTracker=$3(e,t,""+e[t])}}function RS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=CS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var tC=/[\n"\\]/g;function oa(e){return e.replace(tC,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function pg(e,t,n,i,a,r,s,o){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ii(t)):e.value!==""+Ii(t)&&(e.value=""+Ii(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?s==="number"&&e.value==t?N0(e,Ii(e.value)):N0(e,Ii(t)):n!=null?N0(e,Ii(n)):i!=null&&e.removeAttribute("value"),a==null&&r!=null&&(e.defaultChecked=!!r),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Ii(o):e.removeAttribute("name")}function NS(e,t,n,i,a,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){dg(e);return}n=n!=null?""+Ii(n):"",t=t!=null?""+Ii(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),dg(e)}function N0(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function xl(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Ii(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function DS(e,t,n){if(t!=null&&(t=""+Ii(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Ii(n):""}function LS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(st(92));if(ru(i)){if(1<i.length)throw Error(st(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Ii(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),dg(e)}function Dl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var eC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function P1(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||eC.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function OS(e,t,n){if(t!=null&&typeof t!="object")throw Error(st(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",be=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(P1(e,a,i),be=!0)}else for(var r in t)t.hasOwnProperty(r)&&P1(e,r,t[r])}function _v(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Of(e){return iC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Wa(){}var mg=null;function yv(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ul=null,bl=null;function I1(e){var t=Vl(e);if(t&&(e=t.stateNode)){var n=e[Ei]||null;t:switch(e=t.stateNode,t.type){case"input":if(pg(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+oa(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Ei]||null;if(!a)throw Error(st(90));pg(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&RS(i)}break t;case"textarea":DS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&xl(e,!!n.multiple,t,!1)}}}var D0=!1;function US(e,t,n){if(D0)return e(t,n);D0=!0;try{var i=e(t);return i}finally{if(D0=!1,(ul!==null||bl!==null)&&(Hd(),ul&&(t=ul,e=bl,bl=ul=null,I1(t),e)))for(t=0;t<e.length;t++)I1(e[t])}}function Mu(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Ei]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(st(231,t,typeof n));return n}var Mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gg=!1;if(Mr)try{el={},Object.defineProperty(el,"passive",{get:function(){gg=!0}}),window.addEventListener("test",el,el),window.removeEventListener("test",el,el)}catch{gg=!1}var el,cs=null,xv=null,Uf=null;function PS(){if(Uf)return Uf;var e,t=xv,n=t.length,i,a="value"in cs?cs.value:cs.textContent,r=a.length;for(e=0;e<n&&t[e]===a[e];e++);var s=n-e;for(i=1;i<=s&&t[n-i]===a[r-i];i++);return Uf=a.slice(e,1<i?1-i:void 0)}function Pf(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gf(){return!0}function B1(){return!1}function hi(e){function t(n,i,a,r,s){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?gf:B1,this.isPropagationStopped=B1,this}return ze(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gf)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gf)},persist:function(){},isPersistent:gf}),t}var Rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cd=hi(Rs),Vu=ze({},Rs,{view:0,detail:0}),aC=hi(Vu),L0,O0,$c,Rd=ze({},Vu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bv,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$c&&($c&&e.type==="mousemove"?(L0=e.screenX-$c.screenX,O0=e.screenY-$c.screenY):O0=L0=0,$c=e),L0)},movementY:function(e){return"movementY"in e?e.movementY:O0}}),z1=hi(Rd),rC=ze({},Rd,{dataTransfer:0}),sC=hi(rC),oC=ze({},Vu,{relatedTarget:0}),U0=hi(oC),lC=ze({},Rs,{animationName:0,elapsedTime:0,pseudoElement:0}),cC=hi(lC),uC=ze({},Rs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hC=hi(uC),fC=ze({},Rs,{data:0}),F1=hi(fC),dC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mC[e])?!!t[e]:!1}function bv(){return gC}var vC=ze({},Vu,{key:function(e){if(e.key){var t=dC[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Pf(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bv,charCode:function(e){return e.type==="keypress"?Pf(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pf(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),_C=hi(vC),yC=ze({},Rd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),k1=hi(yC),xC=ze({},Rs,{submitter:0}),bC=hi(xC),SC=ze({},Vu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bv}),MC=hi(SC),TC=ze({},Rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),EC=hi(TC),wC=ze({},Rd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),AC=hi(wC),CC=ze({},Rs,{newState:0,oldState:0,source:0}),RC=hi(CC),NC=[9,13,27,32],Sv=Mr&&"CompositionEvent"in window,cu=null;Mr&&"documentMode"in document&&(cu=document.documentMode);var DC=Mr&&"TextEvent"in window&&!cu,IS=Mr&&(!Sv||cu&&8<cu&&11>=cu),H1=" ",G1=!1;function BS(e,t){switch(e){case"keyup":return NC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var hl=!1;function LC(e,t){switch(e){case"compositionend":return zS(t);case"keypress":return t.which!==32?null:(G1=!0,H1);case"textInput":return e=t.data,e===H1&&G1?null:e;default:return null}}function OC(e,t){if(hl)return e==="compositionend"||!Sv&&BS(e,t)?(e=PS(),Uf=xv=cs=null,hl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return IS&&t.locale!=="ko"?null:t.data;default:return null}}var UC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function V1(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!UC[e.type]:t==="textarea"}function FS(e,t,n,i){ul?bl?bl.push(i):bl=[i]:ul=i,t=Md(t,"onChange"),0<t.length&&(n=new Cd("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var uu=null,Tu=null;function PC(e){UT(e,0)}function Nd(e){var t=su(e);if(RS(t))return e}function X1(e,t){if(e==="change")return t}var kS=!1;Mr&&(Mr?(_f="oninput"in document,_f||(P0=document.createElement("div"),P0.setAttribute("oninput","return;"),_f=typeof P0.oninput=="function"),vf=_f):vf=!1,kS=vf&&(!document.documentMode||9<document.documentMode));var vf,_f,P0;function W1(){uu&&(uu.detachEvent("onpropertychange",HS),Tu=uu=null)}function HS(e){if(e.propertyName==="value"&&Nd(Tu)){var t=[];FS(t,Tu,e,yv(e)),US(PC,t)}}function IC(e,t,n){e==="focusin"?(W1(),uu=t,Tu=n,uu.attachEvent("onpropertychange",HS)):e==="focusout"&&W1()}function BC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nd(Tu)}function zC(e,t){if(e==="click")return Nd(t)}function FC(e,t){if(e==="input"||e==="change")return Nd(t)}function kC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xi=typeof Object.is=="function"?Object.is:kC;function Eu(e,t){if(Xi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!fg.call(t,a)||!Xi(e[a],t[a]))return!1}return!0}function vg(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function q1(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Y1(e,t){var n=q1(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=q1(n)}}function GS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?GS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function VS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=vg(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=vg(e.document)}return t}function Mv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var HC=Mr&&"documentMode"in document&&11>=document.documentMode,fl=null,_g=null,hu=null,yg=!1;function Z1(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;yg||fl==null||fl!==vg(i)||(i=fl,"selectionStart"in i&&Mv(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hu&&Eu(hu,i)||(hu=i,i=Md(_g,"onSelect"),0<i.length&&(t=new Cd("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=fl)))}function ao(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var dl={animationend:ao("Animation","AnimationEnd"),animationiteration:ao("Animation","AnimationIteration"),animationstart:ao("Animation","AnimationStart"),transitionrun:ao("Transition","TransitionRun"),transitionstart:ao("Transition","TransitionStart"),transitioncancel:ao("Transition","TransitionCancel"),transitionend:ao("Transition","TransitionEnd")},I0={},XS={};Mr&&(XS=document.createElement("div").style,"AnimationEvent"in window||(delete dl.animationend.animation,delete dl.animationiteration.animation,delete dl.animationstart.animation),"TransitionEvent"in window||delete dl.transitionend.transition);function Ao(e){if(I0[e])return I0[e];if(!dl[e])return e;var t=dl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in XS)return I0[e]=t[n];return e}var WS=Ao("animationend"),qS=Ao("animationiteration"),YS=Ao("animationstart"),GC=Ao("transitionrun"),VC=Ao("transitionstart"),XC=Ao("transitioncancel"),ZS=Ao("transitionend"),JS=new Map,xg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xg.push("scrollEnd");function Ca(e,t){JS.set(e,t),wo(t,[e])}var WC=0;function Tr(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Aa.identifierPrefix;var n=WC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function J1(e){if(e==null||typeof e=="string")return e;var t=null,n=Cl;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Nr(e,t){return e=J1(e),t=J1(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var nd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},aa=[],pl=0,Tv=0;function Dd(){for(var e=pl,t=Tv=pl=0;t<e;){var n=aa[t];aa[t++]=null;var i=aa[t];aa[t++]=null;var a=aa[t];aa[t++]=null;var r=aa[t];if(aa[t++]=null,i!==null&&a!==null){var s=i.pending;s===null?a.next=a:(a.next=s.next,s.next=a),i.pending=a}r!==0&&KS(n,a,r)}}function Ld(e,t,n,i){aa[pl++]=e,aa[pl++]=t,aa[pl++]=n,aa[pl++]=i,Tv|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Ev(e,t,n,i){return Ld(e,t,n,i),id(e)}function Co(e,t){return Ld(e,null,null,t),id(e)}function KS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(a=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,a&&t!==null&&(a=31-Gi(n),e=r.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),r):null}function id(e){if(50<bu)throw bu=0,Wf=null,Error(st(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ml={};function qC(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Si(e,t,n,i){return new qC(e,t,n,i)}function wv(e){return e=e.prototype,!(!e||!e.isReactComponent)}function br(e,t){var n=e.alternate;return n===null?(n=Si(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function QS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function If(e,t,n,i,a,r){var s=0;if(i=e,typeof i=="function")wv(i)&&(s=1);else if(typeof i=="string")s=_N(e,n,Za.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case og:return e=Si(31,n,t,a),e.elementType=og,e.lanes=r,e;case ll:return fo(n.children,a,r,t);case pS:s=8,a|=24;break;case ag:return e=Si(12,n,t,a|2),e.elementType=ag,e.lanes=r,e;case rg:return e=Si(13,n,t,a),e.elementType=rg,e.lanes=r,e;case sg:return e=Si(19,n,t,a),e.elementType=sg,e.lanes=r,e;case O3:case lg:return e=a|32,e=Si(30,n,t,e),e.elementType=lg,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Xa:s=10;break t;case mS:s=9;break t;case dv:s=11;break t;case pv:s=14;break t;case rs:s=16,i=null;break t}s=29,n=Error(st(130,e===null?"null":typeof e,"")),i=null}return t=Si(s,n,t,a),t.elementType=e,t.type=i,t.lanes=r,t}function fo(e,t,n,i){return e=Si(7,e,i,t),e.lanes=n,e}function B0(e,t,n){return e=Si(6,e,null,t),e.lanes=n,e}function jS(e){var t=Si(18,null,null,0);return t.stateNode=e,t}function z0(e,t,n){return t=Si(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var K1=new WeakMap;function la(e,t){if(typeof e=="object"&&e!==null){var n=K1.get(e);return n!==void 0?n:(t={value:e,source:t,stack:C1(t)},K1.set(e,t),t)}return{value:e,source:t,stack:C1(t)}}var gl=[],vl=0,ad=null,wu=0,ra=[],sa=0,Ts=null,qa=1,Ya="";function yr(e,t){gl[vl++]=wu,gl[vl++]=ad,ad=e,wu=t}function $S(e,t,n){ra[sa++]=qa,ra[sa++]=Ya,ra[sa++]=Ts,Ts=e;var i=qa;e=Ya;var a=32-Gi(i)-1;i&=~(1<<a),n+=1;var r=32-Gi(t)+a;if(30<r){var s=a-a%5;r=(i&(1<<s)-1).toString(32),i>>=s,a-=s,qa=1<<32-Gi(t)+a|n<<a|i,Ya=r+e}else qa=1<<r|n<<a|i,Ya=e}function Od(e){e.return!==null&&(yr(e,1),$S(e,1,0))}function Av(e){for(;e===ad;)ad=gl[--vl],gl[vl]=null,wu=gl[--vl],gl[vl]=null;for(;e===Ts;)Ts=ra[--sa],ra[sa]=null,Ya=ra[--sa],ra[sa]=null,qa=ra[--sa],ra[sa]=null}function tM(e,t){ra[sa++]=qa,ra[sa++]=Ya,ra[sa++]=Ts,qa=t.id,Ya=t.overflow,Ts=e}var Nn=null,Ve=null,se=!1,ms=null,ca=!1,bg=Error(st(519));function Es(e){var t=Error(st(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Au(la(t,e)),bg}function Q1(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[In]=e,t[Ei]=i,n){case"dialog":le("cancel",t),le("close",t);break;case"iframe":case"object":case"embed":le("load",t);break;case"video":case"audio":for(n=0;n<Du.length;n++)le(Du[n],t);break;case"source":le("error",t);break;case"img":case"image":case"link":le("error",t),le("load",t);break;case"details":le("toggle",t);break;case"input":le("invalid",t),NS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":le("invalid",t);break;case"textarea":le("invalid",t),LS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||IT(t.textContent,n)?(i.popover!=null&&(le("beforetoggle",t),le("toggle",t)),i.onScroll!=null&&le("scroll",t),i.onScrollEnd!=null&&le("scrollend",t),i.onClick!=null&&(t.onclick=Wa),t=!0):t=!1,t||Es(e,!0)}function rd(e){for(Nn=e.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:ca=!1;return;case 27:case 3:ca=!0;return;default:Nn=Nn.return}}function nl(e){if(e!==Nn)return!1;if(!se)return rd(e),se=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||rv(e.type,e.memoizedProps)),n=!n),n&&Ve&&Es(e),rd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(317));Ve=Yb(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(317));Ve=Yb(e)}else t===27?(t=Ve,Ns(e.type)?(e=cv,cv=null,Ve=e):Ve=t):Ve=Nn?ua(e.stateNode.nextSibling):null;return!0}function vo(){Ve=Nn=null,se=!1}function F0(){var e=ms;return e!==null&&(xi===null?xi=e:xi.push.apply(xi,e),ms=null),e}function Au(e){ms===null?ms=[e]:ms.push(e)}var Sg=Qa(null),Ro=null,xr=null;function us(e,t,n){Xe(Sg,t._currentValue),t._currentValue=n}function Sr(e){e._currentValue=Sg.current,zn(Sg)}function Bf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Mg(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var r=a.dependencies;if(r!==null){var s=a.child;r=r.firstContext;t:for(;r!==null;){var o=r;r=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),Bf(r.return,n,e),i||(s=null);break t}r=o.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(st(341));s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Bf(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Bf(a.return,n,e),s=a.child,s=s!==null?s.sibling:null):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function _o(e,t,n,i){e=null;for(var a=t,r=!1;a!==null;){if(!r){if((a.flags&524288)!==0)r=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(st(387));if(s=s.memoizedProps,s!==null){var o=a.type;Xi(a.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(a===Qf.current){if(s=a.alternate,s===null)throw Error(st(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Fl):e=[Fl])}a=a.return}return e!==null&&Mg(t,e,n,i),t.flags|=262144,e!==null}function sd(e){for(e=e.firstContext;e!==null;){if(!Xi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function yo(e){Ro=e,xr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Bn(e){return eM(Ro,e)}function yf(e,t){return Ro===null&&yo(e),eM(e,t)}function eM(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xr===null){if(e===null)throw Error(st(308));xr=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xr=xr.next=t;return n}var YC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ZC=Sn.unstable_scheduleCallback,JC=Sn.unstable_NormalPriority,vn={$$typeof:Xa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Cv(){return{controller:new YC,data:new Map,refCount:0}}function Xu(e){e.refCount--,e.refCount===0&&ZC(JC,function(){e.controller.abort()})}function j1(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var ou=null;function KC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var fu=null,Tg=0,xo=0,Sl=null;function QC(e,t){if(fu===null){var n=fu=[];Tg=0,xo=n_(),Sl={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Tg++,t.then($1,$1),t}function $1(){if(--Tg===0&&(ou=null,fu!==null)){Sl!==null&&(Sl.status="fulfilled");var e=fu;fu=null,xo=0,Sl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function jC(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var tb=Wt.S;Wt.S=function(e,t){if(yT=ki(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&QC(e,t),ou!==null)for(var n=Il;n!==null;)j1(n,ou),n=n.next;if(n=e.types,n!==null){for(var i=Il;i!==null;)j1(i,n),i=i.next;if(xo!==0){i=ou,i===null&&(i=ou=[]);for(var a=0;a<n.length;a++){var r=n[a];i.indexOf(r)===-1&&i.push(r)}}}tb!==null&&tb(e,t)};var po=Qa(null);function Rv(){var e=po.current;return e!==null?e:Be.pooledCache}function zf(e,t){t===null?Xe(po,po.current):Xe(po,t.pool)}function nM(){var e=Rv();return e===null?null:{parent:vn._currentValue,pool:e}}var Xl=Error(st(460)),Nv=Error(st(474)),Ud=Error(st(542)),od={then:function(){}};function eb(e){return e=e.status,e==="fulfilled"||e==="rejected"}function iM(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Wa,Wa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ib(e),e===void 0&&!("reason"in t)?Error(st(600)):e;default:if(typeof t.status=="string")t.then(Wa,Wa);else{if(e=Be,e!==null&&100<e.shellSuspendCounter)throw Error(st(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ib(e),e}throw mo=t,Xl}}function oo(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(mo=n,Xl):n}}var mo=null;function nb(){if(mo===null)throw Error(st(459));var e=mo;return mo=null,e}function ib(e){if(e===Xl||e===Ud)throw Error(st(483))}var Ml=null,Cu=0;function xf(e){var t=Cu;return Cu+=1,Ml===null&&(Ml=[]),iM(Ml,e,t)}function ns(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function bf(e,t){throw t.$$typeof===L3?Error(st(525)):(e=Object.prototype.toString.call(t),Error(st(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function aM(e){function t(p,m){if(e){var b=p.deletions;b===null?(p.deletions=[m],p.flags|=16):b.push(m)}}function n(p,m){if(!e)return null;for(;m!==null;)t(p,m),m=m.sibling;return null}function i(p){for(var m=new Map;p!==null;)p.key===null?m.set(p.index,p):m.set(p.key,p),p=p.sibling;return m}function a(p,m){return p=br(p,m),p.index=0,p.sibling=null,p}function r(p,m,b){return p.index=b,e?(b=p.alternate,b!==null?(b=b.index,b<m?(p.flags|=2,m):b):(p.flags|=134217730,m)):(p.flags|=1048576,m)}function s(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function o(p,m,b,x){return m===null||m.tag!==6?(m=B0(b,p.mode,x),m.return=p,m):(m=a(m,b),m.return=p,m)}function l(p,m,b,x){var M=b.type;return M===ll?(p=u(p,m,b.props.children,x,b.key),ns(p,b),p):m!==null&&(m.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===rs&&oo(M)===m.type)?(m=a(m,b.props),ns(m,b),m.return=p,m):(m=If(b.type,b.key,b.props,null,p.mode,x),ns(m,b),m.return=p,m)}function c(p,m,b,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=z0(b,p.mode,x),m.return=p,m):(m=a(m,b.children||[]),m.return=p,m)}function u(p,m,b,x,M){return m===null||m.tag!==7?(m=fo(b,p.mode,x,M),m.return=p,m):(m=a(m,b),m.return=p,m)}function d(p,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=B0(""+m,p.mode,b),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case hf:return b=If(m.type,m.key,m.props,null,p.mode,b),ns(b,m),b.return=p,b;case au:return m=z0(m,p.mode,b),m.return=p,m;case rs:return m=oo(m),d(p,m,b)}if(ru(m)||jc(m))return m=fo(m,p.mode,b,null),m.return=p,m;if(typeof m.then=="function")return d(p,xf(m),b);if(m.$$typeof===Xa)return d(p,yf(p,m),b);bf(p,m)}return null}function h(p,m,b,x){var M=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return M!==null?null:o(p,m,""+b,x);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case hf:return b.key===M?l(p,m,b,x):null;case au:return b.key===M?c(p,m,b,x):null;case rs:return b=oo(b),h(p,m,b,x)}if(ru(b)||jc(b))return M!==null?null:u(p,m,b,x,null);if(typeof b.then=="function")return h(p,m,xf(b),x);if(b.$$typeof===Xa)return h(p,m,yf(p,b),x);bf(p,b)}return null}function f(p,m,b,x,M){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return p=p.get(b)||null,o(m,p,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case hf:return p=p.get(x.key===null?b:x.key)||null,l(m,p,x,M);case au:return p=p.get(x.key===null?b:x.key)||null,c(m,p,x,M);case rs:return x=oo(x),f(p,m,b,x,M)}if(ru(x)||jc(x))return p=p.get(b)||null,u(m,p,x,M,null);if(typeof x.then=="function")return f(p,m,b,xf(x),M);if(x.$$typeof===Xa)return f(p,m,b,yf(m,x),M);bf(m,x)}return null}function _(p,m,b,x){for(var M=null,S=null,y=m,T=m=0,A=null;y!==null&&T<b.length;T++){y.index>T?(A=y,y=null):A=y.sibling;var C=h(p,y,b[T],x);if(C===null){y===null&&(y=A);break}e&&y&&C.alternate===null&&t(p,y),m=r(C,m,T),S===null?M=C:S.sibling=C,S=C,y=A}if(T===b.length)return n(p,y),se&&yr(p,T),M;if(y===null){for(;T<b.length;T++)y=d(p,b[T],x),y!==null&&(m=r(y,m,T),S===null?M=y:S.sibling=y,S=y);return se&&yr(p,T),M}for(y=i(y);T<b.length;T++)A=f(y,p,T,b[T],x),A!==null&&(e&&(C=A.alternate,C!==null&&y.delete(C.key===null?T:C.key)),m=r(A,m,T),S===null?M=A:S.sibling=A,S=A);return e&&y.forEach(function(L){return t(p,L)}),se&&yr(p,T),M}function v(p,m,b,x){if(b==null)throw Error(st(151));for(var M=null,S=null,y=m,T=m=0,A=null,C=b.next();y!==null&&!C.done;T++,C=b.next()){y.index>T?(A=y,y=null):A=y.sibling;var L=h(p,y,C.value,x);if(L===null){y===null&&(y=A);break}e&&y&&L.alternate===null&&t(p,y),m=r(L,m,T),S===null?M=L:S.sibling=L,S=L,y=A}if(C.done)return n(p,y),se&&yr(p,T),M;if(y===null){for(;!C.done;T++,C=b.next())C=d(p,C.value,x),C!==null&&(m=r(C,m,T),S===null?M=C:S.sibling=C,S=C);return se&&yr(p,T),M}for(y=i(y);!C.done;T++,C=b.next())C=f(y,p,T,C.value,x),C!==null&&(e&&(A=C.alternate,A!==null&&y.delete(A.key===null?T:A.key)),m=r(C,m,T),S===null?M=C:S.sibling=C,S=C);return e&&y.forEach(function(O){return t(p,O)}),se&&yr(p,T),M}function g(p,m,b,x){if(typeof b=="object"&&b!==null&&b.type===ll&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case hf:t:{for(var M=b.key;m!==null;){if(m.key===M){if(M=b.type,M===ll){if(m.tag===7){n(p,m.sibling),x=a(m,b.props.children),ns(x,b),x.return=p,p=x;break t}}else if(m.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===rs&&oo(M)===m.type){n(p,m.sibling),x=a(m,b.props),ns(x,b),x.return=p,p=x;break t}n(p,m);break}else t(p,m);m=m.sibling}b.type===ll?(x=fo(b.props.children,p.mode,x,b.key),ns(x,b),x.return=p,p=x):(x=If(b.type,b.key,b.props,null,p.mode,x),ns(x,b),x.return=p,p=x)}return s(p);case au:t:{for(M=b.key;m!==null;){if(m.key===M)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){n(p,m.sibling),x=a(m,b.children||[]),x.return=p,p=x;break t}else{n(p,m);break}else t(p,m);m=m.sibling}x=z0(b,p.mode,x),x.return=p,p=x}return s(p);case rs:return b=oo(b),g(p,m,b,x)}if(ru(b))return _(p,m,b,x);if(jc(b)){if(M=jc(b),typeof M!="function")throw Error(st(150));return b=M.call(b),v(p,m,b,x)}if(typeof b.then=="function")return g(p,m,xf(b),x);if(b.$$typeof===Xa)return g(p,m,yf(p,b),x);bf(p,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(n(p,m.sibling),x=a(m,b),x.return=p,p=x):(n(p,m),x=B0(b,p.mode,x),x.return=p,p=x),s(p)):n(p,m)}return function(p,m,b,x){try{Cu=0;var M=g(p,m,b,x);return Ml=null,M}catch(y){if(y===Xl||y===Ud)throw y;var S=Si(29,y,null,p.mode);return S.lanes=x,S.return=p,S}}}var bo=aM(!0),rM=aM(!1),ss=!1;function Dv(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function gs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Me&2)!==0){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=id(e),KS(e,null,n),t}return Ld(e,i,t,n),id(e)}function du(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,SS(e,n)}}function k0(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var s={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?a=r=s:r=r.next=s,n=n.next}while(n!==null);r===null?a=r=t:r=r.next=t}else a=r=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wg=!1;function pu(){if(wg){var e=Sl;if(e!==null)throw e}}function mu(e,t,n,i){wg=!1;var a=e.updateQueue;ss=!1;var r=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,s===null?r=c:s.next=c,s=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==s&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(r!==null){var d=a.baseState;s=0,u=c=l=null,o=r;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(fe&h)===h:(i&h)===h){h!==0&&h===xo&&(wg=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,v=o;h=t;var g=n;switch(v.tag){case 1:if(_=v.payload,typeof _=="function"){d=_.call(g,d,h);break t}d=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=v.payload,h=typeof _=="function"?_.call(g,d,h):_,h==null)break t;d=ze({},d,h);break t;case 2:ss=!0}}h=o.callback,h!==null&&(e.flags|=64,f&&(e.flags|=8192),f=a.callbacks,f===null?a.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=d):u=u.next=f,s|=h;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;f=o,o=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);u===null&&(l=d),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=u,r===null&&(a.shared.lanes=0),Cs|=s,e.lanes=s,e.memoizedState=d}}function sM(e,t){if(typeof e!="function")throw Error(st(191,e));e.call(t)}function oM(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)sM(n[e],t)}var ws=Qa(null),ld=Qa(0);function ab(e,t){e=Cr,Xe(ld,e),Xe(ws,t),Cr=e|t.baseLanes}function Ag(){Xe(ld,Cr),Xe(ws,ws.current)}function Lv(){Cr=ld.current,zn(ws),zn(ld)}var Hn=Qa(null),Kn=null;function _s(e){var t=e.alternate;Xe(Fn,Fn.current&1),Xe(Hn,e),Kn===null&&(t===null||ws.current!==null||t.memoizedState!==null)&&(Kn=e)}function Cg(e){Xe(Fn,Fn.current),Xe(Hn,e),Kn===null&&(Kn=e)}function lM(e){e.tag===22?(Xe(Fn,Fn.current),Xe(Hn,e),Kn===null&&(Kn=e)):ys()}function ys(){Xe(Fn,Fn.current),Xe(Hn,Hn.current)}function Bi(e){zn(Hn),Kn===e&&(Kn=null),zn(Fn)}var Fn=Qa(0);function Ru(e,t){Xe(Hn,Hn.current),Xe(Fn,t)}function Ov(e){zn(Fn),zn(Hn),Kn===e&&(Kn=null)}function cd(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||lv(n)||s_(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Er=0,ee=null,Oe=null,gn=null,ud=!1,Tl=!1,So=!1,hd=0,Nu=0,El=null,$C=0;function sn(){throw Error(st(321))}function Uv(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xi(e[n],t[n]))return!1;return!0}function Pv(e,t,n,i,a,r){return Er=r,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Wt.H=e===null||e.memoizedState===null?FM:kM,So=!1,r=n(i,a),So=!1,Tl&&(r=uM(t,n,i,a)),cM(e),r}function cM(e){Wt.H=fd;var t=Oe!==null&&Oe.next!==null;if(Er=0,gn=Oe=ee=null,ud=!1,Nu=0,El=null,t)throw Error(st(300));e===null||_n||(e=e.dependencies,e!==null&&sd(e)&&(_n=!0))}function uM(e,t,n,i){ee=e;var a=0;do{if(Tl&&(El=null),Nu=0,Tl=!1,25<=a)throw Error(st(301));if(a+=1,gn=Oe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Wt.H=oR,r=t(n,i)}while(Tl);return r}function tR(){var e=Wt.H,t=e.useState()[0];return t=typeof t.then=="function"?Wu(t):t,e=e.useState()[0],(Oe!==null?Oe.memoizedState:null)!==e&&(ee.flags|=1024),t}function Iv(){var e=hd!==0;return hd=0,e}function Bv(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function zv(e){if(ud){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ud=!1}Er=0,gn=Oe=ee=null,Tl=!1,Nu=hd=0,El=null}function ui(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?ee.memoizedState=gn=e:gn=gn.next=e,gn}function fn(){if(Oe===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=Oe.next;var t=gn===null?ee.memoizedState:gn.next;if(t!==null)gn=t,Oe=e;else{if(e===null)throw ee.alternate===null?Error(st(467)):Error(st(310));Oe=e,e={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},gn===null?ee.memoizedState=gn=e:gn=gn.next=e}return gn}function Pd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wu(e){var t=Nu;return Nu+=1,El===null&&(El=[]),e=iM(El,e,t),t=ee,(gn===null?t.memoizedState:gn.next)===null&&(t=t.alternate,Wt.H=t===null||t.memoizedState===null?FM:kM),e}function Id(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wu(e);if(e.$$typeof===P3)return;if(e.$$typeof===Xa)return Bn(e)}throw Error(st(438,String(e)))}function Fv(e){var t=null,n=ee.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=ee.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Pd(),ee.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=U3;return t.index++,n}function wr(e,t){return typeof t=="function"?t(e):t}function Ff(e){var t=fn();return kv(t,Oe,e)}function kv(e,t,n){var i=e.queue;if(i===null)throw Error(st(311));i.lastRenderedReducer=n;var a=e.baseQueue,r=i.pending;if(r!==null){if(a!==null){var s=a.next;a.next=r.next,r.next=s}t.baseQueue=a=r,i.pending=null}if(r=e.baseState,a===null)e.memoizedState=r;else{t=a.next;var o=s=null,l=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(fe&d)===d:(Er&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===xo&&(u=!0);else if((Er&h)===h){c=c.next,h===xo&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,s=r):l=l.next=d,ee.lanes|=h,Cs|=h;d=c.action,So&&n(r,d),r=c.hasEagerState?c.eagerState:n(r,d)}else h={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,s=r):l=l.next=h,ee.lanes|=d,Cs|=d;c=c.next}while(c!==null&&c!==t);if(l===null?s=r:l.next=o,!Xi(r,e.memoizedState)&&(_n=!0,u&&(n=Sl,n!==null)))throw n;e.memoizedState=r,e.baseState=s,e.baseQueue=l,i.lastRenderedState=r}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function H0(e){var t=fn(),n=t.queue;if(n===null)throw Error(st(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,r=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do r=e(r,s.action),s=s.next;while(s!==a);Xi(r,t.memoizedState)||(_n=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function hM(e,t,n){var i=ee,a=fn(),r=se;if(r){if(n===void 0)throw Error(st(407));n=n()}else n=t();var s=!Xi((Oe||a).memoizedState,n);if(s&&(a.memoizedState=n,_n=!0),a=a.queue,Hv(pM.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||s||gn!==null&&(gn.memoizedState.tag&1)!==0,Ll(e?9:8,{destroy:void 0},dM.bind(null,i,a,n,t),null),e){if(i.flags|=2048,Be===null)throw Error(st(349));r||(Er&127)!==0||fM(i,t,n)}return n}function fM(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ee.updateQueue,t===null?(t=Pd(),ee.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dM(e,t,n,i){t.value=n,t.getSnapshot=i,mM(t)&&gM(e)}function pM(e,t,n){return n(function(){mM(t)&&gM(e)})}function mM(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xi(e,n)}catch{return!0}}function gM(e){var t=Co(e,2);t!==null&&Mi(t,e,2)}function Rg(e){var t=ui();if(typeof e=="function"){var n=e;if(e=n(),So){ls(!0);try{n()}finally{ls(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wr,lastRenderedState:e},t}function vM(e,t,n,i){return e.baseState=n,kv(e,Oe,typeof i=="function"?i:wr)}function eR(e,t,n,i,a){if(zd(e))throw Error(st(485));if(e=t.action,e!==null){var r={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};Wt.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,_M(t,r)):(r.next=n.next,t.pending=n.next=r)}}function _M(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var r=Wt.T,s={};s.types=r!==null?r.types:null,Wt.T=s;try{var o=n(a,i),l=Wt.S;l!==null&&l(s,o),rb(e,t,o)}catch(c){Ng(e,t,c)}finally{r!==null&&s.types!==null&&(r.types=s.types),Wt.T=r}}else try{r=n(a,i),rb(e,t,r)}catch(c){Ng(e,t,c)}}function rb(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){sb(e,t,i)},function(i){return Ng(e,t,i)}):sb(e,t,n)}function sb(e,t,n){t.status="fulfilled",t.value=n,yM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,_M(e,n)))}function Ng(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,yM(t),t=t.next;while(t!==i)}e.action=null}function yM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xM(e,t){return t}function ob(e,t){if(se){var n=Be.formState;if(n!==null){t:{var i=ee;if(se){if(Ve){e:{for(var a=Ve,r=ca;a.nodeType!==8;){if(!r){a=null;break e}if(a=ua(a.nextSibling),a===null){a=null;break e}}r=a.data,a=r==="F!"||r==="F"?a:null}if(a){Ve=ua(a.nextSibling),i=a.data==="F!";break t}}Es(i)}i=!1}i&&(t=n[0])}}return n=ui(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xM,lastRenderedState:t},n.queue=i,n=IM.bind(null,ee,i),i.dispatch=n,i=Rg(!1),r=Wv.bind(null,ee,!1,i.queue),i=ui(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=eR.bind(null,ee,a,r,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function lb(e){var t=fn();return bM(t,Oe,e)}function bM(e,t,n){if(t=kv(e,t,xM)[0],e=Ff(wr)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Wu(t)}catch(s){throw s===Xl?Ud:s}else i=t;t=fn();var a=t.queue,r=a.dispatch;return n!==t.memoizedState&&(ee.flags|=2048,Ll(9,{destroy:void 0},nR.bind(null,a,n),null)),[i,r,e]}function nR(e,t){e.action=t}function cb(e){var t=fn(),n=Oe;if(n!==null)return bM(t,n,e);fn(),t=t.memoizedState,n=fn();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ll(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=ee.updateQueue,t===null&&(t=Pd(),ee.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function SM(){return fn().memoizedState}function kf(e,t,n,i){var a=ui();ee.flags|=e,a.memoizedState=Ll(1|t,{destroy:void 0},n,i===void 0?null:i)}function Bd(e,t,n,i){var a=fn();i=i===void 0?null:i;var r=a.memoizedState.inst;Oe!==null&&i!==null&&Uv(i,Oe.memoizedState.deps)?a.memoizedState=Ll(t,r,n,i):(ee.flags|=e,a.memoizedState=Ll(1|t,r,n,i))}function ub(e,t){kf(8390656,8,e,t)}function Hv(e,t){Bd(2048,8,e,t)}function iR(e){ee.flags|=4;var t=ee.updateQueue;if(t===null)t=Pd(),ee.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function MM(e){var t=fn().memoizedState;return iR({ref:t,nextImpl:e}),function(){if((Me&2)!==0)throw Error(st(440));return t.impl.apply(void 0,arguments)}}function TM(e,t){return Bd(4,2,e,t)}function EM(e,t){return Bd(4,4,e,t)}function wM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function AM(e,t,n){n=n!=null?n.concat([e]):null,Bd(4,4,wM.bind(null,t,e),n)}function Gv(){}function CM(e,t){var n=fn();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Uv(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function RM(e,t){var n=fn();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Uv(t,i[1]))return i[0];if(i=e(),So){ls(!0);try{e()}finally{ls(!1)}}return n.memoizedState=[i,t],i}function Vv(e,t,n){return n===void 0||(Er&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=bT(),ee.lanes|=e,Cs|=e,n)}function NM(e,t,n,i){return Xi(n,t)?n:ws.current!==null?(e=Vv(e,n,i),Xi(e,t)||(_n=!0),e):(Er&106)===0||(Er&1073741824)!==0&&(fe&261930)===0?(_n=!0,e.memoizedState=n):(e=bT(),ee.lanes|=e,Cs|=e,t)}function DM(e,t,n,i,a){var r=Te.p;Te.p=r!==0&&8>r?r:8;var s=Wt.T,o={};o.types=s!==null?s.types:null,Wt.T=o,Wv(e,!1,t,n);try{var l=a(),c=Wt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=jC(l,i);gu(e,t,u,Vi(e))}else gu(e,t,i,Vi(e))}catch(d){gu(e,t,{then:function(){},status:"rejected",reason:d},Vi())}finally{Te.p=r,s!==null&&o.types!==null&&(s.types=o.types),Wt.T=s}}function aR(){}function Dg(e,t,n,i){if(e.tag!==5)throw Error(st(476));var a=LM(e).queue;DM(e,a,t,ho,n===null?aR:function(){return OM(e),n(i)})}function LM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ho,baseState:ho,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wr,lastRenderedState:ho},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wr,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function OM(e){var t=LM(e);t.next===null&&(t=e.alternate.memoizedState),gu(e,t.next.queue,{},Vi())}function Xv(){return Bn(Fl)}function UM(){return fn().memoizedState}function PM(){return fn().memoizedState}function rR(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Vi();e=gs(n);var i=vs(t,e,n);i!==null&&(Mi(i,t,n),du(i,t,n)),t={cache:Cv()},e.payload=t;return}t=t.return}}function sR(e,t,n){var i=Vi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zd(e)?BM(t,n):(n=Ev(e,t,n,i),n!==null&&(Mi(n,e,i),zM(n,t,i)))}function IM(e,t,n){var i=Vi();gu(e,t,n,i)}function gu(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zd(e))BM(t,a);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var s=t.lastRenderedState,o=r(s,n);if(a.hasEagerState=!0,a.eagerState=o,Xi(o,s))return Ld(e,t,a,0),Be===null&&Dd(),!1}catch{}if(n=Ev(e,t,a,i),n!==null)return Mi(n,e,i),zM(n,t,i),!0}return!1}function Wv(e,t,n,i){if(i={lane:2,revertLane:n_(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},zd(e)){if(t)throw Error(st(479))}else t=Ev(e,n,i,2),t!==null&&Mi(t,e,2)}function zd(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function BM(e,t){Tl=ud=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,SS(e,n)}}var fd={readContext:Bn,use:Id,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},FM={readContext:Bn,use:Id,useCallback:function(e,t){return ui().memoizedState=[e,t===void 0?null:t],e},useContext:Bn,useEffect:ub,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,kf(4194308,4,wM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return kf(4194308,4,e,t)},useInsertionEffect:function(e,t){kf(4,2,e,t)},useMemo:function(e,t){var n=ui();t=t===void 0?null:t;var i=e();if(So){ls(!0);try{e()}finally{ls(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=ui();if(n!==void 0){var a=n(t);if(So){ls(!0);try{n(t)}finally{ls(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=sR.bind(null,ee,e),[i.memoizedState,e]},useRef:function(e){var t=ui();return e={current:e},t.memoizedState=e},useState:function(e){e=Rg(e);var t=e.queue,n=IM.bind(null,ee,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Gv,useDeferredValue:function(e,t){var n=ui();return Vv(n,e,t)},useTransition:function(){var e=Rg(!1);return e=DM.bind(null,ee,e.queue,!0,!1),ui().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=ee,a=ui();if(se){if(n===void 0)throw Error(st(407));n=n()}else{if(n=t(),Be===null)throw Error(st(349));(fe&127)!==0||fM(i,t,n)}a.memoizedState=n;var r={value:n,getSnapshot:t};return a.queue=r,ub(pM.bind(null,i,r,e),[e]),i.flags|=2048,Ll(9,{destroy:void 0},dM.bind(null,i,r,n,t),null),n},useId:function(){var e=ui(),t=Be.identifierPrefix;if(se){var n=Ya,i=qa;n=(i&~(1<<32-Gi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=hd++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=$C++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Xv,useFormState:ob,useActionState:ob,useOptimistic:function(e){var t=ui();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Wv.bind(null,ee,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fv,useCacheRefresh:function(){return ui().memoizedState=rR.bind(null,ee)},useEffectEvent:function(e){var t=ui(),n={impl:e};return t.memoizedState=n,function(){if((Me&2)!==0)throw Error(st(440));return n.impl.apply(void 0,arguments)}}},kM={readContext:Bn,use:Id,useCallback:CM,useContext:Bn,useEffect:Hv,useImperativeHandle:AM,useInsertionEffect:TM,useLayoutEffect:EM,useMemo:RM,useReducer:Ff,useRef:SM,useState:function(){return Ff(wr)},useDebugValue:Gv,useDeferredValue:function(e,t){var n=fn();return NM(n,Oe.memoizedState,e,t)},useTransition:function(){var e=Ff(wr)[0],t=fn().memoizedState;return[typeof e=="boolean"?e:Wu(e),t]},useSyncExternalStore:hM,useId:UM,useHostTransitionStatus:Xv,useFormState:lb,useActionState:lb,useOptimistic:function(e,t){var n=fn();return vM(n,Oe,e,t)},useMemoCache:Fv,useCacheRefresh:PM,useEffectEvent:MM},oR={readContext:Bn,use:Id,useCallback:CM,useContext:Bn,useEffect:Hv,useImperativeHandle:AM,useInsertionEffect:TM,useLayoutEffect:EM,useMemo:RM,useReducer:H0,useRef:SM,useState:function(){return H0(wr)},useDebugValue:Gv,useDeferredValue:function(e,t){var n=fn();return Oe===null?Vv(n,e,t):NM(n,Oe.memoizedState,e,t)},useTransition:function(){var e=H0(wr)[0],t=fn().memoizedState;return[typeof e=="boolean"?e:Wu(e),t]},useSyncExternalStore:hM,useId:UM,useHostTransitionStatus:Xv,useFormState:cb,useActionState:cb,useOptimistic:function(e,t){var n=fn();return Oe!==null?vM(n,Oe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Fv,useCacheRefresh:PM,useEffectEvent:MM};function G0(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:ze({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Lg={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Vi(),a=gs(i);a.payload=t,n!=null&&(a.callback=n),t=vs(e,a,i),t!==null&&(Mi(t,e,i),du(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Vi(),a=gs(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=vs(e,a,i),t!==null&&(Mi(t,e,i),du(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Vi(),i=gs(n);i.tag=2,t!=null&&(i.callback=t),t=vs(e,i,n),t!==null&&(Mi(t,e,n),du(t,e,n))}};function hb(e,t,n,i,a,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,s):t.prototype&&t.prototype.isPureReactComponent?!Eu(n,i)||!Eu(a,r):!0}function fb(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Lg.enqueueReplaceState(t,t.state,null)}function Mo(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=ze({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function HM(e){nd(e)}function GM(e){console.error(e)}function VM(e){nd(e)}function dd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function db(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Og(e,t,n){return n=gs(n),n.tag=3,n.payload={element:null},n.callback=function(){dd(e,t)},n}function XM(e){return e=gs(e),e.tag=3,e}function WM(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var r=i.value;e.payload=function(){return a(r)},e.callback=function(){db(t,n,i)}}var s=n.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){db(t,n,i),typeof a!="function"&&(xs===null?xs=new Set([this]):xs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function lR(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&_o(t,n,a,!0),n=Hn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Kn===null?bd():n.alternate===null&&on===0&&(on=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===od?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),J0(e,i,a)),!1;case 22:return n.flags|=65536,i===od?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),J0(e,i,a)),!1}throw Error(st(435,n.tag))}return J0(e,i,a),bd(),!1}if(se)return t=Hn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==bg&&(e=Error(st(422),{cause:i}),Au(la(e,n)))):(i!==bg&&(t=Error(st(423),{cause:i}),Au(la(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=la(i,n),a=Og(e.stateNode,i,a),k0(e,a),on!==4&&(on=2)),!1;var r=Error(st(520),{cause:i});if(r=la(r,n),xu===null?xu=[r]:xu.push(r),on!==4&&(on=2),t===null)return!0;i=la(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Og(n.stateNode,i,e),k0(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(xs===null||!xs.has(r))))return n.flags|=65536,a&=-a,n.lanes|=a,a=XM(a),WM(a,e,n,i),k0(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var qv=Error(st(461)),_n=!1;function xn(e,t,n,i){t.child=e===null?rM(t,null,n,i):bo(t,e.child,n,i)}function pb(e,t,n,i,a){n=n.render;var r=t.ref;if("ref"in i){var s={};for(var o in i)o!=="ref"&&(s[o]=i[o])}else s=i;return yo(t),i=Pv(e,t,n,s,r,a),o=Iv(),e!==null&&!_n?(Bv(e,t,a),Ar(e,t,a)):(se&&o&&Od(t),t.flags|=1,xn(e,t,i,a),t.child)}function mb(e,t,n,i,a){if(e===null){var r=n.type;return typeof r=="function"&&!wv(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,qM(e,t,r,i,a)):(e=If(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Zv(e,a)){var s=r.memoizedProps;if(n=n.compare,n=n!==null?n:Eu,n(s,i)&&e.ref===t.ref)return Ar(e,t,a)}return t.flags|=1,e=br(r,i),e.ref=t.ref,e.return=t,t.child=e}function qM(e,t,n,i,a){if(e!==null){var r=e.memoizedProps;if(Eu(r,i)&&e.ref===t.ref)if(_n=!1,t.pendingProps=i=r,Zv(e,a))(e.flags&131072)!==0&&(_n=!0);else return t.lanes=e.lanes,Ar(e,t,a)}return Ug(e,t,n,i,a)}function YM(e,t,n,i){var a=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~r}else i=0,t.child=null;return gb(e,t,r,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&zf(t,r!==null?r.cachePool:null),r!==null?ab(t,r):Ag(),lM(t);else return i=t.lanes=536870912,gb(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(zf(t,r.cachePool),ab(t,r),ys(),t.memoizedState=null):(e!==null&&zf(t,null),Ag(),ys());return xn(e,t,a,n),t.child}function vu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gb(e,t,n,i,a){var r=Rv();return r=r===null?null:{parent:vn._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&zf(t,null),Ag(),lM(t),e!==null&&_o(e,t,i,!0),t.childLanes=a,null}function Hf(e,t){return t=Fd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function vb(e,t,n){return bo(t,e.child,null,n),e=Hf(t,t.pendingProps),e.flags|=2,Bi(t),t.memoizedState=null,e}function cR(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(se){if(i.mode==="hidden")return e=Hf(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vu(null,e);if(Cg(t),(e=Ve)?(e=YT(e,ca),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ts!==null?{id:qa,overflow:Ya}:null,retryLane:536870912,hydrationErrors:null},n=jS(e),n.return=t,t.child=n,Nn=t,Ve=null)):e=null,e===null)throw Es(t);return t.lanes=536870912,null}return Hf(t,i)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(Cg(t),a)if(t.flags&256)t.flags&=-257,t=vb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(st(558));else if(_n||_o(e,t,n,!1),a=(n&e.childLanes)!==0,_n||a){if(ws.current===null){if(i=Be,i!==null&&(s=MS(i,n),s!==0&&s!==r.retryLane))throw r.retryLane=s,Co(e,s),Mi(i,e,s),qv;bd()}t=vb(e,t,n)}else e=r.treeContext,Ve=ua(s.nextSibling),Nn=t,se=!0,ms=null,ca=!1,e!==null&&tM(t,e),t=Hf(t,i),t.flags|=134221824;return t}return e=br(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function al(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(st(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ug(e,t,n,i,a){return yo(t),n=Pv(e,t,n,i,void 0,a),i=Iv(),e!==null&&!_n?(Bv(e,t,a),Ar(e,t,a)):(se&&i&&Od(t),t.flags|=1,xn(e,t,n,a),t.child)}function _b(e,t,n,i,a,r){return yo(t),t.updateQueue=null,n=uM(t,i,n,a),cM(e),i=Iv(),e!==null&&!_n?(Bv(e,t,r),Ar(e,t,r)):(se&&i&&Od(t),t.flags|=1,xn(e,t,n,r),t.child)}function yb(e,t,n,i,a){if(yo(t),t.stateNode===null){var r=ml,s=n.contextType;typeof s=="object"&&s!==null&&(r=Bn(s)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Lg,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},Dv(t),s=n.contextType,r.context=typeof s=="object"&&s!==null?Bn(s):ml,r.state=t.memoizedState,s=n.getDerivedStateFromProps,typeof s=="function"&&(G0(t,n,s,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&Lg.enqueueReplaceState(r,r.state,null),mu(t,i,r,a),pu(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,l=Mo(n,o);r.props=l;var c=r.context,u=n.contextType;s=ml,typeof u=="object"&&u!==null&&(s=Bn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||c!==s)&&fb(t,r,i,s),ss=!1;var h=t.memoizedState;r.state=h,mu(t,i,r,a),pu(),c=t.memoizedState,o||h!==c||ss?(typeof d=="function"&&(G0(t,n,d,i),c=t.memoizedState),(l=ss||hb(t,n,l,i,h,c,s))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),r.props=i,r.state=c,r.context=s,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,Eg(e,t),s=t.memoizedProps,u=Mo(n,s),r.props=u,d=t.pendingProps,h=r.context,c=n.contextType,l=ml,typeof c=="object"&&c!==null&&(l=Bn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==d||h!==l)&&fb(t,r,i,l),ss=!1,h=t.memoizedState,r.state=h,mu(t,i,r,a),pu();var f=t.memoizedState;s!==d||h!==f||ss||e!==null&&e.dependencies!==null&&sd(e.dependencies)?(typeof o=="function"&&(G0(t,n,o,i),f=t.memoizedState),(u=ss||hb(t,n,u,i,h,f,l)||e!==null&&e.dependencies!==null&&sd(e.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,f,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,f,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),r.props=i,r.state=f,r.context=l,i=u):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,al(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=bo(t,e.child,null,a),t.child=bo(t,null,n,a)):xn(e,t,n,a),t.memoizedState=r.state,e=t.child):e=Ar(e,t,a),e}function xb(e,t,n,i){return vo(),t.flags|=256,xn(e,t,n,i),t.child}var Pg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ig(e){return{baseLanes:e,cachePool:nM()}}function Bg(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Fi),e}function ZM(e,t,n){var i=t.pendingProps,a=!1,r=(t.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(Fn.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(se){if(a?_s(t):ys(),(e=Ve)?(e=YT(e,ca),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ts!==null?{id:qa,overflow:Ya}:null,retryLane:536870912,hydrationErrors:null},n=jS(e),n.return=t,t.child=n,Nn=t,Ve=null)):e=null,e===null)throw Es(t);return s_(e)?t.lanes=32:t.lanes=536870912,null}return r=i.children,i=i.fallback,a?(ys(),a=t.mode,r=Fd({mode:"hidden",children:r},a),i=fo(i,a,n,null),r.return=t,i.return=t,r.sibling=i,t.child=r,i=t.child,i.memoizedState=Ig(n),i.childLanes=Bg(e,s,n),t.memoizedState=Pg,vu(null,i)):(_s(t),Yv(t,r))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return uR(e,t,r,s,i,l,o,n)}return a?(ys(),a=i.fallback,r=t.mode,o=e.child,l=o.sibling,i=br(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=br(l,a):(a=fo(a,r,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,vu(null,i),i=t.child,a=e.child.memoizedState,a===null?a=Ig(n):(r=a.cachePool,r!==null?(o=vn._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=nM(),a={baseLanes:a.baseLanes|n,cachePool:r}),i.memoizedState=a,i.childLanes=Bg(e,s,n),t.memoizedState=Pg,vu(e.child,i)):(_s(t),n=e.child,e=n.sibling,n=br(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Yv(e,t){return t=Fd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Fd(e,t){return e=Si(22,e,null,t),e.lanes=0,e}function Sf(e,t,n){return bo(t,e.child,null,n),e=Yv(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function uR(e,t,n,i,a,r,s,o){if(n)return t.flags&256?(_s(t),t.flags&=-257,Sf(e,t,o)):t.memoizedState!==null?(ys(),t.child=e.child,t.flags|=128,null):(ys(),r=a.fallback,s=t.mode,a=Fd({mode:"visible",children:a.children},s),r=fo(r,s,o,null),r.flags|=2,a.return=t,r.return=t,a.sibling=r,t.child=a,bo(t,e.child,null,o),a=t.child,a.memoizedState=Ig(o),a.childLanes=Bg(e,i,o),t.memoizedState=Pg,vu(null,a));if(_s(t),s_(r)){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(st(419)),a.stack="",a.digest=i,Au({value:a,source:null,stack:null})),Sf(e,t,o)}if(_n||_o(e,t,o,!1),i=(o&e.childLanes)!==0,_n||i){if(ws.current!==null)return Sf(e,t,o);if(i=Be,i!==null&&(a=MS(i,o),a!==0&&a!==s.retryLane))throw s.retryLane=a,Co(e,a),Mi(i,e,a),qv;return lv(r)||bd(),Sf(e,t,o)}return lv(r)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Ve=ua(r.nextSibling),Nn=t,se=!0,ms=null,ca=!1,e!==null&&tM(t,e),t=Yv(t,a.children),t.flags|=134221824,t)}function bb(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Bf(e.return,t,n)}function Sb(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&cd(n)===null&&(t=e),e=e.sibling}return t}function Mf(e,t,n,i,a,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:r}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=a,s.treeForkCount=r)}function V0(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function zg(e,t,n){var i=t.pendingProps,a=i.revealOrder,r=i.tail;i=i.children;var s=Fn.current;if(t.flags&128)return Ru(t,s),null;var o=(s&2)!==0;if(o?(s=s&1|2,t.flags|=128):s&=1,Ru(t,s),a==="backwards"&&e!==null?(V0(e),xn(e,t,i,n),V0(e)):xn(e,t,i,n),i=se?wu:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bb(e,n,t);else if(e.tag===19)bb(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Sb(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,V0(t)),Mf(t,!0,a,null,r,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&cd(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Mf(t,!0,n,null,r,i);break;case"together":Mf(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Sb(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Mf(t,!1,a,n,r,i)}return t.child}function Mb(e,t,n){var i=t.pendingProps;return us(t,t.type,i.value),xn(e,t,i.children,n),t.child}function Ar(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Cs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(_o(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(st(153));if(t.child!==null){for(e=t.child,n=br(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=br(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Zv(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&sd(e)))}function hR(e,t,n){switch(t.tag){case 3:jf(t,t.stateNode.containerInfo),us(t,vn,e.memoizedState.cache),vo();break;case 27:case 5:hg(t);break;case 4:jf(t,t.stateNode.containerInfo);break;case 10:us(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Cg(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return _s(t),t.flags|=128,null;i=_o(e,t,n,!1);var a=t.child.childLanes;return i||(n&a)!==0?ZM(e,t,n):(_s(t),e=Ar(e,t,n),e!==null?e.sibling:null)}_s(t);break;case 19:if(t.flags&128)return zg(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(_o(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return zg(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ru(t,Fn.current),i)break;return null;case 22:return t.lanes=0,YM(e,t,n,t.pendingProps);case 24:us(t,vn,e.memoizedState.cache)}return Ar(e,t,n)}function JM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)_n=!0;else{if(!Zv(e,n)&&(t.flags&128)===0)return _n=!1,hR(e,t,n);_n=(e.flags&131072)!==0}else _n=!1,se&&(t.flags&1048576)!==0&&$S(t,wu,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=oo(t.elementType),t.type=e,typeof e=="function")wv(e)?(i=Mo(e,i),t.tag=1,t=yb(null,t,e,i,n)):(t.tag=0,t=Ug(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===dv){t.tag=11,t=pb(null,t,e,i,n);break t}else if(a===pv){t.tag=14,t=mb(null,t,e,i,n);break t}else if(a===Xa){t.tag=10,t.type=e,t=Mb(null,t,n);break t}}throw t=cg(e)||e,Error(st(306,t,""))}}return t;case 0:return Ug(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Mo(i,t.pendingProps),yb(e,t,i,a,n);case 3:t:{if(jf(t,t.stateNode.containerInfo),e===null)throw Error(st(387));i=t.pendingProps;var r=t.memoizedState;a=r.element,Eg(e,t),mu(t,i,null,n);var s=t.memoizedState;if(i=s.cache,us(t,vn,i),i!==r.cache&&Mg(t,[vn],n,!0),pu(),i=s.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=xb(e,t,i,n);break t}else if(i!==a){a=la(Error(st(424)),t),Au(a),t=xb(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ve=ua(e.firstChild),Nn=t,se=!0,ms=null,ca=!0,n=rM(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(vo(),i===a){t=Ar(e,t,n);break t}xn(e,t,i,n)}t=t.child}return t;case 26:return al(e,t),e===null?(n=Kb(t.type,null,t.pendingProps,null))?t.memoizedState=n:se||(t.stateNode=zT(t.type,t.pendingProps,ps.current,t)):t.memoizedState=Kb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return hg(t),e===null&&se&&(i=t.stateNode=ZT(t.type,t.pendingProps,ps.current),Nn=t,ca=!0,a=Ve,Ns(t.type)?(cv=a,Ve=ua(i.firstChild)):Ve=a),xn(e,t,t.pendingProps.children,n),al(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&se&&((a=i=Ve)&&(i=iN(i,t.type,t.pendingProps,ca),i!==null?(t.stateNode=i,Nn=t,Ve=ua(i.firstChild),ca=!1,a=!0):a=!1),a||Es(t)),hg(t),a=t.type,r=t.pendingProps,s=e!==null?e.memoizedProps:null,i=r.children,rv(a,r)?i=null:s!==null&&rv(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Pv(e,t,tR,null,null,n),Fl._currentValue=a),al(e,t),xn(e,t,i,n),t.child;case 6:return e===null&&se&&((e=n=Ve)&&(n=aN(n,t.pendingProps,ca),n!==null?(t.stateNode=n,Nn=t,Ve=null,e=!0):e=!1),e||Es(t)),null;case 13:return ZM(e,t,n);case 4:return jf(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=bo(t,null,i,n):xn(e,t,i,n),t.child;case 11:return pb(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,al(e,t),xn(e,t,i,n),t.child;case 8:return xn(e,t,t.pendingProps.children,n),t.child;case 12:return xn(e,t,t.pendingProps.children,n),t.child;case 10:return Mb(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,yo(t),a=Bn(a),i=i(a),t.flags|=1,xn(e,t,i,n),t.child;case 14:return mb(e,t,t.type,t.pendingProps,n);case 15:return qM(e,t,t.type,t.pendingProps,n);case 19:return zg(e,t,n);case 31:return cR(e,t,n);case 22:return YM(e,t,n,t.pendingProps);case 24:return yo(t),i=Bn(vn),e===null?(a=Rv(),a===null&&(a=Be,r=Cv(),a.pooledCache=r,r.refCount++,r!==null&&(a.pooledCacheLanes|=n),a=r),t.memoizedState={parent:i,cache:a},Dv(t),us(t,vn,a)):((e.lanes&n)!==0&&(Eg(e,t),mu(t,null,null,n),pu()),a=e.memoizedState,r=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),us(t,vn,i)):(i=r.cache,us(t,vn,i),i!==a.cache&&Mg(t,[vn],n,!0))),xn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:se&&Od(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:al(e,t),xn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(st(156,t.tag))}function _r(e){e.flags|=4}function X0(e,t,n,i,a){var r;if((r=(e.mode&32)!==0)&&(r=n===null?$b(t,i):$b(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(TT())e.flags|=8192;else throw mo=od,Nv}else e.flags&=-16777217}function Tb(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!jT(t))if(TT())e.flags|=8192;else throw mo=od,Nv}function Tf(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?xS():536870912,e.lanes|=t,Ol|=t)}function tu(e,t){if(!se)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function fR(e,t,n){var i=t.pendingProps;switch(Av(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return Ge(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Sr(vn),Rl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(nl(t)?_r(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,F0())),Ge(t),null;case 26:var a=t.type,r=t.memoizedState;return e===null?(_r(t),r!==null?(Ge(t),Tb(t,r)):(Ge(t),X0(t,a,null,i,n))):r?r!==e.memoizedState?(_r(t),Ge(t),Tb(t,r)):(Ge(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&_r(t),Ge(t),X0(t,a,e,i,n)),null;case 27:if($f(t),n=ps.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&_r(t);else{if(!i){if(t.stateNode===null)throw Error(st(166));return Ge(t),t.subtreeFlags&=-33554433,null}e=Za.current,nl(t)?Q1(t,e):(e=ZT(a,i,n),t.stateNode=e,_r(t))}return Ge(t),t.subtreeFlags&=-33554433,null;case 5:if($f(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&_r(t);else{if(!i){if(t.stateNode===null)throw Error(st(166));return Ge(t),t.subtreeFlags&=-33554433,null}if(r=Za.current,nl(t))Q1(t,r);else{var s=Ou(ps.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?s.createElement(a,{is:i.is}):s.createElement(a)}}r[In]=t,r[Ei]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=r;t:switch(kn(r,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&_r(t)}}return Ge(t),t.subtreeFlags&=-33554433,X0(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&_r(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(st(166));if(e=ps.current,nl(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=Nn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[In]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||IT(e.nodeValue,n)),e||Es(t,!0)}else e=Ou(e).createTextNode(i),e[In]=t,t.stateNode=e}return Ge(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=nl(t),n!==null){if(e===null){if(!i)throw Error(st(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(557));e[In]=t}else vo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),e=!1}else n=F0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bi(t),t):(Bi(t),null);if((t.flags&128)!==0)throw Error(st(558))}return Ge(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=nl(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(st(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(st(317));a[In]=t}else vo(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),a=!1}else a=F0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Bi(t),t):(Bi(t),null)}return Bi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Tf(t,t.updateQueue),Ge(t),null);case 4:return Rl(),e===null&&i_(t.stateNode.containerInfo),t.flags|=67108864,Ge(t),null;case 10:return Sr(t.type),Ge(t),null;case 19:if(Ov(t),i=t.memoizedState,i===null)return Ge(t),null;if(a=(t.flags&128)!==0,r=i.rendering,r===null)if(a)tu(i,!1);else{if(on!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=cd(e),r!==null){for(t.flags|=128,tu(i,!1),e=r.updateQueue,t.updateQueue=e,Tf(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)QS(n,e),n=n.sibling;return Ru(t,Fn.current&1|2),se&&yr(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ki()>yd&&(t.flags|=128,a=!0,tu(i,!1),t.lanes=4194304)}else{if(!a)if(e=cd(r),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Tf(t,e),tu(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!r.alternate&&!se)return Ge(t),null}else 2*ki()-i.renderingStartTime>yd&&n!==536870912&&(t.flags|=128,a=!0,tu(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ki(),e.sibling=null,r=Fn.current,r=a?r&1|2:r&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||se?Ru(t,r):(n=r,Xe(Hn,t),Xe(Fn,n),Kn===null&&(Kn=t)),se&&yr(t,i.treeForkCount),e}return Ge(t),null;case 22:case 23:return Bi(t),Lv(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),n=t.updateQueue,n!==null&&Tf(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&zn(po),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sr(vn),Ge(t),null;case 25:return null;case 30:return t.flags|=33554432,Ge(t),null}throw Error(st(156,t.tag))}function dR(e,t){switch(Av(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sr(vn),Rl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return $f(t),null;case 31:if(t.memoizedState!==null){if(Bi(t),t.alternate===null)throw Error(st(340));vo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(st(340));vo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ov(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Rl(),null;case 10:return Sr(t.type),null;case 22:case 23:return Bi(t),Lv(),e!==null&&zn(po),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sr(vn),null;case 25:return null;default:return null}}function KM(e,t){switch(Av(t),t.tag){case 3:Sr(vn),Rl();break;case 26:case 27:case 5:$f(t);break;case 4:Rl();break;case 31:t.memoizedState!==null&&Bi(t);break;case 13:Bi(t);break;case 19:Ov(t);break;case 10:Sr(t.type);break;case 22:case 23:Bi(t),Lv(),e!==null&&zn(po);break;case 24:Sr(vn)}}function qu(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var r=n.create,s=n.inst;i=r(),s.destroy=i}n=n.next}while(n!==a)}}catch(o){Ne(t,t.return,o)}}function As(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var r=a.next;i=r;do{if((i.tag&e)===e){var s=i.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,a=t;var l=n,c=o;try{c()}catch(u){Ne(a,l,u)}}}i=i.next}while(i!==r)}}catch(u){Ne(t,t.return,u)}}function QM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{oM(t,n)}catch(i){Ne(e,e.return,i)}}}function jM(e,t,n){n.props=Mo(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ne(e,t,i)}}function Ga(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,r=Tr(e.memoizedProps,a);(a.ref===null||a.ref.name!==r)&&(a.ref=GT(r)),i=a.ref;break;case 7:if(e.stateNode===null){var s=new Wi(e);Ti(e.child,!1,eN,s,void 0,void 0),e.stateNode=s}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Ne(e,t,o)}}function Pn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){Ne(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Ne(e,t,a)}else n.current=null}function pd(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)qT(e.stateNode,t[n])}function Eb(e){for(var t=e.return;t!==null&&(Kv(t)&&qT(e.stateNode,t.stateNode),!Jv(t));)t=t.return}function _u(e){for(var t=e.return;t!==null&&(Kv(t)&&nN(e.stateNode,t.stateNode),!Jv(t));)t=t.return}function Jv(e){return e.tag===5||e.tag===3||e.tag===27}function Kv(e){return e&&e.tag===7&&e.stateNode!==null}function Fg(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){Ne(e,e.return,a)}}function W0(e,t,n){try{var i=e.stateNode;BR(i,e.type,n,t),i[Ei]=t}catch(a){Ne(e,e.return,a)}}function $M(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ns(e.type)||e.tag===4}function q0(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||$M(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ns(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kg(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wa)),pd(e,i),be=!0;else if(a!==4&&(a===27&&(pd(e,i),i=null,Ns(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(kg(e,t,n,i),e=e.sibling;e!==null;)kg(e,t,n,i),e=e.sibling}function md(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),pd(e,i),be=!0;else if(a!==4&&(a===27&&(pd(e,i),i=null,Ns(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(md(e,t,n,i),e=e.sibling;e!==null;)md(e,t,n,i),e=e.sibling}function tT(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);kn(t,i,n),t[In]=e,t[Ei]=n}catch(r){Ne(e,e.return,r)}}var gd=!1,zi=null;function wb(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(gd=!0)}var Va=null;function Ab(){var e=Va;return Va=null,e}var bi=0;function Wl(e,t,n,i,a){return bi=0,eT(e.child,t,n,i,a)}function eT(e,t,n,i,a){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(i!==null){var o=sv(s);i.push(o),o.view&&(r=!0)}else r||sv(s).view&&(r=!0);gd=!0,FT(s,bi===0?t:t+"_"+bi,n),bi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||eT(e.child,t,n,i,a)&&(r=!0));e=e.sibling}return r}function Ka(e,t){for(;e!==null;)e.tag===5?kT(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ka(e.child,t)),e=e.sibling}function Gf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Gf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(st(544));var n=t.name;t=Nr(t.default,t.share),t!=="none"&&(Wl(e,n,t,null,!1)||Ka(e.child,!1))}e=e.sibling}}function Hg(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=Tr(i,n),r=Nr(i.default,n.paired?i.share:i.enter);r!=="none"?Wl(e,a,r,null,!1)?(Gf(e),n.paired||t||Ul(e,i.onEnter)):Ka(e.child,!1):Gf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hg(e,t),e=e.sibling;else Gf(e)}function Gg(e){if(zi!==null&&zi.size!==0){var t=zi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var r=Nr(n.default,n.share);if(r!=="none"&&(Wl(e,i,r,null,!1)?(r=e.stateNode,a.paired=r,r.paired=a,Ul(e,n.onShare)):Ka(e.child,!1)),t.delete(i),t.size===0)break}}}Gg(e)}e=e.sibling}}}function Vg(e){if(e.tag===30){var t=e.memoizedProps,n=Tr(t,e.stateNode),i=zi!==null?zi.get(n):void 0,a=Nr(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(Wl(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,zi.delete(n),Ul(e,t.onShare)):Ul(e,t.onExit):Ka(e.child,!1)),zi!==null&&Gg(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vg(e),e=e.sibling;else zi!==null&&Gg(e)}function nT(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Tr(t,e.stateNode);t=Nr(t.default,t.update),e.flags&=-5,t!=="none"&&Wl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&nT(e);e=e.sibling}}function Xg(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ka(e.child,!1))}Xg(e)}e=e.sibling}}function Vf(e){if(e.tag===30)e.stateNode.paired=null,Ka(e.child,!1),Xg(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vf(e),e=e.sibling;else Xg(e)}function iT(e){for(e=e.child;e!==null;)e.tag===30?Ka(e.child,!1):(e.subtreeFlags&33554432)!==0&&iT(e),e=e.sibling}function Qv(e,t,n,i,a,r,s){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(r!==null&&bi<r.length){var c=r[bi],u=sv(l);(c.view||u.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var h=u.rect;d=d.y!==h.y||d.x!==h.x||d.height!==h.height||d.width!==h.width}d&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&FT(l,bi===0?n:n+"_"+bi,a),o&&(e.flags&4)!==0||(Va===null&&(Va=[]),Va.push(l,bi===0?i:i+"_"+bi,t.memoizedProps)),bi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&s?e.flags|=t.flags&32:Qv(e,t.child,n,i,a,r,s)&&(o=!0));t=t.sibling}return o}function aT(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=Tr(n,i),r=Nr(n.default,n.update);if(t){i=i.clones;var s=i===null?null:i.map(VR)}else s=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;bi=0,a=Qv(i,o,a,a,r,s,!1),(e.flags&4)!==0&&a&&(t||Ul(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&aT(e,t);e=e.sibling}}var An=!1,Ee=!1,Fa=!1,Y0=!1,Cb=typeof WeakSet=="function"?WeakSet:Set,Cn=null,ka=!1,lu=!1,vd=!1,Wg=!1;function pR(e,t,n){if(e=e.containerInfo,iv=kl,e=VS(e),Mv(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var r=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{i.nodeType,s.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,d=0,h=e,f=null;e:for(;;){for(var _;h!==i||r!==0&&h.nodeType!==3||(l=o+r),h!==s||a!==0&&h.nodeType!==3||(c=o+a),h.nodeType===3&&(o+=h.nodeValue.length),(_=h.firstChild)!==null;)f=h,h=_;for(;;){if(h===e)break e;if(f===i&&++u===r&&(l=o),f===s&&++d===a&&(c=o),(_=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(av={focusedElem:e,selectionRange:i},kl=!1,n=(n&335544064)===n,Cn=t,t=n?9270:1024;Cn!==null;){if(e=Cn,n&&(i=e.deletions,i!==null))for(r=0;r<i.length;r++)n&&Vg(i[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&wb(e),Ef(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Vg(i),Ef(n);continue}else if(i!==null&&i.memoizedState!==null){n&&wb(e),Ef(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,Cn=i):(n&&nT(e),Ef(n))}}zi=null}function Ef(e){for(;Cn!==null;){var t=Cn,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var r=t.stateNode;try{var s=Mo(t.type,a);n=r.getSnapshotBeforeUpdate(s,i),r.__reactInternalSnapshotBeforeUpdate=n}catch(o){Ne(t,t.return,o)}}break;case 3:if((a&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)ov(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":ov(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Tr(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Nr(a.default,a.update),a!=="none"&&Wl(i,n,a,i.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(st(163))}if(i=t.sibling,i!==null){i.return=t.return,Cn=i;break}Cn=t.return}}function rT(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ha(e,n),i&4&&qu(5,n);break;case 1:if(Ha(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){Ne(n,n.return,s)}else{var a=Mo(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ne(n,n.return,s)}}i&64&&QM(n),i&512&&Ga(n,n.return);break;case 3:if(Ha(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{oM(e,t)}catch(s){Ne(n,n.return,s)}}break;case 27:t===null&&i&4&&tT(n);case 26:case 5:Ha(e,n),t===null&&i&4&&Fg(n),i&512&&Ga(n,n.return);break;case 12:Ha(e,n);break;case 31:Ha(e,n),i&4&&cT(e,n);break;case 13:Ha(e,n),i&4&&uT(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=wR.bind(null,n),rN(e,n))));break;case 22:if(i=n.memoizedState!==null||An,!i){var r=t!==null&&t.memoizedState!==null||Ee;t=An,a=Ee,An=i,(Ee=r)&&!a?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Ta(e,n,i)):Ha(e,n),An=t,Ee=a}break;case 30:Ha(e,n),i&512&&Ga(n,n.return);break;case 7:i&512&&Ga(n,n.return);default:Ha(e,n)}}function qg(e,t){for(e=e.child;e!==null;)sT(e,t),e=e.sibling}function sT(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,r=e.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;a.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(l){Ne(e,e.return,l)}Yg(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,be=!0}catch(l){Ne(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Xb(o,!0):Xb(e.stateNode,!1)}catch(l){Ne(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&qg(e,t);break;default:qg(e,t)}}function Yg(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:sT(n,i);break t;case 22:n.memoizedState===null&&Yg(n,i);break t;default:Yg(n,i)}}e=e.sibling}}function oT(e){var t=e.alternate;t!==null&&(e.alternate=null,oT(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ad(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Je=null,yi=!1;function Ma(e,t,n){for(n=n.child;n!==null;)lT(e,t,n),n=n.sibling}function lT(e,t,n){if(Hi&&typeof Hi.onCommitFiberUnmount=="function")try{Hi.onCommitFiberUnmount(Fu,n)}catch{}switch(n.tag){case 26:Ee||Pn(n,t),Ma(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ee&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ee||Pn(n,t),_u(n);var i=Je,a=yi;Ns(n.type)&&(Je=n.stateNode,yi=!1),Ma(e,t,n),JT(n.stateNode,n.type,n.memoizedProps),Je=i,yi=a;break;case 5:Ee||Pn(n,t),_u(n);case 6:if(n.tag===6&&_u(n),i=Je,a=yi,Je=null,Ma(e,t,n),Je=i,yi=a,Je!==null)if(yi)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(n.stateNode),be=!0}catch(r){Ne(n,t,r)}else try{Je.removeChild(n.stateNode),be=!0}catch(r){Ne(n,t,r)}break;case 18:Je!==null&&(yi?(e=Je,Vb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Hl(e)):Vb(Je,n.stateNode));break;case 4:i=Je,a=yi,Je=n.stateNode.containerInfo,yi=!0,Ma(e,t,n),Je=i,yi=a;break;case 0:case 11:case 14:case 15:As(2,n,t),Ee||As(4,n,t),Ma(e,t,n);break;case 1:Ee||(Pn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&jM(n,t,i)),Ma(e,t,n);break;case 21:Ma(e,t,n);break;case 22:Ee=(i=Ee)||n.memoizedState!==null,Ma(e,t,n),Ee=i;break;case 30:Pn(n,t),Ma(e,t,n);break;case 7:Ee||Pn(n,t),Ma(e,t,n);break;default:Ma(e,t,n)}}function cT(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hl(e)}catch(n){Ne(t,t.return,n)}}}function uT(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hl(e)}catch(n){Ne(t,t.return,n)}}function mR(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Cb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Cb),t;default:throw Error(st(435,e.tag))}}function wf(e,t){var n=mR(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=AR.bind(null,e,i);i.then(a,a)}})}function li(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var r=i[a],s=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ns(l.type)){Je=l.stateNode,yi=!1;break t}break;case 5:Je=l.stateNode,yi=!1;break t;case 3:case 4:Je=l.stateNode.containerInfo,yi=!0;break t}l=l.return}if(Je===null)throw Error(st(160));lT(s,o,r),Je=null,yi=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)hT(t,e,n),t=t.sibling}var Ea=null;function hT(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var r=0;r<i.length;r++){var s=i[r];s.ref.impl=s.nextImpl}li(t,e,n),ci(e),a&4&&(As(3,e,e.return),qu(3,e),As(5,e,e.return));break;case 1:li(t,e,n),ci(e),a&512&&(Ee||i===null||Pn(i,i.return)),a&64&&An&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=Ea,li(t,e,n),ci(e),a&512&&(Ee||i===null||Pn(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(An)e.stateNode=zT(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=r.ownerDocument||r;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Gu]||i[In]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),kn(i,t,n),i[In]=e,Rn(i),t=i;break t;case"link":if(r=jb("link","href",a).get(t+(n.href||""))){for(s=0;s<r.length;s++)if(i=r[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(s,1);break e}}i=a.createElement(t),kn(i,t,n),a.head.appendChild(i);break;case"meta":if(r=jb("meta","content",a).get(t+(n.content||""))){for(s=0;s<r.length;s++)if(i=r[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(s,1);break e}}i=a.createElement(t),kn(i,t,n),a.head.appendChild(i);break;default:throw Error(st(468,t))}i[In]=e,Rn(i),t=i}e.stateNode=t}else An||uv(r,e.type,e.stateNode);else e.stateNode=Qb(r,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||Ee||t.parentNode.removeChild(t)):a.count--,n===null?An||uv(r,e.type,e.stateNode):Qb(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&W0(e,e.memoizedProps,i.memoizedProps);break;case 27:li(t,e,n),ci(e),a&512&&(Ee||i===null||Pn(i,i.return)),i!==null&&a&4&&W0(e,e.memoizedProps,i.memoizedProps);break;case 5:if(r=Fa,Fa=!1,li(t,e,n),Fa=r,ci(e),a&512&&(Ee||i===null||Pn(i,i.return)),e.flags&32){t=e.stateNode;try{Dl(t,""),be=!0}catch(u){Ne(e,e.return,u)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,W0(e,t,i!==null?i.memoizedProps:t)),a&1024&&(Y0=!0);break;case 6:if(li(t,e,n),ci(e),a&4){if(e.stateNode===null)throw Error(st(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,be=!0}catch(u){Ne(e,e.return,u)}}break;case 3:if(be=!1,Yf=null,r=Ea,Ea=Uu(t.containerInfo),li(t,e,n),Ea=r,ci(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{Hl(t.containerInfo)}catch(u){Ne(e,e.return,u)}Y0&&(Y0=!1,fT(e)),be=!1;break;case 4:a=Fa,Fa=An,i=U1(),r=Ea,Ea=Uu(e.stateNode.containerInfo),li(t,e,n),ci(e),Ea=r,be&&lu&&(vd=!0),be=i,Fa=a;break;case 12:li(t,e,n),ci(e);break;case 31:li(t,e,n),ci(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wf(e,t)));break;case 13:li(t,e,n),ci(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(kd=ki()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wf(e,t)));break;case 22:r=e.memoizedState!==null,s=i!==null&&i.memoizedState!==null;var o=An,l=Ee,c=Fa;An=o||r,Fa=c||r,Ee=l||s,li(t,e,n),Ee=l,Fa=c,An=o,ci(e),a&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||i===null||s||An||Ee||(t=s||Ee,n=An,i=Ee,An=r||An,Ee=t,as(e,2),An=n,Ee=i),!r&&Fa||qg(e,r)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,wf(e,n))));break;case 19:li(t,e,n),ci(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,wf(e,t)));break;case 30:a&512&&(Ee||i===null||Pn(i,i.return)),a=U1(),r=lu,s=(n&335544064)===n,o=e.memoizedProps,lu=s&&Nr(o.default,o.update)!=="none",li(t,e,n),ci(e),s&&i!==null&&be&&(e.flags|=4),lu=r,be=a;break;case 21:break;case 7:a&512&&(Ee||i===null||Pn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:li(t,e,n),ci(e)}}function ci(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if($M(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(Kv(a)){var r=a.stateNode;i===null?i=[r]:i.push(r)}if(Jv(a))break;a=a.return}var s=i;if(n==null)throw Error(st(160));switch(n.tag){case 27:var o=n.stateNode,l=q0(e);md(e,l,o,s);break;case 5:var c=n.stateNode;n.flags&32&&(Dl(c,""),n.flags&=-33);var u=q0(e);md(e,u,c,s);break;case 3:case 4:var d=n.stateNode.containerInfo,h=q0(e);kg(e,h,d,s);break;default:throw Error(st(161))}}catch(f){Ne(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fT(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;fT(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,kl=!0,t.reset(),kl=!1),e=e.sibling}}function il(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)dT(t,e),t=t.sibling;else aT(t,!1)}function dT(e,t){var n=e.alternate;if(n===null)Hg(e,!1);else switch(e.tag){case 3:if(Wg=ka=!1,Ab(),il(t,e),!ka&&!vd){if(e=Va,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];kT(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wg=!0}Va=null;break;case 5:il(t,e);break;case 4:i=ka,ka=!1,il(t,e),ka&&(vd=!0),ka=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Hg(e,!1):il(t,e));break;case 30:i=ka,a=Ab(),ka=!1,il(t,e),ka&&(e.flags|=4);var r=e.memoizedProps,s=e.stateNode;t=Tr(r,s),s=Tr(n.memoizedProps,s);var o=Nr(r.default,r.update);o==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,bi=0,t=Qv(e,n,t,s,o,r,!0),bi!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ul(e,e.memoizedProps.onUpdate),Va=a):a!==null&&(a.push.apply(a,Va),Va=a),ka=(e.flags&32)!==0?!0:i;break;default:il(t,e)}}function Ha(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rT(e,t.alternate,t),t=t.sibling}function as(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:As(4,n,n.return),as(n,i);break;case 1:Pn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&jM(n,n.return,a),as(n,i);break;case 27:(i&2)!==0&&JT(n.stateNode,n.type,n.memoizedProps);case 5:Pn(n,n.return),n.tag!==5&&n.tag!==27||_u(n),as(n,i);break;case 6:_u(n);break;case 26:Pn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Ee||a.parentNode.removeChild(a),as(n,i);break;case 22:n.memoizedState===null&&as(n,i);break;case 30:Pn(n,n.return),as(n,i);break;case 7:Pn(n,n.return);default:as(n,i)}e=e.sibling}}function Ta(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,r=t,s=r.flags,o=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:Ta(a,r,n),qu(4,r);break;case 1:if(Ta(a,r,n),i=r,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){Ne(i,i.return,u)}if(i=r,a=i.updateQueue,a!==null){var l=i.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)sM(c[a],l)}catch(u){Ne(i,i.return,u)}}o&&s&64&&QM(r),Ga(r,r.return);break;case 27:(n&2)!==0&&tT(r);case 5:r.tag!==5&&r.tag!==27||Eb(r),Ta(a,r,n),o&&i===null&&s&4&&Fg(r),Ga(r,r.return);break;case 6:Eb(r);break;case 26:l=r.stateNode,r.memoizedState!==null||l===null||An||uv(Uu(l.ownerDocument),r.type,l),Ta(a,r,n),o&&i===null&&s&4&&Fg(r),Ga(r,r.return);break;case 12:Ta(a,r,n);break;case 31:Ta(a,r,n),o&&s&4&&cT(a,r);break;case 13:Ta(a,r,n),o&&s&4&&uT(a,r);break;case 22:r.memoizedState===null&&Ta(a,r,n),Ga(r,r.return);break;case 30:Ta(a,r,n),Ga(r,r.return);break;case 7:Ga(r,r.return);default:Ta(a,r,n)}t=t.sibling}}function jv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Xu(n))}function $v(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xu(e))}function ia(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)pT(e,t,n,i),t=t.sibling;else a&&iT(t)}function pT(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Vf(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:ia(e,t,n,i),r&2048&&qu(9,t);break;case 1:ia(e,t,n,i);break;case 3:ia(e,t,n,i),a&&Wg&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Xu(r)));break;case 12:if(r&2048){ia(e,t,n,i),r=t.stateNode;try{var s=t.memoizedProps,o=s.id,l=s.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(c){Ne(t,t.return,c)}}else ia(e,t,n,i);break;case 31:ia(e,t,n,i);break;case 13:ia(e,t,n,i);break;case 23:break;case 22:s=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&Vf(o),s._visibility&2?ia(e,t,n,i):yu(e,t)):(a&&o!==null&&o.memoizedState!==null&&Vf(t),s._visibility&2?ia(e,t,n,i):(s._visibility|=2,rl(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),r&2048&&jv(o,t);break;case 24:ia(e,t,n,i),r&2048&&$v(t.alternate,t);break;case 30:a&&(r=t.alternate,r!==null&&(Ka(r.child,!0),Ka(t.child,!0))),ia(e,t,n,i);break;default:ia(e,t,n,i)}}function rl(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,s=t,o=n,l=i,c=s.flags;switch(s.tag){case 0:case 11:case 15:rl(r,s,o,l,a),qu(8,s);break;case 23:break;case 22:var u=s.stateNode;s.memoizedState!==null?u._visibility&2?rl(r,s,o,l,a):yu(r,s):(u._visibility|=2,rl(r,s,o,l,a)),a&&c&2048&&jv(s.alternate,s);break;case 24:rl(r,s,o,l,a),a&&c&2048&&$v(s.alternate,s);break;default:rl(r,s,o,l,a)}t=t.sibling}}function yu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:yu(n,i),a&2048&&jv(i.alternate,i);break;case 24:yu(n,i),a&2048&&$v(i.alternate,i);break;default:yu(n,i)}t=t.sibling}}var lo=8192;function ro(e,t,n){if(e.subtreeFlags&lo)for(e=e.child;e!==null;)mT(e,t,n),e=e.sibling}function mT(e,t,n){switch(e.tag){case 26:ro(e,t,n),e.flags&lo&&(e.memoizedState!==null?yN(n,Ea,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&tS(n,e)));break;case 5:ro(e,t,n),e.flags&lo&&(e=e.stateNode,(t&335544128)===t&&tS(n,e));break;case 3:case 4:var i=Ea;Ea=Uu(e.stateNode.containerInfo),ro(e,t,n),Ea=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=lo,lo=16777216,ro(e,t,n),lo=i):ro(e,t,n));break;case 30:if((e.flags&lo)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,zi===null&&(zi=new Map),zi.set(i,a)}ro(e,t,n);break;default:ro(e,t,n)}}function gT(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function eu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Cn=i,_T(i,e)}gT(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vT(e),e=e.sibling}function vT(e){switch(e.tag){case 0:case 11:case 15:eu(e),e.flags&2048&&As(9,e,e.return);break;case 3:eu(e);break;case 12:eu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xf(e)):eu(e);break;default:eu(e)}}function Xf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Cn=i,_T(i,e)}gT(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:As(8,t,t.return),Xf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xf(t));break;default:Xf(t)}e=e.sibling}}function _T(e,t){for(;Cn!==null;){var n=Cn;switch(n.tag){case 0:case 11:case 15:As(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Xu(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Cn=i;else t:for(n=e;Cn!==null;){i=Cn;var a=i.sibling,r=i.return;if(oT(i),i===n){Cn=null;break t}if(a!==null){a.return=r,Cn=a;break t}Cn=r}}}var gR={getCacheForType:function(e){var t=Bn(vn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Bn(vn).controller.signal}},vR=typeof WeakMap=="function"?WeakMap:Map,Me=0,Be=null,ce=null,fe=0,Ce=0,Pi=null,hs=!1,ql=!1,t_=!1,Cr=0,on=0,Cs=0,go=0,_d=0,Fi=0,Ol=0,xu=null,xi=null,Zg=!1,kd=0,yT=0,yd=1/0,xd=null,xs=null,en=0,Aa=null,To=null,Ja=0,Jg=0,Kg=null,xT=null,wl=null,Al=null,Cl=null,bu=0,Wf=null;function Vi(){return(Me&2)!==0&&fe!==0?fe&-fe:Wt.T!==null?n_():TS()}function bT(){if(Fi===0)if((fe&536870912)===0||se){var e=df;df<<=1,(df&3932160)===0&&(df=262144),Fi=e}else Fi=536870912;return e=Hn.current,e!==null&&(e.flags|=32),Fi}function Ul(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=GT(Tr(e.memoizedProps,n))),Al===null&&(Al=[]),Al.push(t.bind(null,i))}}function Mi(e,t,n){(e===Be&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)&&(Pl(e,0),fs(e,fe,Fi,!1)),Hu(e,n),((Me&2)===0||e!==Be)&&(e===Be&&((Me&2)===0&&(go|=n),on===4&&fs(e,fe,Fi,!1)),ja(e))}function ST(e,t,n){if((Me&6)!==0)throw Error(st(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ku(e,t),a=i?xR(e,t):Z0(e,t,!0),r=i;do{if(a===0){ql&&!i&&fs(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!_R(n)){a=Z0(e,t,!1),r=!1;continue}if(a===2){if(r=t,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;t:{var o=e;a=xu;var l=o.current.memoizedState.isDehydrated;if(l&&(Pl(o,s).flags|=256),s=Z0(o,s,!1),s!==2&&s!==6){if(t_&&!l){o.errorRecoveryDisabledLanes|=r,go|=r,a=4;break t}r=xi,xi=a,r!==null&&(xi===null?xi=r:xi.push.apply(xi,r))}a=s}if(r=!1,a!==2)continue}}if(a===1){Pl(e,0),fs(e,t,0,!0);break}t:{switch(i=e,r=a,r){case 0:case 1:throw Error(st(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fs(i,t,Fi,!hs);break t;case 2:xi=null;break;case 3:case 5:break;default:throw Error(st(329))}if((t&62914560)===t&&(a=kd+300-ki(),10<a)){if(fs(i,t,Fi,!hs),wd(i,0,!0)!==0)break t;Ja=t,i.timeoutHandle=a_(Rb.bind(null,i,n,xi,xd,Zg,t,Fi,go,Ol,hs,r,"Throttled",-0,0),a);break t}Rb(i,n,xi,xd,Zg,t,Fi,go,Ol,hs,r,null,-0,0)}}break}while(!0);ja(e)}function Rb(e,t,n,i,a,r,s,o,l,c,u,d,h,f){e.timeoutHandle=-1;var _=t.subtreeFlags,v=(r&335544064)===r;if(d=null,(v||_&8192||(_&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wa},zi=null,mT(t,r,d),v&&(_=d,v=e.containerInfo,v=(v.nodeType===9?v:v.ownerDocument).__reactViewTransition,v!=null&&(_.count++,_.waitingForViewTransition=!0,_=Pu.bind(_),v.finished.then(_,_))),_=(r&62914560)===r?kd-ki():(r&4194048)===r?yT-ki():0,_=xN(d,_),_!==null)){Ja=r,e.cancelPendingCommit=_(Db.bind(null,e,t,r,n,i,a,s,o,l,c,u,d,null,h,f)),fs(e,r,s,!c);return}Db(e,t,r,n,i,a,s,o,l,c,u,d)}function _R(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],r=a.getSnapshot;a=a.value;try{if(!Xi(r(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fs(e,t,n,i){t=yS(e,t),t&=~_d,t&=~go,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var r=31-Gi(a),s=1<<r;i[r]=-1,a&=~s}n!==0&&bS(e,n,t)}function Hd(){return(Me&6)===0?(Yu(0,!1),!1):!0}function e_(){if(ce!==null){if(Ce===0)var e=ce.return;else e=ce,xr=Ro=null,zv(e),Ml=null,Cu=0,e=ce;for(;e!==null;)KM(e.alternate,e),e=e.return;ce=null}}function Pl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,kR(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ja=0,e_(),Be=e,ce=n=br(e.current,null),fe=t,Ce=0,Pi=null,hs=!1,ql=ku(e,t),t_=!1,Ol=Fi=_d=go=Cs=on=0,xi=xu=null,Zg=!1,Cr=yS(e,t),Dd(),n}function MT(e,t){ee=null,Wt.H=fd,t===Xl||t===Ud?(t=nb(),Ce=3):t===Nv?(t=nb(),Ce=4):Ce=t===qv?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Pi=t,ce===null&&(on=1,dd(e,la(t,e.current)))}function TT(){var e=Hn.current;return e===null?!0:(fe&4194048)===fe?Kn===null:(fe&62914560)===fe||(fe&536870912)!==0?e===Kn:!1}function ET(){var e=Wt.H;return Wt.H=fd,e===null?fd:e}function wT(){var e=Wt.A;return Wt.A=gR,e}function bd(){on=4,hs||(fe&4194048)!==fe&&Hn.current!==null||(ql=!0),(Cs&134217727)===0&&(go&134217727)===0||Be===null||fs(Be,fe,Fi,!1)}function Z0(e,t,n){var i=Me;Me|=2;var a=ET(),r=wT();(Be!==e||fe!==t)&&(xd=null,Pl(e,t)),t=!1;var s=on;t:do try{if(Ce!==0&&ce!==null){var o=ce,l=Pi;switch(Ce){case 8:e_(),s=6;break t;case 3:case 2:case 9:case 6:Hn.current===null&&(t=!0);var c=Ce;if(Ce=0,Pi=null,_l(e,o,l,c),n&&ql){s=0;break t}break;default:c=Ce,Ce=0,Pi=null,_l(e,o,l,c)}}yR(),s=on;break}catch(u){MT(e,u)}while(!0);return t&&e.shellSuspendCounter++,xr=Ro=null,Me=i,Wt.H=a,Wt.A=r,ce===null&&(Be=null,fe=0,Dd()),s}function yR(){for(;ce!==null;)AT(ce)}function xR(e,t){var n=Me;Me|=2;var i=ET(),a=wT();Be!==e||fe!==t?(xd=null,yd=ki()+500,Pl(e,t)):ql=ku(e,t);t:do try{if(Ce!==0&&ce!==null){t=ce;var r=Pi;e:switch(Ce){case 1:Ce=0,Pi=null,_l(e,t,r,1);break;case 2:case 9:if(eb(r)){Ce=0,Pi=null,Nb(t);break}t=function(){Ce!==2&&Ce!==9||Be!==e||(Ce=7),ja(e)},r.then(t,t);break t;case 3:Ce=7;break t;case 4:Ce=5;break t;case 7:eb(r)?(Ce=0,Pi=null,Nb(t)):(Ce=0,Pi=null,_l(e,t,r,7));break;case 5:var s=null;switch(ce.tag){case 26:s=ce.memoizedState;case 5:case 27:var o=ce;if(s?jT(s):o.stateNode.complete){Ce=0,Pi=null;var l=o.sibling;if(l!==null)ce=l;else{var c=o.return;c!==null?(ce=c,Gd(c)):ce=null}break e}}Ce=0,Pi=null,_l(e,t,r,5);break;case 6:Ce=0,Pi=null,_l(e,t,r,6);break;case 8:e_(),on=6;break t;default:throw Error(st(462))}}bR();break}catch(u){MT(e,u)}while(!0);return xr=Ro=null,Wt.H=i,Wt.A=a,Me=n,ce!==null?0:(Be=null,fe=0,Dd(),on)}function bR(){for(;ce!==null&&!z3();)AT(ce)}function AT(e){var t=JM(e.alternate,e,Cr);e.memoizedProps=e.pendingProps,t===null?Gd(e):ce=t}function Nb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_b(n,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=_b(n,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:zv(t);var i=t;i===Nn&&(se?(rd(i),i.tag===5&&i.stateNode!=null&&(Ve=i.stateNode)):(rd(i),se=!0));default:KM(n,t),t=ce=QS(t,Cr),t=JM(n,t,Cr)}e.memoizedProps=e.pendingProps,t===null?Gd(e):ce=t}function _l(e,t,n,i){xr=Ro=null,zv(t),Ml=null,Cu=0;var a=t.return;try{if(lR(e,a,t,n,fe)){on=1,dd(e,la(n,e.current)),ce=null;return}}catch(r){if(a!==null)throw ce=a,r;on=1,dd(e,la(n,e.current)),ce=null;return}t.flags&32768?(se||i===1?e=!0:ql||(fe&536870912)!==0?e=!1:(hs=e=!0,(i===2||i===9||i===3||i===6)&&(i=Hn.current,i!==null&&i.tag===13&&(i.flags|=16384))),CT(t,e)):Gd(t)}function Gd(e){var t=e;do{if((t.flags&32768)!==0){CT(t,hs);return}e=t.return;var n=fR(t.alternate,t,Cr);if(n!==null){ce=n;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);on===0&&(on=5)}function CT(e,t){do{var n=dR(e.alternate,e);if(n!==null){n.flags&=32767,ce=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ce=e;return}ce=e=n}while(e!==null);on=6,ce=null}function Db(e,t,n,i,a,r,s,o,l,c,u,d){e.cancelPendingCommit=null;do Vd();while(en!==0);if((Me&6)!==0)throw Error(st(327));if(t!==null){if(t===e.current)throw Error(st(177));e===Be&&(ce=Be=null,fe=0),To=t,Aa=e,Ja=n,Kg=a,xT=i,SR(e,t,n,s,o,l,d)}}function SR(e,t,n,i,a,r,s){var o=t.lanes|t.childLanes;if(Jg=o,o|=Tv,Z3(e,n,o,i,a,r),Al=null,(n&335544064)===n?(Cl=KC(e),i=10262):(Cl=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,CR(td,function(){return tv(),null})):(e.callbackNode=null,e.callbackPriority=0),gd=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Wt.T,Wt.T=null,a=Te.p,Te.p=2,r=Me,Me|=4;try{pR(e,t,n)}finally{Me=r,Te.p=a,Wt.T=i}}en=1,gd?wl=qR(s,e.containerInfo,Cl,Qg,jg,TR,$g,tv,MR,null,null):(Qg(),jg(),$g())}function MR(e){if(en!==0){var t=Aa.onRecoverableError;t(e,{componentStack:null})}}function TR(){en===3&&(en=0,dT(To,Aa),en=4)}function Qg(){if(en===1){en=0;var e=Aa,t=To,n=Ja,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Wt.T,Wt.T=null;var a=Te.p;Te.p=2;var r=Me;Me|=4;try{lu=vd=!1,hT(t,e,n),n=av;var s=VS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(s!==o&&o&&o.ownerDocument&&GS(o.ownerDocument.documentElement,o)){if(l!==null&&Mv(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var f=h.getSelection(),_=o.textContent.length,v=Math.min(l.start,_),g=l.end===void 0?v:Math.min(l.end,_);!f.extend&&v>g&&(s=g,g=v,v=s);var p=Y1(o,v),m=Y1(o,g);if(p&&m&&(f.rangeCount!==1||f.anchorNode!==p.node||f.anchorOffset!==p.offset||f.focusNode!==m.node||f.focusOffset!==m.offset)){var b=d.createRange();b.setStart(p.node,p.offset),f.removeAllRanges(),v>g?(f.addRange(b),f.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),f.addRange(b))}}}}for(d=[],f=o;f=f.parentNode;)f.nodeType===1&&d.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}kl=!!iv,av=iv=null}finally{Me=r,Te.p=a,Wt.T=i}}e.current=t,en=2}}function jg(){if(en===2){en=0;var e=Aa,t=To,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Wt.T,Wt.T=null;var i=Te.p;Te.p=2;var a=Me;Me|=4;try{rT(e,t.alternate,t)}finally{Me=a,Te.p=i,Wt.T=n}}en=3}}function $g(){if(en===4||en===3){en=0;var e=wl;wl=null,F3();var t=Aa,n=To,i=Ja,a=xT,r=(i&335544064)===i?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?en=5:(en=0,To=Aa=null,RT(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(xs=null),vv(i),n=n.stateNode,Hi&&typeof Hi.onCommitFiberRoot=="function")try{Hi.onCommitFiberRoot(Fu,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Wt.T,r=Te.p,Te.p=2,Wt.T=null;try{for(var s=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];s(l.value,{componentStack:l.stack})}}finally{Wt.T=n,Te.p=r}}if(a=Al,s=Cl,Cl=null,a!==null&&(Al=null,s===null&&(s=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(s),n!==void 0&&e.finished.finally(n);(Ja&3)!==0&&Vd(),ja(t),r=t.pendingLanes,(i&261930)!==0&&(r&42)!==0?t===Wf?bu++:(bu=0,Wf=t):(bu=0,Wf=null),Yu(0,!1)}}function RT(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Xu(t)))}function Vd(){return wl!==null&&(wl.skipTransition(),wl=null),Qg(),jg(),$g(),tv()}function tv(){if(en!==5)return!1;var e=Aa,t=Jg;Jg=0;var n=vv(Ja),i=Wt.T,a=Te.p;try{Te.p=32>n?32:n,Wt.T=null,n=Kg,Kg=null;var r=Aa,s=Ja;if(en=0,To=Aa=null,Ja=0,(Me&6)!==0)throw Error(st(331));var o=Me;if(Me|=4,vT(r.current),pT(r,r.current,s,n),Me=o,Yu(0,!1),Hi&&typeof Hi.onPostCommitFiberRoot=="function")try{Hi.onPostCommitFiberRoot(Fu,r)}catch{}return!0}finally{Te.p=a,Wt.T=i,RT(e,t)}}function Lb(e,t,n){t=la(n,t),t=Og(e.stateNode,t,2),e=vs(e,t,2),e!==null&&(Hu(e,2),ja(e))}function Ne(e,t,n){if(e.tag===3)Lb(e,e,n);else for(;t!==null;){if(t.tag===3){Lb(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(xs===null||!xs.has(i))){e=la(n,e),n=XM(2),i=vs(t,n,2),i!==null&&(WM(n,i,t,e),Hu(i,2),ja(i));break}}t=t.return}}function J0(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new vR;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(t_=!0,a.add(n),e=ER.bind(null,e,t,n),t.then(e,e))}function ER(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Be===e&&(fe&n)===n&&((on===4||on===3&&(fe&62914560)===fe&&300>ki()-kd)&&(Me&2)===0?Pl(e,0):_d|=n,Ol===fe&&(Ol=0)),ja(e)}function NT(e,t){t===0&&(t=xS()),e=Co(e,t),e!==null&&(Hu(e,t),ja(e))}function wR(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),NT(e,n)}function AR(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(st(314))}i!==null&&i.delete(t),NT(e,n)}function CR(e,t){return mv(e,t)}var Il=null,sl=null,ev=!1,Sd=!1,K0=!1,ds=0;function ja(e){e!==sl&&e.next===null&&(sl===null?Il=sl=e:sl=sl.next=e),Sd=!0,ev||(ev=!0,NR())}function Yu(e,t){if(!K0&&Sd){K0=!0;do for(var n=!1,i=Il;i!==null;){if(!t)if(e!==0){var a=i.pendingLanes;if(a===0)var r=0;else{var s=i.suspendedLanes,o=i.pingedLanes;r=(1<<31-Gi(42|e)+1)-1,r&=a&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Ob(i,r))}else r=fe,r=wd(i,i===Be?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||ku(i,r)||(n=!0,Ob(i,r));i=i.next}while(n);K0=!1}}function RR(){DT()}function DT(){Sd=ev=!1;var e=0;ds!==0&&FR()&&(e=ds);for(var t=ki(),n=null,i=Il;i!==null;){var a=i.next,r=LT(i,t);r===0?(i.next=null,n===null?Il=a:n.next=a,a===null&&(sl=n)):(n=i,(e!==0||(r&3)!==0)&&(Sd=!0)),i=a}en!==0&&en!==5||Yu(e,!1),ds!==0&&(ds=0)}function LT(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-Gi(r),o=1<<s,l=a[s];l===-1?((o&n)===0||(o&i)!==0)&&(a[s]=Y3(o,t)):l<=t&&(e.expiredLanes|=o),r&=~o}if(t=Be,n=fe,n=wd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&C0(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ku(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&C0(i),vv(n)){case 2:case 8:n=vS;break;case 32:n=td;break;case 268435456:n=_S;break;default:n=td}return i=OT.bind(null,e),n=mv(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&C0(i),e.callbackPriority=2,e.callbackNode=null,2}function OT(e,t){if(en!==0&&en!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Vd()&&e.callbackNode!==n)return null;var i=fe;return i=wd(e,e===Be?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(ST(e,i,t),LT(e,ki()),e.callbackNode!=null&&e.callbackNode===n?OT.bind(null,e):null)}function Ob(e,t){if(Vd())return null;ST(e,t,!0)}function NR(){HR(function(){(Me&6)!==0?mv(gS,RR):DT()})}function n_(){if(ds===0){var e=xo;e===0&&(e=ff,ff<<=1,(ff&261888)===0&&(ff=256)),ds=e}return ds}function Ub(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Of(e)}function DR(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var r=Ub((a[Ei]||null).action),s=i.submitter;s&&(t=(t=s[Ei]||null)?Ub(t.formAction):s.getAttribute("formAction"),t!==null&&(r=t,s=null));var o=new Cd("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ds!==0){var l=new FormData(a,s);Dg(n,{pending:!0,data:l,method:a.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=new FormData(a,s),Dg(n,{pending:!0,data:l,method:a.method,action:r},r,l))},currentTarget:a}]})}}for(Af=0;Af<xg.length;Af++)Cf=xg[Af],Pb=Cf.toLowerCase(),Ib=Cf[0].toUpperCase()+Cf.slice(1),Ca(Pb,"on"+Ib);var Cf,Pb,Ib,Af;Ca(WS,"onAnimationEnd");Ca(qS,"onAnimationIteration");Ca(YS,"onAnimationStart");Ca("dblclick","onDoubleClick");Ca("focusin","onFocus");Ca("focusout","onBlur");Ca(GC,"onTransitionRun");Ca(VC,"onTransitionStart");Ca(XC,"onTransitionCancel");Ca(ZS,"onTransitionEnd");Nl("onMouseEnter",["mouseout","mouseover"]);Nl("onMouseLeave",["mouseout","mouseover"]);Nl("onPointerEnter",["pointerout","pointerover"]);Nl("onPointerLeave",["pointerout","pointerover"]);wo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wo("onBeforeInput",["compositionend","keypress","textInput","paste"]);wo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Du="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LR=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Du));function UT(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var r=void 0;if(t)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==r&&a.isPropagationStopped())break t;r=o,a.currentTarget=c;try{r(a)}catch(u){nd(u)}a.currentTarget=null,r=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,c=o.currentTarget,o=o.listener,l!==r&&a.isPropagationStopped())break t;r=o,a.currentTarget=c;try{r(a)}catch(u){nd(u)}a.currentTarget=null,r=l}}}}function le(e,t){var n=t[N1];n===void 0&&(n=t[N1]=new Set);var i=e+"__bubble";n.has(i)||(PT(t,e,2,!1),n.add(i))}function Q0(e,t,n){var i=0;t&&(i|=4),PT(n,e,i,t)}var Rf="_reactListening"+Math.random().toString(36).slice(2);function i_(e){if(!e[Rf]){e[Rf]=!0,wS.forEach(function(n){n!=="selectionchange"&&(LR.has(n)||Q0(n,!1,e),Q0(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Rf]||(t[Rf]=!0,Q0("selectionchange",!1,t))}}function PT(e,t,n,i){switch(rE(t)){case 2:var a=TN;break;case 8:a=EN;break;default:a=u_}n=a.bind(null,t,n,e),a=void 0,!gg||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function j0(e,t,n,i,a){var r=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;o!==null;){if(s=co(o),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){i=r=s;continue t}o=o.parentNode}}i=i.return}US(function(){var c=r,u=yv(n),d=[];t:{var h=JS.get(e);if(h!==void 0){var f=Cd,_=e;switch(e){case"keypress":if(Pf(n)===0)break t;case"keydown":case"keyup":f=_C;break;case"focusin":_="focus",f=U0;break;case"focusout":_="blur",f=U0;break;case"beforeblur":case"afterblur":f=U0;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=z1;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=sC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=MC;break;case WS:case qS:case YS:f=cC;break;case ZS:f=EC;break;case"scroll":case"scrollend":f=aC;break;case"wheel":f=AC;break;case"copy":case"cut":case"paste":f=hC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=k1;break;case"submit":f=bC;break;case"toggle":case"beforetoggle":f=RC}var v=(t&4)!==0,g=!v&&(e==="scroll"||e==="scrollend"),p=v?h!==null?h+"Capture":null:h;v=[];for(var m=c,b;m!==null;){var x=m;if(b=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||b===null||p===null||(x=Mu(m,p),x!=null&&v.push(Lu(m,x,b))),g)break;m=m.return}0<v.length&&(h=new f(h,_,null,n,u),d.push({event:h,listeners:v}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&n!==mg&&(_=n.relatedTarget||n.fromElement)&&(co(_)||_[Gl]))break t;(h||f)&&(_=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(f=n.relatedTarget||n.toElement,h=c,f=f?co(f):null,f!==null&&(g=zu(f),v=f.tag,f!==g||v!==5&&v!==27&&v!==6)&&(f=null)):(h=null,f=c),h!==f&&(v=z1,x="onMouseLeave",p="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(v=k1,x="onPointerLeave",p="onPointerEnter",m="pointer"),g=h==null?_:su(h),b=f==null?_:su(f),_=new v(x,m+"leave",h,n,u),_.target=g,_.relatedTarget=b,x=null,co(u)===c&&(v=new v(p,m+"enter",f,n,u),v.target=b,v.relatedTarget=g,x=v),g=x,v=h&&f?ig(h,f,OR):null,h!==null&&Bb(d,_,h,v,!1),f!==null&&g!==null&&Bb(d,g,f,v,!0)))}t:{if(h=c?su(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var M=X1;else if(V1(h))if(kS)M=FC;else{M=BC;var S=IC}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&_v(c.elementType)&&(M=X1):M=zC;if(M&&(M=M(e,c))){FS(d,M,n,u);break t}S&&S(e,h,c)}switch(S=c?su(c):window,e){case"focusin":(V1(S)||S.contentEditable==="true")&&(fl=S,_g=c,hu=null);break;case"focusout":hu=_g=fl=null;break;case"mousedown":yg=!0;break;case"contextmenu":case"mouseup":case"dragend":yg=!1,Z1(d,n,u);break;case"selectionchange":if(HC)break;case"keydown":case"keyup":Z1(d,n,u)}var y;if(Sv)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else hl?BS(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(IS&&n.locale!=="ko"&&(hl||T!=="onCompositionStart"?T==="onCompositionEnd"&&hl&&(y=PS()):(cs=u,xv="value"in cs?cs.value:cs.textContent,hl=!0)),S=Md(c,T),0<S.length&&(T=new F1(T,e,null,n,u),d.push({event:T,listeners:S}),y?T.data=y:(y=zS(n),y!==null&&(T.data=y)))),(y=DC?LC(e,n):OC(e,n))&&(T=Md(c,"onBeforeInput"),0<T.length&&(S=new F1("onBeforeInput","beforeinput",null,n,u),d.push({event:S,listeners:T}),S.data=y)),DR(d,e,c,n,u)}UT(d,t)})}function Lu(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Md(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,r=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||r===null||(a=Mu(e,n),a!=null&&i.unshift(Lu(e,a,r)),a=Mu(e,t),a!=null&&i.push(Lu(e,a,r))),e.tag===3)return i;e=e.return}return[]}function OR(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bb(e,t,n,i,a){for(var r=t._reactName,s=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=Mu(n,r),c!=null&&s.unshift(Lu(n,c,l))):a||(c=Mu(n,r),c!=null&&s.push(Lu(n,c,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var UR=/\r\n?/g,PR=/\u0000|\uFFFD/g;function zb(e){return(typeof e=="string"?e:""+e).replace(UR,`
`).replace(PR,"")}function IT(e,t){return t=zb(t),zb(e)===t}function Re(e,t,n,i,a,r){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Dl(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Dl(e,""+i);else return;break;case"className":mf(e,"class",i);break;case"tabIndex":mf(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":mf(e,n,i);break;case"style":OS(e,i,r);return;case"data":if(t!=="object"){mf(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Of(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Re(e,t,"name",a.name,a,null),Re(e,t,"formEncType",a.formEncType,a,null),Re(e,t,"formMethod",a.formMethod,a,null),Re(e,t,"formTarget",a.formTarget,a,null)):(Re(e,t,"encType",a.encType,a,null),Re(e,t,"method",a.method,a,null),Re(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Of(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Wa);return;case"onScroll":i!=null&&le("scroll",e);return;case"onScrollEnd":i!=null&&le("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(st(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Of(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":le("beforetoggle",e),le("toggle",e),Lf(e,"popover",i);break;case"xlinkActuate":vr(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":vr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":vr(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":vr(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":vr(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":vr(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":vr(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":vr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":vr(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Lf(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=nC.get(n)||n,Lf(e,n,i);else return}be=!0}function nv(e,t,n,i,a,r){switch(n){case"style":OS(e,i,r);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(st(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Dl(e,i);else if(typeof i=="number"||typeof i=="bigint")Dl(e,""+i);else return;break;case"onScroll":i!=null&&le("scroll",e);return;case"onScrollEnd":i!=null&&le("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Wa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!AS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),r=n.slice(2,a?n.length-7:void 0),t=e[Ei]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,i,a);break t}be=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Lf(e,n,i)}return}be=!0}function kn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":le("error",e),le("load",e);var i=!1,a=!1,r;for(r in n)if(n.hasOwnProperty(r)){var s=n[r];if(s!=null)switch(r){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(st(137,t));default:Re(e,t,r,s,n,null)}}a&&Re(e,t,"srcSet",n.srcSet,n,null),i&&Re(e,t,"src",n.src,n,null);return;case"input":le("invalid",e);var o=r=s=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":a=u;break;case"type":s=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":r=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(st(137,t));break;default:Re(e,t,i,u,n,null)}}NS(e,r,o,l,c,s,a,!1);return;case"select":le("invalid",e),i=s=r=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":i=o;default:Re(e,t,a,o,n,null)}t=r,n=s,e.multiple=!!i,t!=null?xl(e,!!i,t,!1):n!=null&&xl(e,!!i,n,!0);return;case"textarea":le("invalid",e),r=a=i=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":i=o;break;case"defaultValue":a=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(st(91));break;default:Re(e,t,s,o,n,null)}LS(e,i,a,r);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Re(e,t,l,i,n,null));return;case"dialog":le("beforetoggle",e),le("toggle",e),le("cancel",e),le("close",e);break;case"iframe":case"object":le("load",e);break;case"video":case"audio":for(i=0;i<Du.length;i++)le(Du[i],e);break;case"image":le("error",e),le("load",e);break;case"details":le("toggle",e);break;case"embed":case"source":case"link":le("error",e),le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(st(137,t));default:Re(e,t,c,i,n,null)}return;default:if(_v(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&nv(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Re(e,t,o,i,n,null))}var IR={};function BR(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,r=null,s=null,o=null,l=null,c=null,u=null;for(f in n){var d=n[f];if(n.hasOwnProperty(f)&&d!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(f)||Re(e,t,f,null,i,d)}}for(var h in i){var f=i[h];if(d=n[h],i.hasOwnProperty(h)&&(f!=null||d!=null))switch(h){case"type":f!==d&&(be=!0),r=f;break;case"name":f!==d&&(be=!0),a=f;break;case"checked":f!==d&&(be=!0),c=f;break;case"defaultChecked":f!==d&&(be=!0),u=f;break;case"value":f!==d&&(be=!0),s=f;break;case"defaultValue":f!==d&&(be=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(st(137,t));break;default:f!==d&&Re(e,t,h,f,i,d)}}pg(e,s,o,l,c,u,r,a);return;case"select":f=s=o=h=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(r)||Re(e,t,r,null,i,l)}for(a in i)if(r=i[a],l=n[a],i.hasOwnProperty(a)&&(r!=null||l!=null))switch(a){case"value":r!==l&&(be=!0),h=r;break;case"defaultValue":r!==l&&(be=!0),o=r;break;case"multiple":r!==l&&(be=!0),s=r;default:r!==l&&Re(e,t,a,r,i,l)}t=o,n=s,i=f,h!=null?xl(e,!!n,h,!1):!!i!=!!n&&(t!=null?xl(e,!!n,t,!0):xl(e,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Re(e,t,o,null,i,a)}for(s in i)if(a=i[s],r=n[s],i.hasOwnProperty(s)&&(a!=null||r!=null))switch(s){case"value":a!==r&&(be=!0),h=a;break;case"defaultValue":a!==r&&(be=!0),f=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(st(91));break;default:a!==r&&Re(e,t,s,a,i,r)}DS(e,h,f);return;case"option":for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:Re(e,t,_,null,i,h));for(l in i)h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?(h!==f&&(be=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Re(e,t,l,h,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in n)h=n[v],n.hasOwnProperty(v)&&h!=null&&!i.hasOwnProperty(v)&&Re(e,t,v,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(st(137,t));break;default:Re(e,t,c,h,i,f)}return;default:if(_v(t)){for(var g in n)h=n[g],n.hasOwnProperty(g)&&h!==void 0&&!i.hasOwnProperty(g)&&nv(e,t,g,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||nv(e,t,u,h,i,f);return}}for(var p in n)h=n[p],n.hasOwnProperty(p)&&h!=null&&!i.hasOwnProperty(p)&&Re(e,t,p,null,i,h);for(d in i)h=i[d],f=n[d],!i.hasOwnProperty(d)||h===f||h==null&&f==null||Re(e,t,d,h,i,f)}function Fb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zR(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],r=a.transferSize,s=a.initiatorType,o=a.duration;if(r&&o&&Fb(s)){for(s=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,d=l.initiatorType;u&&Fb(d)&&(l=l.responseEnd,s+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(r+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var iv=null,av=null;function Ou(e){return e.nodeType===9?e:e.ownerDocument}function kb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function BT(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function zT(e,t,n,i){return n=Ou(n).createElement(e),n[In]=i,n[Ei]=t,kn(n,e,t),Rn(n),n}function rv(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var $0=null;function FR(){var e=window.event;return e&&e.type==="popstate"?e===$0?!1:($0=e,!0):($0=null,!1)}var a_=typeof setTimeout=="function"?setTimeout:void 0,kR=typeof clearTimeout=="function"?clearTimeout:void 0,Hb=typeof Promise=="function"?Promise:void 0,Gb=typeof requestAnimationFrame=="function"?requestAnimationFrame:a_,HR=typeof queueMicrotask=="function"?queueMicrotask:typeof Hb<"u"?function(e){return Hb.resolve(null).then(e).catch(GR)}:a_;function GR(e){setTimeout(function(){throw e})}function Ns(e){return e==="head"}function Vb(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),Hl(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")eg(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,eg(n);for(var r=n.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[Gu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=s}}else n==="body"&&eg(e.ownerDocument.body);n=a}while(n);Hl(t)}function Xb(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function FT(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var r=t[a];0<r.width&&0<r.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function kT(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function HT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function sv(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return HT(t,n,e)}function VR(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return HT(t,n,e)}function XR(e){return e.documentElement.clientHeight}function WR(e){this.addEventListener("load",e),this.addEventListener("error",e)}function qR(e,t,n,i,a,r,s,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,f=h.navigation&&h.navigation.transition,_=c.fonts.status;i();var v=[];if(_==="loaded"&&(XR(c),c.fonts.status==="loading"&&v.push(c.fonts.ready)),_=v.length,e!==null)for(var g=e.suspenseyImages,p=0,m=0;m<g.length;m++){var b=g[m];if(!b.complete){var x=b.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<h.innerHeight&&x.left<h.innerWidth){if(p+=$T(b),p>Zf){v.length=_;break}b=new Promise(WR.bind(b)),v.push(b)}}}if(0<v.length)return h=Promise.race([Promise.all(v),new Promise(function(M){return setTimeout(M,500)})]).then(a,a),(f?Promise.allSettled([f.finished,h]):h).then(r,r);if(a(),f)return f.finished.then(r,r);r()},types:n});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),f=0;f<h.length;f++){var _=h[f],v=_.effect,g=v.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){d.push(_),_=v.getKeyframes();for(var p=g=void 0,m=!0,b=0;b<_.length;b++){var x=_[b],M=x.width;if(g===void 0)g=M;else if(g!==M){m=!1;break}if(M=x.height,p===void 0)p=M;else if(p!==M){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&p!==void 0&&(v.setKeyframes(_),m=getComputedStyle(v.target,v.pseudoElement),m.width!==g||m.height!==p)&&(m=_[0],m.width=g,m.height=p,m=_[_.length-1],m.width=g,m.height=p,v.setKeyframes(_))}}s()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),a(),s()}}),u.finished.finally(function(){for(var h=0;h<d.length;h++)d[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),a(),s(),null}}function uo(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}uo.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:ze({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};uo.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var r=n[a].effect;r!==null&&r.target===e&&r.pseudoElement===t&&i.push(n[a])}return i};uo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function GT(e){return{name:e,group:new uo("group",e),imagePair:new uo("image-pair",e),old:new uo("old",e),new:new uo("new",e)}}function Wi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wi.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(VT(r,e,t,n)===-1){var s=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){s.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=s.removeEventListener.bind(s,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=Bl(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),Ti(this._fragmentFiber.child,!1,YR,e,o,i)}this._eventListeners=r}};function YR(e,t,n,i){return bn(e).addEventListener(t,n,i),!1}Wi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=VT(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var r=a.cleanup;a=Bl(a.optionsOrUseCapture),Ti(this._fragmentFiber.child,!1,ZR,e,n,a),i.splice(t,1),r!==null&&r()}};function ZR(e,t,n,i){return bn(e).removeEventListener(t,n,i),!1}function Bl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Wb(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function VT(e,t,n,i){if(e.length===0)return-1;i=Wb(i);for(var a=0;a<e.length;a++){var r=e[a];if(r.type===t&&r.listener===n&&Wb(r.optionsOrUseCapture)===i)return a}return-1}Wi.prototype.dispatchEvent=function(e){var t=Eo(this._fragmentFiber);if(t===null)return!0;t=bn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var r=n[a];i.addEventListener(r.type,r.attachedListener,Bl(r.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)r=n[a],i.removeEventListener(r.type,r.attachedListener,Bl(r.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};Wi.prototype.focus=function(e){Ti(this._fragmentFiber.child,!0,XT,e,void 0,void 0)};function XT(e,t){return e.tag===6?!1:(e=bn(e),sN(e,t))}Wi.prototype.focusLast=function(e){var t=[];Ti(this._fragmentFiber.child,!0,r_,t,void 0,void 0);for(var n=t.length-1;0<=n&&!XT(t[n],e);n--);};function r_(e,t){return t.push(e),!1}Wi.prototype.blur=function(){var e=Eo(this._fragmentFiber);e!==null&&(e=bn(e),e=Ou(e).activeElement,e!==null&&Ti(this._fragmentFiber.child,!1,JR,e,void 0,void 0))};function JR(e,t){return e.tag===6?!1:(e=bn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Wi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ti(this._fragmentFiber.child,!1,KR,e,void 0,void 0)};function KR(e,t){return e.tag===6||(e=bn(e),t.observe(e)),!1}Wi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ti(this._fragmentFiber.child,!1,QR,e,void 0,void 0);for(var n=t=0;n<wa.length;n++){var i=wa[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):wa[t++]=i}wa.length=t}};function QR(e,t){return e.tag===6||(e=bn(e),t.unobserve(e)),!1}var wa=[],tg=!1;function jR(e,t,n){wa.push({fragmentInstance:e,observer:t,instance:n}),tg||(tg=!0,oN(function(){tg=!1;var i=wa;wa=[];for(var a=0;a<i.length;a++){var r=i[a];r.observer.unobserve(r.instance)}}))}Wi.prototype.getClientRects=function(){var e=[];return Ti(this._fragmentFiber.child,!1,$R,e,void 0,void 0),e};function $R(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=bn(e),t.push.apply(t,e.getClientRects());return!1}Wi.prototype.getRootNode=function(e){var t=Eo(this._fragmentFiber);return t===null?this:bn(t).getRootNode(e)};Wi.prototype.compareDocumentPosition=function(e){var t=Eo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ti(this._fragmentFiber.child,!1,r_,n,void 0,void 0);var i=bn(t);if(n.length===0){if(n=i,T1(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=fS(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=bn(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=bn(n[0]),a=bn(n[n.length-1]);var r=T1(this._fragmentFiber)?t.parentElement:i;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=s&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||r&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!r&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tN(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tN(e,t,n,i,a){var r=co(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)t:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break t}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=a.ownerDocument,a===r||a===r.documentElement||a===r.body;t:{for(r=t,t=Eo(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break t}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=ig(n,r,E1),t===null?t=!1:(Ti(t,!0,N3,r,n),r=ol,ol=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===i)&&(t=ig(i,r,E1),t===null?t=!1:(Ti(t,!0,D3,r,i),r=ol,ng=ol=null,t=r!==null)),t):!1}function qb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(st(566));var t=[];Ti(this._fragmentFiber.child,!1,r_,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=fS(this._fragmentFiber);if(i=n?i[1]||i[0]||Eo(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=bn(i),qb(e,n);return}if(i=bn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=bn(a),qb(a,n)):bn(a).scrollIntoView(e),i+=n?-1:1}};function eN(e,t){return e=bn(e),WT(e,t),!1}function WT(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function qT(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,Bl(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var s=0,o=0;o<wa.length;o++){var l=wa[o];(l.fragmentInstance!==t||l.observer!==r||l.instance!==e)&&(wa[s++]=l)}wa.length=s,r.observe(e)}),WT(e,t))}function nN(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,Bl(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?jR(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ov(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ov(n),Ad(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function iN(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Gu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ua(e.nextSibling),e===null)break}return null}function aN(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ua(e.nextSibling),e===null))return null;return e}function YT(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ua(e.nextSibling),e===null))return null;return e}function lv(e){return e.data==="$?"||e.data==="$~"}function s_(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function rN(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function ua(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var cv=null;function Yb(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ua(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Zb(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function sN(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function oN(e){Gb(function(){Gb(function(t){return e(t)})})}function ZT(e,t,n){switch(t=Ou(n),e){case"html":if(e=t.documentElement,!e)throw Error(st(452));return e;case"head":if(e=t.head,!e)throw Error(st(453));return e;case"body":if(e=t.body,!e)throw Error(st(454));return e;default:throw Error(st(451))}}function JT(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&Re(e,t,i,null,IR,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Wa&&(e.onclick=null),Ad(e)}function eg(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ad(e)}var ha=new Map,Jb=new Set;function Uu(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Dr=Te.d;Te.d={f:lN,r:cN,D:uN,C:hN,L:fN,m:dN,X:mN,S:pN,M:gN};function lN(){var e=Dr.f(),t=Hd();return e||t}function cN(e){var t=Vl(e);t!==null&&t.tag===5&&t.type==="form"?OM(t):Dr.r(e)}var Yl=typeof document>"u"?null:document;function KT(e,t,n){var i=Yl;if(i&&typeof t=="string"&&t){var a=oa(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Jb.has(a)||(Jb.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),kn(t,"link",e),Rn(t),i.head.appendChild(t)))}}function uN(e){Dr.D(e),KT("dns-prefetch",e,null)}function hN(e,t){Dr.C(e,t),KT("preconnect",e,t)}function fN(e,t,n){Dr.L(e,t,n);var i=Yl;if(i&&e&&t){var a='link[rel="preload"][as="'+oa(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+oa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+oa(n.imageSizes)+'"]')):a+='[href="'+oa(e)+'"]';var r=a;switch(t){case"style":r=zl(e);break;case"script":r=Zl(e)}if(!(ha.has(r)||(e=ze({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ha.set(r,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Zu(r))||t==="script"&&i.querySelector(Ju(r))))){var s=i.createElement("link");kn(s,"link",e),t==="style"&&(s[ed]=!0,s.onload=s.onerror=function(){ES(s)}),Rn(s),i.head.appendChild(s)}}}function dN(e,t){Dr.m(e,t);var n=Yl;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+oa(i)+'"][href="'+oa(e)+'"]',r=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Zl(e)}if(!ha.has(r)&&(e=ze({rel:"modulepreload",href:e},t),ha.set(r,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ju(r)))return}i=n.createElement("link"),kn(i,"link",e),Rn(i),n.head.appendChild(i)}}}function pN(e,t,n){Dr.S(e,t,n);var i=Yl;if(i&&e){var a=yl(i).hoistableStyles,r=zl(e);t=t||"default";var s=a.get(r);if(!s){var o={loading:0,preload:null};if(s=i.querySelector(Zu(r)))o.loading=5;else{e=ze({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ha.get(r))&&o_(e,n);var l=s=i.createElement("link");Rn(l),kn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,qf(s,t,i)}s={type:"stylesheet",instance:s,count:1,state:o},a.set(r,s)}}}function mN(e,t){Dr.X(e,t);var n=Yl;if(n&&e){var i=yl(n).hoistableScripts,a=Zl(e),r=i.get(a);r||(r=n.querySelector(Ju(a)),r||(e=ze({src:e,async:!0},t),(t=ha.get(a))&&l_(e,t),r=n.createElement("script"),Rn(r),kn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function gN(e,t){Dr.M(e,t);var n=Yl;if(n&&e){var i=yl(n).hoistableScripts,a=Zl(e),r=i.get(a);r||(r=n.querySelector(Ju(a)),r||(e=ze({src:e,async:!0,type:"module"},t),(t=ha.get(a))&&l_(e,t),r=n.createElement("script"),Rn(r),kn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function Kb(e,t,n,i){var a=(a=ps.current)?Uu(a):null;if(!a)throw Error(st(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=zl(n.href),t=yl(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=zl(n.href);var r=yl(a).hoistableStyles,s=r.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=a.querySelector(Zu(e)))?r._p||(s.instance=r,s.state.loading=5):(r=ha.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ha.set(e,r)),vN(a,e,r,s.state))),t&&i===null)throw Error(st(528,""));return s}if(t&&i!==null)throw Error(st(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Zl(n),t=yl(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(st(444,e))}}function zl(e){return'href="'+oa(e)+'"'}function Zu(e){return'link[rel="stylesheet"]['+e+"]"}function QT(e){return ze({},e,{"data-precedence":e.precedence,precedence:null})}function vN(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ed]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[ed]=!0,t.onload=t.onerror=ES.bind(null,t),kn(t,"link",n),Rn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Zl(e){return'[src="'+oa(e)+'"]'}function Ju(e){return"script[async]"+e}function Qb(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+oa(n.href)+'"]');if(i)return t.instance=i,Rn(i),i;var a=ze({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Rn(i),kn(i,"style",a),qf(i,n.precedence,e),t.instance=i;case"stylesheet":a=zl(n.href);var r=e.querySelector(Zu(a));if(r)return t.state.loading|=4,t.instance=r,Rn(r),r;i=QT(n),(a=ha.get(a))&&o_(i,a),r=(e.ownerDocument||e).createElement("link"),Rn(r);var s=r;return s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),kn(r,"link",i),t.state.loading|=4,qf(r,n.precedence,e),t.instance=r;case"script":return r=Zl(n.src),(a=e.querySelector(Ju(r)))?(t.instance=a,Rn(a),a):(i=n,(a=ha.get(r))&&(i=ze({},n),l_(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),Rn(a),kn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(st(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,qf(i,n.precedence,e));return t.instance}function qf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,r=a,s=0;s<i.length;s++){var o=i[s];if(o.dataset.precedence===t)r=o;else if(r!==a)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function o_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function l_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Yf=null;function jb(e,t,n){if(Yf===null){var i=new Map,a=Yf=new Map;a.set(n,i)}else a=Yf,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var r=n[a];if(!(r[Gu]||r[In]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(t)||"";s=e+s;var o=i.get(s);o?o.push(r):i.set(s,[r])}}return i}function uv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function _N(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function $b(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function jT(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function $T(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function tS(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=$T(t),e.suspenseyImages.push(t)),e=bN.bind(e),t.decode().then(e,e))}function yN(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=zl(i.href),r=t.querySelector(Zu(a));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Pu.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,Rn(r);return}r=t.ownerDocument||t,i=QT(i),(a=ha.get(a))&&o_(i,a),r=r.createElement("link"),Rn(r);var s=r;s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),kn(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Pu.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Zf=0;function xN(e,t){return e.stylesheets&&e.count===0&&Jf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Jf(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Zf===0&&(Zf=62500*zR());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Jf(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Zf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function tE(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Jf(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Pu(){this.count--,tE(this)}function bN(){this.imgCount--,tE(this)}var Td=null;function Jf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Td=new Map,t.forEach(SN,e),Td=null,Pu.call(e))}function SN(e,t){if(!(t.state.loading&4)){var n=Td.get(e);if(n)var i=n.get(null);else{n=new Map,Td.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<a.length;r++){var s=a[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(n.set(s.dataset.precedence,s),i=s)}i&&n.set(null,i)}a=t.instance,s=a.getAttribute("data-precedence"),r=n.get(s)||i,r===i&&n.set(null,a),n.set(s,a),this.count++,i=Pu.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),r?r.parentNode.insertBefore(a,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Fl={$$typeof:Xa,Provider:null,Consumer:null,_currentValue:ho,_currentValue2:ho,_threadCount:0};function MN(e,t,n,i,a,r,s,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=R0(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=R0(0),this.hiddenUpdates=R0(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function eE(e,t,n,i,a,r,s,o,l,c,u,d){return e=new MN(e,t,n,s,l,c,u,d,o),t=1,r===!0&&(t|=24),r=Si(3,null,null,t),e.current=r,r.stateNode=e,t=Cv(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},Dv(r),e}function nE(e){return e?(e=ml,e):ml}function iE(e,t,n,i,a,r){a=nE(a),i.context===null?i.context=a:i.pendingContext=a,i=gs(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=vs(e,i,t),n!==null&&(Mi(n,e,t),du(n,e,t))}function eS(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function c_(e,t){eS(e,t),(e=e.alternate)&&eS(e,t)}function aE(e){if(e.tag===13||e.tag===31){var t=Co(e,67108864);t!==null&&Mi(t,e,67108864),c_(e,67108864)}}function nS(e){if(e.tag===13||e.tag===31){var t=Vi();t=gv(t);var n=Co(e,t);n!==null&&Mi(n,e,t),c_(e,t)}}var kl=!0;function TN(e,t,n,i){var a=Wt.T;Wt.T=null;var r=Te.p;try{Te.p=2,u_(e,t,n,i)}finally{Te.p=r,Wt.T=a}}function EN(e,t,n,i){var a=Wt.T;Wt.T=null;var r=Te.p;try{Te.p=8,u_(e,t,n,i)}finally{Te.p=r,Wt.T=a}}function u_(e,t,n,i){if(kl){var a=hv(i);if(a===null)j0(e,t,i,Ed,n),iS(e,i);else if(AN(a,e,t,n,i))i.stopPropagation();else if(iS(e,i),t&4&&-1<wN.indexOf(e)){for(;a!==null;){var r=Vl(a);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=so(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var l=1<<31-Gi(s);o.entanglements[1]|=l,s&=~l}ja(r),(Me&6)===0&&(yd=ki()+500,Yu(0,!1))}}break;case 31:case 13:o=Co(r,2),o!==null&&Mi(o,r,2),Hd(),c_(r,2)}if(r=hv(i),r===null&&j0(e,t,i,Ed,n),r===a)break;a=r}a!==null&&i.stopPropagation()}else j0(e,t,i,null,n)}}function hv(e){return e=yv(e),h_(e)}var Ed=null;function h_(e){if(Ed=null,e=co(e),e!==null){var t=zu(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=cS(t),e!==null)return e;e=null}else if(n===31){if(e=uS(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ed=e,null}function rE(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(k3()){case gS:return 2;case vS:return 8;case td:case H3:return 32;case _S:return 268435456;default:return 32}default:return 32}}var fv=!1,bs=null,Ss=null,Ms=null,Iu=new Map,Bu=new Map,os=[],wN="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function iS(e,t){switch(e){case"focusin":case"focusout":bs=null;break;case"dragenter":case"dragleave":Ss=null;break;case"mouseover":case"mouseout":Ms=null;break;case"pointerover":case"pointerout":Iu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bu.delete(t.pointerId)}}function nu(e,t,n,i,a,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},t!==null&&(t=Vl(t),t!==null&&aE(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function AN(e,t,n,i,a){switch(t){case"focusin":return bs=nu(bs,e,t,n,i,a),!0;case"dragenter":return Ss=nu(Ss,e,t,n,i,a),!0;case"mouseover":return Ms=nu(Ms,e,t,n,i,a),!0;case"pointerover":var r=a.pointerId;return Iu.set(r,nu(Iu.get(r)||null,e,t,n,i,a)),!0;case"gotpointercapture":return r=a.pointerId,Bu.set(r,nu(Bu.get(r)||null,e,t,n,i,a)),!0}return!1}function sE(e){var t=co(e.target);if(t!==null){var n=zu(t);if(n!==null){if(t=n.tag,t===13){if(t=cS(n),t!==null){e.blockedOn=t,R1(e.priority,function(){nS(n)});return}}else if(t===31){if(t=uS(n),t!==null){e.blockedOn=t,R1(e.priority,function(){nS(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=hv(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);mg=i,n.target.dispatchEvent(i),mg=null}else return t=Vl(n),t!==null&&aE(t),e.blockedOn=n,!1;t.shift()}return!0}function aS(e,t,n){Kf(e)&&n.delete(t)}function CN(){fv=!1,bs!==null&&Kf(bs)&&(bs=null),Ss!==null&&Kf(Ss)&&(Ss=null),Ms!==null&&Kf(Ms)&&(Ms=null),Iu.forEach(aS),Bu.forEach(aS)}function Nf(e,t){e.blockedOn===t&&(e.blockedOn=null,fv||(fv=!0,Sn.unstable_scheduleCallback(Sn.unstable_NormalPriority,CN)))}var Df=null;function rS(e){Df!==e&&(Df=e,Sn.unstable_scheduleCallback(Sn.unstable_NormalPriority,function(){Df===e&&(Df=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(h_(i||n)===null)continue;break}var r=Vl(n);r!==null&&(e.splice(t,3),t-=3,Dg(r,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Hl(e){function t(l){return Nf(l,e)}bs!==null&&Nf(bs,e),Ss!==null&&Nf(Ss,e),Ms!==null&&Nf(Ms,e),Iu.forEach(t),Bu.forEach(t);for(var n=0;n<os.length;n++){var i=os[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<os.length&&(n=os[0],n.blockedOn===null);)sE(n),n.blockedOn===null&&os.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],r=n[i+1],s=a[Ei]||null;if(typeof r=="function")s||rS(n);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(a=r,s=r[Ei]||null)o=s.formAction;else if(h_(a)!==null)continue}else o=s.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),rS(n)}}}function oE(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function f_(e){this._internalRoot=e}Xd.prototype.render=f_.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(st(409));var n=t.current,i=Vi();iE(n,i,e,t,null,null)};Xd.prototype.unmount=f_.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;iE(e.current,2,null,e,null,null),Hd(),t[Gl]=null}};function Xd(e){this._internalRoot=e}Xd.prototype.unstable_scheduleHydration=function(e){if(e){var t=TS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<os.length&&t!==0&&t<os[n].priority;n++);os.splice(n,0,e),n===0&&sE(e)}};var sS=oS.version;if(sS!=="19.3.1")throw Error(st(527,sS,"19.3.1"));Te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(st(188)):(e=Object.keys(e).join(","),Error(st(268,e)));return e=R3(t),e=e!==null?hS(e):null,e=e===null?null:e.stateNode,e};var RN={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(iu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!iu.isDisabled&&iu.supportsFiber))try{Fu=iu.inject(RN),Hi=iu}catch{}var iu;Wd.createRoot=function(e,t){if(!lS(e))throw Error(st(299));var n=!1,i="",a=HM,r=GM,s=VM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=eE(e,1,!1,null,null,n,i,null,a,r,s,oE),e[Gl]=t.current,i_(e),new f_(t)};Wd.hydrateRoot=function(e,t,n){if(!lS(e))throw Error(st(299));var i=!1,a="",r=HM,s=GM,o=VM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=eE(e,1,!0,t,n??null,i,a,l,r,s,o,oE),t.context=nE(null),n=t.current,i=Vi(),i=gv(i),a=gs(i),a.callback=null,vs(n,a,i),n=i,t.current.lanes=n,Hu(t,n),ja(t),e[Gl]=t.current,i_(e),new Xd(t)};Wd.version="19.3.1"});var hE=Ba((rB,uE)=>{"use strict";function cE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cE)}catch(e){console.error(e)}}cE(),uE.exports=lE()});var vw=Ba(hp=>{"use strict";var pL=Symbol.for("react.transitional.element"),mL=Symbol.for("react.fragment");function gw(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:pL,type:e,key:i,ref:t!==void 0?t:null,props:n}}hp.Fragment=mL;hp.jsx=gw;hp.jsxs=gw});var pi=Ba((gB,_w)=>{"use strict";_w.exports=vw()});var Rx=hn(hE());function Lr(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function xE(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},eh={duration:.5,overwrite:!1,delay:0},C_,Gn,Ke,da=1e8,Ue=1/da,x_=Math.PI*2,NN=x_/4,DN=0,bE=Math.sqrt,LN=Math.cos,ON=Math.sin,Mn=function(t){return typeof t=="string"},ln=function(t){return typeof t=="function"},Ur=function(t){return typeof t=="number"},ip=function(t){return typeof t>"u"},er=function(t){return typeof t=="object"},Ci=function(t){return t!==!1},R_=function(){return typeof window<"u"},qd=function(t){return ln(t)||Mn(t)},SE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jn=Array.isArray,UN=/random\([^)]+\)/g,PN=/,\s*/g,fE=/(?:-?\.?\d|\.)+/gi,N_=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Oo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,d_=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,D_=/[+-]=-?[.\d]+/,IN=/[^,'"\[\]\s]+/gi,BN=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,an,$a,b_,L_,Yi={},Kd={},ME,TE=function(t){return(Kd=Kl(t,Yi))&&$n},ap=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},nh=function(t,n){return!n&&console.warn(t)},EE=function(t,n){return t&&(Yi[t]=n)&&Kd&&(Kd[t]=n)||Yi},ih=function(){return 0},zN={suppressEvents:!0,isStart:!0,kill:!1},Yd={suppressEvents:!0,kill:!1},FN={suppressEvents:!0},O_={},Ls=[],S_={},wE,wi={},p_={},dE=30,Zd=[],U_="",P_=function(t){var n=t[0],i,a;if(er(n)||ln(n)||(t=[t]),!(i=(n._gsap||{}).harness)){for(a=Zd.length;a--&&!Zd[a].targetTest(n););i=Zd[a]}for(a=t.length;a--;)t[a]&&(t[a]._gsap||(t[a]._gsap=new F_(t[a],i)))||t.splice(a,1);return t},Os=function(t){return t._gsap||P_(pa(t))[0]._gsap},I_=function(t,n,i){return(i=t[n])&&ln(i)?t[n]():ip(i)&&t.getAttribute&&t.getAttribute(n)||i},fi=function(t,n){return(t=t.split(",")).forEach(n)||t},cn=function(t){return Math.round(t*1e5)/1e5||0},nn=function(t){return Math.round(t*1e7)/1e7||0},Uo=function(t,n){var i=n.charAt(0),a=parseFloat(n.substr(2));return t=parseFloat(t),i==="+"?t+a:i==="-"?t-a:i==="*"?t*a:t/a},kN=function(t,n){for(var i=n.length,a=0;t.indexOf(n[a])<0&&++a<i;);return a<i},Qd=function(){var t=Ls.length,n=Ls.slice(0),i,a;for(S_={},Ls.length=0,i=0;i<t;i++)a=n[i],a&&a._lazy&&(a.render(a._lazy[0],a._lazy[1],!0)._lazy=0)},B_=function(t){return!!(t._initted||t._startAt||t.add)},AE=function(t,n,i,a){Ls.length&&!Gn&&Qd(),t.render(n,i,a||!!(Gn&&n<0&&B_(t))),Ls.length&&!Gn&&Qd()},CE=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(IN).length<2?n:Mn(t)?t.trim():t},RE=function(t){return t},Zi=function(t,n){for(var i in n)i in t||(t[i]=n[i]);return t},HN=function(t){return function(n,i){for(var a in i)a in n||a==="duration"&&t||a==="ease"||(n[a]=i[a])}},Kl=function(t,n){for(var i in n)t[i]=n[i];return t},pE=function e(t,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=er(n[i])?e(t[i]||(t[i]={}),n[i]):n[i]);return t},jd=function(t,n){var i={},a;for(a in t)a in n||(i[a]=t[a]);return i},ju=function(t){var n=t.parent||an,i=t.keyframes?HN(jn(t.keyframes)):Zi;if(Ci(t.inherit))for(;n;)i(t,n.vars.defaults),n=n.parent||n._dp;return t},GN=function(t,n){for(var i=t.length,a=i===n.length;a&&i--&&t[i]===n[i];);return i<0},NE=function(t,n,i,a,r){i===void 0&&(i="_first"),a===void 0&&(a="_last");var s=t[a],o;if(r)for(o=n[r];s&&s[r]>o;)s=s._prev;return s?(n._next=s._next,s._next=n):(n._next=t[i],t[i]=n),n._next?n._next._prev=n:t[a]=n,n._prev=s,n.parent=n._dp=t,n},rp=function(t,n,i,a){i===void 0&&(i="_first"),a===void 0&&(a="_last");var r=n._prev,s=n._next;r?r._next=s:t[i]===n&&(t[i]=s),s?s._prev=r:t[a]===n&&(t[a]=r),n._next=n._prev=n.parent=null},Us=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},No=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},VN=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},M_=function(t,n,i,a){return t._startAt&&(Gn?t._startAt.revert(Yd):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,a))},XN=function e(t){return!t||t._ts&&e(t.parent)},mE=function(t){return t._repeat?Ql(t._tTime,t=t.duration()+t._rDelay)*t:0},Ql=function(t,n){var i=Math.floor(t=nn(t/n));return t&&i===t?i-1:i},$d=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},sp=function(t){return t._end=nn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ue)||0))},op=function(t,n){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=nn(i._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),sp(t),i._dirty||No(i,t)),t},DE=function(t,n){var i;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(i=$d(t.rawTime(),n),(!n._dur||oh(0,n.totalDuration(),i)-n._tTime>Ue)&&n.render(i,!0)),No(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-Ue}},tr=function(t,n,i,a){return n.parent&&Us(n),n._start=nn((Ur(i)?i:!i&&tp(n)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==an?fa(t,i,n):t._time)+n._delay),n._end=nn(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),NE(t,n,"_first","_last",t._sort?"_start":0),tp(n)||(t._recent=n),a||DE(t,n),t._ts<0&&op(t,t._tTime),t},LE=function(t,n){return(Yi.ScrollTrigger||ap("scrollTrigger",n))&&Yi.ScrollTrigger.create(n,t)},OE=function(t,n,i,a,r){if(G_(t,n,r),!t._initted)return 1;if(!i&&t._pt&&!Gn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&wE!==Ai.frame)return Ls.push(t),t._lazy=[r,a],1},WN=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},tp=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},qN=function(t,n,i,a){var r=t.ratio,s=n<0||!n&&(!t._start&&WN(t)&&!(!t._initted&&tp(t))||(t._ts<0||t._dp._ts<0)&&!tp(t))?0:1,o=t._rDelay,l=0,c,u,d;if(o&&t._repeat&&(l=oh(0,t._tDur,n),u=Ql(l,o),t._yoyo&&u&1&&(s=1-s),u!==Ql(t._tTime,o)&&(r=1-s,t.vars.repeatRefresh&&t._initted&&t.invalidate())),s!==r||Gn||a||t._zTime===Ue||!n&&t._zTime){if(!t._initted&&OE(t,n,a,i,l))return;for(d=t._zTime,t._zTime=n||(i?Ue:0),i||(i=n&&!d),t.ratio=s,t._from&&(s=1-s),t._time=0,t._tTime=l,c=t._pt;c;)c.r(s,c.d),c=c._next;n<0&&M_(t,n,i,!0),t._onUpdate&&!i&&qi(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&qi(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===s&&(s&&Us(t,1),!i&&!Gn&&(qi(t,s?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},YN=function(t,n,i){var a;if(i>n)for(a=t._first;a&&a._start<=i;){if(a.data==="isPause"&&a._start>n)return a;a=a._next}else for(a=t._last;a&&a._start>=i;){if(a.data==="isPause"&&a._start<n)return a;a=a._prev}},jl=function(t,n,i,a){var r=t._repeat,s=nn(n)||0,o=t._tTime/t._tDur;return o&&!a&&(t._time*=s/t._dur),t._dur=s,t._tDur=r?r<0?1e10:nn(s*(r+1)+t._rDelay*r):s,o>0&&!a&&op(t,t._tTime=t._tDur*o),t.parent&&sp(t),i||No(t.parent,t),t},gE=function(t){return t instanceof Qn?No(t):jl(t,t._dur)},ZN={_start:0,endTime:ih,totalDuration:ih},fa=function e(t,n,i){var a=t.labels,r=t._recent||ZN,s=t.duration()>=da?r.endTime(!1):t._dur,o,l,c;return Mn(n)&&(isNaN(n)||n in a)?(l=n.charAt(0),c=n.substr(-1)==="%",o=n.indexOf("="),l==="<"||l===">"?(o>=0&&(n=n.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(n.substr(1))||0)*(c?(o<0?r:i).totalDuration()/100:1)):o<0?(n in a||(a[n]=s),a[n]):(l=parseFloat(n.charAt(o-1)+n.substr(o+1)),c&&i&&(l=l/100*(jn(i)?i[0]:i).totalDuration()),o>1?e(t,n.substr(0,o-1),i)+l:s+l)):n==null?s:+n},$u=function(t,n,i){var a=Ur(n[1]),r=(a?2:1)+(t<2?0:1),s=n[r],o,l;if(a&&(s.duration=n[1]),s.parent=i,t){for(o=s,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ci(l.vars.inherit)&&l.parent;s.immediateRender=Ci(o.immediateRender),t<2?s.runBackwards=1:s.startAt=n[r-1]}return new dn(n[0],s,n[r+1])},Ps=function(t,n){return t||t===0?n(t):n},oh=function(t,n,i){return i<t?t:i>n?n:i},Vn=function(t,n){return!Mn(t)||!(n=BN.exec(t))?"":n[1]},JN=function(t,n,i){return Ps(i,function(a){return oh(t,n,a)})},T_=[].slice,UE=function(t,n){return t&&er(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&er(t[0]))&&!t.nodeType&&t!==$a},KN=function(t,n,i){return i===void 0&&(i=[]),t.forEach(function(a){var r;return Mn(a)&&!n||UE(a,1)?(r=i).push.apply(r,pa(a)):i.push(a)})||i},pa=function(t,n,i){return Ke&&!n&&Ke.selector?Ke.selector(t):Mn(t)&&!i&&(b_||!$l())?T_.call((n||L_).querySelectorAll(t),0):jn(t)?KN(t,i):UE(t)?T_.call(t,0):t?[t]:[]},E_=function(t){return t=pa(t)[0]||nh("Invalid scope")||{},function(n){var i=t.current||t.nativeElement||t;return pa(n,i.querySelectorAll?i:i===t?nh("Invalid scope")||L_.createElement("div"):t)}},PE=function(t){return t.sort(function(){return .5-Math.random()})},IE=function(t){if(ln(t))return t;var n=er(t)?t:{each:t},i=Do(n.ease),a=n.from||0,r=parseFloat(n.base)||0,s={},o=a>0&&a<1,l=isNaN(a)||o,c=n.axis,u=a,d=a;return Mn(a)?u=d={center:.5,edges:.5,end:1}[a]||0:!o&&l&&(u=a[0],d=a[1]),function(h,f,_){var v=(_||n).length,g=s[v],p,m,b,x,M,S,y,T,A;if(!g){if(A=n.grid==="auto"?0:(n.grid||[1,da])[1],!A){for(y=-da;y<(y=_[A++].getBoundingClientRect().left)&&A<v;);A<v&&A--}for(g=s[v]=[],p=l?Math.min(A,v)*u-.5:a%A,m=A===da?0:l?v*d/A-.5:a/A|0,y=0,T=da,S=0;S<v;S++)b=S%A-p,x=m-(S/A|0),g[S]=M=c?Math.abs(c==="y"?x:b):bE(b*b+x*x),M>y&&(y=M),M<T&&(T=M);a==="random"&&PE(g),g.max=y-T,g.min=T,g.v=v=(parseFloat(n.amount)||parseFloat(n.each)*(A>v?v-1:c?c==="y"?v/A:A:Math.max(A,v/A))||0)*(a==="edges"?-1:1),g.b=v<0?r-v:r,g.u=Vn(n.amount||n.each)||0,i=i&&v<0?cD(i):i}return v=(g[h]-g.min)/g.max||0,nn(g.b+(i?i(v):v)*g.v)+g.u}},w_=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var a=nn(Math.round(parseFloat(i)/t)*t*n);return(a-a%1)/n+(Ur(i)?0:Vn(i))}},BE=function(t,n){var i=jn(t),a,r;return!i&&er(t)&&(a=i=t.radius||da,t.values?(t=pa(t.values),(r=!Ur(t[0]))&&(a*=a)):t=w_(t.increment)),Ps(n,i?ln(t)?function(s){return r=t(s),Math.abs(r-s)<=a?r:s}:function(s){for(var o=parseFloat(r?s.x:s),l=parseFloat(r?s.y:0),c=da,u=0,d=t.length,h,f;d--;)r?(h=t[d].x-o,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-o),h<c&&(c=h,u=d);return u=!a||c<=a?t[u]:s,r||u===s||Ur(s)?u:u+Vn(s)}:w_(t))},zE=function(t,n,i,a){return Ps(jn(t)?!n:i===!0?!!(i=0):!a,function(){return jn(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(a=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(n-t+i*.99))/i)*i*a)/a})},QN=function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];return function(a){return n.reduce(function(r,s){return s(r)},a)}},jN=function(t,n){return function(i){return t(parseFloat(i))+(n||Vn(i))}},$N=function(t,n,i){return kE(t,n,0,1,i)},FE=function(t,n,i){return Ps(i,function(a){return t[~~n(a)]})},tD=function e(t,n,i){var a=n-t;return jn(t)?FE(t,e(0,t.length),n):Ps(i,function(r){return(a+(r-t)%a)%a+t})},eD=function e(t,n,i){var a=n-t,r=a*2;return jn(t)?FE(t,e(0,t.length-1),n):Ps(i,function(s){return s=(r+(s-t)%r)%r||0,t+(s>a?r-s:s)})},tc=function(t){return t.replace(UN,function(n){var i=n.indexOf("[")+1,a=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(PN);return zE(i?a:+a[0],i?0:+a[1],+a[2]||1e-5)})},kE=function(t,n,i,a,r){var s=n-t,o=a-i;return Ps(r,function(l){return i+((l-t)/s*o||0)})},nD=function e(t,n,i,a){var r=isNaN(t+n)?0:function(f){return(1-f)*t+f*n};if(!r){var s=Mn(t),o={},l,c,u,d,h;if(i===!0&&(a=1)&&(i=null),s)t={p:t},n={p:n};else if(jn(t)&&!jn(n)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(e(t[c-1],t[c]));d--,r=function(_){_*=d;var v=Math.min(h,~~_);return u[v](_-v)},i=n}else a||(t=Kl(jn(t)?[]:{},t));if(!u){for(l in n)k_.call(o,t,l,"get",n[l]);r=function(_){return W_(_,o)||(s?t.p:t)}}}return Ps(i,r)},vE=function(t,n,i){var a=t.labels,r=da,s,o,l;for(s in a)o=a[s]-n,o<0==!!i&&o&&r>(o=Math.abs(o))&&(l=s,r=o);return l},qi=function(t,n,i){var a=t.vars,r=a[n],s=Ke,o=t._ctx,l,c,u;if(r)return l=a[n+"Params"],c=a.callbackScope||t,i&&Ls.length&&Qd(),o&&(Ke=o),u=l?r.apply(c,l):r.call(c),Ke=s,u},Ku=function(t){return Us(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Gn),t.progress()<1&&qi(t,"onInterrupt"),t},Jl,HE=[],GE=function(t){if(t)if(t=!t.name&&t.default||t,R_()||t.headless){var n=t.name,i=ln(t),a=n&&!i&&t.init?function(){this._props=[]}:t,r={init:ih,render:W_,add:k_,kill:yD,modifier:_D,rawVars:0},s={targetTest:0,get:0,getSetter:lp,aliases:{},register:0};if($l(),t!==a){if(wi[n])return;Zi(a,Zi(jd(t,r),s)),Kl(a.prototype,Kl(r,jd(t,s))),wi[a.prop=n]=a,t.targetTest&&(Zd.push(a),O_[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}EE(n,a),t.register&&t.register($n,a,di)}else HE.push(t)},Fe=255,Qu={aqua:[0,Fe,Fe],lime:[0,Fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Fe],navy:[0,0,128],white:[Fe,Fe,Fe],olive:[128,128,0],yellow:[Fe,Fe,0],orange:[Fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Fe,0,0],pink:[Fe,192,203],cyan:[0,Fe,Fe],transparent:[Fe,Fe,Fe,0]},m_=function(t,n,i){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(i-n)*t*6:t<.5?i:t*3<2?n+(i-n)*(2/3-t)*6:n)*Fe+.5|0},VE=function(t,n,i){var a=t?Ur(t)?[t>>16,t>>8&Fe,t&Fe]:0:Qu.black,r,s,o,l,c,u,d,h,f,_;if(!a){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Qu[t])a=Qu[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),s=t.charAt(2),o=t.charAt(3),t="#"+r+r+s+s+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return a=parseInt(t.substr(1,6),16),[a>>16,a>>8&Fe,a&Fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),a=[t>>16,t>>8&Fe,t&Fe]}else if(t.substr(0,3)==="hsl"){if(a=_=t.match(fE),!n)l=+a[0]%360/360,c=+a[1]/100,u=+a[2]/100,s=u<=.5?u*(c+1):u+c-u*c,r=u*2-s,a.length>3&&(a[3]*=1),a[0]=m_(l+1/3,r,s),a[1]=m_(l,r,s),a[2]=m_(l-1/3,r,s);else if(~t.indexOf("="))return a=t.match(N_),i&&a.length<4&&(a[3]=1),a}else a=t.match(fE)||Qu.transparent;a=a.map(Number)}return n&&!_&&(r=a[0]/Fe,s=a[1]/Fe,o=a[2]/Fe,d=Math.max(r,s,o),h=Math.min(r,s,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(s-o)/f+(s<o?6:0):d===s?(o-r)/f+2:(r-s)/f+4,l*=60),a[0]=~~(l+.5),a[1]=~~(c*100+.5),a[2]=~~(u*100+.5)),i&&a.length<4&&(a[3]=1),a},XE=function(t){var n=[],i=[],a=-1;return t.split(Or).forEach(function(r){var s=r.match(Oo)||[];n.push.apply(n,s),i.push(a+=s.length+1)}),n.c=i,n},_E=function(t,n,i){var a="",r=(t+a).match(Or),s=n?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return t;if(r=r.map(function(h){return(h=VE(h,n,1))&&s+(n?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(u=XE(t),l=i.c,l.join(a)!==u.c.join(a)))for(c=t.replace(Or,"1").split(Oo),d=c.length-1;o<d;o++)a+=c[o]+(~l.indexOf(o)?r.shift()||s+"0,0,0,0)":(u.length?u:r.length?r:i).shift());if(!c)for(c=t.split(Or),d=c.length-1;o<d;o++)a+=c[o]+r[o];return a+c[d]},Or=(function(){var e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Qu)e+="|"+t+"\\b";return new RegExp(e+")","gi")})(),iD=/hsl[a]?\(/,z_=function(t){var n=t.join(" "),i;if(Or.lastIndex=0,Or.test(n))return i=iD.test(n),t[1]=_E(t[1],i),t[0]=_E(t[0],i,XE(t[1])),!0},ah,Ai=(function(){var e=Date.now,t=500,n=33,i=e(),a=i,r=1e3/240,s=r,o=[],l,c,u,d,h,f,_=function v(g){var p=e()-a,m=g===!0,b,x,M,S;if((p>t||p<0)&&(i+=p-n),a+=p,M=a-i,b=M-s,(b>0||m)&&(S=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,s+=b+(b>=r?0:r-b),x=1),m||(l=c(v)),x)for(f=0;f<o.length;f++)o[f](M,h,S,g)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){ME&&(!b_&&R_()&&($a=b_=window,L_=$a.document||{},Yi.gsap=$n,($a.gsapVersions||($a.gsapVersions=[])).push($n.version),TE(Kd||$a.GreenSockGlobals||!$a.gsap&&$a||{}),HE.forEach(GE)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(g){return setTimeout(g,s-d.time*1e3+1|0)},ah=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ah=0,c=ih},lagSmoothing:function(g,p){t=g||1/0,n=Math.min(p||33,t)},fps:function(g){r=1e3/(g||240),s=d.time*1e3+r},add:function(g,p,m){var b=p?function(x,M,S,y){g(x,M,S,y),d.remove(b)}:g;return d.remove(g),o[m?"unshift":"push"](b),$l(),b},remove:function(g,p){~(p=o.indexOf(g))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},d})(),$l=function(){return!ah&&Ai.wake()},ge={},aD=/^[\d.\-M][\d.\-,\s]/,rD=/["']/g,sD=function(t){for(var n={},i=t.substr(1,t.length-3).split(":"),a=i[0],r=1,s=i.length,o,l,c;r<s;r++)l=i[r],o=r!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),n[a]=isNaN(c)?c.replace(rD,"").trim():+c,a=l.substr(o+1).trim();return n},oD=function(t){var n=t.indexOf("(")+1,i=t.indexOf(")"),a=t.indexOf("(",n);return t.substring(n,~a&&a<i?t.indexOf(")",i+1):i)},lD=function(t){var n=(t+"").split("("),i=ge[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[sD(n[1])]:oD(t).split(",").map(CE)):ge._CE&&aD.test(t)?ge._CE("",t):i},cD=function(t){return function(n){return 1-t(1-n)}},Do=function(t,n){return t&&(ln(t)?t:ge[t]||lD(t))||n},Po=function(t,n,i,a){i===void 0&&(i=function(l){return 1-n(1-l)}),a===void 0&&(a=function(l){return l<.5?n(l*2)/2:1-n((1-l)*2)/2});var r={easeIn:n,easeOut:i,easeInOut:a},s;return fi(t,function(o){ge[o]=Yi[o]=r,ge[s=o.toLowerCase()]=i;for(var l in r)ge[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ge[o+"."+l]=r[l]}),r},WE=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},g_=function e(t,n,i){var a=n>=1?n:1,r=(i||(t?.3:.45))/(n<1?n:1),s=r/x_*(Math.asin(1/a)||0),o=function(u){return u===1?1:a*Math.pow(2,-10*u)*ON((u-s)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:WE(o);return r=x_/r,l.config=function(c,u){return e(t,c,u)},l},v_=function e(t,n){n===void 0&&(n=1.70158);var i=function(s){return s?--s*s*((n+1)*s+n)+1:0},a=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:WE(i);return a.config=function(r){return e(t,r)},a};fi("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var n=t<5?t+1:t;Po(e+",Power"+(n-1),t?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});ge.Linear.easeNone=ge.none=ge.Linear.easeIn;Po("Elastic",g_("in"),g_("out"),g_());(function(e,t){var n=1/t,i=2*n,a=2.5*n,r=function(o){return o<n?e*o*o:o<i?e*Math.pow(o-1.5/t,2)+.75:o<a?e*(o-=2.25/t)*o+.9375:e*Math.pow(o-2.625/t,2)+.984375};Po("Bounce",function(s){return 1-r(1-s)},r)})(7.5625,2.75);Po("Expo",function(e){return Math.pow(2,10*(e-1))*e+e*e*e*e*e*e*(1-e)});Po("Circ",function(e){return-(bE(1-e*e)-1)});Po("Sine",function(e){return e===1?1:-LN(e*NN)+1});Po("Back",v_("in"),v_("out"),v_());ge.SteppedEase=ge.steps=Yi.SteppedEase={config:function(t,n){t===void 0&&(t=1);var i=1/t,a=t+(n?0:1),r=n?1:0,s=1-Ue;return function(o){return((a*oh(0,s,o)|0)+r)*i}}};eh.ease=ge["quad.out"];fi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return U_+=e+","+e+"Params,"});var F_=function(t,n){this.id=DN++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:I_,this.set=n?n.getSetter:lp},rh=(function(){function e(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,jl(this,+n.duration,1,1),this.data=n.data,Ke&&(this._ctx=Ke,Ke.data.push(this)),ah||Ai.wake()}var t=e.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,jl(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,a){if($l(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(op(this,i),!r._dp||r.parent||DE(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!a||this._initted&&Math.abs(this._zTime)===Ue||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),AE(this,i,a)),this},t.time=function(i,a){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+mE(this))%(this._dur+this._rDelay)||(i?this._dur:0),a):this._time},t.totalProgress=function(i,a){return arguments.length?this.totalTime(this.totalDuration()*i,a):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,a){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+mE(this),a):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,a){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,a):this._repeat?Ql(this._tTime,r)+1:1},t.timeScale=function(i,a){if(!arguments.length)return this._rts===-Ue?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?$d(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ue?0:this._rts;var o=this.totalDuration();return(s!==this._rts<0||r>0&&r<o)&&this.totalTime(oh(-Math.abs(this._delay),o,r),a!==!1),sp(this),VN(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{$l(),this._ts=this._rts;var a=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ue,s;if(r)for(this._tTime-=Ue,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=a+Ue){r=!1;break}s=s._next}this.totalTime(a,r)}return this},t.startTime=function(i){if(arguments.length){this._start=nn(i);var a=this.parent||this._dp;return a&&(a._sort||!this.parent)&&tr(a,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(Ci(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var a=this.parent||this._dp;return a?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?$d(a.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=FN);var a=Gn;return Gn=i,B_(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Gn=a,this},t.globalTime=function(i){for(var a=this,r=arguments.length?i:a.rawTime();a;)r=a._start+r/(Math.abs(a._ts)||1),a=a._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,gE(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var a=this._time;return this._rDelay=i,gE(this),a?this.time(a):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,a){return this.totalTime(fa(this,i),Ci(a))},t.restart=function(i,a){return this.play().totalTime(i?-this._delay:0,Ci(a)),this._dur||(this._zTime=-Ue),this},t.play=function(i,a){return i!=null&&this.seek(i,a),this.reversed(!1).paused(!1)},t.reverse=function(i,a){return i!=null&&this.seek(i||this.totalDuration(),a),this.reversed(!0).paused(!1)},t.pause=function(i,a){return i!=null&&this.seek(i,a),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ue:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ue,this},t.isActive=function(){var i=this.parent||this._dp,a=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=a&&r<this.endTime(!0)-Ue)},t.eventCallback=function(i,a,r){var s=this.vars;return arguments.length>1?(a?(s[i]=a,r&&(s[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=a)):delete s[i],this):s[i]},t.then=function(i){var a=this,r=a._prom;return new Promise(function(s){var o=ln(i)?i:RE,l=function(){var u=a.then;a.then=null,r&&r(),ln(o)&&(o=o(a))&&(o.then||o===a)&&(a.then=u),s(o),a.then=u};a._initted&&a.totalProgress()===1&&a._ts>=0||!a._tTime&&a._ts<0?l():a._prom=l})},t.kill=function(){Ku(this)},e})();Zi(rh.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ue,_prom:0,_ps:!1,_rts:1});var Qn=(function(e){xE(t,e);function t(i,a){var r;return i===void 0&&(i={}),r=e.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=Ci(i.sortChildren),an&&tr(i.parent||an,Lr(r),a),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&LE(Lr(r),i.scrollTrigger),r}var n=t.prototype;return n.to=function(a,r,s){return $u(0,arguments,this),this},n.from=function(a,r,s){return $u(1,arguments,this),this},n.fromTo=function(a,r,s,o){return $u(2,arguments,this),this},n.set=function(a,r,s){return r.duration=0,r.parent=this,ju(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new dn(a,r,fa(this,s),1),this},n.call=function(a,r,s){return tr(this,dn.delayedCall(0,a,r),s)},n.staggerTo=function(a,r,s,o,l,c,u){return s.duration=r,s.stagger=s.stagger||o,s.onComplete=c,s.onCompleteParams=u,s.parent=this,new dn(a,s,fa(this,l)),this},n.staggerFrom=function(a,r,s,o,l,c,u){return s.runBackwards=1,ju(s).immediateRender=Ci(s.immediateRender),this.staggerTo(a,r,s,o,l,c,u)},n.staggerFromTo=function(a,r,s,o,l,c,u,d){return o.startAt=s,ju(o).immediateRender=Ci(o.immediateRender),this.staggerTo(a,r,o,l,c,u,d)},n.render=function(a,r,s){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=a<=0?0:nn(a),d=this._zTime<0!=a<0&&(this._initted||!c),h,f,_,v,g,p,m,b,x,M,S,y;if(this!==an&&u>l&&a>=0&&(u=l),u!==this._tTime||s||d){if(o!==this._time&&c&&(u+=this._time-o,a+=this._time-o),h=u,x=this._start,b=this._ts,p=!b,d&&(c||(o=this._zTime),(a||!r)&&(this._zTime=a)),this._repeat){if(S=this._yoyo,g=c+this._rDelay,this._repeat<-1&&a<0)return this.totalTime(g*100+a,r,s);if(h=nn(u%g),u===l?(v=this._repeat,h=c):(M=nn(u/g),v=~~M,v&&v===M&&(h=c,v--),h>c&&(h=c)),M=Ql(this._tTime,g),!o&&this._tTime&&M!==v&&this._tTime-M*g-this._dur<=0&&(M=v),S&&v&1&&(h=c-h,y=1),v!==M&&!this._lock){var T=S&&M&1,A=T===(S&&v&1);if(v<M&&(T=!T),o=T?0:u%c?c:u,this._lock=1,this.render(o||(y?0:nn(v*g)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&qi(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,M=v),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,o=T?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=YN(this,nn(o),nn(h)),m&&(u-=h-(h=m._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=a,o=0),!o&&u&&c&&!r&&!M&&(qi(this,"onStart"),this._tTime!==u))return this;if(h>=o&&a>=0)for(f=this._first;f;){if(_=f._next,(f._act||h>=f._start)&&f._ts&&m!==f){if(f.parent!==this)return this.render(a,r,s);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,s),h!==this._time||!this._ts&&!p){m=0,_&&(u+=this._zTime=-Ue);break}}f=_}else{f=this._last;for(var C=a<0?a:h;f;){if(_=f._prev,(f._act||C<=f._end)&&f._ts&&m!==f){if(f.parent!==this)return this.render(a,r,s);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,s||Gn&&B_(f)),h!==this._time||!this._ts&&!p){m=0,_&&(u+=this._zTime=C?-Ue:Ue);break}}f=_}}if(m&&!r&&(this.pause(),m.render(h>=o?0:-Ue)._zTime=h>=o?1:-1,this._ts))return this._start=x,sp(this),this.render(a,r,s);this._onUpdate&&!r&&qi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(x===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((a||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Us(this,1),!r&&!(a<0&&!o)&&(u||o||!l)&&(qi(this,u===l&&a>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(a,r){var s=this;if(Ur(r)||(r=fa(this,r,a)),!(a instanceof rh)){if(jn(a))return a.forEach(function(o){return s.add(o,r)}),this;if(Mn(a))return this.addLabel(a,r);if(ln(a))a=dn.delayedCall(0,a);else return this}return this!==a?tr(this,a,r):this},n.getChildren=function(a,r,s,o){a===void 0&&(a=!0),r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=-da);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof dn?r&&l.push(c):(s&&l.push(c),a&&l.push.apply(l,c.getChildren(!0,r,s)))),c=c._next;return l},n.getById=function(a){for(var r=this.getChildren(1,1,1),s=r.length;s--;)if(r[s].vars.id===a)return r[s]},n.remove=function(a){return Mn(a)?this.removeLabel(a):ln(a)?this.killTweensOf(a):(a.parent===this&&rp(this,a),a===this._recent&&(this._recent=this._last),No(this))},n.totalTime=function(a,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(Ai.time-(this._ts>0?a/this._ts:(this.totalDuration()-a)/-this._ts))),e.prototype.totalTime.call(this,a,r),this._forcing=0,this):this._tTime},n.addLabel=function(a,r){return this.labels[a]=fa(this,r),this},n.removeLabel=function(a){return delete this.labels[a],this},n.addPause=function(a,r,s){var o=dn.delayedCall(0,r||ih,s);return o.data="isPause",this._hasPause=1,tr(this,o,fa(this,a))},n.removePause=function(a){var r=this._first;for(a=fa(this,a);r;)r._start===a&&r.data==="isPause"&&Us(r),r=r._next},n.killTweensOf=function(a,r,s){for(var o=this.getTweensOf(a,s),l=o.length;l--;)Ds!==o[l]&&o[l].kill(a,r);return this},n.getTweensOf=function(a,r){for(var s=[],o=pa(a),l=this._first,c=Ur(r),u;l;)l instanceof dn?kN(l._targets,o)&&(c?(!Ds||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&s.push(l):(u=l.getTweensOf(o,r)).length&&s.push.apply(s,u),l=l._next;return s},n.tweenTo=function(a,r){r=r||{};var s=this,o=fa(s,a),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,_=dn.to(s,Zi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale())||Ue,onStart:function(){if(s.pause(),!f){var g=r.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale());_._dur!==g&&jl(_,g,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,d||[])}},r));return h?_.render(0):_},n.tweenFromTo=function(a,r,s){return this.tweenTo(r,Zi({startAt:{time:fa(this,a)}},s))},n.recent=function(){return this._recent},n.nextLabel=function(a){return a===void 0&&(a=this._time),vE(this,fa(this,a))},n.previousLabel=function(a){return a===void 0&&(a=this._time),vE(this,fa(this,a),1)},n.currentLabel=function(a){return arguments.length?this.seek(a,!0):this.previousLabel(this._time+Ue)},n.shiftChildren=function(a,r,s){s===void 0&&(s=0);var o=this._first,l=this.labels,c;for(a=nn(a);o;)o._start>=s&&(o._start+=a,o._end+=a),o=o._next;if(r)for(c in l)l[c]>=s&&(l[c]+=a);return No(this)},n.invalidate=function(a){var r=this._first;for(this._lock=0;r;)r.invalidate(a),r=r._next;return e.prototype.invalidate.call(this,a)},n.clear=function(a){a===void 0&&(a=!0);for(var r=this._first,s;r;)s=r._next,this.remove(r),r=s;return this._dp&&(this._time=this._tTime=this._pTime=0),a&&(this.labels={}),No(this)},n.totalDuration=function(a){var r=0,s=this,o=s._last,l=da,c,u,d;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-a:a));if(s._dirty){for(d=s.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&s._sort&&o._ts&&!s._lock?(s._lock=1,tr(s,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!s._dp||d&&d.smoothChildTiming)&&(s._start+=nn(u/s._ts),s._time-=u,s._tTime-=u),s.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;jl(s,s===an&&s._time>r?s._time:r,1,1),s._dirty=0}return s._tDur},t.updateRoot=function(a){if(an._ts&&(AE(an,$d(a,an)),wE=Ai.frame),Ai.frame>=dE){dE+=Ri.autoSleep||120;var r=an._first;if((!r||!r._ts)&&Ri.autoSleep&&Ai._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Ai.sleep()}}},t})(rh);Zi(Qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var uD=function(t,n,i,a,r,s,o){var l=new di(this._pt,t,n,0,1,X_,null,r),c=0,u=0,d,h,f,_,v,g,p,m;for(l.b=i,l.e=a,i+="",a+="",(p=~a.indexOf("random("))&&(a=tc(a)),s&&(m=[i,a],s(m,t,n),i=m[0],a=m[1]),h=i.match(d_)||[];d=d_.exec(a);)_=d[0],v=a.substring(c,d.index),f?f=(f+1)%5:v.substr(-5)==="rgba("&&(f=1),_!==h[u++]&&(g=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:v||u===1?v:",",s:g,c:_.charAt(1)==="="?Uo(g,_)-g:parseFloat(_)-g,m:f&&f<4?Math.round:0},c=d_.lastIndex);return l.c=c<a.length?a.substring(c,a.length):"",l.fp=o,(D_.test(a)||p)&&(l.e=0),this._pt=l,l},k_=function(t,n,i,a,r,s,o,l,c,u){ln(a)&&(a=a(r||0,t,s));var d=t[n],h=i!=="get"?i:ln(d)?c?t[n.indexOf("set")||!ln(t["get"+n.substr(3)])?n:"get"+n.substr(3)](c):t[n]():d,f=ln(d)?c?mD:YE:V_,_;if(Mn(a)&&(~a.indexOf("random(")&&(a=tc(a)),a.charAt(1)==="="&&(_=Uo(h,a)+(Vn(h)||0),(_||_===0)&&(a=_))),!u||h!==a||A_)return!isNaN(h*a)&&a!==""?(_=new di(this._pt,t,n,+h||0,a-(h||0),typeof d=="boolean"?vD:ZE,0,f),c&&(_.fp=c),o&&_.modifier(o,this,t),this._pt=_):(!d&&!(n in t)&&ap(n,a),uD.call(this,t,n,h,a,f,l||Ri.stringFilter,c))},hD=function(t,n,i,a,r){if(ln(t)&&(t=th(t,r,n,i,a)),!er(t)||t.style&&t.nodeType||jn(t)||SE(t))return Mn(t)?th(t,r,n,i,a):t;var s={},o;for(o in t)s[o]=th(t[o],r,n,i,a);return s},H_=function(t,n,i,a,r,s){var o,l,c,u;if(wi[t]&&(o=new wi[t]).init(r,o.rawVars?n[t]:hD(n[t],a,r,s,i),i,a,s)!==!1&&(i._pt=l=new di(i._pt,r,t,0,1,o.render,o,0,o.priority),i!==Jl))for(c=i._ptLookup[i._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Ds,A_,G_=function e(t,n,i){var a=t.vars,r=a.ease,s=a.startAt,o=a.immediateRender,l=a.lazy,c=a.onUpdate,u=a.runBackwards,d=a.yoyoEase,h=a.keyframes,f=a.autoRevert,_=t._dur,v=t._startAt,g=t._targets,p=t.parent,m=p&&p.data==="nested"?p.vars.targets:g,b=t._overwrite==="auto"&&!C_,x=t.timeline,M=a.easeReverse||d,S,y,T,A,C,L,O,F,D,U,z,P,$;if(x&&(!h||!r)&&(r="none"),t._ease=Do(r,eh.ease),t._rEase=M&&(Do(M)||t._ease),t._from=!x&&!!a.runBackwards,t._from&&(t.ratio=1),!x||h&&!a.stagger){if(F=g[0]?Os(g[0]).harness:0,P=F&&a[F.prop],S=jd(a,O_),v&&(v._zTime<0&&v.progress(1),n<0&&u&&o&&!f?v.render(-1,!0):v.revert(u&&_?Yd:zN),v._lazy=0),s){if(Us(t._startAt=dn.set(g,Zi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!v&&Ci(l),startAt:null,delay:0,onUpdate:c&&function(){return qi(t,"onUpdate")},stagger:0},s))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Gn||!o&&!f)&&t._startAt.revert(Yd),o&&_&&n<=0&&i<=0){n&&(t._zTime=n);return}}else if(u&&_&&!v){if(n&&(o=!1),T=Zi({overwrite:!1,data:"isFromStart",lazy:o&&!v&&Ci(l),immediateRender:o,stagger:0,parent:p},S),P&&(T[F.prop]=P),Us(t._startAt=dn.set(g,T)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Gn?t._startAt.revert(Yd):t._startAt.render(-1,!0)),t._zTime=n,!o)e(t._startAt,Ue,Ue);else if(!n)return}for(t._pt=t._ptCache=0,l=_&&Ci(l)||l&&!_,y=0;y<g.length;y++){if(C=g[y],O=C._gsap||P_(g)[y]._gsap,t._ptLookup[y]=U={},S_[O.id]&&Ls.length&&Qd(),z=m===g?y:m.indexOf(C),F&&(D=new F).init(C,P||S,t,z,m)!==!1&&(t._pt=A=new di(t._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(k){U[k]=A}),D.priority&&(L=1)),!F||P)for(T in S)wi[T]&&(D=H_(T,S,t,z,C,m))?D.priority&&(L=1):U[T]=A=k_.call(t,C,T,"get",S[T],z,m,0,a.stringFilter);t._op&&t._op[y]&&t.kill(C,t._op[y]),b&&t._pt&&(Ds=t,an.killTweensOf(C,U,t.globalTime(n)),$=!t.parent,Ds=0),t._pt&&l&&(S_[O.id]=1)}L&&q_(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,h&&n<=0&&x.render(da,!0,!0)},fD=function(t,n,i,a,r,s,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[n],u,d,h,f;if(!c)for(c=t._ptCache[n]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][n],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==n&&u.fp!==n;)u=u._next;if(!u)return A_=1,t.vars[n]="+=0",G_(t,o),A_=0,l?nh(n+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(a||a===0)&&!r?a:u.s+(a||0)+s*u.c,u.c=i-u.s,d.e&&(d.e=cn(i)+Vn(d.e)),d.b&&(d.b=u.s+Vn(d.b))},dD=function(t,n){var i=t[0]?Os(t[0]).harness:0,a=i&&i.aliases,r,s,o,l;if(!a)return n;r=Kl({},n);for(s in a)if(s in r)for(l=a[s].split(","),o=l.length;o--;)r[l[o]]=r[s];return r},pD=function(t,n,i,a){var r=n.ease||a||"power1.inOut",s,o;if(jn(n))o=i[t]||(i[t]=[]),n.forEach(function(l,c){return o.push({t:c/(n.length-1)*100,v:l,e:r})});else for(s in n)o=i[s]||(i[s]=[]),s==="ease"||o.push({t:parseFloat(t),v:n[s],e:r})},th=function(t,n,i,a,r){return ln(t)?t.call(n,i,a,r):Mn(t)&&~t.indexOf("random(")?tc(t):t},ep=U_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",qE={};fi(ep+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return qE[e]=1});ep=ep.split(",");var dn=(function(e){xE(t,e);function t(i,a,r,s){var o;typeof a=="number"&&(r.duration=a,a=r,r=null),o=e.call(this,s?a:ju(a))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,_=l.keyframes,v=l.defaults,g=l.scrollTrigger,p=a.parent||an,m=(jn(i)||SE(i)?Ur(i[0]):"length"in a)?[i]:pa(i),b,x,M,S,y,T,A,C;if(o._targets=m.length?P_(m):nh("GSAP target "+i+" not found. https://gsap.com",!Ri.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||h||qd(c)||qd(u)){a=o.vars;var L=a.easeReverse||a.yoyoEase;if(b=o.timeline=new Qn({data:"nested",defaults:v||{},targets:p&&p.data==="nested"?p.vars.targets:m}),b.kill(),b.parent=b._dp=Lr(o),b._start=0,h||qd(c)||qd(u)){if(S=m.length,A=h&&IE(h),er(h))for(y in h)~ep.indexOf(y)&&(C||(C={}),C[y]=h[y]);for(x=0;x<S;x++)M=jd(a,qE),M.stagger=0,L&&(M.easeReverse=L),C&&Kl(M,C),T=m[x],M.duration=+th(c,Lr(o),x,T,m),M.delay=(+th(u,Lr(o),x,T,m)||0)-o._delay,!h&&S===1&&M.delay&&(o._delay=u=M.delay,o._start+=u,M.delay=0),b.to(T,M,A?A(x,T,m):0),b._ease=ge.none;b.duration()?c=u=0:o.timeline=0}else if(_){ju(Zi(b.vars.defaults,{ease:"none"})),b._ease=Do(_.ease||a.ease||"none");var O=0,F,D,U;if(jn(_))_.forEach(function(z){return b.to(m,z,">")}),b.duration();else{M={};for(y in _)y==="ease"||y==="easeEach"||pD(y,_[y],M,_.easeEach);for(y in M)for(F=M[y].sort(function(z,P){return z.t-P.t}),O=0,x=0;x<F.length;x++)D=F[x],U={ease:D.e,duration:(D.t-(x?F[x-1].t:0))/100*c},U[y]=D.v,b.to(m,U,O),O+=U.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!C_&&(Ds=Lr(o),an.killTweensOf(m),Ds=0),tr(p,Lr(o),r),a.reversed&&o.reverse(),a.paused&&o.paused(!0),(d||!c&&!_&&o._start===nn(p._time)&&Ci(d)&&XN(Lr(o))&&p.data!=="nested")&&(o._tTime=-Ue,o.render(Math.max(0,-u)||0)),g&&LE(Lr(o),g),o}var n=t.prototype;return n.render=function(a,r,s){var o=this._time,l=this._tDur,c=this._dur,u=a<0,d=a>l-Ue&&!u?l:a<Ue?0:a,h,f,_,v,g,p,m,b;if(!c)qN(this,a,r,s);else if(d!==this._tTime||!a||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,b=this.timeline,this._repeat){if(v=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(v*100+a,r,s);if(h=nn(d%v),d===l?(_=this._repeat,h=c):(g=nn(d/v),_=~~g,_&&_===g?(h=c,_--):h>c&&(h=c)),p=this._yoyo&&_&1,p&&(h=c-h),g=Ql(this._tTime,v),h===o&&!s&&this._initted&&_===g)return this._tTime=d,this;_!==g&&this.vars.repeatRefresh&&!p&&!this._lock&&h!==v&&this._initted&&(this._lock=s=1,this.render(nn(v*_),!0).invalidate()._lock=0)}if(!this._initted){if(OE(this,u?a:h,s,r,d))return this._tTime=0,this;if(o!==this._time&&!(s&&this.vars.repeatRefresh&&_!==g))return this;if(c!==this._dur)return this.render(a,r,s)}if(this._rEase){var x=h<o;if(x!==this._inv){var M=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(x?-1:1)/M:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(h/c);if(this._from&&(this.ratio=m=1-m),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!g&&(qi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(m,f.d),f=f._next;b&&b.render(a<0?a:b._dur*b._ease(h/this._dur),r,s)||this._startAt&&(this._zTime=a),this._onUpdate&&!r&&(u&&M_(this,a,r,s),qi(this,"onUpdate")),this._repeat&&_!==g&&this.vars.onRepeat&&!r&&this.parent&&qi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&M_(this,a,!0,!0),(a||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Us(this,1),!r&&!(u&&!o)&&(d||o||p)&&(qi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(a){return(!a||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(a),e.prototype.invalidate.call(this,a)},n.resetTo=function(a,r,s,o,l){ah||Ai.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||G_(this,c),u=this._ease(c/this._dur),fD(this,a,r,s,o,u,c,l)?this.resetTo(a,r,s,o,1):(op(this,0),this.parent||NE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(a,r){if(r===void 0&&(r="all"),!a&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ku(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Gn),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(a,r,Ds&&Ds.vars.overwrite!==!0)._first||Ku(this),this.parent&&s!==this.timeline.totalDuration()&&jl(this,this._dur*this.timeline._tDur/s,0,1),this}var o=this._targets,l=a?pa(a):o,c=this._ptLookup,u=this._pt,d,h,f,_,v,g,p;if((!r||r==="all")&&GN(o,l))return r==="all"&&(this._pt=0),Ku(this);for(d=this._op=this._op||[],r!=="all"&&(Mn(r)&&(v={},fi(r,function(m){return v[m]=1}),r=v),r=dD(o,r)),p=o.length;p--;)if(~l.indexOf(o[p])){h=c[p],r==="all"?(d[p]=r,_=h,f={}):(f=d[p]=d[p]||{},_=r);for(v in _)g=h&&h[v],g&&((!("kill"in g.d)||g.d.kill(v)===!0)&&rp(this,g,"_pt"),delete h[v]),f!=="all"&&(f[v]=1)}return this._initted&&!this._pt&&u&&Ku(this),this},t.to=function(a,r){return new t(a,r,arguments[2])},t.from=function(a,r){return $u(1,arguments)},t.delayedCall=function(a,r,s,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:a,onComplete:r,onReverseComplete:r,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:o})},t.fromTo=function(a,r,s){return $u(2,arguments)},t.set=function(a,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(a,r)},t.killTweensOf=function(a,r,s){return an.killTweensOf(a,r,s)},t})(rh);Zi(dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});fi("staggerTo,staggerFrom,staggerFromTo",function(e){dn[e]=function(){var t=new Qn,n=T_.call(arguments,0);return n.splice(e==="staggerFromTo"?5:4,0,0),t[e].apply(t,n)}});var V_=function(t,n,i){return t[n]=i},YE=function(t,n,i){return t[n](i)},mD=function(t,n,i,a){return t[n](a.fp,i)},gD=function(t,n,i){return t.setAttribute(n,i)},lp=function(t,n){return ln(t[n])?YE:ip(t[n])&&t.setAttribute?gD:V_},ZE=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},vD=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},X_=function(t,n){var i=n._pt,a="";if(!t&&n.b)a=n.b;else if(t===1&&n.e)a=n.e;else{for(;i;)a=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+a,i=i._next;a+=n.c}n.set(n.t,n.p,a,n)},W_=function(t,n){for(var i=n._pt;i;)i.r(t,i.d),i=i._next},_D=function(t,n,i,a){for(var r=this._pt,s;r;)s=r._next,r.p===a&&r.modifier(t,n,i),r=s},yD=function(t){for(var n=this._pt,i,a;n;)a=n._next,n.p===t&&!n.op||n.op===t?rp(this,n,"_pt"):n.dep||(i=1),n=a;return!i},xD=function(t,n,i,a){a.mSet(t,n,a.m.call(a.tween,i,a.mt),a)},q_=function(t){for(var n=t._pt,i,a,r,s;n;){for(i=n._next,a=r;a&&a.pr>n.pr;)a=a._next;(n._prev=a?a._prev:s)?n._prev._next=n:r=n,(n._next=a)?a._prev=n:s=n,n=i}t._pt=r},di=(function(){function e(n,i,a,r,s,o,l,c,u){this.t=i,this.s=r,this.c=s,this.p=a,this.r=o||ZE,this.d=l||this,this.set=c||V_,this.pr=u||0,this._next=n,n&&(n._prev=this)}var t=e.prototype;return t.modifier=function(i,a,r){this.mSet=this.mSet||this.set,this.set=xD,this.m=i,this.mt=r,this.tween=a},e})();fi(U_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(e){return O_[e]=1});Yi.TweenMax=Yi.TweenLite=dn;Yi.TimelineLite=Yi.TimelineMax=Qn;an=new Qn({sortChildren:!1,defaults:eh,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ri.stringFilter=z_;var Lo=[],Jd={},bD=[],yE=0,SD=0,__=function(t){return(Jd[t]||bD).map(function(n){return n()})},sh=function(){var t=Date.now(),n=[];t-yE>2&&(__("matchMediaInit"),Lo.forEach(function(i){var a=i.queries,r=i.conditions,s,o,l,c;for(o in a)s=$a.matchMedia(a[o]).matches,s&&(l=1),s!==r[o]&&(r[o]=s,c=1);c&&(i.revert(),l&&n.push(i))}),__("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(a){return i.add(null,a)})}),yE=t,__("matchMedia"))},JE=(function(){function e(n,i){this.selector=i&&E_(i),this.data=[],this._r=[],this.isReverted=!1,this.id=SD++,n&&this.add(n)}var t=e.prototype;return t.add=function(i,a,r){ln(i)&&(r=a,a=i,i=ln);var s=this,o=function(){var c=Ke,u=s.selector,d;return c&&c!==s&&c.data.push(s),r&&(s.selector=E_(r)),Ke=s,d=a.apply(s,arguments),ln(d)&&s._r.push(d),Ke=c,s.selector=u,s.isReverted=!1,d};return s.last=o,i===ln?o(s,function(l){return s.add(null,l)}):i?s[i]=o:o},t.ignore=function(i){var a=Ke;Ke=null,i(this),Ke=a},t.getTweens=function(){var i=[];return this.data.forEach(function(a){return a instanceof e?i.push.apply(i,a.getTweens()):a instanceof dn&&!(a.parent&&a.parent.data==="nested")&&i.push(a)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,a){var r=this;if(i?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Qn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof dn)&&c.revert&&c.revert(i);r._r.forEach(function(u){return u(i,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),a){for(var s=Lo.length;s--;)Lo[s].id===this.id&&Lo.splice(s,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(sh):o.removeEventListener("change",sh)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},e})(),MD=(function(){function e(n){this.contexts=[],this.scope=n,Ke&&Ke.data.push(this)}var t=e.prototype;return t.add=function(i,a,r){er(i)||(i={matches:i});var s=new JE(0,r||this.scope),o=s.conditions={},l,c,u;Ke&&!s.selector&&(s.selector=Ke.selector),this.contexts.push(s),a=s.add("onMatch",a),s.queries=i;for(c in i)c==="all"?u=1:(l=$a.matchMedia(i[c]),l&&(Lo.indexOf(s)<0&&Lo.push(s),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(sh):l.addEventListener("change",sh),(s._mqs||(s._mqs=[])).push(l)));return u&&a(s,function(d){return s.add(null,d)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(a){return a.kill(i,!0)})},e})(),np={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];n.forEach(function(a){return GE(a)})},timeline:function(t){return new Qn(t)},getTweensOf:function(t,n){return an.getTweensOf(t,n)},getProperty:function(t,n,i,a){Mn(t)&&(t=pa(t)[0]);var r=Os(t||{}).get,s=i?RE:CE;return i==="native"&&(i=""),t&&(n?s((wi[n]&&wi[n].get||r)(t,n,i,a)):function(o,l,c){return s((wi[o]&&wi[o].get||r)(t,o,l,c))})},quickSetter:function(t,n,i){if(t=pa(t),t.length>1){var a=t.map(function(u){return $n.quickSetter(u,n,i)}),r=a.length;return function(u){for(var d=r;d--;)a[d](u)}}t=t[0]||{};var s=wi[n],o=Os(t),l=o.harness&&(o.harness.aliases||{})[n]||n,c=s?function(u){var d=new s;Jl._pt=0,d.init(t,i?u+i:u,Jl,0,[t]),d.render(1,d),Jl._pt&&W_(1,Jl)}:o.set(t,l);return s?c:function(u){return c(t,l,i?u+i:u,o,1)}},quickTo:function(t,n,i){var a,r=$n.to(t,Zi((a={},a[n]="+=0.1",a.paused=!0,a.stagger=0,a),i||{})),s=function(l,c,u){return r.resetTo(n,l,c,u)};return s.tween=r,s},isTweening:function(t){return an.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Do(t.ease,eh.ease)),pE(eh,t||{})},config:function(t){return pE(Ri,t||{})},registerEffect:function(t){var n=t.name,i=t.effect,a=t.plugins,r=t.defaults,s=t.extendTimeline;(a||"").split(",").forEach(function(o){return o&&!wi[o]&&!Yi[o]&&nh(n+" effect requires "+o+" plugin.")}),p_[n]=function(o,l,c){return i(pa(o),Zi(l||{},r),c)},s&&(Qn.prototype[n]=function(o,l,c){return this.add(p_[n](o,er(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,n){ge[t]=Do(n)},parseEase:function(t,n){return arguments.length?Do(t,n):ge},getById:function(t){return an.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var i=new Qn(t),a,r;for(i.smoothChildTiming=Ci(t.smoothChildTiming),an.remove(i),i._dp=0,i._time=i._tTime=an._time,a=an._first;a;)r=a._next,(n||!(!a._dur&&a instanceof dn&&a.vars.onComplete===a._targets[0]))&&tr(i,a,a._start-a._delay),a=r;return tr(an,i,0),i},context:function(t,n){return t?new JE(t,n):Ke},matchMedia:function(t){return new MD(t)},matchMediaRefresh:function(){return Lo.forEach(function(t){var n=t.conditions,i,a;for(a in n)n[a]&&(n[a]=!1,i=1);i&&t.revert()})||sh()},addEventListener:function(t,n){var i=Jd[t]||(Jd[t]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(t,n){var i=Jd[t],a=i&&i.indexOf(n);a>=0&&i.splice(a,1)},utils:{wrap:tD,wrapYoyo:eD,distribute:IE,random:zE,snap:BE,normalize:$N,getUnit:Vn,clamp:JN,splitColor:VE,toArray:pa,selector:E_,mapRange:kE,pipe:QN,unitize:jN,interpolate:nD,shuffle:PE},install:TE,effects:p_,ticker:Ai,updateRoot:Qn.updateRoot,plugins:wi,globalTimeline:an,core:{PropTween:di,globals:EE,Tween:dn,Timeline:Qn,Animation:rh,getCache:Os,_removeLinkedListItem:rp,reverting:function(){return Gn},context:function(t){return t&&Ke&&(Ke.data.push(t),t._ctx=Ke),Ke},suppressOverwrites:function(t){return C_=t}}};fi("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return np[e]=dn[e]});Ai.add(Qn.updateRoot);Jl=np.to({},{duration:0});var TD=function(t,n){for(var i=t._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},ED=function(t,n){var i=t._targets,a,r,s;for(a in n)for(r=i.length;r--;)s=t._ptLookup[r][a],s&&(s=s.d)&&(s._pt&&(s=TD(s,a)),s&&s.modifier&&s.modifier(n[a],t,i[r],a))},y_=function(t,n){return{name:t,headless:1,rawVars:1,init:function(a,r,s){s._onInit=function(o){var l,c;if(Mn(r)&&(l={},fi(r,function(u){return l[u]=1}),r=l),n){l={};for(c in r)l[c]=n(r[c]);r=l}ED(o,r)}}}},$n=np.registerPlugin({name:"attr",init:function(t,n,i,a,r){var s,o,l;this.tween=i;for(s in n)l=t.getAttribute(s)||"",o=this.add(t,"setAttribute",(l||0)+"",n[s],a,r,0,0,s),o.op=s,o.b=l,this._props.push(s)},render:function(t,n){for(var i=n._pt;i;)Gn?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,n){for(var i=n.length;i--;)this.add(t,i,t[i]||0,n[i],0,0,0,0,0,1)}},y_("roundProps",w_),y_("modifiers"),y_("snap",BE))||np;dn.version=Qn.version=$n.version="3.15.1";ME=1;R_()&&$l();var wD=ge.Power0,AD=ge.Power1,CD=ge.Power2,RD=ge.Power3,ND=ge.Power4,DD=ge.Linear,LD=ge.Quad,OD=ge.Cubic,UD=ge.Quart,PD=ge.Quint,ID=ge.Strong,BD=ge.Elastic,zD=ge.Back,FD=ge.SteppedEase,kD=ge.Bounce,HD=ge.Sine,GD=ge.Expo,VD=ge.Circ;var KE,Is,nc,j_,Fo,XD,QE,$_,WD=function(){return typeof window<"u"},Ir={},zo=180/Math.PI,ic=Math.PI/180,ec=Math.atan2,jE=1e8,ty=/([A-Z])/g,qD=/(left|right|width|margin|padding|x)/i,YD=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Z_=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},ZD=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},JD=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},KD=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},QD=function(t,n){var i=n.s+n.c*t;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},sw=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},ow=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},jD=function(t,n,i){return t.style[n]=i},$D=function(t,n,i){return t.style.setProperty(n,i)},tL=function(t,n,i){return t._gsap[n]=i},eL=function(t,n,i){return t._gsap.scaleX=t._gsap.scaleY=i},nL=function(t,n,i,a,r){var s=t._gsap;s.scaleX=s.scaleY=i,s.renderTransform(r,s)},iL=function(t,n,i,a,r){var s=t._gsap;s[n]=i,s.renderTransform(r,s)},rn="transform",Ni=rn+"Origin",aL=function e(t,n){var i=this,a=this.target,r=a.style,s=a._gsap;if(t in Ir&&r){if(this.tfm=this.tfm||{},t!=="transform")t=nr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=Pr(a,o)}):this.tfm[t]=s.x?s[t]:Pr(a,t),t===Ni&&(this.tfm.zOrigin=s.zOrigin);else return nr.transform.split(",").forEach(function(o){return e.call(i,o,n)});if(this.props.indexOf(rn)>=0)return;s.svg&&(this.svgo=a.getAttribute("data-svg-origin"),this.props.push(Ni,n,"")),t=rn}(r||n)&&this.props.push(t,n,r[t])},lw=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},rL=function(){var t=this.props,n=this.target,i=n.style,a=n._gsap,r,s;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?n[t[r]](t[r+2]):n[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(ty,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)a[s]=this.tfm[s];a.svg&&(a.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),r=$_(),(!r||!r.isStart)&&!i[rn]&&(lw(i),a.zOrigin&&i[Ni]&&(i[Ni]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}},cw=function(t,n){var i={target:t,props:[],revert:rL,save:aL};return t._gsap||$n.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(a){return i.save(a)}),i},uw,J_=function(t,n){var i=Is.createElementNS?Is.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Is.createElement(t);return i&&i.style?i:Is.createElement(t)},Ji=function e(t,n,i){var a=getComputedStyle(t);return a[n]||a.getPropertyValue(n.replace(ty,"-$1").toLowerCase())||a.getPropertyValue(n)||!i&&e(t,ac(n)||n,1)||""},$E="O,Moz,ms,Ms,Webkit".split(","),ac=function(t,n,i){var a=n||Fo,r=a.style,s=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);s--&&!($E[s]+t in r););return s<0?null:(s===3?"ms":s>=0?$E[s]:"")+t},K_=function(){WD()&&window.document&&(KE=window,Is=KE.document,nc=Is.documentElement,Fo=J_("div")||{style:{}},XD=J_("div"),rn=ac(rn),Ni=rn+"Origin",Fo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",uw=!!ac("perspective"),$_=$n.core.reverting,j_=1)},tw=function(t){var n=t.ownerSVGElement,i=J_("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),a=t.cloneNode(!0),r;a.style.display="block",i.appendChild(a),nc.appendChild(i);try{r=a.getBBox()}catch{}return i.removeChild(a),nc.removeChild(i),r},ew=function(t,n){for(var i=n.length;i--;)if(t.hasAttribute(n[i]))return t.getAttribute(n[i])},hw=function(t){var n,i;try{n=t.getBBox()}catch{n=tw(t),i=1}return n&&(n.width||n.height)||i||(n=tw(t)),n&&!n.width&&!n.x&&!n.y?{x:+ew(t,["x","cx","x1"])||0,y:+ew(t,["y","cy","y1"])||0,width:0,height:0}:n},fw=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&hw(t))},zs=function(t,n){if(n){var i=t.style,a;n in Ir&&n!==Ni&&(n=rn),i.removeProperty?(a=n.substr(0,2),(a==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(a==="--"?n:n.replace(ty,"-$1").toLowerCase())):i.removeAttribute(n)}},Bs=function(t,n,i,a,r,s){var o=new di(t._pt,n,i,0,1,s?ow:sw);return t._pt=o,o.b=a,o.e=r,t._props.push(i),o},nw={deg:1,rad:1,turn:1},sL={grid:1,flex:1},Fs=function e(t,n,i,a){var r=parseFloat(i)||0,s=(i+"").trim().substr((r+"").length)||"px",o=Fo.style,l=qD.test(n),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=a==="px",f=a==="%",_,v,g,p;if(a===s||!r||nw[a]||nw[s])return r;if(s!=="px"&&!h&&(r=e(t,n,i,"px")),p=t.getCTM&&fw(t),(f||s==="%")&&(Ir[n]||~n.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[u],cn(f?r/_*d:r/100*_);if(o[l?"width":"height"]=d+(h?s:a),v=a!=="rem"&&~n.indexOf("adius")||a==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(v=(t.ownerSVGElement||{}).parentNode),(!v||v===Is||!v.appendChild)&&(v=Is.body),g=v._gsap,g&&f&&g.width&&l&&g.time===Ai.time&&!g.uncache)return cn(r/g.width*d);if(f&&(n==="height"||n==="width")){var m=t.style[n];t.style[n]=d+a,_=t[u],m?t.style[n]=m:zs(t,n)}else(f||s==="%")&&!sL[Ji(v,"display")]&&(o.position=Ji(t,"position")),v===t&&(o.position="static"),v.appendChild(Fo),_=Fo[u],v.removeChild(Fo),o.position="absolute";return l&&f&&(g=Os(v),g.time=Ai.time,g.width=v[u]),cn(h?_*r/d:_&&r?d/_*r:0)},Pr=function(t,n,i,a){var r;return j_||K_(),n in nr&&n!=="transform"&&(n=nr[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ir[n]&&n!=="transform"?(r=uh(t,a),r=n!=="transformOrigin"?r[n]:r.svg?r.origin:up(Ji(t,Ni))+" "+r.zOrigin+"px"):(r=t.style[n],(!r||r==="auto"||a||~(r+"").indexOf("calc("))&&(r=cp[n]&&cp[n](t,n,i)||Ji(t,n)||I_(t,n)||(n==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Fs(t,n,r,i)+i:r},oL=function(t,n,i,a){if(!i||i==="none"){var r=ac(n,t,1),s=r&&Ji(t,r,1);s&&s!==i?(n=r,i=s):n==="borderColor"&&(i=Ji(t,"borderTopColor"))}var o=new di(this._pt,t.style,n,0,1,X_),l=0,c=0,u,d,h,f,_,v,g,p,m,b,x,M;if(o.b=i,o.e=a,i+="",a+="",a.substring(0,6)==="var(--"&&(a=Ji(t,a.substring(4,a.indexOf(")")))),a==="auto"&&(v=t.style[n],t.style[n]=a,a=Ji(t,n)||a,v?t.style[n]=v:zs(t,n)),u=[i,a],z_(u),i=u[0],a=u[1],h=i.match(Oo)||[],M=a.match(Oo)||[],M.length){for(;d=Oo.exec(a);)g=d[0],m=a.substring(l,d.index),_?_=(_+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(_=1),g!==(v=h[c++]||"")&&(f=parseFloat(v)||0,x=v.substr((f+"").length),g.charAt(1)==="="&&(g=Uo(f,g)+x),p=parseFloat(g),b=g.substr((p+"").length),l=Oo.lastIndex-b.length,b||(b=b||Ri.units[n]||x,l===a.length&&(a+=b,o.e+=b)),x!==b&&(f=Fs(t,n,v,b)||0),o._pt={_next:o._pt,p:m||c===1?m:",",s:f,c:p-f,m:_&&_<4||n==="zIndex"?Math.round:0});o.c=l<a.length?a.substring(l,a.length):""}else o.r=n==="display"&&a==="none"?ow:sw;return D_.test(a)&&(o.e=0),this._pt=o,o},iw={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},lL=function(t){var n=t.split(" "),i=n[0],a=n[1]||"50%";return(i==="top"||i==="bottom"||a==="left"||a==="right")&&(t=i,i=a,a=t),n[0]=iw[i]||i,n[1]=iw[a]||a,n.join(" ")},cL=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,a=i.style,r=n.u,s=i._gsap,o,l,c;if(r==="all"||r===!0)a.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Ir[o]&&(l=1,o=o==="transformOrigin"?Ni:rn),zs(i,o);l&&(zs(i,rn),s&&(s.svg&&i.removeAttribute("transform"),a.scale=a.rotate=a.translate="none",uh(i,1),s.uncache=1,lw(a)))}},cp={clearProps:function(t,n,i,a,r){if(r.data!=="isFromStart"){var s=t._pt=new di(t._pt,n,i,0,0,cL);return s.u=a,s.pr=-10,s.tween=r,t._props.push(i),1}}},ch=[1,0,0,1,0,0],dw={},pw=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},aw=function(t){var n=Ji(t,rn);return pw(n)?ch:n.substr(7).match(N_).map(cn)},ey=function(t,n){var i=t._gsap||Os(t),a=t.style,r=aw(t),s,o,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ch:r):(r===ch&&!t.offsetParent&&t!==nc&&!i.svg&&(l=a.display,a.display="block",s=t.parentNode,(!s||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,nc.appendChild(t)),r=aw(t),l?a.display=l:zs(t,"display"),c&&(o?s.insertBefore(t,o):s?s.appendChild(t):nc.removeChild(t))),n&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Q_=function(t,n,i,a,r,s){var o=t._gsap,l=r||ey(t,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],_=l[1],v=l[2],g=l[3],p=l[4],m=l[5],b=n.split(" "),x=parseFloat(b[0])||0,M=parseFloat(b[1])||0,S,y,T,A;i?l!==ch&&(y=f*g-_*v)&&(T=x*(g/y)+M*(-v/y)+(v*m-g*p)/y,A=x*(-_/y)+M*(f/y)-(f*m-_*p)/y,x=T,M=A):(S=hw(t),x=S.x+(~b[0].indexOf("%")?x/100*S.width:x),M=S.y+(~(b[1]||b[0]).indexOf("%")?M/100*S.height:M)),a||a!==!1&&o.smooth?(p=x-c,m=M-u,o.xOffset=d+(p*f+m*v)-p,o.yOffset=h+(p*_+m*g)-m):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=M,o.smooth=!!a,o.origin=n,o.originIsAbsolute=!!i,t.style[Ni]="0px 0px",s&&(Bs(s,o,"xOrigin",c,x),Bs(s,o,"yOrigin",u,M),Bs(s,o,"xOffset",d,o.xOffset),Bs(s,o,"yOffset",h,o.yOffset)),t.setAttribute("data-svg-origin",x+" "+M)},uh=function(t,n){var i=t._gsap||new F_(t);if("x"in i&&!n&&!i.uncache)return i;var a=t.style,r=i.scaleX<0,s="px",o="deg",l=getComputedStyle(t),c=Ji(t,Ni)||"0",u,d,h,f,_,v,g,p,m,b,x,M,S,y,T,A,C,L,O,F,D,U,z,P,$,k,J,tt,mt,_t,X,rt;return u=d=h=v=g=p=m=b=x=0,f=_=1,i.svg=!!(t.getCTM&&fw(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(a[rn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[rn]!=="none"?l[rn]:"")),a.scale=a.rotate=a.translate="none"),y=ey(t,i.svg),i.svg&&(i.uncache?($=t.getBBox(),c=i.xOrigin-$.x+"px "+(i.yOrigin-$.y)+"px",P=""):P=!n&&t.getAttribute("data-svg-origin"),Q_(t,P||c,!!P||i.originIsAbsolute,i.smooth!==!1,y)),M=i.xOrigin||0,S=i.yOrigin||0,y!==ch&&(L=y[0],O=y[1],F=y[2],D=y[3],u=U=y[4],d=z=y[5],y.length===6?(f=Math.sqrt(L*L+O*O),_=Math.sqrt(D*D+F*F),v=L||O?ec(O,L)*zo:0,m=F||D?ec(F,D)*zo+v:0,m&&(_*=Math.abs(Math.cos(m*ic))),i.svg&&(u-=M-(M*L+S*F),d-=S-(M*O+S*D))):(rt=y[6],_t=y[7],J=y[8],tt=y[9],mt=y[10],X=y[11],u=y[12],d=y[13],h=y[14],T=ec(rt,mt),g=T*zo,T&&(A=Math.cos(-T),C=Math.sin(-T),P=U*A+J*C,$=z*A+tt*C,k=rt*A+mt*C,J=U*-C+J*A,tt=z*-C+tt*A,mt=rt*-C+mt*A,X=_t*-C+X*A,U=P,z=$,rt=k),T=ec(-F,mt),p=T*zo,T&&(A=Math.cos(-T),C=Math.sin(-T),P=L*A-J*C,$=O*A-tt*C,k=F*A-mt*C,X=D*C+X*A,L=P,O=$,F=k),T=ec(O,L),v=T*zo,T&&(A=Math.cos(T),C=Math.sin(T),P=L*A+O*C,$=U*A+z*C,O=O*A-L*C,z=z*A-U*C,L=P,U=$),g&&Math.abs(g)+Math.abs(v)>359.9&&(g=v=0,p=180-p),f=cn(Math.sqrt(L*L+O*O+F*F)),_=cn(Math.sqrt(z*z+rt*rt)),T=ec(U,z),m=Math.abs(T)>2e-4?T*zo:0,x=X?1/(X<0?-X:X):0),i.svg&&(P=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!pw(Ji(t,rn)),P&&t.setAttribute("transform",P))),Math.abs(m)>90&&Math.abs(m)<270&&(r?(f*=-1,m+=v<=0?180:-180,v+=v<=0?180:-180):(_*=-1,m+=m<=0?180:-180)),n=n||i.uncache,i.x=u-((i.xPercent=u&&(!n&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+s,i.y=d-((i.yPercent=d&&(!n&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+s,i.z=h+s,i.scaleX=cn(f),i.scaleY=cn(_),i.rotation=cn(v)+o,i.rotationX=cn(g)+o,i.rotationY=cn(p)+o,i.skewX=m+o,i.skewY=b+o,i.transformPerspective=x+s,(i.zOrigin=parseFloat(c.split(" ")[2])||!n&&i.zOrigin||0)&&(a[Ni]=up(c)),i.xOffset=i.yOffset=0,i.force3D=Ri.force3D,i.renderTransform=i.svg?hL:uw?mw:uL,i.uncache=0,i},up=function(t){return(t=t.split(" "))[0]+" "+t[1]},Y_=function(t,n,i){var a=Vn(n);return cn(parseFloat(n)+parseFloat(Fs(t,"x",i+"px",a)))+a},uL=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,mw(t,n)},Io="0deg",lh="0px",Bo=") ",mw=function(t,n){var i=n||this,a=i.xPercent,r=i.yPercent,s=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,d=i.rotationX,h=i.skewX,f=i.skewY,_=i.scaleX,v=i.scaleY,g=i.transformPerspective,p=i.force3D,m=i.target,b=i.zOrigin,x="",M=p==="auto"&&t&&t!==1||p===!0;if(b&&(d!==Io||u!==Io)){var S=parseFloat(u)*ic,y=Math.sin(S),T=Math.cos(S),A;S=parseFloat(d)*ic,A=Math.cos(S),s=Y_(m,s,y*A*-b),o=Y_(m,o,-Math.sin(S)*-b),l=Y_(m,l,T*A*-b+b)}g!==lh&&(x+="perspective("+g+Bo),(a||r)&&(x+="translate("+a+"%, "+r+"%) "),(M||s!==lh||o!==lh||l!==lh)&&(x+=l!==lh||M?"translate3d("+s+", "+o+", "+l+") ":"translate("+s+", "+o+Bo),c!==Io&&(x+="rotate("+c+Bo),u!==Io&&(x+="rotateY("+u+Bo),d!==Io&&(x+="rotateX("+d+Bo),(h!==Io||f!==Io)&&(x+="skew("+h+", "+f+Bo),(_!==1||v!==1)&&(x+="scale("+_+", "+v+Bo),m.style[rn]=x||"translate(0, 0)"},hL=function(t,n){var i=n||this,a=i.xPercent,r=i.yPercent,s=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,d=i.scaleX,h=i.scaleY,f=i.target,_=i.xOrigin,v=i.yOrigin,g=i.xOffset,p=i.yOffset,m=i.forceCSS,b=parseFloat(s),x=parseFloat(o),M,S,y,T,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ic,c*=ic,M=Math.cos(l)*d,S=Math.sin(l)*d,y=Math.sin(l-c)*-h,T=Math.cos(l-c)*h,c&&(u*=ic,A=Math.tan(c-u),A=Math.sqrt(1+A*A),y*=A,T*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),M*=A,S*=A)),M=cn(M),S=cn(S),y=cn(y),T=cn(T)):(M=d,T=h,S=y=0),(b&&!~(s+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(b=Fs(f,"x",s,"px"),x=Fs(f,"y",o,"px")),(_||v||g||p)&&(b=cn(b+_-(_*M+v*y)+g),x=cn(x+v-(_*S+v*T)+p)),(a||r)&&(A=f.getBBox(),b=cn(b+a/100*A.width),x=cn(x+r/100*A.height)),A="matrix("+M+","+S+","+y+","+T+","+b+","+x+")",f.setAttribute("transform",A),m&&(f.style[rn]=A)},fL=function(t,n,i,a,r){var s=360,o=Mn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?zo:1),c=l-a,u=a+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),d==="cw"&&c<0?c=(c+s*jE)%s-~~(c/s)*s:d==="ccw"&&c>0&&(c=(c-s*jE)%s-~~(c/s)*s)),t._pt=h=new di(t._pt,n,i,a,c,ZD),h.e=u,h.u="deg",t._props.push(i),h},rw=function(t,n){for(var i in n)t[i]=n[i];return t},dL=function(t,n,i){var a=rw({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",s=i.style,o,l,c,u,d,h,f,_;a.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),s[rn]=n,o=uh(i,1),zs(i,rn),i.setAttribute("transform",c)):(c=getComputedStyle(i)[rn],s[rn]=n,o=uh(i,1),s[rn]=c);for(l in Ir)c=a[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=Vn(c),_=Vn(u),d=f!==_?Fs(i,l,c,_):parseFloat(c),h=parseFloat(u),t._pt=new di(t._pt,o,l,d,h-d,Z_),t._pt.u=_||0,t._props.push(l));rw(o,a)};fi("padding,margin,Width,Radius",function(e,t){var n="Top",i="Right",a="Bottom",r="Left",s=(t<3?[n,i,a,r]:[n+r,n+i,a+i,a+r]).map(function(o){return t<2?e+o:"border"+o+e});cp[t>1?"border"+e:e]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=s.map(function(_){return Pr(o,_,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},s.forEach(function(_,v){return f[_]=h[v]=h[v]||h[(v-1)/2|0]}),o.init(l,f,d)}});var ny={name:"css",register:K_,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,i,a,r){var s=this._props,o=t.style,l=i.vars.startAt,c,u,d,h,f,_,v,g,p,m,b,x,M,S,y,T,A;j_||K_(),this.styles=this.styles||cw(t),T=this.styles.props,this.tween=i;for(v in n)if(v!=="autoRound"&&(u=n[v],!(wi[v]&&H_(v,n,i,a,t,r)))){if(f=typeof u,_=cp[v],f==="function"&&(u=u.call(i,a,t,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=tc(u)),_)_(this,t,v,u,i)&&(y=1);else if(v.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(v)+"").trim(),u+="",Or.lastIndex=0,Or.test(c)||(g=Vn(c),p=Vn(u),p?g!==p&&(c=Fs(t,v,c,p)+p):g&&(u+=g)),this.add(o,"setProperty",c,u,a,r,0,0,v),s.push(v),T.push(v,0,o[v]);else if(f!=="undefined"){if(l&&v in l?(c=typeof l[v]=="function"?l[v].call(i,a,t,r):l[v],Mn(c)&&~c.indexOf("random(")&&(c=tc(c)),Vn(c+"")||c==="auto"||(c+=Ri.units[v]||Vn(Pr(t,v))||""),(c+"").charAt(1)==="="&&(c=Pr(t,v))):c=Pr(t,v),h=parseFloat(c),m=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),m&&(u=u.substr(2)),d=parseFloat(u),v in nr&&(v==="autoAlpha"&&(h===1&&Pr(t,"visibility")==="hidden"&&d&&(h=0),T.push("visibility",0,o.visibility),Bs(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),v!=="scale"&&v!=="transform"&&(v=nr[v],~v.indexOf(",")&&(v=v.split(",")[0]))),b=v in Ir,b){if(this.styles.save(v),A=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Ji(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=u,u=Ji(t,"perspective"),C?t.style.perspective=C:zs(t,"perspective")}d=parseFloat(u)}if(x||(M=t._gsap,M.renderTransform&&!n.parseTransform||uh(t,n.parseTransform),S=n.smoothOrigin!==!1&&M.smooth,x=this._pt=new di(this._pt,o,rn,0,1,M.renderTransform,M,0,-1),x.dep=1),v==="scale")this._pt=new di(this._pt,M,"scaleY",M.scaleY,(m?Uo(M.scaleY,m+d):d)-M.scaleY||0,Z_),this._pt.u=0,s.push("scaleY",v),v+="X";else if(v==="transformOrigin"){T.push(Ni,0,o[Ni]),u=lL(u),M.svg?Q_(t,u,0,S,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==M.zOrigin&&Bs(this,M,"zOrigin",M.zOrigin,p),Bs(this,o,v,up(c),up(u)));continue}else if(v==="svgOrigin"){Q_(t,u,1,S,0,this);continue}else if(v in dw){fL(this,M,v,h,m?Uo(h,m+u):u);continue}else if(v==="smoothOrigin"){Bs(this,M,"smooth",M.smooth,u);continue}else if(v==="force3D"){M[v]=u;continue}else if(v==="transform"){dL(this,u,t);continue}}else v in o||(v=ac(v)||v);if(b||(d||d===0)&&(h||h===0)&&!YD.test(u)&&v in o)g=(c+"").substr((h+"").length),d||(d=0),p=Vn(u)||(v in Ri.units?Ri.units[v]:g),g!==p&&(h=Fs(t,v,c,p)),this._pt=new di(this._pt,b?M:o,v,h,(m?Uo(h,m+d):d)-h,!b&&(p==="px"||v==="zIndex")&&n.autoRound!==!1?QD:Z_),this._pt.u=p||0,b&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=KD):g!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=JD);else if(v in o)oL.call(this,t,v,c,m?m+u:u);else if(v in t)this.add(t,v,c||t[v],m?m+u:u,a,r);else if(v!=="parseTransform"){ap(v,u);continue}b||(v in o?T.push(v,0,o[v]):typeof t[v]=="function"?T.push(v,2,t[v]()):T.push(v,1,c||t[v])),s.push(v)}}y&&q_(this)},render:function(t,n){if(n.tween._time||!$_())for(var i=n._pt;i;)i.r(t,i.d),i=i._next;else n.styles.revert()},get:Pr,aliases:nr,getSetter:function(t,n,i){var a=nr[n];return a&&a.indexOf(",")<0&&(n=a),n in Ir&&n!==Ni&&(t._gsap.x||Pr(t,"x"))?i&&QE===i?n==="scale"?eL:tL:(QE=i||{})&&(n==="scale"?nL:iL):t.style&&!ip(t.style[n])?jD:~n.indexOf("-")?$D:lp(t,n)},core:{_removeProperty:zs,_getMatrix:ey}};$n.utils.checkPrefix=ac;$n.core.getStyleSaver=cw;(function(e,t,n,i){var a=fi(e+","+t+","+n,function(r){Ir[r]=1});fi(t,function(r){Ri.units[r]="deg",dw[r]=1}),nr[a[13]]=e+","+t,fi(i,function(r){var s=r.split(":");nr[s[1]]=a[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");fi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){Ri.units[e]="px"});$n.registerPlugin(ny);var Qe=$n.registerPlugin(ny)||$n,dB=Qe.core.Tween;var Wc=hn(gr());var xw=hn(gr()),ir=hn(pi());var yw=!1;function gL(){if(yw)return;yw=!0;let e=document.createElement("style");e.setAttribute("data-gab-css","1"),e.textContent=`
.gab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.22);
  font-family: inherit;
  font-weight: 500;
  line-height: 1;
  color: #fff;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.25s ease;
}
.gab:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.gab:disabled { opacity: 0.6; cursor: wait; pointer-events: none; }
.gab-sm { height: 2.25rem; padding: 0 1rem; font-size: 0.8125rem; }
.gab-md { height: 2.625rem; padding: 0 1.25rem; font-size: 0.875rem; }
.gab-lg { height: 3rem; padding: 0 1.5rem; font-size: 0.95rem; }
.gab-glass {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  background: radial-gradient(120% 150% at 50% 0%, rgba(255,255,255,0.18), rgba(255,255,255,0.04) 55%, rgba(255,255,255,0.09));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  mix-blend-mode: screen;
}
.gab-tinted .gab-glass { background: radial-gradient(120% 150% at 50% 0%, rgba(255,255,255,0.22), rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.12)); }
.gab-shine {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.3) 45%, transparent 70%);
  transform: translateX(-120%);
  pointer-events: none;
}
.gab:hover:not(:disabled) .gab-shine { animation: gabShine 0.7s ease forwards; }
@keyframes gabShine { to { transform: translateX(120%); } }
.gab-label { position: relative; z-index: 2; }
.gab-arrow {
  display: inline-flex;
  align-items: center;
  margin-left: 0.5rem;
  opacity: 0.78;
  transform: translateX(0);
  transition: transform 0.25s ease, opacity 0.25s ease;
  vertical-align: middle;
}
.gab:hover:not(:disabled) .gab-arrow { transform: translateX(4px); opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .gab-arrow { transition: none; transform: none; }
}

`,document.head.appendChild(e)}function bw(e){let{children:t,label:n,onClick:i,onAction:a,material:r="tinted",size:s="lg",className:o,disabled:l,ariaLabel:c}=e;(0,xw.useEffect)(()=>{gL()},[]);let u=()=>{l||(i?.(),a?.())};return(0,ir.jsxs)("button",{type:"button",className:`gab gab-${s} ${r==="tinted"?"gab-tinted":""} ${o??""}`,onClick:u,disabled:l,"aria-label":c,"data-gab":"button",children:[(0,ir.jsx)("span",{className:"gab-glass","aria-hidden":"true"}),(0,ir.jsx)("span",{className:"gab-shine","aria-hidden":"true"}),(0,ir.jsxs)("span",{className:"gab-label",children:[t??n,(0,ir.jsx)("span",{className:"gab-arrow","aria-hidden":"true",children:(0,ir.jsxs)("svg",{viewBox:"0 0 16 16",width:"1em",height:"1em",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,ir.jsx)("path",{d:"M3 8h10"}),(0,ir.jsx)("path",{d:"M9 4l4 4-4 4"})]})})]})]})}var We=hn(gr()),de=hn(pi()),Tw=40,vL=1600,_L=40,Sw=6,yL=6,xL=.22,bL=.3;function SL(e){let t=e.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!t)return"#ffffff";let n=t.length===3?t.split("").map(o=>o+o).join(""):t,[i,a,r]=[0,2,4].map(o=>Number.parseInt(n.slice(o,o+2),16)/255);return .2126*i+.7152*a+.0722*r>.55?"#1c1917":"#fafaf9"}function ML(e){let t=e.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];if(!t)return!1;let n=t.length===3?t.split("").map(s=>s+s).join(""):t,[i,a,r]=[0,2,4].map(s=>Number.parseInt(n.slice(s,s+2),16)/255);return .2126*i+.7152*a+.0722*r>.85}function rc(e,t,n){return Math.min(n,Math.max(t,e))}function Mw(e,t,n,i,a){let r=[],s=0;return e.forEach((o,l)=>{let c=l===t;l>0&&(s+=c||l-1===t?a:i),r.push(s),s+=c?n:o.thickness??Tw}),{slots:r,width:s}}function TL(){let[e,t]=(0,We.useState)(!1);return(0,We.useEffect)(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia("(prefers-reduced-motion: reduce)"),i=()=>t(n.matches);return i(),n.addEventListener?.("change",i),()=>n.removeEventListener?.("change",i)},[]),e}function EL(){let[e,t]=(0,We.useState)(!1);return(0,We.useEffect)(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia("(hover: hover) and (pointer: fine)"),i=()=>t(n.matches);return i(),n.addEventListener?.("change",i),()=>n.removeEventListener?.("change",i)},[]),e}function Ew({books:e,defaultValue:t=null,height:n=300,coverRatio:i=.68,gap:a=4,openGap:r=18,tilt:s=!0}){let o=TL(),l=EL(),[c,u]=(0,We.useState)(t),[d,h]=(0,We.useState)(null),[f,_]=(0,We.useState)(null),[v,g]=(0,We.useState)(0),p=e.findIndex(et=>et.id===c),m=Math.round(n*i),b=Mw(e,-1,m,a,r),x=Mw(e,p,m,a,r),M=(0,We.useRef)(null),[S,y]=(0,We.useState)(0);(0,We.useLayoutEffect)(()=>{let et=M.current;if(!et)return;y(et.clientWidth);let ot=new ResizeObserver(([G])=>y(G.contentRect.width));return ot.observe(et),()=>ot.disconnect()},[]);let T=S?Math.min(1,S/b.width):1,A=S?S/T:x.width,C=S>0&&b.width+m+2*r>A,L=p>=0&&x.width>A,O=-x.width/2;if(L){let et=x.slots[p]+m/2;O=rc(-et,A/2-x.width,-A/2)}let F=L?A/2-x.width-O:0,D=L?-A/2-O:0,U=(0,We.useRef)(0);U.current=v;let z=(0,We.useRef)({min:F,max:D,fit:T});z.current={min:F,max:D,fit:T};let P=(0,We.useCallback)(et=>{et!==c&&(h(c),u(et),g(0))},[c]),$=(0,We.useRef)(null),k=(0,We.useRef)(!1),J=et=>{k.current=!1,L&&($.current={id:et.pointerId,x:et.clientX,y:et.clientY,pan:U.current,dragging:!1,lastX:et.clientX,lastT:performance.now(),vx:0})},tt=et=>{let ot=$.current;if(!ot||ot.id!==et.pointerId)return;let G=et.clientX-ot.x;if(!ot.dragging){if(Math.abs(G)<yL||Math.abs(G)<Math.abs(et.clientY-ot.y))return;ot.dragging=!0;try{et.currentTarget.setPointerCapture(et.pointerId)}catch{}}let{min:lt,max:pt,fit:ht}=z.current,At=ot.pan+G/ht,Nt=At>pt?At-pt:At<lt?At-lt:0;g(At-Nt+Nt*bL);let vt=performance.now(),Bt=vt-ot.lastT;Bt>0&&(ot.vx=(et.clientX-ot.lastX)/Bt*1e3),ot.lastX=et.clientX,ot.lastT=vt},mt=et=>{let ot=$.current;if(!ot||ot.id!==et.pointerId||($.current=null,!ot.dragging))return;try{et.currentTarget.hasPointerCapture(et.pointerId)&&et.currentTarget.releasePointerCapture(et.pointerId)}catch{}k.current=!0;let{min:G,max:lt,fit:pt}=z.current;g(rc(U.current+ot.vx*xL/pt,G,lt))},_t=et=>{if(!L||Math.abs(et.deltaX)<=Math.abs(et.deltaY))return;let{min:ot,max:G,fit:lt}=z.current;g(rc(U.current-et.deltaX/lt,ot,G))},X=(0,We.useRef)([]),rt=et=>{let ot=X.current.indexOf(et.target);if(ot<0)return;let G=ot;if(et.key==="ArrowRight"||et.key==="ArrowDown")G=ot+1;else if(et.key==="ArrowLeft"||et.key==="ArrowUp")G=ot-1;else if(et.key==="Home")G=0;else if(et.key==="End")G=e.length-1;else if(et.key==="Escape"&&c!==null){et.preventDefault(),P(null);return}else return;et.preventDefault(),G=rc(G,0,e.length-1),X.current[G]?.focus(),c!==null&&P(e[G].id)};return(0,We.useEffect)(()=>{if(!d)return;let et=window.setTimeout(()=>h(null),o?0:580);return()=>window.clearTimeout(et)},[d,o]),(0,de.jsxs)("div",{className:"bsh-root",children:[(0,de.jsx)("div",{ref:M,onPointerDown:J,onPointerMove:tt,onPointerUp:mt,onPointerCancel:mt,onWheel:_t,onClickCapture:et=>{k.current&&(k.current=!1,et.preventDefault(),et.stopPropagation())},className:`bsh-frame${C?" bsh-fade":""}`,style:{height:Math.round((n+64)*T)},children:(0,de.jsx)("div",{className:"bsh-scale",style:{height:n,marginTop:-n/2,transform:`scale(${T})`},children:(0,de.jsx)("ul",{"aria-label":"Bookshelf",onKeyDown:rt,className:"bsh-list",style:{height:n,perspective:vL,perspectiveOrigin:"0 50%"},children:e.map((et,ot)=>(0,de.jsx)(wL,{book:et,index:ot,x:O+x.slots[ot],pan:v,open:ot===p,closing:et.id===d,hovered:l&&f===et.id,tilt:s&&l,reduce:o,height:n,cover:m,isDragging:!!$.current?.dragging,buttonRef:G=>{X.current[ot]=G},onToggle:()=>P(ot===p?null:et.id),onHover:G=>_(lt=>G?et.id:lt===et.id?null:lt)},et.id))})})}),(0,de.jsx)("p",{className:"bsh-hint",children:"Click a book to pull it out. Arrow keys browse the shelf."})]})}function wL({book:e,index:t,x:n,pan:i,open:a,closing:r,hovered:s,tilt:o,reduce:l,height:c,cover:u,isDragging:d,buttonRef:h,onToggle:f,onHover:_}){let v=e.thickness??Tw,g=e.textColor??SL(e.color),p=ML(e.color),m=a&&!l,b=s&&!a&&!l,x=(u-v)/2,[M,S]=(0,We.useState)({rx:0,ry:0}),y=o&&m;(0,We.useEffect)(()=>{y||S({rx:0,ry:0})},[y]);let T=O=>{if(!y||O.pointerType!=="mouse")return;let F=O.currentTarget.getBoundingClientRect();if(!F.width)return;let D=rc((O.clientX-F.left)/F.width,0,1),U=rc((O.clientY-F.top)/F.height,0,1);S({rx:(.5-U)*2*Sw,ry:(D-.5)*2*Sw})},A=e.author?`${e.title} by ${e.author}`:e.title,C=a?3:r?2:1,L=l?"0ms":a?"80ms":"0ms";return(0,de.jsx)("li",{className:"bsh-book","data-open":a?"true":"false","data-hovered":b?"true":"false",style:{width:v,height:c,zIndex:C,transform:`translate3d(${n}px, 0, 0)`,transitionDuration:l?"0ms":"500ms",transitionDelay:L},children:(0,de.jsxs)("span",{className:"bsh-pan",style:{transform:`translate3d(${i}px, 0, 0)`,transitionDuration:d||l?"0ms":"480ms"},children:[(0,de.jsx)("span",{"aria-hidden":!0,className:"bsh-visual",children:(0,de.jsxs)("span",{className:"bsh-pull",style:{width:v,height:c,transform:`translate3d(0, ${b?-8:0}px, ${m?_L:b?10:0}px) rotateX(${b?-5:0}deg)`,transitionDuration:l?"0ms":"420ms",transitionDelay:l?"0ms":r&&!a?"80ms":"0ms"},children:[(0,de.jsx)("span",{className:"bsh-shadow",style:{top:c-12,width:u,height:28,opacity:a?1:0,transform:`translateZ(-2px) scaleX(${a||l?1:.6})`}}),(0,de.jsx)("span",{className:"bsh-tilt",style:{width:v,height:c,transformOrigin:`${u/2}px 50% 0`,transform:`rotateX(${M.rx}deg) rotateY(${M.ry}deg)`},children:(0,de.jsxs)("span",{className:"bsh-turn",style:{width:v,height:c,transformOrigin:`${v/2}px 50% ${-u/2}px`,transform:`translate3d(${m?x:0}px, 0, ${m?x:0}px) rotateY(${m?-90:0}deg)`,transitionDuration:l?"0ms":"500ms",transitionDelay:l?"0ms":a?"80ms":"0ms"},children:[(0,de.jsxs)("span",{className:`bsh-spine${p?" bsh-face-light":""}`,style:{width:v,height:c,backgroundColor:e.color,color:g,opacity:a&&l?0:1},children:[(0,de.jsx)("span",{className:"bsh-spine-gloss"}),(0,de.jsx)("span",{className:"bsh-spine-rule bsh-spine-rule-top"}),(0,de.jsx)("span",{className:"bsh-spine-rule bsh-spine-rule-bot"}),e.author?(0,de.jsx)("span",{className:"bsh-spine-author",children:e.author}):null,(0,de.jsx)("span",{className:"bsh-spine-title",children:e.title}),(0,de.jsx)("span",{className:"bsh-shade",style:{opacity:m?.45:0}})]}),(0,de.jsxs)("span",{className:`bsh-cover${p?" bsh-face-light":""}`,style:{width:u,height:c,backgroundColor:e.color,color:g,transform:l?"none":`translateX(${v}px) rotateY(90deg)`,opacity:l&&!a?0:1},children:[(0,de.jsx)("span",{className:"bsh-cover-hinge"}),(0,de.jsxs)("span",{className:"bsh-cover-inner",children:[(0,de.jsxs)("span",{className:"bsh-cover-top",children:[(0,de.jsx)("span",{className:"bsh-cover-num",children:String(t+1).padStart(2,"0")}),(0,de.jsx)("span",{className:"bsh-cover-group",children:e.group})]}),(0,de.jsxs)("span",{className:"bsh-cover-main",children:[(0,de.jsx)("span",{className:"bsh-cover-bar",style:{backgroundColor:e.accent??g}}),(0,de.jsx)("span",{className:"bsh-cover-title",children:e.title})]}),(0,de.jsxs)("span",{className:"bsh-cover-bottom",children:[(0,de.jsx)("span",{className:"bsh-cover-author",children:e.author??"Personal Library"}),(0,de.jsx)("span",{className:"bsh-cover-mark","aria-hidden":!0,children:"\u2726"})]})]}),(0,de.jsx)("span",{className:"bsh-shade",style:{opacity:m?0:.45}})]})]})})]})}),(0,de.jsx)("button",{ref:h,type:"button","aria-label":A,"aria-pressed":a,onClick:f,onPointerEnter:O=>{O.pointerType==="mouse"&&_(!0)},onPointerLeave:()=>{_(!1),S({rx:0,ry:0})},onPointerMove:T,className:"bsh-hit",style:{width:a?u:v,height:c}})]})})}var _e=hn(gr()),ie=hn(pi()),Aw="(prefers-reduced-motion: reduce)";function AL(e){if(typeof window>"u"||!window.matchMedia)return()=>{};let t=window.matchMedia(Aw);return t.addEventListener("change",e),()=>t.removeEventListener("change",e)}function CL(){return(0,_e.useSyncExternalStore)(AL,()=>typeof window<"u"&&window.matchMedia?window.matchMedia(Aw).matches:!1,()=>!1)}var RL=620,NL=380,DL=.2,LL=.7,ww=4;function OL(e){let t=e>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function UL(e,t,n){let i=OL(n),a=10,r=()=>(i()-.5)*2.2,s=[],o=[],l=t*.28;for(let c=l;c<=e;c+=a)s.push(`${c.toFixed(1)} ${(1.2+r()).toFixed(1)}`);s.push(`${e.toFixed(1)} ${(1+r()).toFixed(1)}`);for(let c=e-l;c>=0;c-=a)o.push(`${c.toFixed(1)} ${(t-1.2+r()).toFixed(1)}`);return o.push(`0 ${(t-1+r()).toFixed(1)}`),`M${s.join(" L")} L${o.join(" L")} Z`}function Cw({testimonials:e,interval:t=6500}){let n=CL(),i=(0,_e.useRef)(null),[a,r]=(0,_e.useState)(!0),[s,o]=(0,_e.useState)(0),[l,c]=(0,_e.useState)(!1),[u,d]=(0,_e.useState)(!1),[h,f]=(0,_e.useState)(!1),[_,v]=(0,_e.useState)(!1),[g,p]=(0,_e.useState)(!1),m=(0,_e.useRef)(null),b=(0,_e.useRef)(null),x=e.length;(0,_e.useEffect)(()=>{let A=i.current;if(!A||typeof IntersectionObserver!="function")return;let C=new IntersectionObserver(L=>{r(!!L[0]?.isIntersecting)},{threshold:.35});return C.observe(A),()=>C.disconnect()},[]),(0,_e.useEffect)(()=>{let A=()=>v(document.hidden);return document.addEventListener("visibilitychange",A),()=>document.removeEventListener("visibilitychange",A)},[]);let M=(0,_e.useCallback)(A=>{p(!1),o((A%x+x)%x)},[x]);(0,_e.useEffect)(()=>{let A=m.current;if(!A||!g||n)return;let C=A.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:t,easing:"linear",fill:"forwards"});return C.onfinish=()=>M(s+1),b.current=C,()=>{C.onfinish=null,C.cancel(),b.current=null}},[g,s,t,M,n]);let S=l||u||h||_||!a;(0,_e.useEffect)(()=>{let A=b.current;A&&(S?A.pause():A.play())},[S,g,s]),(0,_e.useEffect)(()=>{if(!n||!g||S)return;let A=window.setTimeout(()=>M(s+1),t);return()=>window.clearTimeout(A)},[n,g,S,s,t,M]);let y=e[s],T=y.name.split(" ").map(A=>A[0]).slice(0,2).join("");return(0,ie.jsxs)("div",{ref:i,role:"region","aria-roledescription":"carousel","aria-label":"Favorite quotes",className:"thl-card",onPointerEnter:A=>A.pointerType!=="touch"&&c(!0),onPointerLeave:()=>c(!1),onFocus:A=>d(A.target.matches(":focus-visible")),onBlur:A=>{A.currentTarget.contains(A.relatedTarget)||d(!1)},onKeyDown:A=>{A.key==="ArrowRight"?M(s+1):A.key==="ArrowLeft"&&M(s-1)},children:[(0,ie.jsxs)("div",{className:"thl-body",children:[(0,ie.jsx)("svg",{"aria-hidden":!0,viewBox:"0 0 32 24",className:"thl-qmark",children:(0,ie.jsx)("path",{d:"M0 24V14.4C0 6.6 4.2 1.8 12.4 0l1.4 3.4C9.4 4.8 7.3 7.6 7 11.2h6.2V24H0Zm18.2 0V14.4C18.2 6.6 22.4 1.8 30.6 0L32 3.4c-4.4 1.4-6.5 4.2-6.8 7.8h6.2V24H18.2Z"})}),(0,ie.jsx)("div",{className:"thl-stack",children:e.map((A,C)=>(0,ie.jsx)(PL,{testimonial:A,state:C===s?"active":C===(s-1+x)%x?"past":"future",play:C===s&&a,reduceMotion:n,onMarked:()=>C===s&&p(!0)},A.name))})]}),(0,ie.jsxs)("div",{className:"thl-footer",children:[(0,ie.jsx)("div",{className:"thl-author-slot",children:(0,ie.jsxs)("div",{className:`thl-author${g?" is-visible":""}`,children:[(0,ie.jsx)("span",{className:"thl-avatar","aria-hidden":"true",children:T}),(0,ie.jsxs)("a",{href:y.href,target:"_blank",rel:"noopener noreferrer",className:"thl-author-link",children:[(0,ie.jsx)("span",{children:y.name}),(0,ie.jsx)("svg",{viewBox:"0 0 16 16",width:"11",height:"11",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"M4.5 11.5 11.5 4.5M5.5 4.5h6v6"})})]})]})}),(0,ie.jsxs)("div",{className:"thl-controls",children:[(0,ie.jsx)("div",{role:"group","aria-label":"Choose a quote",className:"thl-dots",children:e.map((A,C)=>{let L=C===s;return(0,ie.jsx)("button",{type:"button",onClick:()=>M(C),"aria-label":`Quote by ${A.name}`,"aria-current":L?"true":void 0,className:"thl-dot-btn",children:(0,ie.jsx)("span",{className:`thl-dot${L?" is-on":""}`,children:L?(0,ie.jsx)("span",{ref:m,className:"thl-dot-fill"}):null})},A.name)})}),(0,ie.jsx)("button",{type:"button",onClick:()=>f(A=>!A),"aria-label":h?"Resume rotation":"Pause rotation","aria-pressed":h,className:"thl-pause-btn",children:h?(0,ie.jsx)("svg",{viewBox:"0 0 16 16",width:"13",height:"13",fill:"currentColor","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"M5 3.2v9.6a.6.6 0 0 0 .9.5l7.4-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"})}):(0,ie.jsx)("svg",{viewBox:"0 0 16 16",width:"13",height:"13",fill:"currentColor","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"M4.5 3h2v10h-2zM9.5 3h2v10h-2z"})})})]})]}),(0,ie.jsx)("p",{className:"thl-sr","aria-live":S?"polite":"off",children:`${y.quote} \u2014 ${y.name}`})]})}function PL({testimonial:e,state:t,play:n,reduceMotion:i,onMarked:a}){let r=(0,_e.useRef)(null),s=(0,_e.useRef)(null),o=(0,_e.useRef)([]),[l,c]=(0,_e.useState)([]),u=(0,_e.useRef)(!1),d=(0,_e.useRef)(a),h=(0,_e.useId)().replace(/:/g,"");(0,_e.useEffect)(()=>{d.current=a});let{quote:f,highlight:_}=e,v=f.indexOf(_),g=v>=0?f.slice(0,v):f,p=v>=0?f.slice(v+_.length):"";return(0,_e.useLayoutEffect)(()=>{let m=r.current,b=s.current;if(!m||!b)return;let x=()=>{let S=m.getBoundingClientRect(),y=S.width/m.offsetWidth||1,T=Array.from(b.getClientRects()).filter(A=>A.width>1);c(T.map(A=>({x:(A.left-S.left)/y-ww,y:(A.top-S.top)/y+A.height/y*DL,w:A.width/y+ww*2,h:A.height/y*LL})))};x();let M=new ResizeObserver(x);return M.observe(m),()=>M.disconnect()},[]),(0,_e.useEffect)(()=>{let m=o.current.slice(0,l.length).filter(Boolean);if(t!=="active"){u.current=!1;let S=window.setTimeout(()=>{m.forEach(y=>{y.style.clipPath="inset(0 100% 0 0)"})},280);return()=>window.clearTimeout(S)}if(!n)return;if(!m.length){u.current||(u.current=!0,d.current());return}if(u.current||i){m.forEach(S=>{S.style.clipPath="inset(0 0 0 0)"}),u.current||(u.current=!0,d.current());return}let b=NL,x=m.map((S,y)=>{let T=Math.max(160,l[y].w/RL*1e3),A=y===0,C=y===m.length-1,L=A&&C?"cubic-bezier(0.45, 0, 0.3, 1)":A?"cubic-bezier(0.45, 0, 1, 1)":C?"cubic-bezier(0, 0, 0.3, 1)":"linear",O=S.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:T,delay:b,easing:L,fill:"forwards"});return b+=T,O}),M=x[x.length-1];return M.onfinish=()=>{m.forEach(S=>{S.style.clipPath="inset(0 0 0 0)"}),x.forEach(S=>S.cancel()),u.current=!0,d.current()},()=>{M.onfinish=null,x.forEach(S=>S.cancel())}},[t,n,l,i]),(0,ie.jsx)("blockquote",{"aria-hidden":t!=="active",className:`thl-quote thl-state-${t}`,children:(0,ie.jsxs)("p",{ref:r,className:"thl-text",children:[(0,ie.jsx)("svg",{"aria-hidden":!0,className:"thl-filter-defs",children:(0,ie.jsxs)("filter",{id:h,x:"-2%",y:"-20%",width:"104%",height:"140%",children:[(0,ie.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:"0.05 0.3",numOctaves:2,seed:3,result:"grain"}),(0,ie.jsx)("feDisplacementMap",{in:"SourceGraphic",in2:"grain",scale:1.5,result:"edge"}),(0,ie.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:"0.006 0.5",numOctaves:1,seed:9,result:"streak"}),(0,ie.jsx)("feColorMatrix",{in:"streak",type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1.15",result:"mask"}),(0,ie.jsx)("feComposite",{in:"edge",in2:"mask",operator:"in"})]})}),l.map((m,b)=>(0,ie.jsx)("svg",{ref:x=>{o.current[b]=x},"aria-hidden":!0,className:"thl-stroke",style:{left:m.x,top:m.y,width:m.w,height:m.h,clipPath:"inset(0 100% 0 0)"},viewBox:`0 0 ${m.w} ${m.h}`,children:(0,ie.jsx)("path",{d:UL(m.w,m.h,(b+1)*97+f.length),filter:`url(#${h})`,className:"thl-stroke-fill"})},`${b}-${Math.round(m.w)}`)),(0,ie.jsx)("span",{children:g}),(0,ie.jsx)("mark",{ref:s,className:"thl-mark",children:_}),(0,ie.jsx)("span",{children:p})]})})}var $e=hn(gr());var iA=0,Dy=1,aA=2;var Gh=1,rA=2,Oc=3,cr=0,_i=1,ur=2,Wo=0,Uc=1,Ly=2,Oy=3,Uy=4,sA=5;var qo=100,oA=101,lA=102,cA=103,uA=104,hA=200,fA=201,dA=202,pA=203,Py=204,Iy=205,mA=206,gA=207,vA=208,_A=209,yA=210,xA=211,bA=212,SA=213,MA=214,Pp=0,Ip=1,Bp=2,bc=3,zp=4,Fp=5,kp=6,Hp=7,By=0,TA=1,EA=2,hr=0,zy=1,Fy=2,ky=3,Vh=4,Hy=5,Gy=6,Vy=7;var Xy=300,Yo=301,Pc=302,Ic=303,um=304,Sc=1e3,rr=1001,Gp=1002,Ln=1003,wA=1004;var Xh=1005;var Xn=1006,hm=1007;var Ua=1008;var Li=1009,Wy=1010,qy=1011,Bc=1012,fm=1013,Pa=1014,xa=1015,ta=1016,dm=1017,pm=1018,Zo=1020,Yy=35902,Zy=35899,Jy=1021,Ky=1022,ea=1023,Xr=1026,Jr=1027,mm=1028,gm=1029,js=1030,vm=1031;var _m=1033,Wh=33776,qh=33777,Yh=33778,Zh=33779,ym=35840,xm=35841,bm=35842,Sm=35843,Mm=36196,Tm=37492,Em=37496,wm=37488,Am=37489,Jh=37490,Cm=37491,Rm=37808,Nm=37809,Dm=37810,Lm=37811,Om=37812,Um=37813,Pm=37814,Im=37815,Bm=37816,zm=37817,Fm=37818,km=37819,Hm=37820,Gm=37821,Vm=36492,Xm=36494,Wm=36495,qm=36283,Ym=36284,Kh=36285,Zm=36286;var xh=2300,Vp=2301,Op=2302,My=2303,Ty=2400,Ey=2401,wy=2402;var AA=3200;var Jm=0,CA=1,Kr="",ni="srgb",bh="srgb-linear",Sh="linear",we="srgb";var Up=7680;var RA=519,NA=512,DA=513,LA=514,Qy=515,OA=516,UA=517,jy=518,$y=519,PA=35044,tx=35048;var ex="300 es",ga=2e3,Mc=2001;function IL(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function BL(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Mh(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function IA(){let e=Mh("canvas");return e.style.display="block",e}var Rw={},Tc=null;function nx(...e){let t="THREE."+e.shift();Tc?Tc("log",t,...e):console.log(t,...e)}function BA(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Gt(...e){e=BA(e);let t="THREE."+e.shift();if(Tc)Tc("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function qt(...e){e=BA(e);let t="THREE."+e.shift();if(Tc)Tc("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vh(...e){let t=e.join(" ");t in Rw||(Rw[t]=!0,Gt(...e))}function zA(e,t,n){return new Promise(function(i,a){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var FA={[Pp]:Pp,[Bp]:kp,[zp]:zp,[bc]:Fp,[Ip]:Ip,[kp]:Bp,[Hp]:Hp,[Fp]:bc},sr=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let a=i[t];if(a!==void 0){let r=a.indexOf(n);r!==-1&&a.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nw=1234567,_h=Math.PI/180,Ec=180/Math.PI;function zc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[e&255]+ti[e>>8&255]+ti[e>>16&255]+ti[e>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[n&63|128]+ti[n>>8&255]+"-"+ti[n>>16&255]+ti[n>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function ix(e,t){return(e%t+t)%t}function zL(e,t,n,i,a){return i+(e-t)*(a-i)/(n-t)}function FL(e,t,n){return e!==t?(n-e)/(t-e):0}function yh(e,t,n){return(1-n)*e+n*t}function kL(e,t,n,i){return yh(e,t,1-Math.exp(-n*i))}function HL(e,t=1){return t-Math.abs(ix(e,t*2)-t)}function GL(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function VL(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function XL(e,t){return e+Math.floor(Math.random()*(t-e+1))}function WL(e,t){return e+Math.random()*(t-e)}function qL(e){return e*(.5-Math.random())}function YL(e){e!==void 0&&(Nw=e);let t=Nw+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ZL(e){return e*_h}function JL(e){return e*Ec}function KL(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function QL(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ax(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function jL(e,t,n,i,a){let r=Math.cos,s=Math.sin,o=r(n/2),l=s(n/2),c=r((t+i)/2),u=s((t+i)/2),d=r((t-i)/2),h=s((t-i)/2),f=r((i-t)/2),_=s((i-t)/2);switch(a){case"XYX":e.set(o*u,l*d,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*d,o*c);break;case"ZXZ":e.set(l*d,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*_,l*f,o*c);break;case"YXY":e.set(l*f,o*u,l*_,o*c);break;case"ZYZ":e.set(l*_,l*f,o*u,o*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function rx(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kA(e,t){if(t.constructor===Float32Array)return e;let n=rx(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function HA(e,t){if(t.constructor===Float32Array)return e;let n=rx(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Qh={DEG2RAD:_h,RAD2DEG:Ec,generateUUID:zc,clamp:oe,euclideanModulo:ix,mapLinear:zL,inverseLerp:FL,lerp:yh,damp:kL,pingpong:HL,smoothstep:GL,smootherstep:VL,randInt:XL,randFloat:WL,randFloatSpread:qL,seededRandom:YL,degToRad:ZL,radToDeg:JL,isPowerOfTwo:KL,ceilPowerOfTwo:QL,floorPowerOfTwo:ax,setQuaternionFromProperEuler:jL,normalize:HA,denormalize:kA},Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),a=Math.sin(n),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*a+t.x,this.y=r*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_a=class{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,r,s,o){let l=i[a+0],c=i[a+1],u=i[a+2],d=i[a+3],h=r[s+0],f=r[s+1],_=r[s+2],v=r[s+3];if(d!==v||l!==h||c!==f||u!==_){let g=l*h+c*f+u*_+d*v;g<0&&(h=-h,f=-f,_=-_,v=-v,g=-g);let p=1-o;if(g<.9995){let m=Math.acos(g),b=Math.sin(m);p=Math.sin(p*m)/b,o=Math.sin(o*m)/b,l=l*p+h*o,c=c*p+f*o,u=u*p+_*o,d=d*p+v*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+_*o,d=d*p+v*o;let m=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=m,c*=m,u*=m,d*=m}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],d=r[s],h=r[s+1],f=r[s+2],_=r[s+3];return t[n]=o*_+u*d+l*f-c*h,t[n+1]=l*_+u*h+c*d-o*f,t[n+2]=c*_+u*f+o*h-l*d,t[n+3]=u*_-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,a=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),d=o(r/2),h=l(i/2),f=l(a/2),_=l(r/2);switch(s){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],a=n[4],r=n[8],s=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,a=t._y,r=t._z,s=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+s*o+a*c-r*l,this._y=a*u+s*l+r*o-i*c,this._z=r*u+s*c+i*l-a*o,this._w=s*u-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,r=t._z,s=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,r=-r,s=-s,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+r*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+r*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Dw.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Dw.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*a,this.y=r[1]*n+r[4]*i+r[7]*a,this.z=r[2]*n+r[5]*i+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,r=t.elements,s=1/(r[3]*n+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*n+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*n+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(t){let n=this.x,i=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*i),u=2*(o*n-r*a),d=2*(r*i-s*n);return this.x=n+l*c+s*d-o*u,this.y=i+l*u+o*c-r*d,this.z=a+l*d+r*u-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a,this.y=r[1]*n+r[5]*i+r[9]*a,this.z=r[2]*n+r[6]*i+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,a=t.y,r=t.z,s=n.x,o=n.y,l=n.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return iy.copy(this).projectOnVector(t),this.sub(iy)}reflect(t){return this.sub(iy.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iy=new Z,Dw=new _a,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,a,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,c)}set(t,n,i,a,r,s,o,l,c){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],_=i[8],v=a[0],g=a[3],p=a[6],m=a[1],b=a[4],x=a[7],M=a[2],S=a[5],y=a[8];return r[0]=s*v+o*m+l*M,r[3]=s*g+o*b+l*S,r[6]=s*p+o*x+l*y,r[1]=c*v+u*m+d*M,r[4]=c*g+u*b+d*S,r[7]=c*p+u*x+d*y,r[2]=h*v+f*m+_*M,r[5]=h*g+f*b+_*S,r[8]=h*p+f*x+_*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*s*u-n*o*c-i*r*u+i*o*l+a*r*c-a*s*l}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*s-o*c,h=o*l-u*r,f=c*r-s*l,_=n*d+i*h+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(a*c-u*i)*v,t[2]=(o*i-a*s)*v,t[3]=h*v,t[4]=(u*n-a*l)*v,t[5]=(a*r-o*n)*v,t[6]=f*v,t[7]=(i*l-c*n)*v,t[8]=(s*n-i*r)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+n,0,0,1),this}scale(t,n){return vh("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ay.makeScale(t,n)),this}rotate(t){return vh("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ay.makeRotation(-t)),this}translate(t,n){return vh("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ay.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ay=new Jt,Lw=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ow=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $L(){let e={enabled:!0,workingColorSpace:bh,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===we&&(a.r=Vr(a.r),a.g=Vr(a.g),a.b=Vr(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===we&&(a.r=xc(a.r),a.g=xc(a.g),a.b=xc(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Kr?Sh:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[bh]:{primaries:t,whitePoint:i,transfer:Sh,toXYZ:Lw,fromXYZ:Ow,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Lw,fromXYZ:Ow,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),e}var pe=$L();function Vr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function xc(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var sc,Xp=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sc===void 0&&(sc=Mh("canvas")),sc.width=t.width,sc.height=t.height;let a=sc.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=sc}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Mh("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let a=i.getImageData(0,0,t.width,t.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Vr(r[s]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Vr(n[i]/255)*255):n[i]=Vr(n[i]);return{data:n,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tO=0,wc=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tO++}),this.uuid=zc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(ry(a[s].image)):r.push(ry(a[s]))}else r=ry(a);i.url=r}return n||(t.images[this.uuid]=i),i}};function ry(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Xp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var eO=0,sy=new Z,On=class e extends sr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=rr,a=rr,r=Xn,s=Ua,o=ea,l=Li,c=e.DEFAULT_ANISOTROPY,u=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eO++}),this.uuid=zc(),this.name="",this.source=new wc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sy).x}get height(){return this.source.getSize(sy).y}get depth(){return this.source.getSize(sy).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Gt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let a=this[n];if(a===void 0){Gt(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xy)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sc:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case Gp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sc:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case Gp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Xy;On.DEFAULT_ANISOTROPY=1;var je=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*n+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*n+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*n+s[7]*i+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(c+1)/2,x=(f+1)/2,M=(p+1)/2,S=(u+h)/4,y=(d+v)/4,T=(_+g)/4;return b>x&&b>M?b<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(b),a=S/i,r=y/i):x>M?x<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(x),i=S/a,r=T/a):M<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(M),i=y/r,a=T/r),this.set(i,a,r,n),this}let m=Math.sqrt((g-_)*(g-_)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(d-v)/m,this.z=(h-u)/m,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wp=class extends sr{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new je(0,0,t,n),this.scissorTest=!1,this.viewport=new je(0,0,t,n),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new On({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let a=Object.assign({},t.textures[n].image);this.textures[n].source=new wc(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends Wp{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Th=class extends On{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qp=class extends On{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,a,r,s,o,l,c,u,d,h,f,_,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,r,s,o,l,c,u,d,h,f,_,v,g)}set(t,n,i,a,r,s,o,l,c,u,d,h,f,_,v,g){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=a,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,a=1/oc.setFromMatrixColumn(t,0).length(),r=1/oc.setFromMatrixColumn(t,1).length(),s=1/oc.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,a=t.y,r=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=s*u,f=s*d,_=o*u,v=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+_*c,n[5]=h-v*c,n[9]=-o*l,n[2]=v-h*c,n[6]=_+f*c,n[10]=s*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,_=c*u,v=c*d;n[0]=h+v*o,n[4]=_*o-f,n[8]=s*c,n[1]=s*d,n[5]=s*u,n[9]=-o,n[2]=f*o-_,n[6]=v+h*o,n[10]=s*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,_=c*u,v=c*d;n[0]=h-v*o,n[4]=-s*d,n[8]=_+f*o,n[1]=f+_*o,n[5]=s*u,n[9]=v-h*o,n[2]=-s*c,n[6]=o,n[10]=s*l}else if(t.order==="ZYX"){let h=s*u,f=s*d,_=o*u,v=o*d;n[0]=l*u,n[4]=_*c-f,n[8]=h*c+v,n[1]=l*d,n[5]=v*c+h,n[9]=f*c-_,n[2]=-c,n[6]=o*l,n[10]=s*l}else if(t.order==="YZX"){let h=s*l,f=s*c,_=o*l,v=o*c;n[0]=l*u,n[4]=v-h*d,n[8]=_*d+f,n[1]=d,n[5]=s*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*d+_,n[10]=h-v*d}else if(t.order==="XZY"){let h=s*l,f=s*c,_=o*l,v=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+v,n[5]=s*u,n[9]=f*d-_,n[2]=_*d-f,n[6]=o*u,n[10]=v*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nO,t,iO)}lookAt(t,n,i){let a=this.elements;return Ki.subVectors(t,n),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),ks.crossVectors(i,Ki),ks.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),ks.crossVectors(i,Ki)),ks.normalize(),fp.crossVectors(Ki,ks),a[0]=ks.x,a[4]=fp.x,a[8]=Ki.x,a[1]=ks.y,a[5]=fp.y,a[9]=Ki.y,a[2]=ks.z,a[6]=fp.z,a[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,a=n.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],_=i[2],v=i[6],g=i[10],p=i[14],m=i[3],b=i[7],x=i[11],M=i[15],S=a[0],y=a[4],T=a[8],A=a[12],C=a[1],L=a[5],O=a[9],F=a[13],D=a[2],U=a[6],z=a[10],P=a[14],$=a[3],k=a[7],J=a[11],tt=a[15];return r[0]=s*S+o*C+l*D+c*$,r[4]=s*y+o*L+l*U+c*k,r[8]=s*T+o*O+l*z+c*J,r[12]=s*A+o*F+l*P+c*tt,r[1]=u*S+d*C+h*D+f*$,r[5]=u*y+d*L+h*U+f*k,r[9]=u*T+d*O+h*z+f*J,r[13]=u*A+d*F+h*P+f*tt,r[2]=_*S+v*C+g*D+p*$,r[6]=_*y+v*L+g*U+p*k,r[10]=_*T+v*O+g*z+p*J,r[14]=_*A+v*F+g*P+p*tt,r[3]=m*S+b*C+x*D+M*$,r[7]=m*y+b*L+x*U+M*k,r[11]=m*T+b*O+x*z+M*J,r[15]=m*A+b*F+x*P+M*tt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],_=t[3],v=t[7],g=t[11],p=t[15],m=l*f-c*h,b=o*f-c*d,x=o*h-l*d,M=s*f-c*u,S=s*h-l*u,y=s*d-o*u;return n*(v*m-g*b+p*x)-i*(_*m-g*M+p*S)+a*(_*b-v*M+p*y)-r*(_*x-v*S+g*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],a=t[8],r=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(s*u-o*c)-i*(r*u-o*l)+a*(r*c-s*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],_=t[12],v=t[13],g=t[14],p=t[15],m=n*o-i*s,b=n*l-a*s,x=n*c-r*s,M=i*l-a*o,S=i*c-r*o,y=a*c-r*l,T=u*v-d*_,A=u*g-h*_,C=u*p-f*_,L=d*g-h*v,O=d*p-f*v,F=h*p-f*g,D=m*F-b*O+x*L+M*C-S*A+y*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*F-l*O+c*L)*U,t[1]=(a*O-i*F-r*L)*U,t[2]=(v*y-g*S+p*M)*U,t[3]=(h*S-d*y-f*M)*U,t[4]=(l*C-s*F-c*A)*U,t[5]=(n*F-a*C+r*A)*U,t[6]=(g*x-_*y-p*b)*U,t[7]=(u*y-h*x+f*b)*U,t[8]=(s*O-o*C+c*T)*U,t[9]=(i*C-n*O-r*T)*U,t[10]=(_*S-v*x+p*m)*U,t[11]=(d*x-u*S-f*m)*U,t[12]=(o*A-s*L-l*T)*U,t[13]=(n*L-i*A+a*T)*U,t[14]=(v*b-_*M-g*m)*U,t[15]=(u*M-d*b+h*m)*U,this}scale(t){let n=this.elements,i=t.x,a=t.y,r=t.z;return n[0]*=i,n[4]*=a,n[8]*=r,n[1]*=i,n[5]*=a,n[9]*=r,n[2]*=i,n[6]*=a,n[10]*=r,n[3]*=i,n[7]*=a,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),a=Math.sin(n),r=1-i,s=t.x,o=t.y,l=t.z,c=r*s,u=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*s,0,c*l-a*o,u*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,r,s){return this.set(1,i,r,0,t,1,s,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){let a=this.elements,r=n._x,s=n._y,o=n._z,l=n._w,c=r+r,u=s+s,d=o+o,h=r*c,f=r*u,_=r*d,v=s*u,g=s*d,p=o*d,m=l*c,b=l*u,x=l*d,M=i.x,S=i.y,y=i.z;return a[0]=(1-(v+p))*M,a[1]=(f+x)*M,a[2]=(_-b)*M,a[3]=0,a[4]=(f-x)*S,a[5]=(1-(h+p))*S,a[6]=(g+m)*S,a[7]=0,a[8]=(_+b)*y,a[9]=(g-m)*y,a[10]=(1-(h+v))*y,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let s=oc.set(a[0],a[1],a[2]).length(),o=oc.set(a[4],a[5],a[6]).length(),l=oc.set(a[8],a[9],a[10]).length();r<0&&(s=-s),Ra.copy(this);let c=1/s,u=1/o,d=1/l;return Ra.elements[0]*=c,Ra.elements[1]*=c,Ra.elements[2]*=c,Ra.elements[4]*=u,Ra.elements[5]*=u,Ra.elements[6]*=u,Ra.elements[8]*=d,Ra.elements[9]*=d,Ra.elements[10]*=d,n.setFromRotationMatrix(Ra),i.x=s,i.y=o,i.z=l,this}makePerspective(t,n,i,a,r,s,o=ga,l=!1){let c=this.elements,u=2*r/(n-t),d=2*r/(i-a),h=(n+t)/(n-t),f=(i+a)/(i-a),_,v;if(l)_=r/(s-r),v=s*r/(s-r);else if(o===ga)_=-(s+r)/(s-r),v=-2*s*r/(s-r);else if(o===Mc)_=-s/(s-r),v=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,a,r,s,o=ga,l=!1){let c=this.elements,u=2/(n-t),d=2/(i-a),h=-(n+t)/(n-t),f=-(i+a)/(i-a),_,v;if(l)_=1/(s-r),v=s/(s-r);else if(o===ga)_=-2/(s-r),v=-(s+r)/(s-r);else if(o===Mc)_=-1/(s-r),v=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},oc=new Z,Ra=new ye,nO=new Z(0,0,0),iO=new Z(1,1,1),ks=new Z,fp=new Z,Ki=new Z,Uw=new ye,Pw=new _a,Wr=class e{constructor(t=0,n=0,i=0,a=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],d=a[2],h=a[6],f=a[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Uw.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uw,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Pw.setFromEuler(this),this.setFromQuaternion(Pw,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wr.DEFAULT_ORDER="XYZ";var Ac=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},aO=0,Iw=new Z,lc=new _a,Br=new ye,dp=new Z,hh=new Z,rO=new Z,sO=new _a,Bw=new Z(1,0,0),zw=new Z(0,1,0),Fw=new Z(0,0,1),kw={type:"added"},oO={type:"removed"},cc={type:"childadded",child:null},oy={type:"childremoved",child:null},gi=class e extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aO++}),this.uuid=zc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new Wr,i=new _a,a=new Z(1,1,1);function r(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ye},normalMatrix:{value:new Jt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return lc.setFromAxisAngle(t,n),this.quaternion.multiply(lc),this}rotateOnWorldAxis(t,n){return lc.setFromAxisAngle(t,n),this.quaternion.premultiply(lc),this}rotateX(t){return this.rotateOnAxis(Bw,t)}rotateY(t){return this.rotateOnAxis(zw,t)}rotateZ(t){return this.rotateOnAxis(Fw,t)}translateOnAxis(t,n){return Iw.copy(t).applyQuaternion(this.quaternion),this.position.add(Iw.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Bw,t)}translateY(t){return this.translateOnAxis(zw,t)}translateZ(t){return this.translateOnAxis(Fw,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?dp.copy(t):dp.set(t,n,i);let a=this.parent;this.updateWorldMatrix(!0,!1),hh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(hh,dp,this.up):Br.lookAt(dp,hh,this.up),this.quaternion.setFromRotationMatrix(Br),a&&(Br.extractRotation(a.matrixWorld),lc.setFromRotationMatrix(Br),this.quaternion.premultiply(lc.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kw),cc.child=t,this.dispatchEvent(cc),cc.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(oO),oy.child=t,this.dispatchEvent(oy),oy.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Br.multiply(t.parent.matrixWorld)),t.applyMatrix4(Br),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kw),cc.child=t,this.dispatchEvent(cc),cc.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(t,n);if(s!==void 0)return s}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hh,t,rO),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hh,sO,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,a=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*a,r[13]+=i-r[1]*n-r[5]*i-r[9]*a,r[14]+=a-r[2]*n-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(t.animations,l))}}if(n){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),d=s(t.shapes),h=s(t.skeletons),f=s(t.animations),_=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=a,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gi.DEFAULT_UP=new Z(0,1,0);gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var va=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lO={type:"move"},Cc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new va,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new va,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new va,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lO)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new va;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},GA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},pp={h:0,s:0,l:0};function ly(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ae=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=pe.workingColorSpace){return this.r=t,this.g=n,this.b=i,pe.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=pe.workingColorSpace){if(t=ix(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,s=2*i-r;this.r=ly(s,r,t+1/3),this.g=ly(s,r,t),this.b=ly(s,r,t-1/3)}return pe.colorSpaceToWorking(this,a),this}setStyle(t,n=ni){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Gt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(r,16),n);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ni){let i=GA[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}copyLinearToSRGB(t){return this.r=xc(t.r),this.g=xc(t.g),this.b=xc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return pe.workingToColorSpace(ei.copy(this),t),Math.round(oe(ei.r*255,0,255))*65536+Math.round(oe(ei.g*255,0,255))*256+Math.round(oe(ei.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=pe.workingColorSpace){pe.workingToColorSpace(ei.copy(this),n);let i=ei.r,a=ei.g,r=ei.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-i)/d+2;break;case r:l=(i-a)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=pe.workingColorSpace){return pe.workingToColorSpace(ei.copy(this),n),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=ni){pe.workingToColorSpace(ei.copy(this),t);let n=ei.r,i=ei.g,a=ei.b;return t!==ni?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+n,Hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Hs),t.getHSL(pp);let i=yh(Hs.h,pp.h,n),a=yh(Hs.s,pp.s,n),r=yh(Hs.l,pp.l,n);return this.setHSL(i,a,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,a=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*a,this.g=r[1]*n+r[4]*i+r[7]*a,this.b=r[2]*n+r[5]*i+r[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new ae;ae.NAMES=GA;var Eh=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Na=new Z,zr=new Z,cy=new Z,Fr=new Z,uc=new Z,hc=new Z,Hw=new Z,uy=new Z,hy=new Z,fy=new Z,dy=new je,py=new je,my=new je,Ws=class e{constructor(t=new Z,n=new Z,i=new Z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),Na.subVectors(t,n),a.cross(Na);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,n,i,a,r){Na.subVectors(a,n),zr.subVectors(i,n),cy.subVectors(t,n);let s=Na.dot(Na),o=Na.dot(zr),l=Na.dot(cy),c=zr.dot(zr),u=zr.dot(cy),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,_=(s*u-o*l)*h;return r.set(1-f-_,_,f)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(t,n,i,a,r,s,o,l){return this.getBarycoord(t,n,i,a,Fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fr.x),l.addScaledVector(s,Fr.y),l.addScaledVector(o,Fr.z),l)}static getInterpolatedAttribute(t,n,i,a,r,s){return dy.setScalar(0),py.setScalar(0),my.setScalar(0),dy.fromBufferAttribute(t,n),py.fromBufferAttribute(t,i),my.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(dy,r.x),s.addScaledVector(py,r.y),s.addScaledVector(my,r.z),s}static isFrontFacing(t,n,i,a){return Na.subVectors(i,n),zr.subVectors(t,n),Na.cross(zr).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Na.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),Na.cross(zr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,a,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,a=this.b,r=this.c,s,o;uc.subVectors(a,i),hc.subVectors(r,i),uy.subVectors(t,i);let l=uc.dot(uy),c=hc.dot(uy);if(l<=0&&c<=0)return n.copy(i);hy.subVectors(t,a);let u=uc.dot(hy),d=hc.dot(hy);if(u>=0&&d<=u)return n.copy(a);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),n.copy(i).addScaledVector(uc,s);fy.subVectors(t,r);let f=uc.dot(fy),_=hc.dot(fy);if(_>=0&&f<=_)return n.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(hc,o);let g=u*_-f*d;if(g<=0&&d-u>=0&&f-_>=0)return Hw.subVectors(r,a),o=(d-u)/(d-u+(f-_)),n.copy(a).addScaledVector(Hw,o);let p=1/(g+v+h);return s=v*p,o=h*p,n.copy(i).addScaledVector(uc,s).addScaledVector(hc,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},or=class{constructor(t=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Da.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Da.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Da.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Da):Da.fromBufferAttribute(r,s),Da.applyMatrix4(t.matrixWorld),this.expandByPoint(Da);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mp.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mp.copy(i.boundingBox)),mp.applyMatrix4(t.matrixWorld),this.union(mp)}let a=t.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Da),Da.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fh),gp.subVectors(this.max,fh),fc.subVectors(t.a,fh),dc.subVectors(t.b,fh),pc.subVectors(t.c,fh),Gs.subVectors(dc,fc),Vs.subVectors(pc,dc),ko.subVectors(fc,pc);let n=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-ko.z,ko.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,ko.z,0,-ko.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-ko.y,ko.x,0];return!gy(n,fc,dc,pc,gp)||(n=[1,0,0,0,1,0,0,0,1],!gy(n,fc,dc,pc,gp))?!1:(vp.crossVectors(Gs,Vs),n=[vp.x,vp.y,vp.z],gy(n,fc,dc,pc,gp))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Da).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Da).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kr=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Da=new Z,mp=new or,fc=new Z,dc=new Z,pc=new Z,Gs=new Z,Vs=new Z,ko=new Z,fh=new Z,gp=new Z,vp=new Z,Ho=new Z;function gy(e,t,n,i,a){for(let r=0,s=e.length-3;r<=s;r+=3){Ho.fromArray(e,r);let o=a.x*Math.abs(Ho.x)+a.y*Math.abs(Ho.y)+a.z*Math.abs(Ho.z),l=t.dot(Ho),c=n.dot(Ho),u=i.dot(Ho);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Gr=cO();function cO(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:n,baseTable:i,shiftTable:a,mantissaTable:r,exponentTable:s,offsetTable:o}}function uO(e){Math.abs(e)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),e=oe(e,-65504,65504),Gr.floatView[0]=e;let t=Gr.uint32View[0],n=t>>23&511;return Gr.baseTable[n]+((t&8388607)>>Gr.shiftTable[n])}function hO(e){let t=e>>10;return Gr.uint32View[0]=Gr.mantissaTable[Gr.offsetTable[t]+(e&1023)]+Gr.exponentTable[t],Gr.floatView[0]}var Rc=class{static toHalfFloat(t){return uO(t)}static fromHalfFloat(t){return hO(t)}},yn=new Z,_p=new Yt,fO=0,Di=class extends sr{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fO++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=PA,this.updateRanges=[],this.gpuType=xa,this.version=0,this._normalizationScale=t!==void 0?rx(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_p.fromBufferAttribute(this,n),_p.applyMatrix3(t),this.setXY(n,_p.x,_p.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyMatrix3(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyMatrix4(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.applyNormalMatrix(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)yn.fromBufferAttribute(this,n),yn.transformDirection(t),this.setXYZ(n,yn.x,yn.y,yn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):kA(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):HA(t,this.array)}};var wh=class extends Di{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ah=class extends Di{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var De=class extends Di{constructor(t,n,i){super(new Float32Array(t),n,i)}},dO=new or,dh=new Z,vy=new Z,lr=class{constructor(t=new Z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):dO.setFromPoints(t).getCenter(i);let a=0;for(let r=0,s=t.length;r<s;r++)a=Math.max(a,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dh.subVectors(t,this.center);let n=dh.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(dh,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vy.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dh.copy(t.center).add(vy)),this.expandByPoint(dh.copy(t.center).sub(vy))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pO=0,ma=new ye,_y=new gi,mc=new Z,Qi=new or,ph=new or,Dn=new Z,vi=class e extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pO++}),this.uuid=zc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(IL(t)?Ah:wh)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ma.makeRotationFromQuaternion(t),this.applyMatrix4(ma),this}rotateX(t){return ma.makeRotationX(t),this.applyMatrix4(ma),this}rotateY(t){return ma.makeRotationY(t),this.applyMatrix4(ma),this}rotateZ(t){return ma.makeRotationZ(t),this.applyMatrix4(ma),this}translate(t,n,i){return ma.makeTranslation(t,n,i),this.applyMatrix4(ma),this}scale(t,n,i){return ma.makeScale(t,n,i),this.applyMatrix4(ma),this}lookAt(t){return _y.lookAt(t),_y.updateMatrix(),this.applyMatrix4(_y.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mc).negate(),this.translate(mc.x,mc.y,mc.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let a=0,r=t.length;a<r;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,n.count);for(let a=0;a<i;a++){let r=t[a];n.setXYZ(a,r.x,r.y,r.z||0)}t.length>n.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){let r=n[i];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Qi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(Qi.setFromBufferAttribute(t),n)for(let r=0,s=n.length;r<s;r++){let o=n[r];ph.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(Qi.min,ph.min),Qi.expandByPoint(Dn),Dn.addVectors(Qi.max,ph.max),Qi.expandByPoint(Dn)):(Qi.expandByPoint(ph.min),Qi.expandByPoint(ph.max))}Qi.getCenter(i);let a=0;for(let r=0,s=t.count;r<s;r++)Dn.fromBufferAttribute(t,r),a=Math.max(a,i.distanceToSquared(Dn));if(n)for(let r=0,s=n.length;r<s;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Dn.fromBufferAttribute(o,c),l&&(mc.fromBufferAttribute(t,c),Dn.add(mc)),a=Math.max(a,i.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,a=n.normal,r=n.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Di(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new Z,l[A]=new Z;let u=new Z,d=new Z,h=new Z,f=new Yt,_=new Yt,v=new Yt,g=new Z,p=new Z;function m(A,C,L){c[A]=c[C]=c[L]=1,u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),d.sub(u),h.sub(u),_.sub(f),v.sub(f);let O=1/(_.x*v.y-v.x*_.y);isFinite(O)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(O),p.copy(h).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(O),o[A].add(g),o[C].add(g),o[L].add(g),l[A].add(p),l[C].add(p),l[L].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,C=b.length;A<C;++A){let L=b[A],O=L.start,F=L.count;for(let D=O,U=O+F;D<U;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new Z,M=new Z,S=new Z,y=new Z;function T(A){S.fromBufferAttribute(a,A),y.copy(S);let C=o[A];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),M.crossVectors(y,C);let O=M.dot(l[A])<0?-1:1;s.setXYZW(A,x.x,x.y,x.z,O)}for(let A=0,C=i.count;A<C;++A)c[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Di(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let a=new Z,r=new Z,s=new Z,o=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(t)for(let h=0,f=t.count;h<f;h+=3){let _=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);a.fromBufferAttribute(n,_),r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,g),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)a.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),s.fromBufferAttribute(n,h+2),u.subVectors(s,r),d.subVectors(a,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Dn.fromBufferAttribute(t,n),Dn.normalize(),t.setXYZ(n,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)h[_++]=c[f++]}return new Di(h,u,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(n))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yy=new Z,mO=new Z,gO=new Jt,La=class{constructor(t=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let a=yy.subVectors(i,n).cross(mO.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let a=t.delta(yy),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(s<0||s>1)?null:n.copy(t.start).addScaledVector(a,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||gO.getNormalMatrix(t),a=this.coplanarPoint(yy).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vO=0,qs=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vO++}),this.uuid=zc(),this.name="",this.type="Material",this.blending=Uc,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Py,this.blendDst=Iy,this.blendEquation=qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=bc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=RA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Up,this.stencilZFail=Up,this.stencilZPass=Up,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Gt(`Material: parameter '${n}' has value of undefined.`);continue}let a=this[n];if(a===void 0){Gt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(n){let r=a(t.textures),s=a(t.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new La().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let a=n.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hr=new Z,xy=new Z,yp=new Z,xp=new Z,Ch=class{constructor(t=new Z,n=new Z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Hr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Hr.copy(this.origin).addScaledVector(this.direction,n),Hr.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){xy.copy(t).add(n).multiplyScalar(.5),yp.copy(n).sub(t).normalize(),xp.copy(this.origin).sub(xy);let r=t.distanceTo(n)*.5,s=-this.direction.dot(yp),o=xp.dot(this.direction),l=-xp.dot(yp),c=xp.lengthSq(),u=Math.abs(1-s*s),d,h,f,_;if(u>0)if(d=s*l-o,h=s*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let v=1/u;d*=v,h*=v,f=d*(d+s*h+2*o)+h*(s*d+h+2*l)+c}else h=r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-s*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(s*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=s>0?-r:r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(xy).addScaledVector(yp,h),f}intersectSphere(t,n){if(t.radius<0)return null;Hr.subVectors(t.center,this.origin);let i=Hr.dot(this.direction),a=Hr.dot(Hr)-i*i,r=t.radius*t.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,r,s,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,a=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,a=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,s=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,s=(t.min.y-h.y)*u),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,Hr)!==null}intersectTriangle(t,n,i,a,r){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-s.x,h=t.y-s.y,f=t.z-s.z,_=n.x-s.x,v=n.y-s.y,g=n.z-s.z,p=i.x-s.x,m=i.y-s.y,b=i.z-s.z,x=Math.abs(l),M=Math.abs(c),S=Math.abs(u),y,T,A,C,L,O,F,D,U,z,P,$;if(x>=M&&x>=S?(A=l,O=d,U=_,$=p,l>=0?(y=c,T=u,C=h,L=f,F=v,D=g,z=m,P=b):(y=u,T=c,C=f,L=h,F=g,D=v,z=b,P=m)):M>=S?(A=c,O=h,U=v,$=m,c>=0?(y=u,T=l,C=f,L=d,F=g,D=_,z=b,P=p):(y=l,T=u,C=d,L=f,F=_,D=g,z=p,P=b)):(A=u,O=f,U=g,$=b,u>=0?(y=l,T=c,C=d,L=h,F=_,D=v,z=p,P=m):(y=c,T=l,C=h,L=d,F=v,D=_,z=m,P=p)),A===0)return null;let k=y/A,J=T/A,tt=1/A,mt=C-k*O,_t=L-J*O,X=F-k*U,rt=D-J*U,et=z-k*$,ot=P-J*$,G=et*rt-ot*X,lt=mt*ot-_t*et,pt=X*_t-rt*mt;if(a){if(G<0||lt<0||pt<0)return null}else if((G<0||lt<0||pt<0)&&(G>0||lt>0||pt>0))return null;let ht=G+lt+pt;if(ht===0)return null;let At=tt*(G*O+lt*U+pt*$);return(ht>0?At<0:At>0)?null:this.at(At/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nc=class extends qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=By,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gw=new ye,Go=new Ch,bp=new lr,Vw=new Z,Sp=new Z,Mp=new Z,Tp=new Z,by=new Z,Ep=new Z,Xw=new Z,wp=new Z,pn=class extends gi{constructor(t=new vi,n=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){Ep.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(by.fromBufferAttribute(d,t),s?Ep.addScaledVector(by,u):Ep.addScaledVector(by.sub(n),u))}n.add(Ep)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bp.copy(i.boundingSphere),bp.applyMatrix4(r),Go.copy(t.ray).recast(t.near),!(bp.containsPoint(Go.origin)===!1&&(Go.intersectSphere(bp,Vw)===null||Go.origin.distanceToSquared(Vw)>(t.far-t.near)**2))&&(Gw.copy(r).invert(),Go.copy(t.ray).applyMatrix4(Gw),!(i.boundingBox!==null&&Go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Go)))}_computeIntersections(t,n,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,v=h.length;_<v;_++){let g=h[_],p=s[g.materialIndex],m=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=m,M=b;x<M;x+=3){let S=o.getX(x),y=o.getX(x+1),T=o.getX(x+2);a=Ap(this,p,t,i,c,u,d,S,y,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=_,p=v;g<p;g+=3){let m=o.getX(g),b=o.getX(g+1),x=o.getX(g+2);a=Ap(this,s,t,i,c,u,d,m,b,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,v=h.length;_<v;_++){let g=h[_],p=s[g.materialIndex],m=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=m,M=b;x<M;x+=3){let S=x,y=x+1,T=x+2;a=Ap(this,p,t,i,c,u,d,S,y,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=_,p=v;g<p;g+=3){let m=g,b=g+1,x=g+2;a=Ap(this,s,t,i,c,u,d,m,b,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}};function _O(e,t,n,i,a,r,s,o){let l;if(t.side===_i?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,t.side===cr,o),l===null)return null;wp.copy(o),wp.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wp);return c<n.near||c>n.far?null:{distance:c,point:wp.clone(),object:e}}function Ap(e,t,n,i,a,r,s,o,l,c){e.getVertexPosition(o,Sp),e.getVertexPosition(l,Mp),e.getVertexPosition(c,Tp);let u=_O(e,t,n,i,Sp,Mp,Tp,Xw);if(u){let d=new Z;Ws.getBarycoord(Xw,Sp,Mp,Tp,d),a&&(u.uv=Ws.getInterpolatedAttribute(a,o,l,c,d,new Yt)),r&&(u.uv1=Ws.getInterpolatedAttribute(r,o,l,c,d,new Yt)),s&&(u.normal=Ws.getInterpolatedAttribute(s,o,l,c,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Z,materialIndex:0};Ws.getNormal(Sp,Mp,Tp,h.normal),u.face=h,u.barycoord=d}return u}var Ys=class extends On{constructor(t=null,n=1,i=1,a,r,s,o,l,c=Ln,u=Ln,d,h){super(null,s,o,l,c,u,a,r,d,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rh=class extends Di{constructor(t,n,i,a=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gc=new ye,Ww=new ye,Cp=[],qw=new or,yO=new ye,mh=new pn,gh=new lr,Oa=class extends pn{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Rh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,yO)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,gc),qw.copy(t.boundingBox).applyMatrix4(gc),this.boundingBox.union(qw)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,gc),gh.copy(t.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(gh)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,a=this.morphTexture.source.data.data,r=i.length+1,s=t*r+1;for(let o=0;o<i.length;o++)i[o]=a[s+o]}raycast(t,n){let i=this.matrixWorld,a=this.count;if(mh.geometry=this.geometry,mh.material=this.material,mh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(i),t.ray.intersectsSphere(gh)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,gc),Ww.multiplyMatrices(i,gc),mh.matrixWorld=Ww,mh.raycast(t,Cp);for(let s=0,o=Cp.length;s<o;s++){let l=Cp[s];l.instanceId=r,l.object=this,n.push(l)}Cp.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(a*this.count),a,this.count,mm,xa));let r=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=a*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vo=new lr,xO=new Yt(.5,.5),Rp=new Z,Zs=class{constructor(t=new La,n=new La,i=new La,a=new La,r=new La,s=new La){this.planes=[t,n,i,a,r,s]}set(t,n,i,a,r,s){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ga,i=!1){let a=this.planes,r=t.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],_=r[8],v=r[9],g=r[10],p=r[11],m=r[12],b=r[13],x=r[14],M=r[15];if(a[0].setComponents(c-s,f-u,p-_,M-m).normalize(),a[1].setComponents(c+s,f+u,p+_,M+m).normalize(),a[2].setComponents(c+o,f+d,p+v,M+b).normalize(),a[3].setComponents(c-o,f-d,p-v,M-b).normalize(),i)a[4].setComponents(l,h,g,x).normalize(),a[5].setComponents(c-l,f-h,p-g,M-x).normalize();else if(a[4].setComponents(c-l,f-h,p-g,M-x).normalize(),n===ga)a[5].setComponents(c+l,f+h,p+g,M+x).normalize();else if(n===Mc)a[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vo)}intersectsSprite(t){Vo.center.set(0,0,0);let n=xO.distanceTo(t.center);return Vo.radius=.7071067811865476+n,Vo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vo)}intersectsSphere(t){let n=this.planes,i=t.center,a=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let a=n[i];if(Rp.x=a.normal.x>0?t.max.x:t.min.x,Rp.y=a.normal.y>0?t.max.y:t.min.y,Rp.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Rp)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yw=new ye,Yp=class e{constructor(){this.coordinateSystem=ga,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let a=0;a<n.length;a++){let r=n[a];Yw.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[a]===void 0&&(i[a]=new Zs),i[a].setFromProjectionMatrix(Yw,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)n[a]===void 0&&(n[a]=new Zs),n[a].copy(i[a]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Nh=class extends On{constructor(t=[],n=Yo,i,a,r,s,o,l,c,u){super(t,n,i,a,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dh=class extends On{constructor(t,n,i,a,r,s,o,l,c){super(t,n,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qr=class extends On{constructor(t,n,i=Pa,a,r,s,o=Ln,l=Ln,c,u=Xr,d=1){if(u!==Xr&&u!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,a,r,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Lh=class extends qr{constructor(t,n=Pa,i=Yo,a,r,s=Ln,o=Ln,l,c=Xr){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,n,i,a,r,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oh=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yr=class e extends vi{constructor(t=1,n=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=0,f=0;_("z","y","x",-1,-1,i,n,t,s,r,0),_("z","y","x",1,-1,i,n,-t,s,r,1),_("x","z","y",1,1,t,i,n,a,s,2),_("x","z","y",1,-1,t,i,-n,a,s,3),_("x","y","z",1,-1,t,n,i,a,r,4),_("x","y","z",-1,-1,t,n,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function _(v,g,p,m,b,x,M,S,y,T,A){let C=x/y,L=M/T,O=x/2,F=M/2,D=S/2,U=y+1,z=T+1,P=0,$=0,k=new Z;for(let J=0;J<z;J++){let tt=J*L-F;for(let mt=0;mt<U;mt++){let _t=mt*C-O;k[v]=_t*m,k[g]=tt*b,k[p]=D,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[p]=S>0?1:-1,u.push(k.x,k.y,k.z),d.push(mt/y),d.push(1-J/T),P+=1}}for(let J=0;J<T;J++)for(let tt=0;tt<y;tt++){let mt=h+tt+U*J,_t=h+tt+U*(J+1),X=h+(tt+1)+U*(J+1),rt=h+(tt+1)+U*J;l.push(mt,_t,rt),l.push(_t,X,rt),$+=6}o.addGroup(f,$,A),f+=$,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Uh=class e extends vi{constructor(t=1,n=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:a},n=Math.max(3,n);let r=[],s=[],o=[],l=[],c=new Z,u=new Yt;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let f=i+d/n*a;c.x=t*Math.cos(f),c.y=t*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[h]/t+1)/2,u.y=(s[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dc=class e extends vi{constructor(t=1,n=1,i=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],d=[],h=[],f=[],_=0,v=[],g=i/2,p=0;m(),s===!1&&(t>0&&b(!0),n>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function m(){let x=new Z,M=new Z,S=0,y=(n-t)/i;for(let T=0;T<=r;T++){let A=[],C=T/r,L=C*(n-t)+t;for(let O=0;O<=a;O++){let F=O/a,D=F*l+o,U=Math.sin(D),z=Math.cos(D);M.x=L*U,M.y=-C*i+g,M.z=L*z,d.push(M.x,M.y,M.z),x.set(U,y,z).normalize(),h.push(x.x,x.y,x.z),f.push(F,1-C),A.push(_++)}v.push(A)}for(let T=0;T<a;T++)for(let A=0;A<r;A++){let C=v[A][T],L=v[A+1][T],O=v[A+1][T+1],F=v[A][T+1];(t>0||A!==0)&&(u.push(C,L,F),S+=3),(n>0||A!==r-1)&&(u.push(L,O,F),S+=3)}c.addGroup(p,S,0),p+=S}function b(x){let M=_,S=new Yt,y=new Z,T=0,A=x===!0?t:n,C=x===!0?1:-1;for(let O=1;O<=a;O++)d.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),_++;let L=_;for(let O=0;O<=a;O++){let D=O/a*l+o,U=Math.cos(D),z=Math.sin(D);y.x=A*z,y.y=g*C,y.z=A*U,d.push(y.x,y.y,y.z),h.push(0,C,0),S.x=U*.5+.5,S.y=z*.5*C+.5,f.push(S.x,S.y),_++}for(let O=0;O<a;O++){let F=M+O,D=L+O;x===!0?u.push(D,D+1,F):u.push(D+1,D,F),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xo=class e extends vi{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],n=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:a},n=Math.floor(n),a=oe(a,0,Math.PI*2);let r=[],s=[],o=[],l=[],c=[],u=1/n,d=new Z,h=new Yt,f=new Z,_=new Z,v=new Z,g=0,p=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:g=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let m=0;m<=n;m++){let b=i+m*u*a,x=Math.sin(b),M=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*M,s.push(d.x,d.y,d.z),h.x=m/n,h.y=S/(t.length-1),o.push(h.x,h.y);let y=l[3*S+0]*x,T=l[3*S+1],A=l[3*S+0]*M;c.push(y,T,A)}}for(let m=0;m<n;m++)for(let b=0;b<t.length-1;b++){let x=b+m*t.length,M=x,S=x+t.length,y=x+t.length+1,T=x+1;r.push(M,S,T),r.push(y,T,S)}this.setIndex(r),this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Ph=class e extends vi{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};let r=t/2,s=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,d=t/o,h=n/l,f=[],_=[],v=[],g=[];for(let p=0;p<u;p++){let m=p*h-s;for(let b=0;b<c;b++){let x=b*d-r;_.push(x,-m,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){let b=m+c*p,x=m+c*(p+1),M=m+1+c*(p+1),S=m+1+c*p;f.push(b,x,S),f.push(x,M,S)}this.setIndex(f),this.setAttribute("position",new De(_,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ih=class e extends vi{constructor(t=.5,n=1,i=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:a,thetaStart:r,thetaLength:s},i=Math.max(3,i),a=Math.max(1,a);let o=[],l=[],c=[],u=[],d=t,h=(n-t)/a,f=new Z,_=new Yt;for(let v=0;v<=a;v++){for(let g=0;g<=i;g++){let p=r+g/i*s;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/n+1)/2,_.y=(f.y/n+1)/2,u.push(_.x,_.y)}d+=h}for(let v=0;v<a;v++){let g=v*(i+1);for(let p=0;p<i;p++){let m=p+g,b=m,x=m+i+1,M=m+i+2,S=m+1;o.push(b,x,S),o.push(x,M,S)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Jo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let a=e[n][i];if(Zw(a))a.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(Zw(a[0])){let r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();t[n][i]=r}else t[n][i]=a.slice();else t[n][i]=a}}return t}function ii(e){let t={};for(let n=0;n<e.length;n++){let i=Jo(e[n]);for(let a in i)t[a]=i[a]}return t}function Zw(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bO(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sx(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var VA={clone:Jo,merge:ii},SO=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,MO=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ya=class extends qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SO,this.fragmentShader=MO,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jo(t.uniforms),this.uniformsGroups=bO(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?n.uniforms[a]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?n.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[a]={type:"m4",value:s.toArray()}:n.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let a=t.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(a.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(a.value);break;case"v4":this.uniforms[i].value=new je().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zp=class extends ya{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zr=class extends qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jm,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jp=class extends qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kp=class extends qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Np(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Js=class{constructor(t,n,i,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,a=n[i],r=n[i-1];t:{e:{let s;n:{i:if(!(t<a)){for(let o=i+2;;){if(a===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=n[++i],t<a)break e}s=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=n[--i-1],t>=r)break e}s=i,i=0;break n}break t}for(;i<s;){let o=i+s>>>1;t<n[o]?s=o:i=o+1}if(a=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=t*a;for(let s=0;s!==a;++s)n[s]=i[r+s];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qp=class extends Js{constructor(t,n,i,a){super(t,n,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ty,endingEnd:Ty}}intervalChanged_(t,n,i){let a=this.parameterPositions,r=t-2,s=t+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ey:r=t,o=2*n-i;break;case wy:r=a.length-2,o=n+a[r]-a[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ey:s=t,l=2*i-n;break;case wy:s=1,l=i+a[1]-a[0];break;default:s=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(i-n)/(a-n),v=_*_,g=v*_,p=-h*g+2*h*v-h*_,m=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*_+1,b=(-1-f)*g+(1.5+f)*v+.5*_,x=f*g-f*v;for(let M=0;M!==o;++M)r[M]=p*s[u+M]+m*s[c+M]+b*s[l+M]+x*s[d+M];return r}},jp=class extends Js{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(a-n),d=1-u;for(let h=0;h!==o;++h)r[h]=s[c+h]*d+s[l+h]*u;return r}},$p=class extends Js{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t){return this.copySampleValue_(t-1)}},tm=class extends Js{interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(i-n)/(a-n),v=1-_;for(let g=0;g!==o;++g)r[g]=s[c+g]*v+s[l+g]*_;return r}let h=o*2,f=t-1;for(let _=0;_!==o;++_){let v=s[c+_],g=s[l+_],p=f*h+_*2,m=d[p],b=d[p+1],x=t*h+_*2,M=u[x],S=u[x+1],y=EO(i,n,m,M,a);r[_]=XA(y,v,b,S,g)}return r}};function XA(e,t,n,i,a){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*a}function TO(e,t,n,i,a){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(a-i)}function EO(e,t,n,i,a){let r=(e-t)/(a-t);for(let s=0;s<8;s++){let o=XA(r,t,n,i,a)-e;if(Math.abs(o)<1e-10)break;let l=TO(r,t,n,i,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $i=class{constructor(t,n,i,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vc(n,this.TimeBufferType),this.values=vc(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:vc(t.times,Array),values:vc(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(i.interpolation=a),Np(t.settings)&&(i.settings={inTangents:vc(t.settings.inTangents,Array),outTangents:vc(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $p(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new tm(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case xh:n=this.InterpolantFactoryMethodDiscrete;break;case Vp:n=this.InterpolantFactoryMethodLinear;break;case Op:n=this.InterpolantFactoryMethodSmooth;break;case My:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xh;case this.InterpolantFactoryMethodLinear:return Vp;case this.InterpolantFactoryMethodSmooth:return Op;case this.InterpolantFactoryMethodBezier:return My}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]+=t;Np(this.settings)&&(Jw(this.settings.inTangents,t),Jw(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,a=n.length;i!==a;++i)n[i]*=t;Np(this.settings)&&(Kw(this.settings.inTangents,t),Kw(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<t;)++r;for(;s!==-1&&i[s]>n;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,a=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){qt("KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(a!==void 0&&BL(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Op,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(a)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let _=0;_!==i;++_){let v=n[d+_];if(v!==n[h+_]||v!==n[f+_]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*i,h=s*i;for(let f=0;f!==i;++f)n[h+f]=n[d+f]}++s}}if(r>0){t[s]=t[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)n[l+c]=n[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=n.slice(0,s*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,a=new i(this.name,t,n);return a.createInterpolant=this.createInterpolant,Np(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Jw(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Kw(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Vp;var Ks=class extends $i{constructor(t,n,i){super(t,n,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=xh;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends $i{constructor(t,n,i,a){super(t,n,i,a)}};em.prototype.ValueTypeName="color";var nm=class extends $i{constructor(t,n,i,a){super(t,n,i,a)}};nm.prototype.ValueTypeName="number";var im=class extends Js{constructor(t,n,i,a){super(t,n,i,a)}interpolate_(t,n,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-n)/(a-n),c=t*o;for(let u=c+o;c!==u;c+=4)_a.slerpFlat(r,0,s,c-o,s,c,l);return r}},Bh=class extends $i{constructor(t,n,i,a){super(t,n,i,a)}InterpolantFactoryMethodLinear(t){return new im(this.times,this.values,this.getValueSize(),t)}};Bh.prototype.ValueTypeName="quaternion";Bh.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends $i{constructor(t,n,i){super(t,n,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=xh;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends $i{constructor(t,n,i,a){super(t,n,i,a)}};am.prototype.ValueTypeName="vector";var rm=class{constructor(t,n,i){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},WA=new rm,sm=class{constructor(t){this.manager=t!==void 0?t:WA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(a,r){i.load(t,a,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sm.DEFAULT_MATERIAL_NAME="__DEFAULT";var om=class extends gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var Sy=new ye,Qw=new Z,jw=new Z,lm=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Qw.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qw),jw.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(jw),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,a){Sy.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sy,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,l=a?a.x/r.x:0,c=a?a.y/r.y:0;t.coordinateSystem===Mc||t.reversedDepth?n.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Sy)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dp=new Z,Lp=new _a,ar=new Z,zh=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ga,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dp,Lp,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dp,Lp,ar.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Dp,Lp,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dp,Lp,ar.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xs=new Z,$w=new Yt,tA=new Yt,mi=class extends zh{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(_h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,n){return this.getViewBounds(t,$w,tA),n.subVectors(tA,$w)}setViewOffset(t,n,i,a,r,s){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(_h*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,n-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Fh=class extends zh{constructor(t=-1,n=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-t,s=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ay=class extends lm{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kh=class extends om{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new Ay}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var _c=-90,yc=1,Lc=class extends gi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new mi(_c,yc,t,n);a.layers=this.layers,this.add(a);let r=new mi(_c,yc,t,n);r.layers=this.layers,this.add(r);let s=new mi(_c,yc,t,n);s.layers=this.layers,this.add(s);let o=new mi(_c,yc,t,n);o.layers=this.layers,this.add(o);let l=new mi(_c,yc,t,n);l.layers=this.layers,this.add(l);let c=new mi(_c,yc,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,a,r,s,o,l]=n;for(let c of n)this.remove(c);if(t===ga)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mc)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,2,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(d,h,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},cm=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ox="\\[\\]\\.:\\/",wO=new RegExp("["+ox+"]","g"),lx="[^"+ox+"]",AO="[^"+ox.replace("\\.","")+"]",CO=/((?:WC+[\/:])*)/.source.replace("WC",lx),RO=/(WCOD+)?/.source.replace("WCOD",AO),NO=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lx),DO=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lx),LO=new RegExp("^"+CO+RO+NO+DO+"$"),OO=["material","materials","bones","map"],Cy=class{constructor(t,n,i){let a=i||qe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,a)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},qe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wO,"")}static parseTrackName(t){let n=LO.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);OO.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)t[n++]=i[a]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,a=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=n.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Cy;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MB=new Float32Array(1);var eA=new ye,Hh=class{constructor(t,n,i=0,a=1/0){this.ray=new Ch(t,n),this.near=i,this.far=a,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):qt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return eA.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eA),this}intersectObject(t,n=!0,i=[]){return Ry(t,this,i,n),i.sort(nA),i}intersectObjects(t,n=!0,i=[]){for(let a=0,r=t.length;a<r;a++)Ry(t[a],this,i,n);return i.sort(nA),i}};function nA(e,t){return e.distance-t.distance}function Ry(e,t,n,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(a=!1),a===!0&&i===!0){let r=e.children;for(let s=0,o=r.length;s<o;s++)Ry(r[s],t,n,!0)}}var Ny=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,a){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=a,this}};function cx(e,t,n,i){let a=UO(i);switch(n){case Jy:return e*t;case mm:return e*t/a.components*a.byteLength;case gm:return e*t/a.components*a.byteLength;case js:return e*t*2/a.components*a.byteLength;case vm:return e*t*2/a.components*a.byteLength;case Ky:return e*t*3/a.components*a.byteLength;case ea:return e*t*4/a.components*a.byteLength;case _m:return e*t*4/a.components*a.byteLength;case Wh:case qh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yh:case Zh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xm:case Sm:return Math.max(e,16)*Math.max(t,8)/4;case ym:case bm:return Math.max(e,8)*Math.max(t,8)/2;case Mm:case Tm:case wm:case Am:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Em:case Jh:case Cm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Nm:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Dm:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Lm:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Om:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Um:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Pm:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Im:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Bm:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case zm:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Fm:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case km:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Hm:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Gm:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Vm:case Xm:case Wm:return Math.ceil(e/4)*Math.ceil(t/4)*16;case qm:case Ym:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Kh:case Zm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function UO(e){switch(e){case Li:case Wy:return{byteLength:1,components:1};case Bc:case qy:case ta:return{byteLength:2,components:1};case dm:case pm:return{byteLength:2,components:4};case Pa:case fm:case xa:return{byteLength:4,components:1};case Yy:case Zy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function d2(){let e=null,t=!1,n=null,i=null;function a(r,s){i=e.requestAnimationFrame(a),n(r,s)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function IO(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,u);else{d.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<d.length;f++){let _=d[h],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,_=d.length;f<_;f++){let v=d[f];e.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var BO=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zO=`#ifdef USE_ALPHAHASH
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
#endif`,FO=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kO=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HO=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GO=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VO=`#ifdef USE_AOMAP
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
#endif`,XO=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WO=`#ifdef USE_BATCHING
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
#endif`,qO=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YO=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZO=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JO=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KO=`#ifdef USE_IRIDESCENCE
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
#endif`,QO=`#ifdef USE_BUMPMAP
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
#endif`,jO=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$O=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eU=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sU=`#define PI 3.141592653589793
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
} // validated`,oU=`vec3 transformedNormal = objectNormal;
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
#endif`,lU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fU="gl_FragColor = linearToOutputTexel( gl_FragColor );",dU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pU=`#ifdef USE_ENVMAP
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
#endif`,mU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gU=`#ifdef USE_ENVMAP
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
#endif`,vU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_U=`#ifdef USE_ENVMAP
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
#endif`,yU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MU=`#ifdef USE_GRADIENTMAP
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
}`,TU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,EU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AU=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,CU=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,RU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OU=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,UU=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,PU=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IU=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BU=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zU=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,FU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qU=`#if defined( USE_POINTS_UV )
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
#endif`,YU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KU=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jU=`#ifdef USE_MORPHTARGETS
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
#endif`,$U=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rP=`#ifdef USE_NORMALMAP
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
#endif`,sP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_P=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,yP=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,xP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,bP=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,SP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MP=`#ifdef USE_SKINNING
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
#endif`,TP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EP=`#ifdef USE_SKINNING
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
#endif`,wP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NP=`#ifdef USE_TRANSMISSION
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
#endif`,DP=`#ifdef USE_TRANSMISSION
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
#endif`,LP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,OP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,UP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,PP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,IP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BP=`uniform sampler2D t2D;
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
}`,zP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FP=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GP=`#include <common>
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
}`,VP=`#if DEPTH_PACKING == 3200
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
}`,XP=`#define DISTANCE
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
}`,WP=`#define DISTANCE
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
}`,qP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YP=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZP=`uniform float scale;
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
}`,JP=`uniform vec3 diffuse;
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
}`,KP=`#include <common>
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
}`,QP=`uniform vec3 diffuse;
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
}`,jP=`#define LAMBERT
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
}`,$P=`#define LAMBERT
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
}`,tI=`#define MATCAP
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
}`,eI=`#define MATCAP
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
}`,nI=`#define NORMAL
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
}`,iI=`#define NORMAL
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
}`,aI=`#define PHONG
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
}`,rI=`#define PHONG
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
}`,sI=`#define STANDARD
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
}`,oI=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,lI=`#define TOON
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
}`,cI=`#define TOON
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
}`,uI=`uniform float size;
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
}`,hI=`uniform vec3 diffuse;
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
}`,fI=`#include <common>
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
}`,dI=`uniform vec3 color;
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
}`,pI=`uniform float rotation;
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
}`,mI=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:BO,alphahash_pars_fragment:zO,alphamap_fragment:FO,alphamap_pars_fragment:kO,alphatest_fragment:HO,alphatest_pars_fragment:GO,aomap_fragment:VO,aomap_pars_fragment:XO,batching_pars_vertex:WO,batching_vertex:qO,begin_vertex:YO,beginnormal_vertex:ZO,bsdfs:JO,iridescence_fragment:KO,bumpmap_pars_fragment:QO,clipping_planes_fragment:jO,clipping_planes_pars_fragment:$O,clipping_planes_pars_vertex:tU,clipping_planes_vertex:eU,color_fragment:nU,color_pars_fragment:iU,color_pars_vertex:aU,color_vertex:rU,common:sU,defaultnormal_vertex:oU,displacementmap_pars_vertex:lU,displacementmap_vertex:cU,emissivemap_fragment:uU,emissivemap_pars_fragment:hU,colorspace_fragment:fU,colorspace_pars_fragment:dU,envmap_fragment:pU,envmap_common_pars_fragment:mU,envmap_pars_fragment:gU,envmap_pars_vertex:vU,envmap_physical_pars_fragment:CU,envmap_vertex:_U,fog_vertex:yU,fog_pars_vertex:xU,fog_fragment:bU,fog_pars_fragment:SU,gradientmap_pars_fragment:MU,lightmap_pars_fragment:TU,lights_lambert_fragment:EU,lights_lambert_pars_fragment:wU,lights_pars_begin:AU,lights_toon_fragment:RU,lights_toon_pars_fragment:NU,lights_phong_fragment:DU,lights_phong_pars_fragment:LU,lights_physical_fragment:OU,lights_physical_pars_fragment:UU,lights_fragment_begin:PU,lights_fragment_maps:IU,lights_fragment_end:BU,lightprobes_pars_fragment:zU,logdepthbuf_fragment:FU,logdepthbuf_pars_fragment:kU,logdepthbuf_pars_vertex:HU,logdepthbuf_vertex:GU,map_fragment:VU,map_pars_fragment:XU,map_particle_fragment:WU,map_particle_pars_fragment:qU,metalnessmap_fragment:YU,metalnessmap_pars_fragment:ZU,morphinstance_vertex:JU,morphcolor_vertex:KU,morphnormal_vertex:QU,morphtarget_pars_vertex:jU,morphtarget_vertex:$U,normal_fragment_begin:tP,normal_fragment_maps:eP,normal_pars_fragment:nP,normal_pars_vertex:iP,normal_vertex:aP,normalmap_pars_fragment:rP,clearcoat_normal_fragment_begin:sP,clearcoat_normal_fragment_maps:oP,clearcoat_pars_fragment:lP,iridescence_pars_fragment:cP,opaque_fragment:uP,packing:hP,premultiplied_alpha_fragment:fP,project_vertex:dP,dithering_fragment:pP,dithering_pars_fragment:mP,roughnessmap_fragment:gP,roughnessmap_pars_fragment:vP,shadowmap_pars_fragment:_P,shadowmap_pars_vertex:yP,shadowmap_vertex:xP,shadowmask_pars_fragment:bP,skinbase_vertex:SP,skinning_pars_vertex:MP,skinning_vertex:TP,skinnormal_vertex:EP,specularmap_fragment:wP,specularmap_pars_fragment:AP,tonemapping_fragment:CP,tonemapping_pars_fragment:RP,transmission_fragment:NP,transmission_pars_fragment:DP,uv_pars_fragment:LP,uv_pars_vertex:OP,uv_vertex:UP,worldpos_vertex:PP,background_vert:IP,background_frag:BP,backgroundCube_vert:zP,backgroundCube_frag:FP,cube_vert:kP,cube_frag:HP,depth_vert:GP,depth_frag:VP,distance_vert:XP,distance_frag:WP,equirect_vert:qP,equirect_frag:YP,linedashed_vert:ZP,linedashed_frag:JP,meshbasic_vert:KP,meshbasic_frag:QP,meshlambert_vert:jP,meshlambert_frag:$P,meshmatcap_vert:tI,meshmatcap_frag:eI,meshnormal_vert:nI,meshnormal_frag:iI,meshphong_vert:aI,meshphong_frag:rI,meshphysical_vert:sI,meshphysical_frag:oI,meshtoon_vert:lI,meshtoon_frag:cI,points_vert:uI,points_frag:hI,shadow_vert:fI,shadow_frag:dI,sprite_vert:pI,sprite_frag:mI},Ct={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},dr={basic:{uniforms:ii([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:ii([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:ii([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:ii([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:ii([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ae(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:ii([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:ii([Ct.points,Ct.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:ii([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:ii([Ct.common,Ct.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:ii([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:ii([Ct.sprite,Ct.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:ii([Ct.common,Ct.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:ii([Ct.lights,Ct.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};dr.physical={uniforms:ii([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Km={r:0,b:0,g:0},gI=new ye,p2=new Jt;p2.set(-1,0,0,0,1,0,0,0,1);function vI(e,t,n,i,a,r){let s=new ae(0),o=a===!0?0:1,l,c,u=null,d=0,h=null;function f(m){let b=m.isScene===!0?m.background:null;if(b&&b.isTexture){let x=m.backgroundBlurriness>0;b=t.get(b,x)}return b}function _(m){let b=!1,x=f(m);x===null?g(s,o):x&&x.isColor&&(g(x,1),b=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(m,b){let x=f(b);x&&x.isCubeTexture?(c===void 0&&(c=new pn(new Yr(1,1,1),new ya({name:"BackgroundCubeMaterial",uniforms:Jo(dr.backgroundCube.uniforms),vertexShader:dr.backgroundCube.vertexShader,fragmentShader:dr.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gI.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(p2),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,(u!==x||d!==x.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pn(new Ph(2,2),new ya({name:"BackgroundMaterial",uniforms:Jo(dr.background.uniforms),vertexShader:dr.background.vertexShader,fragmentShader:dr.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,b){m.getRGB(Km,sx(e)),n.buffers.color.setClear(Km.r,Km.g,Km.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(m,b=1){s.set(m),o=b,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(s,o)},render:_,addToRenderList:v,dispose:p}}function _I(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=h(null),r=a,s=!1;function o(L,O,F,D,U){let z=!1,P=d(L,D,F,O);r!==P&&(r=P,c(r.object)),z=f(L,D,F,U),z&&_(L,D,F,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(z||s)&&(s=!1,x(L,O,F,D),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function u(L){return e.deleteVertexArray(L)}function d(L,O,F,D){let U=D.wireframe===!0,z=i[O.id];z===void 0&&(z={},i[O.id]=z);let P=L.isInstancedMesh===!0?L.id:0,$=z[P];$===void 0&&($={},z[P]=$);let k=$[F.id];k===void 0&&(k={},$[F.id]=k);let J=k[U];return J===void 0&&(J=h(l()),k[U]=J),J}function h(L){let O=[],F=[],D=[];for(let U=0;U<n;U++)O[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,O,F,D){let U=r.attributes,z=O.attributes,P=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let tt=U[k],mt=z[k];if(mt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor)),tt===void 0||tt.attribute!==mt||mt&&tt.data!==mt.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function _(L,O,F,D){let U={},z=O.attributes,P=0,$=F.getAttributes();for(let k in $)if($[k].location>=0){let tt=z[k];tt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let mt={};mt.attribute=tt,tt&&tt.data&&(mt.data=tt.data),U[k]=mt,P++}r.attributes=U,r.attributesNum=P,r.index=D}function v(){let L=r.newAttributes;for(let O=0,F=L.length;O<F;O++)L[O]=0}function g(L){p(L,0)}function p(L,O){let F=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;F[L]=1,D[L]===0&&(e.enableVertexAttribArray(L),D[L]=1),U[L]!==O&&(e.vertexAttribDivisor(L,O),U[L]=O)}function m(){let L=r.newAttributes,O=r.enabledAttributes;for(let F=0,D=O.length;F<D;F++)O[F]!==L[F]&&(e.disableVertexAttribArray(F),O[F]=0)}function b(L,O,F,D,U,z,P){P===!0?e.vertexAttribIPointer(L,O,F,U,z):e.vertexAttribPointer(L,O,F,D,U,z)}function x(L,O,F,D){v();let U=D.attributes,z=F.getAttributes(),P=O.defaultAttributeValues;for(let $ in z){let k=z[$];if(k.location>=0){let J=U[$];if(J===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let tt=J.normalized,mt=J.itemSize,_t=t.get(J);if(_t===void 0)continue;let X=_t.buffer,rt=_t.type,et=_t.bytesPerElement,ot=rt===e.INT||rt===e.UNSIGNED_INT||J.gpuType===fm;if(J.isInterleavedBufferAttribute){let G=J.data,lt=G.isInterleavedBuffer===!0?G.stride:G.itemSize,pt=J.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht,G.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<k.locationSize;ht++)g(k.location+ht);e.bindBuffer(e.ARRAY_BUFFER,X);for(let ht=0;ht<k.locationSize;ht++)b(k.location+ht,mt/k.locationSize,rt,tt,lt*et,(pt+mt/k.locationSize*ht)*et,ot)}else{if(J.isInstancedBufferAttribute){for(let G=0;G<k.locationSize;G++)p(k.location+G,J.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let G=0;G<k.locationSize;G++)g(k.location+G);e.bindBuffer(e.ARRAY_BUFFER,X);for(let G=0;G<k.locationSize;G++)b(k.location+G,mt/k.locationSize,rt,tt,mt*et,mt/k.locationSize*G*et,ot)}}else if(P!==void 0){let tt=P[$];if(tt!==void 0)switch(tt.length){case 2:e.vertexAttrib2fv(k.location,tt);break;case 3:e.vertexAttrib3fv(k.location,tt);break;case 4:e.vertexAttrib4fv(k.location,tt);break;default:e.vertexAttrib1fv(k.location,tt)}}}}m()}function M(){A();for(let L in i){let O=i[L];for(let F in O){let D=O[F];for(let U in D){let z=D[U];for(let P in z)u(z[P].object),delete z[P];delete D[U]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let F in O){let D=O[F];for(let U in D){let z=D[U];for(let P in z)u(z[P].object),delete z[P];delete D[U]}}delete i[L.id]}function y(L){for(let O in i){let F=i[O];for(let D in F){let U=F[D];if(U[L.id]===void 0)continue;let z=U[L.id];for(let P in z)u(z[P].object),delete z[P];delete U[L.id]}}}function T(L){for(let O in i){let F=i[O],D=L.isInstancedMesh===!0?L.id:0,U=F[D];if(U!==void 0){for(let z in U){let P=U[z];for(let $ in P)u(P[$].object),delete P[$];delete U[z]}delete F[D],Object.keys(F).length===0&&delete i[O]}}}function A(){C(),s=!0,r!==a&&(r=a,c(r.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:m}}function yI(e,t,n){let i;function a(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function s(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function xI(e,t,n,i){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(y){return!(y!==ea&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Li&&y!==xa&&!T&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:m,maxVaryings:b,maxFragmentUniforms:x,maxSamples:M,samples:S}}function bI(e){let t=this,n=null,i=0,a=!1,r=!1,s=new La,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||a;return a=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,f){let _=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=e.get(d);if(!a||_===null||_.length===0||r&&!g)r?u(null):c();else{let m=r?0:i,b=m*4,x=p.clippingState||null;l.value=x,x=u(_,h,b,f);for(let M=0;M!==b;++M)x[M]=n[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,_){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let p=f+v*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,x=f;b!==v;++b,x+=4)s.copy(d[b]).applyMatrix4(m,o),s.normal.toArray(g,x),g[x+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var tf=class extends ji{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new Nh(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Yr(5,5,5),r=new ya({name:"CubemapFromEquirect",uniforms:Jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:Wo});r.uniforms.tEquirect.value=n;let s=new pn(a,r),o=n.minFilter;return n.minFilter===Ua&&(n.minFilter=Xn),new Lc(1,10,this).update(t,s),n.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){let r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(n,i,a);t.setRenderTarget(r)}},qA=256,SI=3,MI=20,m2=256,g2=16,TI=3,EI=new Z,wI=new ae,jm=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lc(1,10,null),this._boxMesh=new pn(new Yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,a=100,r={}){let{size:s=256,position:o=EI}=r,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(wI));let g=new Lc(i,a,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,t.background=v,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=JA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ZA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(qA,ax(t))}_fromTexture(t,n){t.mapping===Yo||t.mapping===Pc?this._setSize(t.image.length===0?qA:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=YA(t,!1,!1),i=Math.log2(t)-SI;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:t>>a,height:t>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=YA(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let s=t.width>>n;t.viewport.set(0,0,s,s),r.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Yo||t.mapping===Pc?(this._cubemapMaterial===null&&(this._cubemapMaterial=JA()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ZA()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=AI(),this._integrationMaterial=CI());let n=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/g2);for(let s=0;s<=i;s++){let o=e.lodToRoughness(s,i);if(s>i-TI)r.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(m2*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=RI());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(r,0,i)}};function YA(e,t,n){return new tf(e,{minFilter:Ua,generateMipmaps:t,type:ta,colorSpace:bh,depthBuffer:n})}function ef(e,t,n){return new ya({name:e,uniforms:t,vertexShader:re.cube_vert,fragmentShader:n,side:_i,blending:Wo,depthTest:!1,depthWrite:!1})}function AI(){return ef("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function CI(){return ef("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RI(){return ef("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MI}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ZA(){return ef("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function JA(){return ef("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function NI(e){let t=new WeakMap,n=new WeakMap,i=null;function a(h,f=!1){return h==null?null:f?s(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ic||f===um)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let v=new tf(_.height);return v.fromEquirectangularTexture(e,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===Ic||f===um,v=f===Yo||f===Pc;if(_||v){let g=n.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new jm(e)),g=_?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{let m=h.image;return _&&m&&m.height>0||v&&m&&l(m)?(i===null&&(i=new jm(e)),g=_?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Ic?h.mapping=Yo:f===um&&(h.mapping=Pc),h}function l(h){let f=0,_=6;for(let v=0;v<_;v++)h[v]!==void 0&&f++;return f===_}function c(h){let f=h.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=n.get(f);_!==void 0&&(n.delete(f),_.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function DI(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let a=n(i);return a===null&&vh("WebGLRenderer: "+i+" extension not supported."),a}}}function LI(e,t,n,i){let a={},r=new WeakMap,s=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete a[_.id],s.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),s.register(v,v.id,v),n.memory.geometries++),v}function u(_){let v=_.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function d(_){let v=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let m=v!==null?v.array.length:g.array.length/3-1,b=g.count>=65535?Ah:wh,x=new b(Math.ceil(m/3)*6,1),M=x.array;if(v!==null){let y=v.array;p=v.version;for(let T=0,A=0;T<m;T+=3){let C=y[T+0],L=y[T+1],O=y[T+2];M[A++]=C,M[A++]=L,M[A++]=L,M[A++]=O,M[A++]=O,M[A++]=C}}else{p=g.version;for(let y=0,T=0;y<m;y+=3){let A=y+0,C=y+1,L=y+2;M[T++]=A,M[T++]=C,M[T++]=C,M[T++]=L,M[T++]=L,M[T++]=A}}x.version=p;let S=r.get(_);S&&t.remove(S),r.set(_,x)}function h(_){let v=r.get(_);if(v){let g=_.index;g!==null&&v.version<g.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in a){let v=a[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function OI(e,t,n){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,h){e.drawElements(i,h,r,d*s),n.update(h,i,1)}function c(d,h,f){f!==0&&(e.drawElementsInstanced(i,h,r,d*s,f),n.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];n.update(v,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function UI(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(n.calls++,s){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",s);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function PI(e,t,n){let i=new WeakMap,a=new je;function r(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let A=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],b=0;f===!0&&(b=1),_===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*M*4*d),y=new Th(S,x,M,d);y.type=xa,y.needsUpdate=!0;let T=b*4;for(let C=0;C<d;C++){let L=g[C],O=p[C],F=m[C],D=x*M*4*C;for(let U=0;U<L.count;U++){let z=U*T;f===!0&&(a.fromBufferAttribute(L,U),S[D+z+0]=a.x,S[D+z+1]=a.y,S[D+z+2]=a.z,S[D+z+3]=0),_===!0&&(a.fromBufferAttribute(O,U),S[D+z+4]=a.x,S[D+z+5]=a.y,S[D+z+6]=a.z,S[D+z+7]=0),v===!0&&(a.fromBufferAttribute(F,U),S[D+z+8]=a.x,S[D+z+9]=a.y,S[D+z+10]=a.z,S[D+z+11]=F.itemSize===4?a.w:1)}}h={count:d,texture:y,size:new Yt(x,M)},i.set(o,h),o.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,n);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function II(e,t,n,i,a){let r=new WeakMap;function s(c){let u=a.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:o}}var BI={[zy]:"LINEAR_TONE_MAPPING",[Fy]:"REINHARD_TONE_MAPPING",[ky]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Gy]:"AGX_TONE_MAPPING",[Vy]:"NEUTRAL_TONE_MAPPING",[Hy]:"CUSTOM_TONE_MAPPING"};function zI(e,t,n,i,a,r){let s=new ji(t,n,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vi;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new Zp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pn(u,d),f=new Fh(-1,1,1,-1,0,1),_=null,v=null,g=!1,p,m=null,b=[],x=!1;this.setSize=function(M,S){s.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let y=0;y<b.length;y++){let T=b[y];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){b=M,x=b.length>0&&b[0].isRenderPass===!0;let S=s.width,y=s.height;b.length>0&&o===null&&(o=new ji(S,y,{type:ta,depthBuffer:!1,stencilBuffer:!1}),l=new ji(S,y,{type:ta,depthBuffer:!1,stencilBuffer:!1}));let T=a===!0&&b.some(A=>A.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&c===null&&(c=new qr(S,y),r===!0&&(c.format=Jr,c.type=Zo)),s.dispose(),s.depthTexture=T?c:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let A=0;A<b.length;A++){let C=b[A];C.setSize&&C.setSize(S,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===hr&&b.length===0)return!1;if(m=S,S!==null){let y=S.width,T=S.height;(s.width!==y||s.height!==T)&&this.setSize(y,T)}return x===!1&&M.setRenderTarget(s),p=M.toneMapping,M.toneMapping=hr,!0},this.hasRenderPass=function(){return x},this.end=function(M,S){M.toneMapping=p,g=!0;let y=s,T=o;for(let A=0;A<b.length;A++){let C=b[A];C.enabled!==!1&&(C.render(M,T,y,S),C.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(_!==M.outputColorSpace||v!==M.toneMapping){_=M.outputColorSpace,v=M.toneMapping,d.defines={},pe.getTransfer(_)===we&&(d.defines.SRGB_TRANSFER="");let A=BI[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(m),M.render(h,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var v2=new On,_2=new qr(1,1),y2=new Lh(1),x2=new Th,b2=new qp,S2=new Nh,KA=[],QA=[],jA=new Float32Array(16),$A=new Float32Array(9),t2=new Float32Array(4);function kc(e,t,n){let i=e[0];if(i<=0||i>0)return e;let a=t*n,r=KA[a];if(r===void 0&&(r=new Float32Array(a),KA[a]=r),t!==0){i.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(r,o)}return r}function Tn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function En(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function t0(e,t){let n=QA[t];n===void 0&&(n=new Int32Array(t),QA[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function FI(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function kI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tn(n,t))return;e.uniform2fv(this.addr,t),En(n,t)}}function HI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Tn(n,t))return;e.uniform3fv(this.addr,t),En(n,t)}}function GI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tn(n,t))return;e.uniform4fv(this.addr,t),En(n,t)}}function VI(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),En(n,t)}else{if(Tn(n,i))return;t2.set(i),e.uniformMatrix2fv(this.addr,!1,t2),En(n,i)}}function XI(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),En(n,t)}else{if(Tn(n,i))return;$A.set(i),e.uniformMatrix3fv(this.addr,!1,$A),En(n,i)}}function WI(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Tn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),En(n,t)}else{if(Tn(n,i))return;jA.set(i),e.uniformMatrix4fv(this.addr,!1,jA),En(n,i)}}function qI(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function YI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tn(n,t))return;e.uniform2iv(this.addr,t),En(n,t)}}function ZI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tn(n,t))return;e.uniform3iv(this.addr,t),En(n,t)}}function JI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tn(n,t))return;e.uniform4iv(this.addr,t),En(n,t)}}function KI(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function QI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tn(n,t))return;e.uniform2uiv(this.addr,t),En(n,t)}}function jI(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tn(n,t))return;e.uniform3uiv(this.addr,t),En(n,t)}}function $I(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tn(n,t))return;e.uniform4uiv(this.addr,t),En(n,t)}}function e0(e){return e.version===0&&(e.compareFunction=$y,e.needsUpdate=!0),e}function t5(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=e0(_2):r=v2,n.setTexture2D(t||r,a)}function e5(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||b2,a)}function n5(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=e0(y2):r=S2,n.setTextureCube(t||r,a)}function i5(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||x2,a)}function a5(e){switch(e){case 5126:return FI;case 35664:return kI;case 35665:return HI;case 35666:return GI;case 35674:return VI;case 35675:return XI;case 35676:return WI;case 5124:case 35670:return qI;case 35667:case 35671:return YI;case 35668:case 35672:return ZI;case 35669:case 35673:return JI;case 5125:return KI;case 36294:return QI;case 36295:return jI;case 36296:return $I;case 35678:case 36198:case 36298:case 36306:case 35682:return t5;case 35679:case 36299:case 36307:return e5;case 35680:case 36300:case 36308:case 36293:return n5;case 36289:case 36303:case 36311:case 36292:return i5}}function r5(e,t){e.uniform1fv(this.addr,t)}function s5(e,t){let n=kc(t,this.size,2);e.uniform2fv(this.addr,n)}function o5(e,t){let n=kc(t,this.size,3);e.uniform3fv(this.addr,n)}function l5(e,t){let n=kc(t,this.size,4);e.uniform4fv(this.addr,n)}function c5(e,t){let n=kc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u5(e,t){let n=kc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h5(e,t){let n=kc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f5(e,t){e.uniform1iv(this.addr,t)}function d5(e,t){e.uniform2iv(this.addr,t)}function p5(e,t){e.uniform3iv(this.addr,t)}function m5(e,t){e.uniform4iv(this.addr,t)}function g5(e,t){e.uniform1uiv(this.addr,t)}function v5(e,t){e.uniform2uiv(this.addr,t)}function _5(e,t){e.uniform3uiv(this.addr,t)}function y5(e,t){e.uniform4uiv(this.addr,t)}function x5(e,t,n){let i=this.cache,a=t.length,r=t0(n,a);Tn(i,r)||(e.uniform1iv(this.addr,r),En(i,r));let s;this.type===e.SAMPLER_2D_SHADOW?s=e0(_2):s=v2;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||s,r[o])}function b5(e,t,n){let i=this.cache,a=t.length,r=t0(n,a);Tn(i,r)||(e.uniform1iv(this.addr,r),En(i,r));for(let s=0;s!==a;++s)n.setTexture3D(t[s]||b2,r[s])}function S5(e,t,n){let i=this.cache,a=t.length,r=t0(n,a);Tn(i,r)||(e.uniform1iv(this.addr,r),En(i,r));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=e0(y2):s=S2;for(let o=0;o!==a;++o)n.setTextureCube(t[o]||s,r[o])}function M5(e,t,n){let i=this.cache,a=t.length,r=t0(n,a);Tn(i,r)||(e.uniform1iv(this.addr,r),En(i,r));for(let s=0;s!==a;++s)n.setTexture2DArray(t[s]||x2,r[s])}function T5(e){switch(e){case 5126:return r5;case 35664:return s5;case 35665:return o5;case 35666:return l5;case 35674:return c5;case 35675:return u5;case 35676:return h5;case 5124:case 35670:return f5;case 35667:case 35671:return d5;case 35668:case 35672:return p5;case 35669:case 35673:return m5;case 5125:return g5;case 36294:return v5;case 36295:return _5;case 36296:return y5;case 35678:case 36198:case 36298:case 36306:case 35682:return x5;case 35679:case 36299:case 36307:return b5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return M5}}var fx=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=a5(n.type)}},dx=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=T5(n.type)}},px=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(t,n[o.id],i)}}},ux=/(\w+)(\])?(\[|\.)?/g;function e2(e,t){e.seq.push(t),e.map[t.id]=t}function E5(e,t,n){let i=e.name,a=i.length;for(ux.lastIndex=0;;){let r=ux.exec(i),s=ux.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){e2(n,c===void 0?new fx(o,e,t):new dx(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new px(o),e2(n,d)),n=d}}}var Fc=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),l=t.getUniformLocation(n,o.name);E5(o,l,this)}let a=[],r=[];for(let s of this.seq)s.type===t.SAMPLER_2D_SHADOW||s.type===t.SAMPLER_CUBE_SHADOW||s.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(t,n,i,a){let r=this.map[n];r!==void 0&&r.setValue(t,i,a)}setOptional(t,n,i){let a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let r=0,s=n.length;r!==s;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){let i=[];for(let a=0,r=t.length;a!==r;++a){let s=t[a];s.id in n&&i.push(s)}return i}};function n2(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var w5=37297,A5=0;function C5(e,t){let n=e.split(`
`),i=[],a=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${n[s]}`)}return i.join(`
`)}var i2=new Jt;function R5(e){pe._getMatrix(i2,pe.workingColorSpace,e);let t=`mat3( ${i2.elements.map(n=>n.toFixed(4))} )`;switch(pe.getTransfer(e)){case Sh:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function a2(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+C5(e.getShaderSource(t),o)}else return r}function N5(e,t){let n=R5(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D5={[zy]:"Linear",[Fy]:"Reinhard",[ky]:"Cineon",[Vh]:"ACESFilmic",[Gy]:"AgX",[Vy]:"Neutral",[Hy]:"Custom"};function L5(e,t){let n=D5[t];return n===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Qm=new Z;function O5(){pe.getLuminanceCoefficients(Qm);let e=Qm.x.toFixed(4),t=Qm.y.toFixed(4),n=Qm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U5(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($h).join(`
`)}function P5(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function I5(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=e.getActiveAttrib(t,a),s=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[s]={type:r.type,location:e.getAttribLocation(t,s),locationSize:o}}return n}function $h(e){return e!==""}function r2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B5=/^[ \t]*#include +<([\w\d./]+)>/gm;function mx(e){return e.replace(B5,z5)}function z5(e,t){let n=re[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mx(n)}var F5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o2(e){return e.replace(F5,k5)}function k5(e,t,n,i){let a="";for(let r=parseInt(t);r<parseInt(n);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function l2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var H5={[Gh]:"SHADOWMAP_TYPE_PCF",[Oc]:"SHADOWMAP_TYPE_VSM"};function G5(e){return H5[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V5={[Pc]:"ENVMAP_MODE_REFRACTION"};function X5(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":V5[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W5={[By]:"ENVMAP_BLENDING_MULTIPLY",[TA]:"ENVMAP_BLENDING_MIX",[EA]:"ENVMAP_BLENDING_ADD"};function q5(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":W5[e.combine]||"ENVMAP_BLENDING_NONE"}function Y5(e,t,n,i){let a=e.getContext(),r=n.defines,s=n.vertexShader,o=n.fragmentShader,l=G5(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=X5(n),d=q5(n),h=U5(n),f=P5(r),_=a.createProgram(),v,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter($h).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter($h).join(`
`),g.length>0&&(g+=`
`)):(v=[l2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($h).join(`
`),g=[l2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?re.tonemapping_pars_fragment:"",n.toneMapping!==hr?L5("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,N5("linearToOutputTexel",n.outputColorSpace),O5(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter($h).join(`
`)),s=mx(s),s=r2(s,n),s=s2(s,n),o=mx(o),o=r2(o,n),o=s2(o,n),s=o2(s),o=o2(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===ex?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ex?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=p+v+s,b=p+g+o,x=n2(a,a.VERTEX_SHADER,m),M=n2(a,a.FRAGMENT_SHADER,b);a.attachShader(_,x),a.attachShader(_,M),n.index0AttributeName!==void 0?a.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function S(C){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(_)||"",O=a.getShaderInfoLog(x)||"",F=a.getShaderInfoLog(M)||"",D=L.trim(),U=O.trim(),z=F.trim(),P=!0,$=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(P=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,x,M);else{let k=a2(a,x,"vertex"),J=a2(a,M,"fragment");qt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+k+`
`+J)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(U===""||z==="")&&($=!1);$&&(C.diagnostics={runnable:P,programLog:D,vertexShader:{log:U,prefix:v},fragmentShader:{log:z,prefix:g}})}a.deleteShader(x),a.deleteShader(M),y=new Fc(a,_),T=I5(a,_)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(_,w5)),A},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=A5++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=M,this}var Z5=0,gx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new vx(t),n.set(t,i)),i}},vx=class{constructor(t){this.id=Z5++,this.code=t,this.usedTimes=0}};function J5(e){return e===js||e===Jh||e===Kh}function K5(e,t,n,i,a,r){let s=new Ac,o=new gx,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,T,A,C,L,O){let F=C.fog,D=L.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,P=t.get(y.envMap||U,z),$=h[y.type],k=i.precision;y.precision!==null&&(k=i.getMaxPrecision(y.precision),k!==y.precision&&Gt("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=J!==void 0?J.length:0,mt=0;D.morphAttributes.position!==void 0&&(mt=1),D.morphAttributes.normal!==void 0&&(mt=2),D.morphAttributes.color!==void 0&&(mt=3);let _t,X,rt,et;if($){let xt=dr[$];_t=xt.vertexShader,X=xt.fragmentShader}else{_t=y.vertexShader,X=y.fragmentShader;let xt=o.getVertexShaderStage(y),ne=o.getFragmentShaderStage(y);o.update(y,xt,ne),rt=xt.id,et=ne.id}let ot=e.getRenderTarget(),G=e.state.buffers.depth.getReversed(),lt=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,ht=!!y.map,At=!!y.matcap,Nt=!!P,vt=Nt&&P.isPMREMTexture===!0,Bt=!!y.aoMap,Zt=!!y.lightMap,Ht=!!y.bumpMap&&y.wireframe===!1,Ot=!!y.normalMap,Kt=!!y.displacementMap,te=!!y.emissiveMap,Dt=!!y.metalnessMap,jt=!!y.roughnessMap,Pe=y.anisotropy>0,I=y.clearcoat>0,Ae=y.diffuseRoughness>0,me=y.dispersion>0,ve=y.retroreflectivity>0,St=y.iridescence>0,Le=y.sheen>0,kt=y.transmission>0,Vt=Pe&&!!y.anisotropyMap,N=I&&!!y.clearcoatMap,E=I&&!!y.clearcoatNormalMap,H=I&&!!y.clearcoatRoughnessMap,ft=Ae&&!!y.diffuseRoughnessMap,at=St&&!!y.iridescenceMap,yt=St&&!!y.iridescenceThicknessMap,Mt=Le&&!!y.sheenColorMap,nt=Le&&!!y.sheenRoughnessMap,it=!!y.specularMap,K=!!y.specularColorMap,R=!!y.specularIntensityMap,V=kt&&!!y.transmissionMap,Q=kt&&!!y.thicknessMap,dt=!!y.gradientMap,ct=!!y.alphaMap,gt=y.alphaTest>0,bt=!!y.alphaHash,Xt=!!y.extensions,ut=hr;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ut=e.toneMapping);let Lt=vt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,zt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:_t,fragmentShader:X,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:lt,instancingColor:lt&&L.instanceColor!==null,instancingMorph:lt&&L.morphTexture!==null,outputColorSpace:ot===null?e.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:At,envMap:Nt,envMapMode:Nt&&P.mapping,envMapPMREM:vt,envMapMaxLod:vt?Lt.length-1:null,envMapSize:vt?Lt[0].width:null,aoMap:Bt,lightMap:Zt,bumpMap:Ht,normalMap:Ot,displacementMap:Kt,emissiveMap:te,normalMapObjectSpace:Ot&&y.normalMapType===CA,normalMapTangentSpace:Ot&&y.normalMapType===Jm,packedNormalMap:Ot&&y.normalMapType===Jm&&J5(y.normalMap.format),metalnessMap:Dt,roughnessMap:jt,anisotropy:Pe,anisotropyMap:Vt,clearcoat:I,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Ae,diffuseRoughnessMap:ft,dispersion:me,retroreflection:ve,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:yt,sheen:Le,sheenColorMap:Mt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:K,specularIntensityMap:R,transmission:kt,transmissionMap:V,thicknessMap:Q,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Uc&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:bt,combine:y.combine,mapUv:ht&&f(y.map.channel),aoMapUv:Bt&&f(y.aoMap.channel),lightMapUv:Zt&&f(y.lightMap.channel),bumpMapUv:Ht&&f(y.bumpMap.channel),normalMapUv:Ot&&f(y.normalMap.channel),displacementMapUv:Kt&&f(y.displacementMap.channel),emissiveMapUv:te&&f(y.emissiveMap.channel),metalnessMapUv:Dt&&f(y.metalnessMap.channel),roughnessMapUv:jt&&f(y.roughnessMap.channel),anisotropyMapUv:Vt&&f(y.anisotropyMap.channel),clearcoatMapUv:N&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(y.sheenRoughnessMap.channel),specularMapUv:it&&f(y.specularMap.channel),specularColorMapUv:K&&f(y.specularColorMap.channel),specularIntensityMapUv:R&&f(y.specularIntensityMap.channel),transmissionMapUv:V&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:ct&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ot||Pe),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ht||ct),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:G,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ur,flipSided:y.side===_i,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)T.push(A),T.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(g(T,y),p(T,y),T.push(e.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function p(y,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function m(y){let T=h[y.type],A;if(T){let C=dr[T];A=VA.clone(C.uniforms)}else A=y.uniforms;return A}function b(y,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new Y5(e,T,y,a),c.push(A),u.set(T,A)),A}function x(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:m,acquireProgram:b,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:S}}function Q5(){let e=new WeakMap;function t(s){return e.has(s)}function n(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:r}}function j5(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function c2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function u2(){let e=[],t=0,n=[],i=[],a=[];function r(){t=0,n.length=0,i.length=0,a.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,v,g,p){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:_,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},e[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=_,m.materialVariant=s(h),m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function l(h,f,_,v,g,p,m){m.reversedDepth===!0&&(g=-g);let b=o(h,f,_,v,g,p);_.transmission>0?i.push(b):_.transparent===!0?a.push(b):n.push(b)}function c(h,f,_,v,g,p){let m=o(h,f,_,v,g,p);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):n.unshift(m)}function u(h,f){n.length>1&&n.sort(h||j5),i.length>1&&i.sort(f||c2),a.length>1&&a.sort(f||c2)}function d(){for(let h=t,f=e.length;h<f;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:d,sort:u}}function $5(){let e=new WeakMap;function t(i,a){let r=e.get(i),s;return r===void 0?(s=new u2,e.set(i,[s])):a>=r.length?(s=new u2,r.push(s)):s=r[a],s}function n(){e=new WeakMap}return{get:t,dispose:n}}function t4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new Z,color:new ae};break;case"SpotLight":n={position:new Z,direction:new Z,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":n={color:new ae,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=n,n}}}function e4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var n4=0;function i4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function a4(e){let t=new t4,n=e4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let a=new Z,r=new ye,s=new ye;function o(c){let u=0,d=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,_=0,v=0,g=0,p=0,m=0,b=0,x=0,M=0,S=0,y=0,T=0,A=0,C=0;c.sort(i4);for(let O=0,F=c.length;O<F;O++){let D=c[O],U=D.color,z=D.intensity,P=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===js?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*z,d+=U.g*z,h+=U.b*z;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],z);C++}else if(D.isSunLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,tt=n.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[_]=tt,i.sunShadowMap[_]=$;let mt=J.getViewportCount();for(let _t=0;_t<mt;_t++)i.sunShadowMatrix[v+_t]=J.getMatrix(_t),i.sunShadowCascade[v+_t]=J._cascadeData[_t];v+=mt,_++}i.sun[f]=k,f++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,tt=n.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=D.shadow.matrix,M++}i.directional[g]=k,g++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(U).multiplyScalar(z),k.distance=P,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[m]=k;let J=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[m]=J.matrix,D.castShadow){let tt=n.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,i.spotShadow[m]=tt,i.spotShadowMap[m]=$,y++}m++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(U).multiplyScalar(z),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=k,b++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let J=D.shadow,tt=n.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,tt.shadowCameraNear=J.camera.near,tt.shadowCameraFar=J.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=k,p++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(z),k.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[x]=k,x++}}b>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==m||L.rectAreaLength!==b||L.hemiLength!==x||L.numSunShadows!==_||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=g,i.spot.length=m,i.rectArea.length=b,i.point.length=p,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=m,L.rectAreaLength=b,L.hemiLength=x,L.numSunShadows=_,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=T,L.numLightProbes=C,i.version=n4++)}function l(c,u){let d=0,h=0,f=0,_=0,v=0,g=0,p=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let x=c[m];if(x.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(p),h++}else if(x.isSpotLight){let M=i.spot[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),s.identity(),r.copy(x.matrixWorld),r.premultiply(p),s.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function h2(e){let t=new a4(e),n=[],i=[],a=[];function r(d){u.camera=d,n.length=0,i.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),a.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function r4(e){let t=new WeakMap;function n(a,r=0){let s=t.get(a),o;return s===void 0?(o=new h2(e),t.set(a,[o])):r>=s.length?(o=new h2(e),s.push(o)):o=s[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var s4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o4=`uniform sampler2D shadow_pass;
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
}`,l4=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],c4=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],f2=new ye,jh=new Z,hx=new Z;function u4(e,t,n){let i=new Zs,a=new Yt,r=new Yt,s=new je,o=new Jp,l=new Kp,c={},u=n.maxTextureSize,d={[cr]:_i,[_i]:cr,[ur]:ur},h=new ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:s4,fragmentShader:o4}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new vi;_.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pn(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===rA&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gh);let A=e.getRenderTarget(),C=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Wo),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==this.type;F&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=S.length;D<U;D++){let z=S[D],P=z.shadow;if(P===void 0){Gt("WebGLShadowMap:",z,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;a.copy(P.mapSize);let $=P.getFrameExtents();a.multiply($),r.copy(P.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/$.x),a.x=r.x*$.x,P.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/$.y),a.y=r.y*$.y,P.mapSize.y=r.y));let k=e.state.buffers.depth.getReversed();if(P.camera._reversedDepth=k,P.map===null||F===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Oc){if(z.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new ji(a.x,a.y,{format:js,type:ta,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),P.map.texture.name=z.name+".shadowMap",P.map.depthTexture=new qr(a.x,a.y,xa),P.map.depthTexture.name=z.name+".shadowMapDepth",P.map.depthTexture.format=Xr,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ln,P.map.depthTexture.magFilter=Ln}else z.isPointLight?(P.map=new tf(a.x),P.map.depthTexture=new Lh(a.x,Pa)):(P.map=new ji(a.x,a.y),P.map.depthTexture=new qr(a.x,a.y,Pa)),P.map.depthTexture.name=z.name+".shadowMap",P.map.depthTexture.format=Xr,this.type===Gh?(P.map.depthTexture.compareFunction=k?jy:Qy,P.map.depthTexture.minFilter=Xn,P.map.depthTexture.magFilter=Xn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ln,P.map.depthTexture.magFilter=Ln);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==a.x||P.map.height!==a.y)&&P.map.setSize(a.x,a.y);let J=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();z.isPointLight!==!0&&P.updateMatrices(z,T);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:T.layers;for(let mt=0;mt<J;mt++){let _t=P.getCamera(mt);if(z.isPointLight){let X=P.camera,rt=P.matrix,et=z.distance||X.far;et!==X.far&&(X.far=et,X.updateProjectionMatrix()),jh.setFromMatrixPosition(z.matrixWorld),X.position.copy(jh),hx.copy(X.position),hx.add(l4[mt]),X.up.copy(c4[mt]),X.lookAt(hx),X.updateMatrixWorld(),rt.makeTranslation(-jh.x,-jh.y,-jh.z),f2.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),P._frustum.setFromProjectionMatrix(f2,X.coordinateSystem,X.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)e.setRenderTarget(P.map,mt),e.clear();else{mt===0&&(e.setRenderTarget(P.map),e.clear());let X=P.getViewport(mt);s.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(s)}i=P.getFrustum(mt),x(y,T,_t,z,tt,this.type)}P.isPointLightShadow!==!0&&this.type===Oc&&m(P,T),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(A,C,L)};function m(S,y){let T=t.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ji(a.x,a.y,{format:js,type:ta}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(y,null,T,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(y,null,T,f,v,null)}function b(S,y,T,A){let C=null,L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=T.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=C.uuid,F=y.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let U=D[F];U===void 0&&(U=C.clone(),D[F]=U,y.addEventListener("dispose",M)),C=U}if(C.visible=y.visible,C.wireframe=y.wireframe,A===Oc?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=e.properties.get(C);O.light=T}return C}function x(S,y,T,A,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Oc)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let D=t.update(S),U=S.material;if(Array.isArray(U)){let z=D.groups;for(let P=0,$=z.length;P<$;P++){let k=z[P],J=U[k.materialIndex];if(J&&J.visible){let tt=b(S,J,A,L);S.onBeforeShadow(e,S,y,T,D,tt,k),e.renderBufferDirect(T,null,D,tt,S,k),S.onAfterShadow(e,S,y,T,D,tt,k)}}}else if(U.visible){let z=b(S,U,A,L);S.onBeforeShadow(e,S,y,T,D,z,null),e.renderBufferDirect(T,null,D,z,S,null),S.onAfterShadow(e,S,y,T,D,z,null)}}let F=S.children;for(let D=0,U=F.length;D<U;D++)x(F[D],y,T,A,C,L)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let A=c[T],C=S.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function h4(e,t){function n(){let R=!1,V=new je,Q=null,dt=new je(0,0,0,0);return{setMask:function(ct){Q!==ct&&!R&&(e.colorMask(ct,ct,ct,ct),Q=ct)},setLocked:function(ct){R=ct},setClear:function(ct,gt,bt,Xt,ut){ut===!0&&(ct*=Xt,gt*=Xt,bt*=Xt),V.set(ct,gt,bt,Xt),dt.equals(V)===!1&&(e.clearColor(ct,gt,bt,Xt),dt.copy(V))},reset:function(){R=!1,Q=null,dt.set(-1,0,0,0)}}}function i(){let R=!1,V=!1,Q=null,dt=null,ct=null;return{setReversed:function(gt){if(V!==gt){let bt=t.get("EXT_clip_control");gt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),V=gt;let Xt=ct;ct=null,this.setClear(Xt)}},getReversed:function(){return V},setTest:function(gt){gt?G(e.DEPTH_TEST):lt(e.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!R&&(e.depthMask(gt),Q=gt)},setFunc:function(gt){if(V&&(gt=FA[gt]),dt!==gt){switch(gt){case Pp:e.depthFunc(e.NEVER);break;case Ip:e.depthFunc(e.ALWAYS);break;case Bp:e.depthFunc(e.LESS);break;case bc:e.depthFunc(e.LEQUAL);break;case zp:e.depthFunc(e.EQUAL);break;case Fp:e.depthFunc(e.GEQUAL);break;case kp:e.depthFunc(e.GREATER);break;case Hp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}dt=gt}},setLocked:function(gt){R=gt},setClear:function(gt){ct!==gt&&(ct=gt,V&&(gt=1-gt),e.clearDepth(gt))},reset:function(){R=!1,Q=null,dt=null,ct=null,V=!1}}}function a(){let R=!1,V=null,Q=null,dt=null,ct=null,gt=null,bt=null,Xt=null,ut=null;return{setTest:function(Lt){R||(Lt?G(e.STENCIL_TEST):lt(e.STENCIL_TEST))},setMask:function(Lt){V!==Lt&&!R&&(e.stencilMask(Lt),V=Lt)},setFunc:function(Lt,zt,xt){(Q!==Lt||dt!==zt||ct!==xt)&&(e.stencilFunc(Lt,zt,xt),Q=Lt,dt=zt,ct=xt)},setOp:function(Lt,zt,xt){(gt!==Lt||bt!==zt||Xt!==xt)&&(e.stencilOp(Lt,zt,xt),gt=Lt,bt=zt,Xt=xt)},setLocked:function(Lt){R=Lt},setClear:function(Lt){ut!==Lt&&(e.clearStencil(Lt),ut=Lt)},reset:function(){R=!1,V=null,Q=null,dt=null,ct=null,gt=null,bt=null,Xt=null,ut=null}}}let r=new n,s=new i,o=new a,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,_=[],v=null,g=!1,p=null,m=null,b=null,x=null,M=null,S=null,y=null,T=new ae(0,0,0),A=0,C=!1,L=null,O=null,F=null,D=null,U=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,$=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=$>=2);let J=null,tt={},mt=e.getParameter(e.SCISSOR_BOX),_t=e.getParameter(e.VIEWPORT),X=new je().fromArray(mt),rt=new je().fromArray(_t);function et(R,V,Q,dt){let ct=new Uint8Array(4),gt=e.createTexture();e.bindTexture(R,gt),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let bt=0;bt<Q;bt++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,dt,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(V+bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return gt}let ot={};ot[e.TEXTURE_2D]=et(e.TEXTURE_2D,e.TEXTURE_2D,1),ot[e.TEXTURE_CUBE_MAP]=et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[e.TEXTURE_2D_ARRAY]=et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ot[e.TEXTURE_3D]=et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),G(e.DEPTH_TEST),s.setFunc(bc),Ht(!1),Ot(Dy),G(e.CULL_FACE),Bt(Wo);function G(R){u[R]!==!0&&(e.enable(R),u[R]=!0)}function lt(R){u[R]!==!1&&(e.disable(R),u[R]=!1)}function pt(R,V){return h[R]!==V?(e.bindFramebuffer(R,V),h[R]=V,R===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=V),R===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=V),!0):!1}function ht(R,V){let Q=_,dt=!1;if(R){Q=f.get(V),Q===void 0&&(Q=[],f.set(V,Q));let ct=R.textures;if(Q.length!==ct.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let gt=0,bt=ct.length;gt<bt;gt++)Q[gt]=e.COLOR_ATTACHMENT0+gt;Q.length=ct.length,dt=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,dt=!0);dt&&e.drawBuffers(Q)}function At(R){return v!==R?(e.useProgram(R),v=R,!0):!1}let Nt={[qo]:e.FUNC_ADD,[oA]:e.FUNC_SUBTRACT,[lA]:e.FUNC_REVERSE_SUBTRACT};Nt[cA]=e.MIN,Nt[uA]=e.MAX;let vt={[hA]:e.ZERO,[fA]:e.ONE,[dA]:e.SRC_COLOR,[Py]:e.SRC_ALPHA,[yA]:e.SRC_ALPHA_SATURATE,[vA]:e.DST_COLOR,[mA]:e.DST_ALPHA,[pA]:e.ONE_MINUS_SRC_COLOR,[Iy]:e.ONE_MINUS_SRC_ALPHA,[_A]:e.ONE_MINUS_DST_COLOR,[gA]:e.ONE_MINUS_DST_ALPHA,[xA]:e.CONSTANT_COLOR,[bA]:e.ONE_MINUS_CONSTANT_COLOR,[SA]:e.CONSTANT_ALPHA,[MA]:e.ONE_MINUS_CONSTANT_ALPHA};function Bt(R,V,Q,dt,ct,gt,bt,Xt,ut,Lt){if(R===Wo){g===!0&&(lt(e.BLEND),g=!1);return}if(g===!1&&(G(e.BLEND),g=!0),R!==sA){if(R!==p||Lt!==C){if((m!==qo||M!==qo)&&(e.blendEquation(e.FUNC_ADD),m=qo,M=qo),Lt)switch(R){case Uc:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ly:e.blendFunc(e.ONE,e.ONE);break;case Oy:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Uy:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qt("WebGLState: Invalid blending: ",R);break}else switch(R){case Uc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ly:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Oy:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uy:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",R);break}b=null,x=null,S=null,y=null,T.set(0,0,0),A=0,p=R,C=Lt}return}ct=ct||V,gt=gt||Q,bt=bt||dt,(V!==m||ct!==M)&&(e.blendEquationSeparate(Nt[V],Nt[ct]),m=V,M=ct),(Q!==b||dt!==x||gt!==S||bt!==y)&&(e.blendFuncSeparate(vt[Q],vt[dt],vt[gt],vt[bt]),b=Q,x=dt,S=gt,y=bt),(Xt.equals(T)===!1||ut!==A)&&(e.blendColor(Xt.r,Xt.g,Xt.b,ut),T.copy(Xt),A=ut),p=R,C=!1}function Zt(R,V){R.side===ur?lt(e.CULL_FACE):G(e.CULL_FACE);let Q=R.side===_i;V&&(Q=!Q),Ht(Q),R.blending===Uc&&R.transparent===!1?Bt(Wo):Bt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;o.setTest(dt),dt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),te(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?G(e.SAMPLE_ALPHA_TO_COVERAGE):lt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(R){L!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),L=R)}function Ot(R){R!==iA?(G(e.CULL_FACE),R!==O&&(R===Dy?e.cullFace(e.BACK):R===aA?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):lt(e.CULL_FACE),O=R}function Kt(R){R!==F&&(P&&e.lineWidth(R),F=R)}function te(R,V,Q){R?(G(e.POLYGON_OFFSET_FILL),(D!==V||U!==Q)&&(D=V,U=Q,s.getReversed()&&(V=-V,Q=-Q),e.polygonOffset(V,Q))):lt(e.POLYGON_OFFSET_FILL)}function Dt(R){R?G(e.SCISSOR_TEST):lt(e.SCISSOR_TEST)}function jt(R){R===void 0&&(R=e.TEXTURE0+z-1),J!==R&&(e.activeTexture(R),J=R)}function Pe(R,V,Q){Q===void 0&&(J===null?Q=e.TEXTURE0+z-1:Q=J);let dt=tt[Q];dt===void 0&&(dt={type:void 0,texture:void 0},tt[Q]=dt),(dt.type!==R||dt.texture!==V)&&(J!==Q&&(e.activeTexture(Q),J=Q),e.bindTexture(R,V||ot[R]),dt.type=R,dt.texture=V)}function I(){let R=tt[J];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ae(){try{e.compressedTexImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function ve(){try{e.texSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function St(){try{e.texSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function Le(){try{e.compressedTexSubImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function Vt(){try{e.texStorage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function N(){try{e.texStorage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function E(){try{e.texImage2D(...arguments)}catch(R){qt("WebGLState:",R)}}function H(){try{e.texImage3D(...arguments)}catch(R){qt("WebGLState:",R)}}function ft(R){return d[R]!==void 0?d[R]:e.getParameter(R)}function at(R,V){d[R]!==V&&(e.pixelStorei(R,V),d[R]=V)}function yt(R){X.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),X.copy(R))}function Mt(R){rt.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),rt.copy(R))}function nt(R,V){let Q=c.get(V);Q===void 0&&(Q=new WeakMap,c.set(V,Q));let dt=Q.get(R);dt===void 0&&(dt=e.getUniformBlockIndex(V,R.name),e.uniformBlockBinding(V,dt,dt),Q.set(R,dt))}function it(R,V,Q){let ct=c.get(V).get(R);l[ct]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,ct,Q),l[ct]=Q)}function K(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,tt={},h={},l={},f=new WeakMap,_=[],v=null,g=!1,p=null,m=null,b=null,x=null,M=null,S=null,y=null,T=new ae(0,0,0),A=0,C=!1,L=null,O=null,F=null,D=null,U=null,X.set(0,0,e.canvas.width,e.canvas.height),rt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:G,disable:lt,bindFramebuffer:pt,drawBuffers:ht,useProgram:At,setBlending:Bt,setMaterial:Zt,setFlipSided:Ht,setCullFace:Ot,setLineWidth:Kt,setPolygonOffset:te,setScissorTest:Dt,activeTexture:jt,bindTexture:Pe,unbindTexture:I,compressedTexImage2D:Ae,compressedTexImage3D:me,texImage2D:E,texImage3D:H,pixelStorei:at,getParameter:ft,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Vt,texStorage3D:N,texSubImage2D:ve,texSubImage3D:St,compressedTexSubImage2D:Le,compressedTexSubImage3D:kt,scissor:yt,viewport:Mt,reset:K}}function f4(e,t,n,i,a,r,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap,d=new Set,h,f=new WeakMap,_=new Set,v=new FinalizationRegistry(N=>_.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,E){return g?new OffscreenCanvas(N,E):Mh("canvas")}function m(N,E,H){let ft=1,at=Vt(N);if((at.width>H||at.height>H)&&(ft=H/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let yt=Math.floor(ft*at.width),Mt=Math.floor(ft*at.height);h===void 0&&(h=p(yt,Mt));let nt=E?p(yt,Mt):h;return nt.width=yt,nt.height=Mt,nt.getContext("2d").drawImage(N,0,0,yt,Mt),Gt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+yt+"x"+Mt+")."),nt}else return"data"in N&&Gt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function b(N){return N.generateMipmaps}function x(N){e.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(N,E,H,ft,at,yt=!1){if(N!==null){if(e[N]!==void 0)return e[N];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Mt;ft&&(Mt=t.get("EXT_texture_norm16"),Mt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===e.RED&&(H===e.FLOAT&&(nt=e.R32F),H===e.HALF_FLOAT&&(nt=e.R16F),H===e.UNSIGNED_BYTE&&(nt=e.R8),H===e.UNSIGNED_SHORT&&Mt&&(nt=Mt.R16_EXT),H===e.SHORT&&Mt&&(nt=Mt.R16_SNORM_EXT)),E===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(nt=e.R8UI),H===e.UNSIGNED_SHORT&&(nt=e.R16UI),H===e.UNSIGNED_INT&&(nt=e.R32UI),H===e.BYTE&&(nt=e.R8I),H===e.SHORT&&(nt=e.R16I),H===e.INT&&(nt=e.R32I)),E===e.RG&&(H===e.FLOAT&&(nt=e.RG32F),H===e.HALF_FLOAT&&(nt=e.RG16F),H===e.UNSIGNED_BYTE&&(nt=e.RG8),H===e.UNSIGNED_SHORT&&Mt&&(nt=Mt.RG16_EXT),H===e.SHORT&&Mt&&(nt=Mt.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(nt=e.RG8UI),H===e.UNSIGNED_SHORT&&(nt=e.RG16UI),H===e.UNSIGNED_INT&&(nt=e.RG32UI),H===e.BYTE&&(nt=e.RG8I),H===e.SHORT&&(nt=e.RG16I),H===e.INT&&(nt=e.RG32I)),E===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(nt=e.RGB8UI),H===e.UNSIGNED_SHORT&&(nt=e.RGB16UI),H===e.UNSIGNED_INT&&(nt=e.RGB32UI),H===e.BYTE&&(nt=e.RGB8I),H===e.SHORT&&(nt=e.RGB16I),H===e.INT&&(nt=e.RGB32I)),E===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(nt=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(nt=e.RGBA16UI),H===e.UNSIGNED_INT&&(nt=e.RGBA32UI),H===e.BYTE&&(nt=e.RGBA8I),H===e.SHORT&&(nt=e.RGBA16I),H===e.INT&&(nt=e.RGBA32I)),E===e.RGB&&(H===e.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGB16_EXT),H===e.SHORT&&Mt&&(nt=Mt.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(nt=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(nt=e.R11F_G11F_B10F)),E===e.RGBA){let it=yt?Sh:pe.getTransfer(at);H===e.FLOAT&&(nt=e.RGBA32F),H===e.HALF_FLOAT&&(nt=e.RGBA16F),H===e.UNSIGNED_BYTE&&(nt=it===we?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGBA16_EXT),H===e.SHORT&&Mt&&(nt=Mt.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(nt=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(nt=e.RGB5_A1)}return(nt===e.R16F||nt===e.R32F||nt===e.RG16F||nt===e.RG32F||nt===e.RGBA16F||nt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(N,E){let H;return N?E===null||E===Pa||E===Zo?H=e.DEPTH24_STENCIL8:E===xa?H=e.DEPTH32F_STENCIL8:E===Bc&&(H=e.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pa||E===Zo?H=e.DEPTH_COMPONENT24:E===xa?H=e.DEPTH_COMPONENT32F:E===Bc&&(H=e.DEPTH_COMPONENT16),H}function T(N,E){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ln&&N.minFilter!==Xn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function A(N){let E=new WeakRef(N);i.get(N).__ref=E,_.add(E),v.register(N,E,E)}function C(N){let E=i.get(N).__ref;E!==void 0&&(_.delete(E),v.unregister(E))}function L(N){F(N.target)}function O(N){D(N.target)}function F(N){N.removeEventListener("dispose",L),C(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function D(N){N.removeEventListener("dispose",O),C(N),$(N)}function U(){for(let N of _){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):F(E))}_.clear(),d.clear()}function z(N){let E=i.get(N);if(E.__webglInit===void 0)return;let H=N.source,ft=f.get(H);if(ft){let at=ft[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&P(N),Object.keys(ft).length===0&&f.delete(H)}i.remove(N)}function P(N){let E=i.get(N);e.deleteTexture(E.__webglTexture);let H=N.source,ft=f.get(H);delete ft[E.__cacheKey],s.memory.textures--}function $(N){let E=i.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=N.depthTexture;if(H&&H.renderTarget===N&&F(H),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let yt=0;yt<E.__webglFramebuffer[at].length;yt++)e.deleteFramebuffer(E.__webglFramebuffer[at][yt]);else e.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)e.deleteFramebuffer(E.__webglFramebuffer[at]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ft=N.textures;for(let at=0,yt=ft.length;at<yt;at++){let Mt=i.get(ft[at]);Mt.__webglTexture&&(e.deleteTexture(Mt.__webglTexture),s.memory.textures--),i.remove(ft[at])}i.remove(N)}let k=0;function J(){k=0}function tt(){return k}function mt(N){k=N}function _t(){let N=k;return N>=a.maxTextures&&Gt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+a.maxTextures),k+=1,N}function X(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function rt(N,E){let H=i.get(N);if(N.isVideoTexture&&Le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){let ft=N.image;if(ft===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(H,N,E);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+E)}function et(N,E){let H=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Zt(H,N,E);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+E)}function ot(N,E){let H=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){Zt(H,N,E);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+E)}function G(N,E){let H=i.get(N);if(N.version>0&&H.__version!==N.version){Ht(H,N,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+E)}let lt={[Sc]:e.REPEAT,[rr]:e.CLAMP_TO_EDGE,[Gp]:e.MIRRORED_REPEAT},pt={[Ln]:e.NEAREST,[wA]:e.NEAREST_MIPMAP_NEAREST,[Xh]:e.NEAREST_MIPMAP_LINEAR,[Xn]:e.LINEAR,[hm]:e.LINEAR_MIPMAP_NEAREST,[Ua]:e.LINEAR_MIPMAP_LINEAR},ht={[NA]:e.NEVER,[$y]:e.ALWAYS,[DA]:e.LESS,[Qy]:e.LEQUAL,[LA]:e.EQUAL,[jy]:e.GEQUAL,[OA]:e.GREATER,[UA]:e.NOTEQUAL};function At(N,E){if(E.type===xa&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Xn||E.magFilter===hm||E.magFilter===Xh||E.magFilter===Ua||E.minFilter===Xn||E.minFilter===hm||E.minFilter===Xh||E.minFilter===Ua)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(N,e.TEXTURE_WRAP_S,lt[E.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,lt[E.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,lt[E.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,pt[E.magFilter]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,pt[E.minFilter]),E.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ln||E.minFilter!==Xh&&E.minFilter!==Ua||E.type===xa&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Nt(N,E){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L),A(E));let ft=E.source,at=f.get(ft);at===void 0&&(at={},f.set(ft,at));let yt=X(E);if(yt!==N.__cacheKey){at[yt]===void 0&&(at[yt]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),at[yt].usedTimes++;let Mt=at[N.__cacheKey];Mt!==void 0&&(at[N.__cacheKey].usedTimes--,Mt.usedTimes===0&&P(E)),N.__cacheKey=yt,N.__webglTexture=at[yt].texture}return H}function vt(N,E,H){return Math.floor(Math.floor(N/H)/E)}function Bt(N,E,H,ft){let yt=N.updateRanges;if(yt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,H,ft,E.data);else{yt.sort((R,V)=>R.start-V.start);let Mt=0;for(let R=1;R<yt.length;R++){let V=yt[Mt],Q=yt[R],dt=V.start+V.count,ct=vt(Q.start,E.width,4),gt=vt(V.start,E.width,4);Q.start<=dt+1&&ct===gt&&vt(Q.start+Q.count-1,E.width,4)===ct?V.count=Math.max(V.count,Q.start+Q.count-V.start):(++Mt,yt[Mt]=Q)}yt.length=Mt+1;let nt=n.getParameter(e.UNPACK_ROW_LENGTH),it=n.getParameter(e.UNPACK_SKIP_PIXELS),K=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let R=0,V=yt.length;R<V;R++){let Q=yt[R],dt=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),gt=dt%E.width,bt=Math.floor(dt/E.width),Xt=ct,ut=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(e.UNPACK_SKIP_ROWS,bt),n.texSubImage2D(e.TEXTURE_2D,0,gt,bt,Xt,ut,H,ft,E.data)}N.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,nt),n.pixelStorei(e.UNPACK_SKIP_PIXELS,it),n.pixelStorei(e.UNPACK_SKIP_ROWS,K)}}function Zt(N,E,H){let ft=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=e.TEXTURE_3D);let at=Nt(N,E),yt=E.source;n.bindTexture(ft,N.__webglTexture,e.TEXTURE0+H);let Mt=i.get(yt);if(yt.version!==Mt.__version||at===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=pe.getPrimaries(pe.workingColorSpace),Lt=E.colorSpace===Kr?null:pe.getPrimaries(E.colorSpace),zt=E.colorSpace===Kr||ut===Lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let it=m(E.image,!1,a.maxTextureSize);it=kt(E,it);let K=r.convert(E.format,E.colorSpace),R=r.convert(E.type),V=S(E.internalFormat,K,R,E.normalized,E.colorSpace,E.isVideoTexture);At(ft,E);let Q,dt=E.mipmaps,ct=E.isVideoTexture!==!0,gt=Mt.__version===void 0||at===!0,bt=yt.dataReady,Xt=T(E,it);if(E.isDepthTexture)V=y(E.format===Jr,E.type),gt&&(ct?n.texStorage2D(e.TEXTURE_2D,1,V,it.width,it.height):n.texImage2D(e.TEXTURE_2D,0,V,it.width,it.height,0,K,R,null));else if(E.isDataTexture)if(dt.length>0){ct&&gt&&n.texStorage2D(e.TEXTURE_2D,Xt,V,dt[0].width,dt[0].height);for(let ut=0,Lt=dt.length;ut<Lt;ut++)Q=dt[ut],ct?bt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,K,R,Q.data):n.texImage2D(e.TEXTURE_2D,ut,V,Q.width,Q.height,0,K,R,Q.data);E.generateMipmaps=!1}else ct?(gt&&n.texStorage2D(e.TEXTURE_2D,Xt,V,it.width,it.height),bt&&Bt(E,it,K,R)):n.texImage2D(e.TEXTURE_2D,0,V,it.width,it.height,0,K,R,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&gt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xt,V,dt[0].width,dt[0].height,it.depth);for(let ut=0,Lt=dt.length;ut<Lt;ut++)if(Q=dt[ut],E.format!==ea)if(K!==null)if(ct){if(bt)if(E.layerUpdates.size>0){let zt=cx(Q.width,Q.height,E.format,E.type);for(let xt of E.layerUpdates){let ne=Q.data.subarray(xt*zt/Q.data.BYTES_PER_ELEMENT,(xt+1)*zt/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,xt,Q.width,Q.height,1,K,ne)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,K,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ut,V,Q.width,Q.height,it.depth,0,Q.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,K,R,Q.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ut,V,Q.width,Q.height,it.depth,0,K,R,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ct&&gt&&n.texStorage2D(e.TEXTURE_2D,Xt,V,dt[0].width,dt[0].height);for(let ut=0,Lt=dt.length;ut<Lt;ut++)Q=dt[ut],E.format!==ea?K!==null?ct?bt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,K,Q.data):n.compressedTexImage2D(e.TEXTURE_2D,ut,V,Q.width,Q.height,0,Q.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,K,R,Q.data):n.texImage2D(e.TEXTURE_2D,ut,V,Q.width,Q.height,0,K,R,Q.data)}else if(E.isDataArrayTexture)if(ct){if(gt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xt,V,it.width,it.height,it.depth),bt)if(E.layerUpdates.size>0){let ut=cx(it.width,it.height,E.format,E.type);for(let Lt of E.layerUpdates){let zt=it.data.subarray(Lt*ut/it.data.BYTES_PER_ELEMENT,(Lt+1)*ut/it.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Lt,it.width,it.height,1,K,R,zt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,K,R,it.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,V,it.width,it.height,it.depth,0,K,R,it.data);else if(E.isData3DTexture)ct?(gt&&n.texStorage3D(e.TEXTURE_3D,Xt,V,it.width,it.height,it.depth),bt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,K,R,it.data)):n.texImage3D(e.TEXTURE_3D,0,V,it.width,it.height,it.depth,0,K,R,it.data);else if(E.isFramebufferTexture){if(gt)if(ct)n.texStorage2D(e.TEXTURE_2D,Xt,V,it.width,it.height);else{let ut=it.width,Lt=it.height;for(let zt=0;zt<Xt;zt++)n.texImage2D(e.TEXTURE_2D,zt,V,ut,Lt,0,K,R,null),ut>>=1,Lt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in e){let ut=e.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),it.parentNode!==ut){ut.appendChild(it),d.add(E),ut.onpaint=Lt=>{let zt=Lt.changedElements;for(let xt of d)zt.includes(xt.image)&&(xt.needsUpdate=!0)},ut.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,it);else{let zt=e.RGBA,xt=e.RGBA,ne=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,zt,xt,ne,it)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ct&&gt){let ut=Vt(dt[0]);n.texStorage2D(e.TEXTURE_2D,Xt,V,ut.width,ut.height)}for(let ut=0,Lt=dt.length;ut<Lt;ut++)Q=dt[ut],ct?bt&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,K,R,Q):n.texImage2D(e.TEXTURE_2D,ut,V,K,R,Q);E.generateMipmaps=!1}else if(ct){if(gt){let ut=Vt(it);n.texStorage2D(e.TEXTURE_2D,Xt,V,ut.width,ut.height)}bt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,K,R,it)}else n.texImage2D(e.TEXTURE_2D,0,V,K,R,it);b(E)&&E.mipmapsAutoUpdate===!0&&x(ft),Mt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ht(N,E,H){if(E.image.length!==6)return;let ft=Nt(N,E),at=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+H);let yt=i.get(at);if(at.version!==yt.__version||ft===!0){n.activeTexture(e.TEXTURE0+H);let Mt=pe.getPrimaries(pe.workingColorSpace),nt=E.colorSpace===Kr?null:pe.getPrimaries(E.colorSpace),it=E.colorSpace===Kr||Mt===nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let K=E.isCompressedTexture||E.image[0].isCompressedTexture,R=E.image[0]&&E.image[0].isDataTexture,V=[];for(let xt=0;xt<6;xt++)!K&&!R?V[xt]=m(E.image[xt],!0,a.maxCubemapSize):V[xt]=R?E.image[xt].image:E.image[xt],V[xt]=kt(E,V[xt]);let Q=V[0],dt=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),gt=S(E.internalFormat,dt,ct,E.normalized,E.colorSpace),bt=E.isVideoTexture!==!0,Xt=yt.__version===void 0||ft===!0,ut=at.dataReady,Lt=T(E,Q);At(e.TEXTURE_CUBE_MAP,E);let zt;if(E.isDepthTexture){if(gt=y(E.format===Jr,E.type),Xt)if(bt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let xt=0;xt<6;xt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,Q.width,Q.height,0,dt,ct,null)}else if(K){bt&&Xt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Lt,gt,Q.width,Q.height);for(let xt=0;xt<6;xt++){zt=V[xt].mipmaps;for(let ne=0;ne<zt.length;ne++){let un=zt[ne];E.format!==ea?dt!==null?bt?ut&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne,0,0,un.width,un.height,dt,un.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne,gt,un.width,un.height,0,un.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne,0,0,un.width,un.height,dt,ct,un.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne,gt,un.width,un.height,0,dt,ct,un.data)}}}else{if(zt=E.mipmaps,bt&&Xt){zt.length>0&&Lt++;let xt=Vt(V[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Lt,gt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(R){bt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,V[xt].width,V[xt].height,dt,ct,V[xt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,V[xt].width,V[xt].height,0,dt,ct,V[xt].data);for(let ne=0;ne<zt.length;ne++){let jr=zt[ne].image[xt].image;bt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne+1,0,0,jr.width,jr.height,dt,ct,jr.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne+1,gt,jr.width,jr.height,0,dt,ct,jr.data)}}else{bt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,dt,ct,V[xt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,dt,ct,V[xt]);for(let ne=0;ne<zt.length;ne++){let un=zt[ne];bt?ut&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne+1,0,0,dt,ct,un.image[xt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ne+1,gt,dt,ct,un.image[xt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),yt.__version=at.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ot(N,E,H,ft,at,yt){let Mt=r.convert(H.format,H.colorSpace),nt=r.convert(H.type),it=S(H.internalFormat,Mt,nt,H.normalized,H.colorSpace),K=i.get(E),R=i.get(H);if(R.__renderTarget=E,!K.__hasExternalTextures){let V=Math.max(1,E.width>>yt),Q=Math.max(1,E.height>>yt);at===e.TEXTURE_3D||at===e.TEXTURE_2D_ARRAY?n.texImage3D(at,yt,it,V,Q,E.depth,0,Mt,nt,null):n.texImage2D(at,yt,it,V,Q,0,Mt,nt,null)}n.bindFramebuffer(e.FRAMEBUFFER,N),St(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ft,at,R.__webglTexture,0,ve(E)):(at===e.TEXTURE_2D||at>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ft,at,R.__webglTexture,yt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Kt(N,E,H){if(e.bindRenderbuffer(e.RENDERBUFFER,N),E.depthBuffer){let ft=E.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,yt=y(E.stencilBuffer,at),Mt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;St(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(E),yt,E.width,E.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(E),yt,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,yt,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Mt,e.RENDERBUFFER,N)}else{let ft=E.textures;for(let at=0;at<ft.length;at++){let yt=ft[at],Mt=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),it=S(yt.internalFormat,Mt,nt,yt.normalized,yt.colorSpace);St(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(E),it,E.width,E.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(E),it,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,it,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function te(N,E,H){let ft=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(E.depthTexture);at.__renderTarget=E;let yt=ft?E.depthTexture.image[0]:E.depthTexture.image;(!at.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),ft?G(E.depthTexture,0):rt(E.depthTexture,0);let Mt=at.__webglTexture,nt=ve(E),it=ft?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,K=E.depthTexture.format===Jr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xr)St(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,it,Mt,0,nt):e.framebufferTexture2D(e.FRAMEBUFFER,K,it,Mt,0);else if(E.depthTexture.format===Jr)St(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,it,Mt,0,nt):e.framebufferTexture2D(e.FRAMEBUFFER,K,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(N){let E=i.get(N),H=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ft){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=ft}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ft=0;ft<6;ft++)te(E.__webglFramebuffer[ft],N,ft);else N.texture.mipmaps.length>0?te(E.__webglFramebuffer[0],N,0):te(E.__webglFramebuffer,N,0);else if(H){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]===void 0)E.__webglDepthbuffer[ft]=e.createRenderbuffer(),Kt(E.__webglDepthbuffer[ft],N,!1);else{let at=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[ft];e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,at,e.RENDERBUFFER,yt)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Kt(E.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,at,e.RENDERBUFFER,yt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function jt(N,E,H){let ft=i.get(N);E!==void 0&&Ot(ft.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&Dt(N)}function Pe(N){let E=N.texture,H=i.get(N),ft=i.get(E);N.addEventListener("dispose",O),A(N);let at=N.textures,yt=N.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(ft.__webglTexture===void 0&&(ft.__webglTexture=e.createTexture()),ft.__version=E.version,s.memory.textures++),yt){H.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){H.__webglFramebuffer[nt]=[];for(let it=0;it<E.mipmaps.length;it++)H.__webglFramebuffer[nt][it]=e.createFramebuffer()}else H.__webglFramebuffer[nt]=e.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)H.__webglFramebuffer[nt]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(Mt)for(let nt=0,it=at.length;nt<it;nt++){let K=i.get(at[nt]);K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture(),s.memory.textures++)}if(N.samples>0&&St(N)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let it=at[nt];H.__webglColorRenderbuffer[nt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[nt]);let K=r.convert(it.format,it.colorSpace),R=r.convert(it.type),V=S(it.internalFormat,K,R,it.normalized,it.colorSpace,N.isXRRenderTarget===!0),Q=ve(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,V,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+nt,e.RENDERBUFFER,H.__webglColorRenderbuffer[nt])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Kt(H.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(yt){n.bindTexture(e.TEXTURE_CUBE_MAP,ft.__webglTexture),At(e.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ot(H.__webglFramebuffer[nt][it],N,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Ot(H.__webglFramebuffer[nt],N,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(E)?x(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(Mt){for(let nt=0,it=at.length;nt<it;nt++){let K=at[nt],R=i.get(K),V=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(V,R.__webglTexture),At(V,K),Ot(H.__webglFramebuffer,N,K,e.COLOR_ATTACHMENT0+nt,V,0),b(K)&&x(V)}n.unbindTexture()}else{let nt=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(nt,ft.__webglTexture),At(nt,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ot(H.__webglFramebuffer[it],N,E,e.COLOR_ATTACHMENT0,nt,it);else Ot(H.__webglFramebuffer,N,E,e.COLOR_ATTACHMENT0,nt,0);b(E)?x(nt):E.mipmaps.length>0&&e.texParameteri(nt,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&Dt(N)}function I(N){let E=N.textures;for(let H=0,ft=E.length;H<ft;H++){let at=E[H];if(b(at)&&at.mipmapsAutoUpdate===!0){let yt=M(N),Mt=i.get(at).__webglTexture;n.bindTexture(yt,Mt),x(yt),n.unbindTexture()}}}let Ae=[];function me(N){if(N.samples>0){if(St(N)===!1){let E=N.textures,H=N.width,ft=N.height,at=e.COLOR_BUFFER_BIT,yt=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Mt=i.get(N),nt=E.length>1;if(nt)for(let K=0;K<E.length;K++)n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let K=0;K<E.length;K++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=e.STENCIL_BUFFER_BIT)),nt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Mt.__webglColorRenderbuffer[K]);let R=i.get(E[K]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0)}e.blitFramebuffer(0,0,H,ft,0,0,H,ft,at,e.NEAREST),l===!0&&(Ae.length=0,Ae.push(e.COLOR_ATTACHMENT0+K),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ae.push(yt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),nt)for(let K=0;K<E.length;K++){n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,Mt.__webglColorRenderbuffer[K]);let R=i.get(E[K]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,R,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function ve(N){return Math.min(a.maxSamples,N.samples)}function St(N){let E=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(N){let E=s.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function kt(N,E){let H=N.colorSpace,ft=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==bh&&H!==Kr&&(pe.getTransfer(H)===we?(ft!==ea||at!==Li)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",H)),E}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=J,this.getTextureUnits=tt,this.setTextureUnits=mt,this.setTexture2D=rt,this.setTexture2DArray=et,this.setTexture3D=ot,this.setTextureCube=G,this.rebindTextures=jt,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=St,this.dispose=U}function d4(e,t){function n(i,a=Kr){let r,s=pe.getTransfer(a);if(i===Li)return e.UNSIGNED_BYTE;if(i===dm)return e.UNSIGNED_SHORT_4_4_4_4;if(i===pm)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Yy)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Zy)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wy)return e.BYTE;if(i===qy)return e.SHORT;if(i===Bc)return e.UNSIGNED_SHORT;if(i===fm)return e.INT;if(i===Pa)return e.UNSIGNED_INT;if(i===xa)return e.FLOAT;if(i===ta)return e.HALF_FLOAT;if(i===Jy)return e.ALPHA;if(i===Ky)return e.RGB;if(i===ea)return e.RGBA;if(i===Xr)return e.DEPTH_COMPONENT;if(i===Jr)return e.DEPTH_STENCIL;if(i===mm)return e.RED;if(i===gm)return e.RED_INTEGER;if(i===js)return e.RG;if(i===vm)return e.RG_INTEGER;if(i===_m)return e.RGBA_INTEGER;if(i===Wh||i===qh||i===Yh||i===Zh)if(s===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ym||i===xm||i===bm||i===Sm)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ym)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xm)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bm)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sm)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mm||i===Tm||i===Em||i===wm||i===Am||i===Jh||i===Cm)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mm||i===Tm)return s===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Em)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wm)return r.COMPRESSED_R11_EAC;if(i===Am)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jh)return r.COMPRESSED_RG11_EAC;if(i===Cm)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rm||i===Nm||i===Dm||i===Lm||i===Om||i===Um||i===Pm||i===Im||i===Bm||i===zm||i===Fm||i===km||i===Hm||i===Gm)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Om)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Um)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Im)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===km)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gm)return s===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vm||i===Xm||i===Wm)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vm)return s===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xm)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wm)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qm||i===Ym||i===Kh||i===Zm)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qm)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ym)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zm)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var p4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m4=`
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

}`,_x=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Oh(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ya({vertexShader:p4,fragmentShader:m4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pn(new Ph(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yx=class extends sr{constructor(t,n){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null,v=typeof XRWebGLBinding<"u",g=new _x,p={},m=n.getContextAttributes(),b=null,x=null,M=[],S=[],y=new Yt,T=null,A=null,C=new mi;C.viewport=new je;let L=new mi;L.viewport=new je;let O=[C,L],F=new cm,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=M[X];return rt===void 0&&(rt=new Cc,M[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=M[X];return rt===void 0&&(rt=new Cc,M[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=M[X];return rt===void 0&&(rt=new Cc,M[X]=rt),rt.getHandSpace()};function z(X){let rt=S.indexOf(X.inputSource);if(rt===-1)return;let et=M[rt];et!==void 0&&(et.update(X.inputSource,X.frame,c||s),et.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",P),a.removeEventListener("inputsourceschange",$);for(let X=0;X<M.length;X++){let rt=S[X];rt!==null&&(S[X]=null,M[X].disconnect(rt))}D=null,U=null,g.reset();for(let X in p)delete p[X];if(t.setRenderTarget(b),f=null,h=null,d=null,a=null,x=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(a,n)),d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(b=t.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",P),a.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ot=null,G=null;m.depth&&(G=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,et=m.stencil?Jr:Xr,ot=m.stencil?Zo:Pa);let lt={colorFormat:n.RGBA8,depthFormat:G,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(lt),a.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new ji(h.textureWidth,h.textureHeight,{format:ea,type:Li,depthTexture:new qr(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,n,et),a.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ji(f.framebufferWidth,f.framebufferHeight,{format:ea,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),_t.setContext(a),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(X){for(let rt=0;rt<X.removed.length;rt++){let et=X.removed[rt],ot=S.indexOf(et);ot>=0&&(S[ot]=null,M[ot].disconnect(et))}for(let rt=0;rt<X.added.length;rt++){let et=X.added[rt],ot=S.indexOf(et);if(ot===-1){for(let lt=0;lt<M.length;lt++)if(lt>=S.length){S.push(et),ot=lt;break}else if(S[lt]===null){S[lt]=et,ot=lt;break}if(ot===-1)break}let G=M[ot];G&&G.connect(et)}}function k(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let rt=X.near,et=X.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(et=g.depthFar)),F.near=L.near=C.near=rt,F.far=L.far=C.far=et,(D!==F.near||U!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,U=F.far),F.layers.mask=X.layers.mask|6,C.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let ot=X.parent,G=F.cameras;k(F,ot);for(let lt=0;lt<G.length;lt++)k(G[lt],ot);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),J(X,F,ot)};function J(X,rt,et){et===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(et.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ec*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let tt=null;function mt(X,rt){if(u=rt.getViewerPose(c||s),_=rt,u!==null){let et=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;et.length!==F.cameras.length&&(F.cameras.length=0,ot=!0);for(let ht=0;ht<et.length;ht++){let At=et[ht],Nt=null;if(f!==null)Nt=f.getViewport(At);else{let Bt=d.getViewSubImage(h,At);Nt=Bt.viewport,ht===0&&(t.setRenderTargetTextures(x,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(x))}let vt=O[ht];vt===void 0&&(vt=new mi,vt.layers.enable(ht),vt.viewport=new je,O[ht]=vt),vt.matrix.fromArray(At.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(At.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),ht===0&&(F.matrix.copy(vt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ot===!0&&F.cameras.push(vt)}let G=a.enabledFeatures;if(G&&G.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let ht=d.getDepthInformation(et[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,a.renderState)}if(G&&G.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let ht=0;ht<et.length;ht++){let At=et[ht].camera;if(At){let Nt=p[At];Nt||(Nt=new Oh,p[At]=Nt);let vt=d.getCameraImage(At);Nt.sourceTexture=vt}}}}for(let et=0;et<M.length;et++){let ot=S[et],G=M[et];ot!==null&&G!==void 0&&G.update(ot,rt,c||s)}tt&&tt(X,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),_=null}let _t=new d2;_t.setAnimationLoop(mt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},g4=new ye,M2=new Jt;M2.set(-1,0,0,0,1,0,0,0,1);function v4(e,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sx(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,m,b,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,m,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_i&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_i&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let m=t.get(p),b=m.envMap,x=m.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(g4.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(M2),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,m,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*m,g.scale.value=b*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,m){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_i&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let m=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function _4(e,t,n,i){let a={},r={};function s(m,b){let x=b.program;i.uniformBlockBinding(m,x,a[m.id])}function o(m,b){let x=a[m.id];x===void 0&&(_(m),x=l(m),a[m.id]=x,m.addEventListener("dispose",g));let M=b.program;i.updateUBOMapping(m,M);let S=t.render.frame;r[m.id]!==S&&(c(m),r[m.id]=S)}function l(m){let b=e.createBuffer(),x=m.__size,M=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,x,M),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function c(m){let b=a[m.id],x=m.uniforms,M=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let S=0,y=x.length;S<y;S++){let T=x[S];if(Array.isArray(T))for(let A=0,C=T.length;A<C;A++)u(T[A],S,A,M);else u(T,S,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(m,b,x,M){if(h(m,b,x,M)===!0){let S=m.__offset,y=m.value;if(Array.isArray(y)){let T=0;for(let A=0;A<y.length;A++){let C=y[A],L=v(C,!0);d(C,m.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,m.__data)}}function d(m,b,x){typeof m=="number"||typeof m=="boolean"?b[x]=m:m.isMatrix3?(b[x]=m.elements[0],b[x+1]=m.elements[1],b[x+2]=m.elements[2],b[x+3]=0,b[x+4]=m.elements[3],b[x+5]=m.elements[4],b[x+6]=m.elements[5],b[x+7]=0,b[x+8]=m.elements[6],b[x+9]=m.elements[7],b[x+10]=m.elements[8],b[x+11]=0):ArrayBuffer.isView(m)?b.set(m.subarray(0,b.length-x),x):m.toArray(b,x)}function h(m,b,x,M){let S=m.value,y=b+"_"+x;if(Array.isArray(S)){M[y]===void 0&&(M[y]=[]);let T=M[y],A=!1;for(let C=0;C<S.length;C++)f(S[C],T,C)===!0&&(A=!0);return A}return f(S,M,y)}function f(m,b,x){if(b[x]===void 0)return typeof m=="number"||typeof m=="boolean"?b[x]=m:ArrayBuffer.isView(m)?b[x]=m.slice():b[x]=m.clone(),!0;{let M=b[x];if(typeof m=="number"||typeof m=="boolean"){if(M!==m)return b[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(M.equals(m)===!1)return M.copy(m),!0}}return!1}function _(m){let b=m.uniforms,x=0,M=16;for(let y=0,T=b.length;y<T;y++){let A=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,L=A.length;C<L;C++){let O=A[C],F=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(b[y])||Array.isArray(O.value),U=x;for(let P=0,$=F.length;P<$;P++){let k=F[P],J=v(k,D),tt=x%M,mt=tt%J.boundary,_t=tt+mt;x+=mt,_t!==0&&M-_t<J.storage&&(x+=M-_t),P===0&&(U=x),x+=J.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((x-U)/Float32Array.BYTES_PER_ELEMENT),O.__offset=U}}let S=x%M;return S>0&&(x+=M-S),m.__size=x,m.__cache={},this}function v(m,b){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",m),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){let b=m.target;b.removeEventListener("dispose",g),e.deleteBuffer(a[b.id]),delete a[b.id],delete r[b.id]}function p(){for(let m in a)e.deleteBuffer(a[m]);a={},r={}}return{bind:s,update:o,dispose:p}}var y4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fr=null;function x4(){return fr===null&&(fr=new Ys(y4,16,16,js,ta),fr.name="DFG_LUT",fr.minFilter=Xn,fr.magFilter=Xn,fr.wrapS=rr,fr.wrapT=rr,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}var $m=class{constructor(t={}){let{canvas:n=IA(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Li}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;let v=f,g=new Set([_m,vm,gm]),p=new Set([Li,Pa,Bc,Zo,dm,pm]),m=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,S=null,y=[],T=[],A=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,O=null,F=null,D=null,U=null;this._outputColorSpace=ni;let z=0,P=0,$=null,k=-1,J=null,tt=new je,mt=new je,_t=null,X=new ae(0),rt=0,et=n.width,ot=n.height,G=1,lt=null,pt=null,ht=new je(0,0,et,ot),At=new je(0,0,et,ot),Nt=!1,vt=new Zs,Bt=new Yp,Zt=!1,Ht=!1,Ot=new ye,Kt=new Z,te=new je,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Pe(){return $===null?G:1}let I=i;function Ae(w,B){return n.getContext(w,B)}let me,ve,St,Le,kt,Vt,N,E,H,ft,at,yt,Mt,nt,it,K,R,V,Q,dt,ct,gt,bt;try{let w={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Lt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",xt,!1),I===null){let B="webgl2";if(I=Ae(B,w),I===null)throw Ae(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(w){throw n.removeEventListener("webglcontextlost",Lt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",xt,!1),qt("WebGLRenderer: "+w.message),w}function Xt(){me=new DI(I),me.init(),ct=new d4(I,me),ve=new xI(I,me,t,ct),St=new h4(I,me),ve.reversedDepthBuffer&&h&&St.buffers.depth.setReversed(!0),F=I.createFramebuffer(),D=I.createFramebuffer(),U=I.createFramebuffer(),Le=new UI(I),kt=new Q5,Vt=new f4(I,me,St,kt,ve,ct,Le),N=new NI(C),E=new IO(I),gt=new _I(I,E),H=new LI(I,E,Le,gt),ft=new II(I,H,E,gt,Le),V=new PI(I,ve,Vt),it=new bI(kt),at=new K5(C,N,me,ve,gt,it),yt=new v4(C,kt),Mt=new $5,nt=new r4(me),R=new vI(C,N,St,ft,_,l),K=new u4(C,ft,ve),bt=new _4(I,Le,ve,St),Q=new yI(I,me,Le),dt=new OI(I,me,Le),Le.programs=at.programs,C.capabilities=ve,C.extensions=me,C.properties=kt,C.renderLists=Mt,C.shadowMap=K,C.state=St,C.info=Le}v!==Li&&(A=new zI(v,n.width,n.height,o,a,r));let ut=new yx(C,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(et,ot,!1))},this.getSize=function(w){return w.set(et,ot)},this.setSize=function(w,B,j=!0){if(ut.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=w,ot=B,n.width=Math.floor(w*G),n.height=Math.floor(B*G),j===!0&&(n.style.width=w+"px",n.style.height=B+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(et*G,ot*G).floor()},this.setDrawingBufferSize=function(w,B,j){et=w,ot=B,G=j,n.width=Math.floor(w*j),n.height=Math.floor(B*j),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v===Li){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,B,j,W){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,B,j,W),St.viewport(tt.copy(ht).multiplyScalar(Pe()).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,B,j,W){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,B,j,W),St.scissor(mt.copy(At).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){St.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,j=!0){let W=0;if(w){let Y=!1;if($!==null){let wt=$.texture.format;Y=g.has(wt)}if(Y){let wt=$.texture.type,Ut=p.has(wt),Et=R.getClearColor(),Rt=R.getClearAlpha(),Ft=Et.r,$t=Et.g,ue=Et.b;Ut?(m[0]=Ft,m[1]=$t,m[2]=ue,m[3]=Rt,I.clearBufferuiv(I.COLOR,0,m)):(b[0]=Ft,b[1]=$t,b[2]=ue,b[3]=Rt,I.clearBufferiv(I.COLOR,0,b))}else W|=I.COLOR_BUFFER_BIT}B&&(W|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){n.removeEventListener("webglcontextlost",Lt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",xt,!1),R.dispose(),Mt.dispose(),nt.dispose(),Vt.dispose(),kt.dispose(),N.dispose(),ft.dispose(),H.dispose(),gt.dispose(),bt.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ux),ut.removeEventListener("sessionend",Px),eo.stop()};function Lt(w){w.preventDefault(),nx("WebGLRenderer: Context Lost."),L=!0}function zt(){nx("WebGLRenderer: Context Restored."),L=!1;let w=Le.autoReset,B=K.enabled,j=K.autoUpdate,W=K.needsUpdate,Y=K.type;Xt(),Le.autoReset=w,K.enabled=B,K.autoUpdate=j,K.needsUpdate=W,K.type=Y}function xt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ne(w){let B=w.target;B.removeEventListener("dispose",ne),un(B)}function un(w){jr(w),kt.remove(w)}function jr(w){let B=kt.get(w).programs;B!==void 0&&(B.forEach(function(j){at.releaseProgram(j)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,W,Y,wt){B===null&&(B=Dt);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Et=Q2(w,B,j,W,Y);St.setMaterial(W,Ut);let Rt=j.index,Ft=1;if(W.wireframe===!0){if(Rt=H.getWireframeAttribute(j),Rt===void 0)return;Ft=2}let $t=j.drawRange,ue=j.attributes.position,Pt=$t.start*Ft,he=($t.start+$t.count)*Ft;wt!==null&&(Pt=Math.max(Pt,wt.start*Ft),he=Math.min(he,(wt.start+wt.count)*Ft)),Rt!==null?(Pt=Math.max(Pt,0),he=Math.min(he,Rt.count)):ue!=null&&(Pt=Math.max(Pt,0),he=Math.min(he,ue.count));let mn=he-Pt;if(mn<0||mn===1/0)return;gt.setup(Y,W,Et,j,Rt);let ke,Ie=Q;if(Rt!==null&&(ke=E.get(Rt),Ie=dt,Ie.setIndex(ke)),Y.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*Pe()),Ie.setMode(I.LINES)):Ie.setMode(I.TRIANGLES);else if(Y.isLine){let qn=W.linewidth;qn===void 0&&(qn=1),St.setLineWidth(qn*Pe()),Y.isLineSegments?Ie.setMode(I.LINES):Y.isLineLoop?Ie.setMode(I.LINE_LOOP):Ie.setMode(I.LINE_STRIP)}else Y.isPoints?Ie.setMode(I.POINTS):Y.isSprite&&Ie.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qn=Y._multiDrawStarts,It=Y._multiDrawCounts,si=Y._multiDrawCount,Se=Rt?E.get(Rt).bytesPerElement:1,no=kt.get(W).currentProgram.getUniforms();for(let Yn=0;Yn<si;Yn++)no.setValue(I,"_gl_DrawID",Yn),Ie.render(qn[Yn]/Se,It[Yn])}else if(Y.isInstancedMesh)Ie.renderInstances(Pt,mn,Y.count);else if(j.isInstancedBufferGeometry){let qn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,qn);Ie.renderInstances(Pt,mn,It)}else Ie.render(Pt,mn)};function Ox(w,B,j,W){O!==null&&w.isNodeMaterial&&O.setObject(W,w),Zt===!0&&it.setState(w,j,!1),w.transparent===!0&&w.side===ur&&w.forceSinglePass===!1?(w.side=_i,w.needsUpdate=!0,Yc(w,B,W),w.side=cr,w.needsUpdate=!0,Yc(w,B,W),w.side=ur):Yc(w,B,W)}this.compile=function(w,B,j=null){j===null&&(j=w),O!==null&&O.renderStart(w,B,j),S=nt.get(j),S.init(B),T.push(S),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),w!==j&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ht=this.localClippingEnabled,Zt=it.init(this.clippingPlanes,Ht),Zt===!0&&it.setGlobalState(this.clippingPlanes,B),O!==null&&K.render(S.state.shadowsArray,j,B);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let Et=wt[Ut];Ox(Et,j,B,Y),W.add(Et)}else Ox(wt,j,B,Y),W.add(wt)}),S=T.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(w,B,j=null){let W=this.compile(w,B,j);return new Promise(Y=>{function wt(){if(W.forEach(function(Ut){let Rt=kt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(Ut)}),W.size===0){Y(w);return}setTimeout(wt,10)}me.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let l0=null;function J2(w){l0&&l0(w)}function Ux(){eo.stop()}function Px(){eo.start()}let eo=new d2;eo.setAnimationLoop(J2),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(w){l0=w,ut.setAnimationLoop(w),w===null?eo.stop():eo.start()},ut.addEventListener("sessionstart",Ux),ut.addEventListener("sessionend",Px),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(w,B);let j=ut.enabled===!0&&ut.isPresenting===!0,W=A!==null&&($===null||j)&&A.begin(C,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,$),S=nt.get(w,T.length),S.init(B),S.state.textureUnits=Vt.getTextureUnits(),T.push(S),Ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Bt.setFromArrayCamera(B):vt.setFromProjectionMatrix(Ot,ga,B.reversedDepth),Ht=this.localClippingEnabled,Zt=it.init(this.clippingPlanes,Ht),M=Mt.get(w,y.length),M.init(),y.push(M),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&c0(Ut,B,-1/0,C.sortObjects)}c0(w,B,0,C.sortObjects),M.finish(),O!==null&&O.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(lt,pt),jt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,jt&&R.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&it.beginShadows();let Y=S.state.shadowsArray;if(K.render(Y,w,B),Zt===!0&&it.endShadows(),(W&&A.hasRenderPass())===!1){let Ut=M.opaque,Et=M.transmissive;if(S.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(Et.length>0)for(let Ft=0,$t=Rt.length;Ft<$t;Ft++){let ue=Rt[Ft];Bx(Ut,Et,w,ue)}jt&&R.render(w);for(let Ft=0,$t=Rt.length;Ft<$t;Ft++){let ue=Rt[Ft];Ix(M,w,ue,ue.viewport)}}else Et.length>0&&Bx(Ut,Et,w,B),jt&&R.render(w),Ix(M,w,B)}$!==null&&P===0&&(Vt.updateMultisampleRenderTarget($),Vt.updateRenderTargetMipmap($)),W&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),gt.resetDefaultState(),k=-1,J=null,T.pop(),T.length>0?(S=T[T.length-1],Vt.setTextureUnits(S.state.textureUnits),Zt===!0&&it.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,O!==null&&O.renderEnd()};function c0(w,B,j,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Ut=B.isArrayCamera?Bt:vt;if(!w.frustumCulled||w.intersectsFrustum(Ut)){W&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ot);let Et=ft.update(w),Rt=w.material;Rt.visible&&M.push(w,Et,Rt,j,te.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=B.isArrayCamera?Bt:vt;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let Et=ft.update(w),Rt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),te.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),te.copy(Et.boundingSphere.center)),te.applyMatrix4(w.matrixWorld).applyMatrix4(Ot)),Array.isArray(Rt)){let Ft=Et.groups;for(let $t=0,ue=Ft.length;$t<ue;$t++){let Pt=Ft[$t],he=Rt[Pt.materialIndex];he&&he.visible&&M.push(w,Et,he,j,te.z,Pt,B)}}else Rt.visible&&M.push(w,Et,Rt,j,te.z,null,B)}}}let wt=w.children;for(let Ut=0,Et=wt.length;Ut<Et;Ut++)c0(wt[Ut],B,j,W)}function Ix(w,B,j,W){let{opaque:Y,transmissive:wt,transparent:Ut}=w;S.setupLightsView(j),Zt===!0&&it.setGlobalState(C.clippingPlanes,j),W&&St.viewport(tt.copy(W)),Y.length>0&&af(Y,B,j),wt.length>0&&af(wt,B,j),Ut.length>0&&af(Ut,B,j),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Bx(w,B,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Pt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new ji(1,1,{generateMipmaps:!0,type:Pt?ta:Li,minFilter:Ua,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let wt=S.state.transmissionRenderTarget[W.id],Ut=W.viewport||tt;wt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(X),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),jt&&R.render(j);let $t=C.toneMapping;C.toneMapping=hr;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Zt===!0&&it.setGlobalState(C.clippingPlanes,W),af(w,j,W),Vt.updateMultisampleRenderTarget(wt),Vt.updateRenderTargetMipmap(wt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let he=0,mn=B.length;he<mn;he++){let ke=B[he],{object:Ie,geometry:qn,material:It,group:si}=ke;if(It.side===ur&&Ie.layers.test(W.layers)){let Se=It.side;It.side=_i,It.needsUpdate=!0,zx(Ie,j,W,qn,It,si),It.side=Se,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(wt),Vt.updateRenderTargetMipmap(wt))}C.setRenderTarget(Et,Rt,Ft),C.setClearColor(X,rt),ue!==void 0&&(W.viewport=ue),C.toneMapping=$t}function af(w,B,j){let W=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,wt=w.length;Y<wt;Y++){let Ut=w[Y],{object:Et,geometry:Rt,group:Ft}=Ut,$t=Ut.material;$t.allowOverride===!0&&W!==null&&($t=W),Et.layers.test(j.layers)&&zx(Et,B,j,Rt,$t,Ft)}}function zx(w,B,j,W,Y,wt){O!==null&&Y.isNodeMaterial&&O.setObject(w,Y),w.onBeforeRender(C,B,j,W,Y,wt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(C,B,j,W,w,wt),Y.transparent===!0&&Y.side===ur&&Y.forceSinglePass===!1?(Y.side=_i,Y.needsUpdate=!0,C.renderBufferDirect(j,B,W,Y,w,wt),Y.side=cr,Y.needsUpdate=!0,C.renderBufferDirect(j,B,W,Y,w,wt),Y.side=ur):C.renderBufferDirect(j,B,W,Y,w,wt),w.onAfterRender(C,B,j,W,Y,wt)}function Fx(w){let B=0;for(let j of w)j.texture!==null&&B++;return B}function Yc(w,B,j){B.isScene!==!0&&(B=Dt);let W=kt.get(w),Y=S.state.lights,wt=S.state.shadowsArray,Ut=Y.state.version,Et=at.getParameters(w,Y.state,wt,B,j,S.state.lightProbeGridArray),Rt=at.getProgramCacheKey(Et),Ft=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=N.get(w.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",ne),Ft=new Map,W.programs=Ft,W.programVariants=new Map);let ue=Ft.get(Rt);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Ut)return Hx(w,Et),ue}else Et.uniforms=at.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,j,Et),w.onBeforeCompile(Et,C),ue=at.acquireProgram(Et,Rt),Ft.set(Rt,ue),W.uniforms=Et.uniforms;let Pt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=it.uniform),Hx(w,Et),W.needsLights=$2(w),W.lightsStateVersion=Ut,W.needsLights&&(Pt.ambientLightColor.value=Y.state.ambient,Pt.lightProbe.value=Y.state.probe,Pt.sunLights.value=Y.state.sun,Pt.sunLightShadows.value=Y.state.sunShadow,Pt.directionalLights.value=Y.state.directional,Pt.directionalLightShadows.value=Y.state.directionalShadow,Pt.spotLights.value=Y.state.spot,Pt.spotLightShadows.value=Y.state.spotShadow,Pt.rectAreaLights.value=Y.state.rectArea,Pt.ltc_1.value=Y.state.rectAreaLTC1,Pt.ltc_2.value=Y.state.rectAreaLTC2,Pt.pointLights.value=Y.state.point,Pt.pointLightShadows.value=Y.state.pointShadow,Pt.hemisphereLights.value=Y.state.hemi,Pt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pt.sunShadowCascade.value=Y.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Y.state.spotLightMatrix,Pt.spotLightMap.value=Y.state.spotLightMap,Pt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Fx(S.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function K2(w,B,j,W,Y){let wt=kt.get(w),Ut=wt.currentProgram.id+","+W+","+Y,Et=wt.programVariants.get(Ut);return Et===void 0?(Et=Yc(w,B,j),wt.programVariants.set(Ut,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=W,wt.toneMapping=Y),Et}function kx(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Fc.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Hx(w,B){let j=kt.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Q2(w,B,j,W,Y){B.isScene!==!0&&(B=Dt),Vt.resetTextureUnits();let wt=B.fog,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Et=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:pe.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ft=N.get(W.envMap||Ut,Rt),$t=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!j.morphAttributes.position,he=!!j.morphAttributes.normal,mn=!!j.morphAttributes.color,ke=hr;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Ie=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,qn=Ie!==void 0?Ie.length:0,It=kt.get(W),si=S.state.lights;if(Zt===!0&&(Ht===!0||w!==J)){let tn=w===J&&W.id===k;it.setState(W,w,tn)}let Se=!1,no=!1;W.version===It.__version?It.needsLights&&It.lightsStateVersion!==si.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Ft||W.fog===!0&&It.fog!==wt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==ue||It.morphTargets!==Pt||It.morphNormals!==he||It.morphColors!==mn||It.morphTargetsCount!==qn||It.numLightProbeGrids!==Fx(S.state.lightProbeGridArray)?Se=!0:(It.outputColorSpace!==Et||It.toneMapping!==ke)&&(no=!0):(Se=!0,It.__version=W.version);let Yn=It.currentProgram;(Se===!0||no===!0)&&(Yn=no===!0?K2(W,B,Y,Et,ke):Yc(W,B,Y),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Yn,It));let rf=!1,$r=!1,io=!1,xe=Yn.getUniforms(),Un=It.uniforms;if(St.useProgram(Yn.program)&&(rf=!0,$r=!0,io=!0),W.id!==k&&(k=W.id,$r=!0),rf||J!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(I,"projectionMatrix",w.projectionMatrix),xe.setValue(I,"viewMatrix",w.matrixWorldInverse);let wn=xe.map.cameraPosition;wn!==void 0&&wn.setValue(I,Kt.setFromMatrixPosition(w.matrixWorld)),ve.logarithmicDepthBuffer&&xe.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,$r=!0,io=!0)}if(It.needsLights&&(si.state.sunShadowMap.length>0&&xe.setValue(I,"sunShadowMap",si.state.sunShadowMap,Vt),si.state.directionalShadowMap.length>0&&xe.setValue(I,"directionalShadowMap",si.state.directionalShadowMap,Vt),si.state.spotShadowMap.length>0&&xe.setValue(I,"spotShadowMap",si.state.spotShadowMap,Vt),si.state.pointShadowMap.length>0&&xe.setValue(I,"pointShadowMap",si.state.pointShadowMap,Vt)),Y.isSkinnedMesh){xe.setOptional(I,Y,"bindMatrix"),xe.setOptional(I,Y,"bindMatrixInverse");let tn=Y.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),xe.setValue(I,"boneTexture",tn.boneTexture,Vt))}Y.isBatchedMesh&&(xe.setOptional(I,Y,"batchingTexture"),xe.setValue(I,"batchingTexture",Y._matricesTexture,Vt),xe.setOptional(I,Y,"batchingIdTexture"),xe.setValue(I,"batchingIdTexture",Y._indirectTexture,Vt),xe.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(I,"batchingColorTexture",Y._colorsTexture,Vt));let Sa=j.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&V.update(Y,j,Yn),($r||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,xe.setValue(I,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Un.envMapIntensity.value=B.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=x4()),$r){if(xe.setValue(I,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&j2(Un,io),wt&&W.fog===!0&&yt.refreshFogUniforms(Un,wt),yt.refreshMaterialUniforms(Un,W,G,ot,S.state.transmissionRenderTarget[w.id]),It.needsLights&&It.numLightProbeGrids>0){let tn=x,wn=0;for(let pr of S.state.lightProbeGridArray)pr.texture!==null&&(tn.textures[wn]=pr.texture,tn.min[wn]=pr.boundingBox.min,tn.max[wn]=pr.boundingBox.max,tn.resolution[wn]=pr.resolution,wn++);for(let pr in tn)tn[pr].length=wn;Un.probesSH.value=tn.textures,Un.probesMin.value=tn.min,Un.probesMax.value=tn.max,Un.probesResolution.value=tn.resolution}Fc.upload(I,kx(It),Un,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fc.upload(I,kx(It),Un,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(I,"center",Y.center),xe.setValue(I,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(I,"normalMatrix",Y.normalMatrix),xe.setValue(I,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let tn=W.uniformsGroups;for(let wn=0,pr=tn.length;wn<pr;wn++){let Vx=tn[wn];bt.update(Vx,Yn),bt.bind(Vx,Yn)}}return Yn}function j2(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function $2(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,B,j){let W=kt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=B,kt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let j=kt.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,j=0){$=w,z=B,P=j;let W=null,Y=!1,wt=!1;if(w){let Et=kt.get(w);if(Et.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(I.FRAMEBUFFER,Et.__webglFramebuffer),tt.copy(w.viewport),mt.copy(w.scissor),_t=w.scissorTest,St.viewport(tt),St.scissor(mt),St.setScissorTest(_t),k=-1;return}else if(Et.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(Et.__hasExternalTextures)Vt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $t=w.depthTexture;if(Et.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ft=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[B])?W=Ft[B][j]:W=Ft[B],Y=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?W=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?W=Ft[j]:W=Ft,tt.copy(w.viewport),mt.copy(w.scissor),_t=w.scissorTest}else tt.copy(ht).multiplyScalar(G).floor(),mt.copy(At).multiplyScalar(G).floor(),_t=Nt;if(j!==0&&(W=F),St.bindFramebuffer(I.FRAMEBUFFER,W)&&St.drawBuffers(w,W),St.viewport(tt),St.scissor(mt),St.setScissorTest(_t),Y){let Et=kt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,j)}else if(wt){let Et=B;for(let Rt=0;Rt<w.textures.length;Rt++){let Ft=kt.get(w.textures[Rt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Rt,Ft.__webglTexture,j,Et)}}else if(w!==null&&j!==0){let Et=kt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,j)}k=-1};function Gx(w){let B=kt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ve.textureFormatReadable(w.format),B.__typeReadable=ve.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,j,W,Y,wt,Ut,Et=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){St.bindFramebuffer(I.FRAMEBUFFER,Rt);try{let Ft=w.textures[Et],$t=Ft.format,ue=Ft.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et);let Pt=Gx(Ft);if(Pt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&j>=0&&j<=w.height-Y&&I.readPixels(B,j,W,Y,ct.convert($t),ct.convert(ue),wt)}finally{let Ft=$!==null?kt.get($).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,B,j,W,Y,wt,Ut,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(B>=0&&B<=w.width-W&&j>=0&&j<=w.height-Y){St.bindFramebuffer(I.FRAMEBUFFER,Rt);let Ft=w.textures[Et],$t=Ft.format,ue=Ft.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Et);let Pt=Gx(Ft);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.bufferData(I.PIXEL_PACK_BUFFER,wt.byteLength,I.STREAM_READ),I.readPixels(B,j,W,Y,ct.convert($t),ct.convert(ue),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let mn=$!==null?kt.get($).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,mn);let ke=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zA(I,ke,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,he),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,wt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(he),I.deleteSync(ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,j=0){let W=Math.pow(2,-j),Y=Math.floor(w.image.width*W),wt=Math.floor(w.image.height*W),Ut=B!==null?B.x:0,Et=B!==null?B.y:0;Vt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Ut,Et,Y,wt),St.unbindTexture()},this.copyTextureToTexture=function(w,B,j=null,W=null,Y=0,wt=0){let Ut,Et,Rt,Ft,$t,ue,Pt,he,mn,ke=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(j!==null)Ut=j.max.x-j.min.x,Et=j.max.y-j.min.y,Rt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,$t=j.min.y,ue=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-Y);Ut=Math.floor(ke.width*xe),Et=Math.floor(ke.height*xe),w.isDataArrayTexture?Rt=ke.depth:w.isData3DTexture?Rt=Math.floor(ke.depth*xe):Rt=1,Ft=0,$t=0,ue=0}W!==null?(Pt=W.x,he=W.y,mn=W.z):(Pt=0,he=0,mn=0);let Ie=ct.convert(B.format),qn=ct.convert(B.type),It;B.isData3DTexture?(Vt.setTexture3D(B,0),It=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),It=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),It=I.TEXTURE_2D),St.activeTexture(I.TEXTURE0),St.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),St.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),St.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let si=St.getParameter(I.UNPACK_ROW_LENGTH),Se=St.getParameter(I.UNPACK_IMAGE_HEIGHT),no=St.getParameter(I.UNPACK_SKIP_PIXELS),Yn=St.getParameter(I.UNPACK_SKIP_ROWS),rf=St.getParameter(I.UNPACK_SKIP_IMAGES);St.pixelStorei(I.UNPACK_ROW_LENGTH,ke.width),St.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ke.height),St.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),St.pixelStorei(I.UNPACK_SKIP_ROWS,$t),St.pixelStorei(I.UNPACK_SKIP_IMAGES,ue);let $r=w.isDataArrayTexture||w.isData3DTexture,io=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let xe=kt.get(w),Un=kt.get(B),Sa=kt.get(xe.__renderTarget),tn=kt.get(Un.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,Sa.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let wn=0;wn<Rt;wn++)$r&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,Y,ue+wn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,wt,mn+wn)),I.blitFramebuffer(Ft,$t,Ft+Ut,$t+Et,Pt,he,Pt+Ut,he+Et,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||kt.has(w)){let xe=kt.get(w),Un=kt.get(B);St.bindFramebuffer(I.READ_FRAMEBUFFER,D),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,U);for(let Sa=0;Sa<Rt;Sa++)$r?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.__webglTexture,Y,ue+Sa):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,Y),io?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Un.__webglTexture,wt,mn+Sa):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Un.__webglTexture,wt),Y!==0?I.blitFramebuffer(Ft,$t,Ft+Ut,$t+Et,Pt,he,Pt+Ut,he+Et,I.COLOR_BUFFER_BIT,I.NEAREST):io?I.copyTexSubImage3D(It,wt,Pt,he,mn+Sa,Ft,$t,Ut,Et):I.copyTexSubImage2D(It,wt,Pt,he,Ft,$t,Ut,Et);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else io?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(It,wt,Pt,he,mn,Ut,Et,Rt,Ie,qn,ke.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(It,wt,Pt,he,mn,Ut,Et,Rt,Ie,ke.data):I.texSubImage3D(It,wt,Pt,he,mn,Ut,Et,Rt,Ie,qn,ke):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,wt,Pt,he,Ut,Et,Ie,qn,ke.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,wt,Pt,he,ke.width,ke.height,Ie,ke.data):I.texSubImage2D(I.TEXTURE_2D,wt,Pt,he,Ut,Et,Ie,qn,ke);St.pixelStorei(I.UNPACK_ROW_LENGTH,si),St.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se),St.pixelStorei(I.UNPACK_SKIP_PIXELS,no),St.pixelStorei(I.UNPACK_SKIP_ROWS,Yn),St.pixelStorei(I.UNPACK_SKIP_IMAGES,rf),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&I.generateMipmap(It),St.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){z=0,P=0,$=null,St.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),n.unpackColorSpace=pe._getUnpackColorSpace()}};var Tt=hn(pi()),Sx={"assembly.webp":"https://cdn.21st.dev/assets/mirror/a4/a446924099bc62d0bdf3e31e2405ab8fbc42049fd0a9ee7de64269ab3353ab13.webp","lens.webp":"https://cdn.21st.dev/assets/mirror/24/24c47a3997beb4a1a343dc32f73700c30c6c114fe978611d4a531df17f0f92b7.webp","focus.jpg":"https://cdn.21st.dev/assets/mirror/07/075fe5060f9e0f06b2bdd7fd8e5480dcc94e80048c67e18412bdba7dce73377b.jpg"},R2=1800,N2=1192,S4="A hiker in a yellow rain jacket overlooks a deep blue lake between rocky mountains.",M4="Sergey Nikolaev / Unsplash",T4="https://unsplash.com/photos/a-person-in-a-yellow-jacket-standing-on-top-of-a-mountain-VKjxhBaKmpQ",D2=["M512.8 295.3","C526.1 295.3 532.8 312.1 536.7 333.9","C538.9 347.3 538.3 362.4 535 375","L535 380.9 536.1 385.9 533.9 385.9 531.1 401.8","L537.8 401.8 545 405.2 545.6 403.5","C553.9 404.4 559.4 413.6 563.9 423.7","L566.7 439.6 572.2 458.1 575.6 470.6 573.3 487.4 574.4 492.4","Q573.9 508.4 569.4 534.4","C573.9 559.6 572.2 583.9 568.9 602.3","L570.6 614.9 568.3 647.7 565 664.4 564.4 676.2 562.8 686.2","C562.2 707.2 555 734.9 552.8 750.8","L550.6 773.5 550 798.7 547.8 825.5 549.4 845.6","Q546.1 851.5 533.9 847.3","L532.2 856.5 535 858.2","Q541.1 870 536.1 880.9","L532.8 890.9 530.6 906.9","Q527.8 913.6 512.2 905.2","L510 901.8 513.3 885.9","Q501.7 861.6 513.9 848.2","L517.8 845.6 518.3 837.2","L510.6 835.6 512.2 825.5 514.4 820.5","Q513.3 802.9 516.1 784.4","L518.3 764.3 517.2 749.2 518.9 724 515.6 706.4 513.9 687.1 507.8 687.9","L503.3 716.4 496.7 763.4 494.4 807 492.2 845.6","L495 849 493.3 860.7 482.8 864.9 483.3 886.7 481.1 902.7","Q480 917.8 466.7 916.1","L462.8 911.9 460 896 454.4 880.9","Q451.1 865.8 458.3 855.7","L461.7 854 461.1 812.9 464.4 761.7 461.7 719.8","L462.8 686.2 461.1 667.8 461.7 656 463.3 651 465.6 632.6","Q463.9 614.9 459.4 602.3","L458.3 581.4 454.4 579.7 447.2 568","Q433.9 568.8 425.6 547.8","L422.8 521 422.8 505 426.7 493.3","Q433.9 459.7 442.8 448.8","L441.1 447.1 451.7 424.5 458.9 416.1 461.7 411.9 476.1 403.5 476.7 399.3 487.2 394.3","L486.1 380.9 486.7 372.5","Q482.8 341.4 487.8 320.5","Q498.9 295.3 512.8 295.3 Z","M463.3 495.8","L462.2 505 458.9 505.9 458.3 510.1 452.2 521 453.9 534.4 456.7 541.9 464.4 550.3 465.6 558.7","L469.4 542.8 470 524.3 463.3 519.3 465.6 496.6 Z"].join(" "),Vc=9,Hc=Math.PI*2/Vc,r0=.758,Qr=1.4,E4=1.54,xx=.813,Xc=Math.PI*2,L2="#f1e8d7",i0=4096,nf=174,Ui=[1.4,2,2.8,4,5.6,8,11,16],Gc=Ui.length-1,Oi=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),{lerp:Wn,smoothstep:to}=Qh,Mx=1.18,$s=2.36,a0=1.24,Tx=$s+a0,T2=[0,Mx,$s,Tx];function w4(e){let t=Math.min(Gc-1,Math.floor(e));return Ui[t]*Math.pow(Ui[t+1]/Ui[t],e-t)}function O2(e){let t=Oi(e/Mx,0,1);return[Wn(t,to(t,0,1),.36),to(e,Mx,$s)]}function E2(e,t){let n=e.map(([s,o])=>new Yt(s,o)),i=new Xo(n,t);i.rotateX(Math.PI/2);let a=e.map(([,,s])=>new ae(s)),r=new Float32Array(i.attributes.position.count*3);for(let s=0;s<r.length/3;++s)a[s%a.length].toArray(r,s*3);return i.setAttribute("color",new Di(r,3)),i}function A4(){let i=[[.898,.028,3685182],[.898,.036,3685182],[.89,.044,9541014],[.881,.044,3685182],[.858,.044,3685182],[.854,.039,1382169],[.849,.039,1382169],[.844,.044,9541014],[.839,.044,3685182],[.695,.044,3685182],[.69,.044,3685182],[.683,.038,1382169],[.671,.038,1382169],[.662,.048,9541014],[.655,.048,3685182],[.636,.031,1382169],[.635,.025,1382169]],a=[...i,...i.slice().reverse().map(([u,d,h])=>[u,-d,h]),i[0]],r=new Zr({vertexColors:!0,metalness:.82,roughness:.33}),s=new pn(E2(a,144),r);s.name="Diaphragm carrier";let o=E2([[.044,.043,1382169],[.042,.046,1382169],[.033,.046,1382169],[.03,.05,9541014],[.025,.055,14078925],[.012,.055,9541014],[.009,.053,3685182],[.006,.049,1382169],[0,.049,1382169]],24),l=new Oa(o,r,Vc*2);l.name="Leaf pivots";let c=new ye;for(let u=0;u<Vc;u++){let d=Hc*u,h=r0*Math.cos(d),f=r0*Math.sin(d);l.setMatrixAt(u,c.makeTranslation(h,f,0)),l.setMatrixAt(u+Vc,c.makeRotationX(Math.PI).setPosition(h,f,0))}return s.add(l),s}function C4(){let e=new va;e.name="Nine-blade iris",e.add(A4());let t=[[0,0,0,-1.2,1.35],[0,.002,.002,-.42,2.1],[0,.004,.0025,0,1.14],[.28,.003,.0025,0,1],[.68,.002,.0025,0,.92],[.88,.001,.0025,0,.8],[.97,0,.0025,0,.49],[1,0,.0025,0,.22],[1,.034,.0025,0,.18]],n=48,i=t.length*2-1,a=new vi;function r(v){let g=new Di(new Float32Array((n+1)*i*3),3);return g.setUsage(tx),a.setAttribute(v,g),g}let s=r("position"),o=r("normal"),l=r("color"),c=[];for(let v=0;v<n*i;++v){let g=v%i===i-1?v-i+1:v+1;c.push(v,g,v+i,g,g+i,v+i)}a.setIndex(c),a.boundingSphere=new lr(new Z,xx+.001);let u=new ae(4344143),d=new Oa(a,new Zr({vertexColors:!0,metalness:.57,roughness:.42}),Vc),h=new ye;for(let v=0;v<Vc;++v)d.setMatrixAt(v,h.makeRotationZ(Hc*v));d.name="Graphite leaves",e.add(d);let f=0;function _(v){let g=Qh.clamp(v,1.4,16);if(f===g)return;f=g;let p=.53*1.4/g,m=Qr-p;d.rotation.z=-Math.acos((E4**2-r0**2-m**2)/(2*r0*m));let b=Math.asin(m/Qr*Math.sin(Hc/2))-Hc/2,x=Math.acos((Qr**2+m**2-xx**2)/(2*Qr*m)),M=-m*(1-Math.cos(Hc)),S=-m*Math.sin(Hc);for(let y=0;y<=n;y++){let T=b+(x-b)*y/n,A=Math.cos(T),C=Math.sin(T),L=M*A+S*C,O=Math.max(0,Math.sqrt(L**2+Qr**2-M**2-S**2)-L-Qr),F=Math.min(1,O/.016),D=Math.max(0,m*A+Math.sqrt(xx**2-(m*C)**2)-Qr);for(let U=0;U<i;U++){let z=U<t.length?1:-1,[P,$,k,J,tt]=t[z===1?U:i-U],mt=Math.min(P*O+$*F,D),_t=(Qr+mt)*A-m,X=(Qr+mt)*C,rt=k*F*Math.min(1,1.95*Math.hypot(_t,X)),et=.017*X-.032*mt+z*rt,ot=tt*(1-.73*Qh.smoothstep(_t*_t+X*X,.295,.416)),G=y*i+U;s.setXYZ(G,_t,X,et);let lt=J+z*(.055-P*.042);o.setXYZ(G,A*lt,C*lt-.028*z,U===0?0:z),l.setXYZ(G,ot*u.r,ot*u.g,ot*u.b)}}a.normalizeNormals(),s.needsUpdate=o.needsUpdate=l.needsUpdate=!0}return _(1.4),{group:e,setStop:_}}function w2(e){let n=new Uint8Array(262144),i=64173,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296-.5);for(let s=0;s<256;s++){let o=e?a()*32:0;for(let l=0;l<256;l++){let c=e?a()*19:a()*48,u=Math.round(228+c+o),d=4*(s*256+l);n[d]=n[d+1]=n[d+2]=u,n[d+3]=255}}let r=new Ys(n,256,256);return r.wrapS=r.wrapT=Sc,r.repeat.set(9,1.4),r.generateMipmaps=!0,r.minFilter=Ua,r.magFilter=Xn,r.anisotropy=4,r.needsUpdate=!0,r}function U2(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t;let a=i.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.fillStyle=L2,a.shadowColor="rgba(2,3,4,.82)",a.shadowOffsetY=e>3e3?-2:-3,a.shadowBlur=e>3e3?1.2:2,n(a);let r=new Dh(i);return r.colorSpace=ni,r.anisotropy=8,new Zr({color:13946563,map:r,metalness:.035,roughness:.78,transparent:!0,alphaTest:.05,depthWrite:!1})}function R4(){let e=new Ih(.801,1.042,224),t=U2(2048,2048,n=>{n.translate(1024,1024);let i=(a,r,s,o,l)=>{n.save(),n.rotate(o),n.font="400 "+l+"px Arial";let c=Array.from(a).map(u=>(n.measureText(u).width+s)/-r);n.rotate(-c.reduce((u,d)=>u+d)*.5),Array.from(a).forEach((u,d)=>{n.rotate(c[d]*.5),n.fillText(u,0,r),n.rotate(c[d]*.5)}),n.restore()};i("APERTURE",-920,24,.145,88),i("50mm",916,8,.635,98),i("1:1.4",916,12,-.285,98)});return new pn(e,t)}function N4(e){let t=Ui.findIndex(a=>a>=e);if(t===0)return-2*nf*Xc/i0;if(t<0)return(Ui.length-3)*nf*Xc/i0;let n=Ui[t-1],i=Math.log(e/n)/Math.log(Ui[t]/n);return(t-3+i)*nf*Xc/i0}function bx(e,t,n,i){let a=i0,r=Math.round(n*a/(Xc*e)),s=U2(a,r,l=>{if(l.translate(a*.25,0),i==="index"){l.translate(1.5*nf-38,0),l.strokeStyle=L2,l.lineWidth=4,l.lineJoin="round",l.font="400 43px Arial";for(let c of[-1,1])for(let[u,d]of[[4,91],[8,193],[11,278],[16,373]]){let h=c*d;l.beginPath(),l.moveTo(h*.45,1),l.lineTo(h*.45,r*.27),l.lineTo(h,r*.52),l.lineTo(h,r*.62),l.stroke(),l.fillText(String(u),h,r*.8)}l.fillRect(-3,0,6,r*.78),l.beginPath(),l.moveTo(-13,r*.72),l.lineTo(13,r*.72),l.lineTo(0,r),l.fill()}else i==="focus"?[[-948,"m"],[-804,"0.4"],[-603,"0.5"],[-402,"0.7"],[-199,"1"],[-37,"1.5"],[105,"2"],[223,"3"],[383,"5"],[509,"8"],[648,"\u221E"]].forEach(([u,d])=>{l.font="400 "+Math.min(d==="\u221E"?91:60,r*.73)+"px Arial",l.fillText(d,u,r*.49)}):(l.font="400 "+Math.min(62,r*.42)+"px Arial",Ui.forEach((c,u)=>{let d=(3.5-u)*nf-38;l.fillRect(d-2,0,4,r*.31),l.fillText(String(c),d,r*.61)}))}),o=new Xo([new Yt(e,t),new Yt(e,t+n)],224);return o.rotateX(Math.PI/2),new pn(o,s)}function A2(e,t,n,i,a,r){let s=[],o=[],l=[],c=[],u=[],d=Math.min(a,(n-t)*.2),h=[0,.4,.82,1.22,Math.PI/2],f=[...h,...h.slice().reverse()],_=f.length,v=i*16;for(let m=0;m<=v;m++){let b=m*Xc/v,x=Math.sin(b),M=Math.cos(b),S=.5+.5*Math.cos(b*i),y=.15*S+.85*S**3.3,T=a*.5*i*Math.sin(b*i)*(.15+2.805*S**2.3);f.forEach((A,C)=>{let L=C>=h.length,O=Math.sin(A),F=Math.cos(A),D=L?n-d*(1-F):t+d*(1-F),U=e-a*y-d*(1-O),z=s.length/3;s.push(x*U,-M*U,D),u.push((x-M*T/U)*O,(-M-x*T/U)*O,L?F:-F),l.push(m/v,D);let P=(1-.34*y)*(.65+.35*O);c.push(P,P,P),C&&m&&o.push(z-_-1,z-1,z,z-_-1,z,z-_)})}let g=new vi;g.setAttribute("position",new De(s,3)),g.setAttribute("normal",new De(u,3)),g.setAttribute("uv",new De(l,2)),g.setAttribute("color",new De(c,3)),g.setIndex(o),g.normalizeNormals();let p=r.clone();return p.vertexColors=!0,new pn(g,p)}function D4(e){let i=new Uint16Array(524288),a=[[-.5,.97,.69,.25,4.1],[1.25,.5,.2,.77,2.25],[-1.42,.14,.26,.9,3],[2.35,.55,.37,.77,3.1],[-2.43,.52,.58,.045,10],[.44,-.96,.76,.13,.82],[-.23,.22,.3,.55,.72],[2.82,-.4,.23,.3,.52]];for(let o=0;o<256;o++)for(let l=0;l<512;l++){let c=(l/512-.5)*Xc,u=(o/256-.5)*Math.PI,d=[.043,.046,.05];a.forEach(([f,_,v,g,p],m)=>{let b=Math.max(Math.abs(c-f)/v,Math.abs(u-_)/g),x=p/(1+Math.pow(b,18));d[0]+=x*(m===3?.88:1),d[1]+=x,d[2]+=x*(m===3?1.16:1.025)});let h=4*(o*512+l);for(let f=0;f<3;f++)i[h+f]=Rc.toHalfFloat(d[f]);i[h+3]=Rc.toHalfFloat(1)}let r=new Ys(i,512,256,ea,ta);r.mapping=Ic,r.needsUpdate=!0,e.environment=r;let s=(o,l,c,u,d)=>{let h=new kh(o,l);h.position.set(c,u,d),e.add(h)};return s(16774632,1.7,-3,5,2.2),s(15656688,.53,1,3,-4),s(14147839,.18,-1,-1,1),s(16118783,.36,-1,2,1.2),r}function L4(e,t,n=!1){return new ya({uniforms:{radius:{value:e},bend:{value:t},hero:{value:n?1:0},light:{value:0},apart:{value:0},lab:{value:0},fNumber:{value:2.8}},transparent:!0,depthWrite:!1,side:cr,vertexShader:`
      varying vec3 point,incident,normalWorld,worldView;
      void main(){
        point=position;
        vec4 wp=modelMatrix*vec4(position,1.);
        worldView=cameraPosition-wp.xyz;
        incident=worldView*mat3(modelMatrix);
        normalWorld=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:`
      varying vec3 point,incident,normalWorld,worldView;
      uniform float radius,bend,hero,light,apart,lab,fNumber;
      float g(float d,float w){return exp(-d*d/(w*w));}
      float arc(vec2 p, float radius, float decay, float edge) {
        float d=radius-length(p);
        return smoothstep(-edge,edge,d)*exp(-max(d,0.)/decay);
      }
      vec3 diaphragm(vec2 p, float opening){
        float r=length(p);
        float angle=atan(p.y,p.x)+.27+.43*opening;
        const float stepAngle=.6981317;
        float sector=mod(angle+.5*stepAngle,stepAngle)-.5*stepAngle;
        float pupil=1.-smoothstep(-.004,.004,r*cos(sector)-opening);
        float h=1.69-opening;
        float cs=(1.69*1.69-h*h-r*r)/(2.*h*max(.001,r));
        float offset=max(.5*stepAngle,acos(clamp(cs,-1.,1.)));
        float t=fract((angle-offset)/stepAngle);
        float edge=min(t,1.-t)*stepAngle*r;
        float leaf=.79+.2*t-.56*g(edge,.005)-.17*g(edge,.033);
        float vignette=1.-smoothstep(.40,.74,r);
        vec3 steel=vec3(.026,.026,.0263)*leaf*(1.04-.46*p.y+.1*p.x);
        steel+=vec3(.002,.0019,.002)*g(edge-.007,.004)*step(.6,t);
        return mix(mix(vec3(.0046,.0049,.005),steel,vignette),vec3(.0063,.0067,.0068),pupil);
      }
      vec3 frontCoat(vec2 p, vec3 V, vec3 R){
        vec2 tilt=V.xy-vec2(.654,.141);
        vec2 pupil=(p-V.xy*vec2(.702,.27))*vec2(1.+.33*V.x*V.x,1.+.32*V.y*V.y);
        vec3 c=diaphragm(pupil,.326*pow(1.4/fNumber,.9));
        vec2 q=p+.48*tilt;
        vec2 back=p-.55*tilt;
        float rad=length(p);
        float top=smoothstep(-.018,.02,q.y-.265+.204*q.x+.42*q.x*q.x+.05*R.y);
        vec2 card=q-vec2(.26,-.064);
        float key=arc(card,.966,.149,.008)*top;
        float mask=g(q.x+.402,.41)*g(q.y-.614,.49);
        vec3 tint=mix(vec3(.42,.64,.72),vec3(.65,.48,.88),smoothstep(.43,.91,q.y));
        c+=tint*key*mask;
        c+=vec3(.123,.128,.167)*top*g(q.x+.43,.19)*g(q.y-.63,.327);
        c+=vec3(.146,.052,.094)*top*arc(back-vec2(.275,-.094),.89,.06,.004)*g(back.x+.22,.293);
        c+=vec3(.14,.165,.22)*top*arc(q-vec2(.34,-.06),.902,.063,.004)*g(q.x+.42,.226);
        c+=vec3(.048,.245,.105)*arc(q-vec2(.084,.003),.957,.095,.012)*g(q.y-.41,.31)*smoothstep(.26,.82,-q.x);
        c+=vec3(.005,.081,.066)*g(length(q-vec2(.08,0.))-.936,.013)*g(q.y-.31,.31)*smoothstep(.26,.82,-q.x);
        c+=vec3(.043,.013,.097)*arc(back-vec2(.37,.013),.673,.09,.006)*g(back.x-.021,.26)*g(back.y-.58,.217);
        c+=vec3(.035,.03,.096)*arc(back-vec2(.42,.03),.666,.062,.009)*g(back.x-.026,.258)*g(back.y-.691,.166);
        c+=vec3(.025,.009,.12)*arc(back-vec2(.362,.018),.623,.049,.008)*g(back.x+.033,.19)*g(back.y-.48,.2);
        c+=vec3(.007,.037,.047)*arc(back-vec2(.403,.0),.52,.027,.011)*g(back.x-.241,.167);
        vec2 v=p-.265*tilt;
        float lower=1.-smoothstep(-.52,-.14,v.y);
        float left=g(v.x+.25,.42);
        float right=g(v.x-.51,.355);
        c+=arc(v-vec2(.306,.163),.811,.13,.006)*vec3(.052,.064,.073)*lower*right;
        c+=arc(back-vec2(.068,.036),.828,.075,.006)*vec3(.089,.034,.097)*lower*right;
        c+=arc(back-vec2(.042,.05),.86,.049,.007)*vec3(.026,.061,.081)*lower*(.58*left+right);
        c+=arc(q-vec2(.061,.02),.914,.103,.007)*vec3(.043,.112,.04)*lower*g(q.x-.07,.225);
        vec2 bounce=v+.19*tilt;
        float crescent=arc(bounce-vec2(-.32,.041),.874,.141,.01);
        c+=crescent*vec3(.088,.084,.078)*g(bounce.y+.474,.265);
        c+=vec3(.032,.026,.045)*arc(bounce-vec2(-.33,.004),.846,.121,.009)*g(bounce.y+.57,.211);
        c+=vec3(.053,.086,.075)*arc(v-vec2(-.21,-.126),.711,.18,.009)*lower*g(v.x-.14,.294);
        c+=vec3(.011,.051,.033)*arc(back-vec2(-.071,.092),.983,.022,.003)*g(back.y+.447,.41);
        c+=arc(back-vec2(.496,.194),.812,.044,.006)*vec3(.105,.119,.072)*lower*g(v.x-.692,.121);
        c+=arc(v-vec2(.164,.084),.916,.029,.007)*vec3(.058,.079,.071)*lower*right;
        c+=arc(q-vec2(.02,-.246),.499,.063,.007)*vec3(.048,.079,.074)*lower*left;
        c+=arc(back-vec2(.046,-.126),.61,.049,.01)*vec3(.043,.025,.013)*lower*g(v.x+.126,.235);
        c+=arc(v-vec2(.342,.087),.652,.053,.01)*vec3(.026,.049,.037)*lower*g(v.x-.655,.189);
        c+=arc(q-vec2(.027,.04),.97,.026,.011)*vec3(.012,.035,.027)*lower;
        c+=vec3(.021,.023,.008)*g(v.x+.47,.148)*g(v.y+.08,.34);
        c+=vec3(.008,.058,.041)*g(length((back-vec2(-.128,-.17))*vec2(.73,1.)),.023);
        c+=vec3(.005,.018,.013)*g(length(back-vec2(-.194,.026)),.03);
        c+=vec3(.016,.026,.03)*g(R.x+.56,.13)*g(R.y-.36,.41);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        return c*(1.-.75*smoothstep(.92,1.,rad))*(1.+.14*(grain-.5));
      }
      void main(){
        vec2 p=point.xy/radius;
        vec3 V=normalize(incident), N=normalize(normalWorld);
        vec3 view=normalize(worldView);
        vec3 R=reflect(-view,N);
        float facing=clamp(dot(N,view),0.,1.);
        float fresnel=.034+.966*pow(1.-facing,5.);
        float r=length(p);
        float face=hero*(1.-smoothstep(.015,.44,apart))*smoothstep(.02,.44,V.z);
        float rim=smoothstep(.976,1.,r);
        float side=1.-abs(V.z);
        vec3 film=.52+.48*cos(vec3(4.4,2.25,0.)+facing*6.4+bend*.73);
        vec3 c=vec3(.003,.008,.011)+film*(.008+.038*fresnel);
        c+=vec3(.026,.032,.05)*arc(p+.14*V.xy,.95,.18,.022);
        c+=vec3(.062,.098,.09)*arc(p-.49*V.xy,.88,.25,.012)*smoothstep(.23,.67,p.y);
        c+=vec3(.19,.226,.241)*g(R.x-.55,.27)*g(R.y-.62,.092);
        c+=vec3(.116,.151,.159)*g(R.z+.72,.076)*g(R.y-.03,.56);
        c+=vec3(.097,.153,.177)*g(r-.989,.007);
        c+=vec3(.06,.075,.09)*fresnel;
        if(face>0.)c=mix(c,frontCoat(p,V,R),face);
        c+=light*vec3(.36,.132,.033)*(.21+rim);
        float brightness=max(max(c.r,c.g),c.b);
        float opacity=min(.998,.185+face*.807+.32*side*side+.43*rim+brightness*2.1+.15*fresnel);
        gl_FragColor=vec4(c,opacity*(1.-lab*.7));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var ai=[{name:"Filter ring",info:"A threaded lip holds a 72 mm filter in front of the glass.",z:1.29,travel:3.68},{name:"Front element",info:"A curved, coated surface gathers light and limits reflections.",z:1.05,travel:2.76},{name:"Focus barrel",info:"The ridged grip gives you fine control over the focus distance.",z:.48,travel:1.739},{name:"Correction group",info:"Two different glass elements bring colors closer to the same focal plane.",z:.16,travel:.164},{name:"Nine-blade iris",info:"Overlapping blades control how much light enters and how much stays in focus.",z:-.127,travel:-.643},{name:"Rear element",info:"This final curve bends light toward the image sensor.",z:-.36,travel:-1.46},{name:"Aperture ring",info:"Turning this calibrated ring sets the size of the iris opening.",z:-.79,travel:-2.63},{name:"Bayonet mount",info:"Three machined tabs lock the lens to the camera. Gold contacts carry lens data.",z:-1.26,travel:-3.74}];function O4(){let e=new va,t=ai.map(({name:G},lt)=>{let pt=new va;return pt.name=G,pt.userData.index=lt,e.add(pt),pt}),[n,i,a,r,s,o,l,c]=t,u=(G,lt=.7,pt=.31)=>new Zr({color:G,metalness:lt,roughness:pt}),d=u(2170656,.73,.7),h=u(5986392,.85,.26),f=u(1513241,.54,.56),_=u(789774,.12,.66),v=u(3420982,.048,.93),g=u(2631465,.79,.467),p=w2(!0);d.map=d.roughnessMap=g.map=g.roughnessMap=p,v.map=v.roughnessMap=w2(!1),d.envMapIntensity=.135,h.envMapIntensity=.75,v.envMapIntensity=.29,g.envMapIntensity=.43,f.envMapIntensity=.46;let m=u(11709870,.94,.258),b=u(13866293,.81,.24),x=u(16280338,.52,.36);x.emissive.setHex(4724480);function M(G,lt,pt,ht=Math.PI*2,At=0,Nt=112){let vt=Math.max(8,Math.round(Nt*ht/(Math.PI*2))),Bt=new Xo(pt.map(([Ht,Ot])=>new Yt(Ht,Ot)),vt,At,ht);if(Bt.rotateX(Math.PI/2),lt===d||lt===v||lt===g){let Ht=Bt.attributes.uv;for(let Ot=0;Ot<Ht.count;Ot++){let[Kt,te]=pt[Ot%pt.length];Ht.setY(Ot,te+Kt)}}let Zt=new pn(Bt,lt);return G.add(Zt),Zt}function S(G,lt,pt,ht,At,Nt,vt=.007){return vt=Math.min((Nt-At)*.32,(pt-ht)*.4,vt),M(G,lt,[[pt,At+vt],[pt,At+vt*1.6],[pt,Nt-vt*1.6],[pt,Nt-vt],[pt-vt,Nt],[pt-vt*1.5,Nt],[ht+vt*1.5,Nt],[ht+vt,Nt],[ht,Nt-vt],[ht,Nt-vt*1.5],[ht,At+vt*1.5],[ht,At+vt],[ht+vt,At],[ht+vt*1.5,At],[pt-vt*1.5,At],[pt-vt,At],[pt,At+vt]])}function y(G,lt,pt,ht,At,Nt=0){let vt=[];for(let Bt=0;Bt<At;Bt++){let Zt=pt+Bt*ht,Ht=lt+Nt*Bt;vt.push([Ht,Zt],[Ht-.009,Zt+ht*.32],[Ht-.009,Zt+ht*.65],[Ht,Zt+ht])}M(G,f,vt.reverse(),Math.PI*2,0,72)}function T(G,lt,pt,ht,At){let Nt=new Dc(At,At,At*.22,24);Nt.rotateX(Math.PI/2);let vt=new Yr(At*1.36,At*.25,At*.05),Bt=new Oa(Nt,h,ht),Zt=new Oa(vt,_,ht),Ht=new ye;for(let Ot=0;Ot<ht;Ot++){let Kt=(Ot+.5)*Math.PI*2/ht,te=lt*Math.cos(Kt),Dt=lt*Math.sin(Kt);Bt.setMatrixAt(Ot,Ht.makeRotationZ(Kt*2.25).setPosition(te,Dt,pt)),Zt.setMatrixAt(Ot,Ht.setPosition(te,Dt,pt+.118*At))}G.add(Bt,Zt)}let A=[];function C(G,lt,pt,ht,At,Nt=!1){let vt=L4(lt,At,Nt),Bt=[],Zt=Nt?20:14;for(let Ot=0;Ot<=Zt;Ot++){let Kt=Ot/Zt;Bt.push([lt*Kt,pt-.024-ht*.33*(1-Kt*Kt)])}Bt.push([lt+.004,pt-.02],[lt+.004,pt-.004]);for(let Ot=Zt;Ot>=0;Ot--){let Kt=Ot/Zt;Bt.push([lt*Kt,pt+ht*(1-Kt*Kt)*(1+.09*Kt*Kt)])}let Ht=M(G,vt,Bt);Ht.geometry.translate(0,0,-pt),Ht.position.z=pt,A.push(vt),S(G,u(5400948,.86,.125),lt+.006,lt-.006,pt-.026,pt+.002,.002)}S(n,d,1.071,.801,.954,1.17,.012),S(n,d,1.075,1.034,.956,1.223,.006),S(n,f,1.076,1.044,1.211,1.237,.006),S(n,h,1.068,1.039,1.23,1.244,.006),y(n,1.038,1.17,.015,4),S(n,g,1.041,.8,1.164,1.18,.004),S(n,h,1.016,1.01,1.178,1.186,.002),S(n,h,.829,.818,1.178,1.185,.003),S(n,d,.817,.794,1.17,1.189,.004);let L=R4();L.position.z=1.181,n.add(L),y(n,.765,.971,.021,10,.003),S(n,f,.818,.785,1.153,1.166,.003),C(i,.776,.872,.153,.89,!0),S(i,d,.841,.765,.82,.895),S(i,h,.828,.759,.894,.908),y(i,.766,.909,.01,6),S(i,f,.8,.706,.744,.822),C(i,.707,.736,.081,1.51);let O=.17;for(let G of[n,i])for(let lt of G.children)lt.position.z+=O;S(a,d,1.075,.86,1.001,1.123,.01),S(a,_,1.066,.86,.96,1.001),S(a,v,1.059,.863,.075,.994,.008),a.add(A2(1.092,.073,.996,60,.024,v)),S(a,d,1.072,.867,.024,.078),S(a,x,1.077,1.018,.03,.051,.003),S(a,d,1.068,.941,-.217,.027),a.add(bx(1.069,-.214,.235,"focus")),S(a,_,1.058,.941,-.239,-.214),y(a,.855,.081,.035,22),T(a,.929,1.122,6,.026),S(r,d,.843,.675,.063,.431),S(r,h,.855,.704,.304,.37),S(r,f,.813,.663,.43,.45),T(r,.745,.451,5,.022),C(r,.669,.433,.13,1.36),y(r,.669,.101,.021,13),C(r,.656,.048,.08,1.85);let F=C4();F.group.position.z=ai[4].z,s.add(F.group);let D=new pn(new Uh(.626,96),new Nc({color:658190,transparent:!0}));D.position.z=-.188,s.add(D),S(s,h,.921,.882,-.198,-.058),S(s,d,.937,.88,-.161,-.087),S(s,b,.922,.893,-.067,-.058,.002),C(o,.64,-.356,.141,1.12),S(o,h,.693,.634,-.41,-.337),S(o,d,.744,.632,-.476,-.372),S(o,f,.709,.58,-.517,-.472),S(l,d,1.063,.894,-.525,-.232),l.add(bx(1.065,-.519,.282,"index")),S(l,_,1.047,.875,-.554,-.523),S(l,d,1.073,.854,-.837,-.543,.012);let U=bx(1.075,-.821,.269,"aperture");l.add(U),S(l,f,1.049,.82,-.899,-.834);let z=A2(1.067,-.894,-.84,117,.016,f);l.add(z),S(l,d,1.04,.595,-1.124,-.89,.022),y(l,.817,-1.051,.029,17),T(l,.977,-.231,6,.031),S(c,f,1.01,.578,-1.017,-.952),S(c,m,.998,.545,-1.165,-1.01,.019);let P=new Dc(.033,.035,.012,24),$=new Yr(.045,.003,.007),k=new Oa(P,h,5),J=new Oa($,_,5),tt=new ye;for(let G=0;G<5;G++){let lt=G*2*Math.PI/5+.71,pt=new Z(Math.cos(lt),Math.sin(lt),0);tt.makeRotationZ(lt-Math.PI/2).multiply(new ye().makeRotationY(G*.47+.24)),k.setMatrixAt(G,tt.setPosition(pt.x*.998,pt.y*.998,-1.075)),J.setMatrixAt(G,tt.setPosition(pt.x*1.004,pt.y*1.004,-1.075))}c.add(k,J),S(c,h,.996,.979,-1.143,-1.133,.003),S(c,h,1.005,.927,-1.179,-1.173,.002),S(c,h,1.009,.911,-1.041,-1.03,.003),S(c,d,.803,.5,-1.22,-1.086),S(c,f,.651,.489,-1.23,-1.15),S(c,m,.83,.652,-1.26,-1.195);for(let G=0;G<3;G++)M(c,m,[[.82,-1.253],[.9,-1.253],[.91,-1.24],[.91,-1.18],[.82,-1.18]],1.33,G*2.095);T(c,.886,-1.01,6,.024);for(let G=0;G<10;G++)M(c,b,[[.538,-1.22],[.543,-1.238],[.642,-1.238],[.645,-1.22]],.07,G*.103+2.53);C(c,.483,-1.197,.067,1.07);for(let G of c.children)G.position.z-=O;let mt={value:1};function _t(G){let lt=G.clone();return lt.onBeforeCompile=pt=>{pt.uniforms.floorShade=mt,pt.uniforms.machining={value:G===g?1:G===h?.77:G===f?.22:0},pt.vertexShader=`varying vec3 localPoint, tangentView;
`+pt.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          localPoint=position;
          tangentView=normalMatrix*vec3(position.y,-position.x,0.);`),pt.fragmentShader=`varying vec3 localPoint, tangentView; uniform float floorShade,machining;
`+pt.fragmentShader.replace("#include <opaque_fragment>",`
          float h=-vViewPosition.y;
          float contact=smoothstep(-1.23,.47,h);
          float lift=1.-.91*smoothstep(.63,1.16,h);
          float shade=(.28+.72*contact)*lift;
          vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
          float face=smoothstep(.53,.81,nWorld.z);
          float ivory=smoothstep(.12,.44,diffuseColor.r);
          float liftFace=face*.51+ivory*.49;
          shade=mix(shade,1.,clamp(liftFace,0.,1.));
          float textureGrain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          outgoingLight *= mix(1.,shade,floorShade)*(1.+.285*(textureGrain-.5));
          if(machining>0.) {
            float r=length(localPoint.xy);
            vec3 axis=normalize(tangentView+vec3(0.,.0001,0.));
            float sine=dot(axis,normalize(vec3(-.084,-.75,.65)));
            float stripe=sin(r*704.)*.33+sin(r*1292.)*.35+sin(r*425.)*.32;
            float broad=exp(-sine*sine*6.5);
            float fine=exp(-sine*sine*19.);
            float brushed=.18+.44*broad+.42*fine;
            float bevel=1.-smoothstep(.8,.99,machining);
            float catchLight=.022*brushed+.54*fine*bevel;
            float amount=machining*abs(normal.z)*(.65+.35*floorShade);
            float grooves=1.+.44*stripe+.36*(textureGrain-.5);
            outgoingLight+=amount*grooves*vec3(1.,.95,.9)*catchLight;
          }
          #include <opaque_fragment>`)},lt}let X=t.map(G=>{let lt=new Map;return G.traverse(pt=>{if(!(pt instanceof pn))return;let ht=pt.material;ht instanceof Zr&&(lt.has(ht)||lt.set(ht,_t(ht)),pt.material=lt.get(ht))}),Array.from(lt.values()).map(pt=>({mat:pt,base:pt.emissive.clone()}))}),rt=new ae(16733451),et=0;function ot(G,lt,pt,ht){Math.abs(et-pt)>1e-4&&(et=pt,F.setStop(pt),U.rotation.z=N4(pt),z.rotation.z=U.rotation.z);let At=to(G,0,.45),Nt=to(G,.46,1);mt.value=1-to(G,0,.52),D.material.opacity=lt,D.visible=lt>.005,t.forEach((vt,Bt)=>{let Zt=Bt<4,Ht=(Zt?1.29:-1.42)*At;vt.position.z=Wn(Ht,ai[Bt].travel,Nt);let Ot=Zt?0:.16*At*(1-Nt);vt.rotation.z=Ot+(Bt===0?-.52:Bt===7?.56:0)*Nt+(Bt===4?-1.12:0)*lt,vt.visible=lt<.97||Bt===4,X[Bt].forEach(({mat:Kt,base:te})=>Kt.emissive.copy(rt).multiplyScalar(.083*ht[Bt]).add(te))}),A.forEach((vt,Bt)=>{vt.uniforms.fNumber.value=pt,vt.uniforms.apart.value=Nt,vt.uniforms.lab.value=lt,vt.uniforms.light.value=ht[[1,1,3,3,5,7][Bt]]})}return{group:e,units:t,pose:ot}}function U4(e){let t=new $m({antialias:!0,alpha:!0,canvas:e,powerPreference:"high-performance"});t.toneMapping=Vh,t.toneMappingExposure=1.02,t.outputColorSpace=ni;let n=new Eh,i=D4(n),a=new mi(23,1,.1,400),r=O4(),s=e.parentElement?.querySelector(".apl-shadow"),o=e.parentElement?.querySelector(".apl-rear-shadow"),l=new va,c=new Z,u=new _a;l.add(r.group),n.add(l);let d=new Hh,h=new Yt,f=0,_=0,v=0,g=-1,p=-1,m=0,b=0,x=0,M=ai.map(()=>0),S=new Z,y=new Z;function T(D,U){let z=0,P=-1/0;for(let $=0;$<48;$++){let k=$*Math.PI/24;y.set(U*Math.cos(k),U*Math.sin(k),D),y.applyMatrix4(r.group.matrixWorld).project(a),-y.y>P&&(z=y.x,P=-y.y)}return[(1+z)*f*.5,(1+P)*_*.5]}function A(D,U,z,P,$){let k=T(U,1.075),J=T(z,1.04),tt=J[0]-k[0],mt=J[1]-k[1],_t=Oi(tt*mt/(tt*tt+.34*P*P),-.24,.24),X=(k[0]+J[0])*.5,rt=Math.max(k[1]+tt*_t*.5,J[1]-tt*_t*.5)+($-.034)*P,et=(.79*P+.48*Math.abs(tt))/300;D.style.transform=`translate3d(${X}px,${rt}px,0) skewY(${Math.atan(_t)}rad) scale(${et}) translate(-50%,-50%)`}function C(D,U,z,P,$,k,J,tt){let mt=Math.min(Math.max(1.4,window.devicePixelRatio||1),2,Math.sqrt(18e5/(D*U))),[_t,X]=O2(z);if(f!==D||_!==U||mt!==v)t.setDrawingBufferSize(D,U,mt),f=D,_=U,v=mt;else if(_t===g&&X===p&&P===m&&$===b&&k===x&&J.every((Ot,Kt)=>Ot===M[Kt]))return;g=_t,p=X,m=P,b=$,x=k,J.forEach((Ot,Kt)=>{M[Kt]=Ot});let rt=X,et=to(X,.27,1),ot=D/U,G=Wn(Wn(-.682,-1.205,_t)+P*(1-rt),-.08,et),lt=Wn(Wn(.175,.16,_t)+$*(1-rt),.047,et);l.rotation.z=Wn(tt?1.04*_t:0,0,et),r.group.rotation.set(lt,G,0,"YXZ"),r.pose(_t,X,k,J),c.set(-.93,-.16,.35).applyQuaternion(u.copy(r.group.quaternion).invert()),r.units.forEach((Ot,Kt)=>{let te=Math.sign(4-Kt)*10*rt;Ot.position.x=c.x*te,Ot.position.y=c.y*te,Ot.position.z+=c.z*te,Ot.visible=Kt===4||rt<1}),r.group.position.set(0,0,-(ai[4].z+r.units[4].position.z)*rt).applyQuaternion(r.group.quaternion);let pt=tt&&U<=620,ht=tt?Math.max(pt?22.8:U<760?19.2:18.4,5.8/ot):Math.max(5.8,11.77/ot),At=tt?Math.max(6.62,3.93/ot):Math.max(3.78,6.19/ot),Nt=tt?Math.max(pt?12.6:8.65,3.7/ot):Math.max(4.9,6.12/ot),vt=Wn(Wn(At,ht,_t),Nt,rt),Bt=1-(1-_t)**2.4,Zt=tt?Wn(.511,pt?.34:.5,rt):Wn(Wn(.681,.507,Bt),.267,rt),Ht=tt?Wn(Wn(.555,pt?.44:.46,_t),pt?.27:.265,rt):Wn(Wn(.5,.48,_t),U<379?.42:.45,rt);if(a.fov=12.6-2.6*_t*(1-rt),a.position.z=vt/(2*Math.tan(a.fov*Math.PI/360)),a.setViewOffset(D,U,(.5-Zt)*D,(.5-Ht)*U,D,U),t.render(n,a),s&&o){let Ot=to(_t,0,.31),Kt=1-to(_t,0,.77);if(s.style.opacity=String(Kt*.28),o.style.opacity=String(Kt*Ot*.28),Kt>0){let te=r.units[2].position.z,Dt=r.units[6].position.z;A(s,1.39+te,Wn(-1.12,-.21+te,Ot),U/vt,.14*Ot),Ot>0&&A(o,-.26+Dt,-1.12+Dt,U/vt,.21*Ot)}}}function L(D,U){h.set(D*2/f-1,1-U*2/_),d.setFromCamera(h,a);let z=d.intersectObjects(r.units,!0);for(let{object:k}of z){let J=k;for(;J&&J.userData.index===void 0;)J=J.parent;if(J?.visible)return J.userData.index}let P=-1,$=Math.max(23,Math.min(f,_)*.091);return r.units.forEach((k,J)=>{if(!k.visible)return;let[tt,mt]=O(J),_t=Math.hypot(tt-D,mt-U);_t<$&&(P=J,$=_t)}),P}function O(D){let U=r.units[D];return S.set(0,0,ai[D].z),U.localToWorld(S),S.project(a),[(S.x+1)*f*.5,(1-S.y)*_*.5]}function F(){let D=new Set,U=new Set,z=new Set;n.traverse(P=>{if(!(P instanceof pn))return;D.add(P.geometry);let $=Array.isArray(P.material)?P.material:[P.material];for(let k of $)U.add(k),"map"in k&&k.map instanceof On&&z.add(k.map),"roughnessMap"in k&&k.roughnessMap instanceof On&&z.add(k.roughnessMap);P instanceof Oa&&P.dispose()}),D.forEach(P=>P.dispose()),z.forEach(P=>P.dispose()),U.forEach(P=>P.dispose()),i.dispose(),t.dispose()}return{render:C,hit:L,center:O,dispose:F}}var n0=[.07,.16,.32,.56,.96,1.596875];function C2({source:e,foreground:t=!1}){let n=(0,$e.useRef)(null);return(0,$e.useEffect)(()=>{let i=n.current,a=i.parentElement.querySelector("img"),r=t?null:new Path2D("M0 0h1000v1000H0Z "+D2),s=document.createElement("canvas"),o=0,l=!1,c=n0.length-1;function u(){if(l)return;let d=i.children[c],h=n0[c]/100*(t?.89:1),f=d.width=s.width=Math.min(1152,Math.ceil(2/h)),_=d.height=s.height=Math.round(f*N2/R2),v=s.getContext("2d",{willReadFrequently:!0}),g=d.getContext("2d",{willReadFrequently:!0});!v||!g||(r&&(v.scale(f/1e3,_/1e3),v.clip(r,"evenodd"),v.resetTransform()),v.imageSmoothingQuality="high",v.drawImage(a,0,0,f,_),g.fillStyle="#252527",g.fillRect(0,0,f,_),"filter"in g?g.filter="blur("+f*h+"px)":d.style.filter="blur("+h*100+"cqw)",g.drawImage(s,0,0),--c>=0?o=requestAnimationFrame(u):s.width=0)}return a.decode().then(()=>{l||(o=requestAnimationFrame(u))}).catch(()=>{}),()=>{l=!0,cancelAnimationFrame(o)}},[e,t]),(0,Tt.jsx)("div",{ref:n,className:t?"apl-defocus":"apl-background","aria-hidden":"true",children:n0.map((i,a)=>{let r=n0[a-1]??0;return(0,Tt.jsx)("canvas",{style:{opacity:`clamp(0, (var(--blur, 1.596875) - ${r}) / ${i-r}, 1)`}},i)})})}function P4({value:e,far:t,onFocusChange:n,frameRef:i}){let a="apl-hiker-"+(0,$e.useId)().replace(/[^a-z0-9]/gi,""),[r,s]=(0,$e.useState)(!1),[o,l]=(0,$e.useState)(0),c=Sx["focus.jpg"]+(o?"?reload="+o:""),u=t?"Lake":"Hiker";return(0,Tt.jsxs)("figure",{className:"apl-photo",children:[(0,Tt.jsx)("div",{ref:i,className:"apl-frame","data-far":t,style:{aspectRatio:`${R2}/${N2}`},children:r?(0,Tt.jsx)("button",{className:"apl-retry",type:"button",onClick:()=>{l(o+1),s(!1)},children:"Reload photo"}):(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsx)("svg",{width:"0",height:"0","aria-hidden":"true",style:{position:"absolute"},children:(0,Tt.jsx)("defs",{children:(0,Tt.jsx)("clipPath",{id:a,clipPathUnits:"objectBoundingBox",children:(0,Tt.jsx)("path",{transform:"scale(.001)",d:D2})})})}),(0,Tt.jsx)("img",{src:c,alt:S4,crossOrigin:"anonymous",onError:()=>s(!0)}),(0,Tt.jsx)(C2,{source:c}),(0,Tt.jsx)("img",{src:c,alt:"",crossOrigin:"anonymous",className:"apl-ground"}),(0,Tt.jsx)("img",{src:c,alt:"",crossOrigin:"anonymous",style:{clipPath:`url(#${a})`}}),(0,Tt.jsxs)("div",{className:"apl-distant",children:[(0,Tt.jsx)("img",{src:c,alt:"",crossOrigin:"anonymous"}),(0,Tt.jsx)(C2,{source:c,foreground:!0})]}),(0,Tt.jsxs)("button",{className:"apl-refocus",type:"button","aria-label":t?"Focus on the hiker":"Focus on the lake",onClick:()=>n(!t),children:[(0,Tt.jsxs)("span",{className:"apl-sight","aria-hidden":"true",children:[(0,Tt.jsx)("i",{}),(0,Tt.jsx)("i",{}),(0,Tt.jsx)("i",{}),(0,Tt.jsx)("i",{})]}),(0,Tt.jsxs)("span",{className:"apl-focus-caption",children:[(0,Tt.jsx)("span",{}),"Focus on ",t?"hiker":"lake"]})]})]})}),(0,Tt.jsxs)("figcaption",{className:"apl-figcaption",children:[(0,Tt.jsxs)("span",{children:["f/",Ui[e]," \xB7 ",u]}),(0,Tt.jsxs)("a",{href:T4,target:"_blank",rel:"noreferrer",children:[M4," \u2197"]})]})]})}var I4=["Overview","Inside the lens","Depth of field"];function P2(){let e=(0,$e.useRef)(null),t=(0,$e.useRef)(null),n=(0,$e.useRef)(null),i=(0,$e.useRef)(null),a=(0,$e.useRef)(null),r=(0,$e.useRef)(null),s=(0,$e.useRef)(null),o=(0,$e.useRef)(null),l=(0,$e.useRef)(null),[c,u]=(0,$e.useState)(0),[d,h]=(0,$e.useState)(-1),[f,_]=(0,$e.useState)(2),[v,g]=(0,$e.useState)(!1),[p,m]=(0,$e.useState)(!1);(0,$e.useEffect)(()=>{let M=e.current,S=t.current,y=n.current;if(!M||!S||!y)return;let T=new AbortController,{signal:A}=T,C=window.matchMedia("(prefers-reduced-motion: reduce)"),L;try{y.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"})&&(L=U4(y))}catch{L=void 0}L||m(!0);let O=!1,F=!0,D=0,U=0,z=0,P=0,$=!1,k=0,J=0,tt=0,mt=0,_t=-1,X=-1,rt=2,et=-1,ot=!1,G=null,lt,pt=ai.map(()=>0);y.addEventListener("webglcontextlost",Dt=>{Dt.preventDefault(),Qe.ticker.remove(Bt),O=!1,G=null,lt=void 0,L?.dispose(),L=void 0,m(!0)},{signal:A});function ht(){O||(O=!0,Qe.ticker.add(Bt))}function At(Dt){Dt!==_t&&(_t=Dt,h(Dt),ht())}function Nt(){let Dt=M.getBoundingClientRect(),jt=Math.max(1,Dt.height-S.clientHeight),Pe=-Dt.top,I=Oi(Pe/jt,0,1)*Tx;if(I!==U){if(!G){let Ae=Math.exp(-Math.abs(I-U)*8);tt*=Ae,mt*=Ae}ot&&(At(-1),ot=!1),U=I,ht()}}function vt(Dt){let jt=Oi((D-$s)/a0),Pe=Oi(Dt/.42),I=D<$s?2*(1-Pe*Pe*(3-2*Pe)):Gc*jt,Ae=Math.round(I),me=w4(I);if(I!==et){o.current&&(o.current.style.transform=`translate3d(${I/Gc*100}%,0,0)`);let ve=D<=$s?1.596875:1.75*(1.4/me-1.4/16);s.current?.style.setProperty("--blur",Math.max(0,ve).toFixed(6)),et=I}return rt!==Ae&&(rt=Ae,_(Ae)),me}function Bt(Dt,jt){let Pe=Oi(jt/1e3,.001,.06),I=!1,Ae=(H,ft,at,yt=45e-5)=>C.matches||Math.abs(ft-H)<yt?ft:(I=!0,H+(ft-H)*(1-Math.exp(-at*Pe)));D=Ae(D,U,13,15e-5),k=Ae(k,tt,G?27:14),J=Ae(J,mt,G?27:14);let[me,ve]=O2(D),St=vt(ve),Le=ve>.43?2:me>.62?1:0;X!==Le&&(X=Le,Le!==1&&At(-1),u(Le));let kt=$?.31:.15+.16*Oi((z/Math.max(1,P)-1.65)/.5),Vt=Oi(1-me/kt),N=Oi((me-.66)*4)*(1-Oi(ve*4)),E=Oi((ve-.4)*1.78);if(S.style.setProperty("--apl-home",String(Vt)),i.current&&i.current.style.setProperty("--apl-home",String(Vt)),a.current&&a.current.style.setProperty("--apl-inspect",String(N)),r.current&&r.current.style.setProperty("--apl-sample",String(E)),S.dataset.view=String(Le),S.dataset.interactive=N>.5?"parts":Vt>.4?"home":E>.6?"lab":"moving",lt){let H=Zt(lt);lt=void 0,(H>=0||ot)&&(At(H),ot=H>=0)}for(let H=0;H<ai.length;H++)pt[H]=Ae(pt[H],H===_t?N:0,18);if(z&&P&&L&&F){if(L.render(z,P,D,k,J,St,pt,$),_t>=0){let[H,ft]=L.center(_t);S.style.setProperty("--apl-pin-x",`${H}px`),S.style.setProperty("--apl-pin-y",`${ft}px`)}S.dataset.ready="true"}!I&&!lt&&(Qe.ticker.remove(Bt),O=!1)}function Zt(Dt){if(!L||S.dataset.interactive!=="parts")return-1;let jt=y.getBoundingClientRect();return L.hit(Dt.clientX-jt.left,Dt.clientY-jt.top)}function Ht(){z=S.clientWidth,P=S.clientHeight,$=z<=P,S.dataset.portrait=String($),Nt(),ht()}function Ot(Dt){let jt=M.getBoundingClientRect(),Pe=jt.top+window.scrollY,I=Math.max(1,jt.height-S.clientHeight);return Math.max(0,Pe+I*Dt/Tx)}y.addEventListener("pointerdown",Dt=>{!L||!Dt.isPrimary||Dt.button!==0||X===2||(lt=void 0,G={id:Dt.pointerId,x:Dt.clientX,y:Dt.clientY,ax:k,ay:J,moved:!1},y.setPointerCapture(Dt.pointerId))},{signal:A}),y.addEventListener("pointermove",Dt=>{if(!G){Dt.pointerType==="mouse"&&X===1&&(lt=Dt,ht());return}if(Dt.pointerId!==G.id)return;let jt=Dt.clientX-G.x,Pe=Dt.clientY-G.y;if(!G.moved&&Math.hypot(jt,Pe)<4)return;G.moved=!0,ot=!1,At(-1);let I=4.2/Math.min(z,P);tt=G.ax+jt*I,mt=Oi(G.ay+Pe*I,-1.56,1.2),ht()},{signal:A}),y.addEventListener("pointerleave",()=>{lt=void 0,!G&&ot&&(At(-1),ot=!1)},{signal:A}),y.addEventListener("pointerup",Dt=>{if(!(!G||Dt.pointerId!==G.id)){if(!G.moved&&X===1){let jt=Zt(Dt);At(jt===_t&&!ot?-1:jt),ot=!1}G=null}},{signal:A}),y.addEventListener("lostpointercapture",()=>{G=null},{signal:A}),y.addEventListener("keydown",Dt=>{if(Dt.key==="Home")Dt.preventDefault(),tt=0,mt=0,At(-1),ht();else if(Dt.key==="ArrowLeft"||Dt.key==="ArrowRight"){Dt.preventDefault();let jt=Dt.key==="ArrowLeft"?-1:1;X===1?At((_t<0?jt>0?0:ai.length-1:_t+jt+ai.length)%ai.length):(tt+=jt*.27,ht())}},{signal:A});let Kt=new ResizeObserver(Ht);Kt.observe(S);let te=new IntersectionObserver(Dt=>{let jt=Dt[0];jt&&(F=jt.isIntersecting,F&&(Nt(),ht()))},{rootMargin:"200px 0px"});return te.observe(M),window.addEventListener("scroll",Nt,{passive:!0,signal:A}),window.addEventListener("resize",Ht,{passive:!0,signal:A}),l.current={go:Dt=>{let jt=T2[Oi(Dt,0,T2.length-1)];window.scrollTo({top:Math.round(Ot(jt)),behavior:C.matches?"auto":"smooth"})},setStop:Dt=>{let jt=$s+a0*Oi(Dt,0,Gc)/Gc;window.scrollTo({top:Math.round(Ot(jt)),behavior:"auto"}),Nt()},choose:Dt=>{ot=!1,At(Dt)},reset:()=>{if(tt=0,mt=0,At(-1),X===2){let Dt=$s+a0*2/Gc;window.scrollTo({top:Math.round(Ot(Dt)),behavior:"auto"}),Nt()}ht()}},Ht(),D=U,ht(),()=>{T.abort(),Kt.disconnect(),te.disconnect(),Qe.ticker.remove(Bt),O=!1,L?.dispose(),l.current=null}},[]);let b=d>=0?ai[d]:null,x=M=>{let S=d<0?M>0?0:ai.length-1:(d+M+ai.length)%ai.length;l.current?.choose(S)};return(0,Tt.jsx)("div",{ref:e,className:"apl-track","aria-label":"Aperture 50mm F1.4 scroll-driven 3D lens experience",children:(0,Tt.jsxs)("div",{ref:t,className:"apl-sticky","data-view":c,"data-fallback":p,children:[(0,Tt.jsx)("div",{className:"apl-shadow","aria-hidden":"true"}),(0,Tt.jsx)("div",{className:"apl-shadow apl-rear-shadow","aria-hidden":"true"}),p&&(0,Tt.jsx)("img",{className:"apl-fallback-img",src:c===1?Sx["assembly.webp"]:Sx["lens.webp"],alt:"50mm F1.4 camera lens"}),(0,Tt.jsx)("canvas",{ref:n,className:"apl-canvas",tabIndex:c===2||p?-1:0,role:"img","aria-label":c===0?"50mm F1.4 prime lens. Drag to rotate or scroll to disassemble.":c===1?"Exploded 50mm F1.4 lens. Hover or tap a part to inspect.":`Nine-blade iris at f/${Ui[f]}`}),(0,Tt.jsx)("nav",{className:"apl-stage-nav","aria-label":"Lens experience stages",children:I4.map((M,S)=>(0,Tt.jsx)("button",{type:"button",className:"apl-stage-btn","aria-current":S===c?"step":void 0,onClick:()=>l.current?.go(S),children:M},M))}),(0,Tt.jsxs)("div",{ref:i,className:"apl-overview",inert:c!==0?"":void 0,children:[(0,Tt.jsx)("p",{className:"apl-overline",children:"OVERVIEW \xB7 PRECISION OPTICS"}),(0,Tt.jsxs)("h3",{className:"apl-hero-spec",children:["50mm",(0,Tt.jsx)("span",{children:"F1.4"})]}),(0,Tt.jsx)("p",{className:"apl-overview-note",children:"Six coated optical elements and a nine-blade curved diaphragm in a full-frame prime barrel."}),(0,Tt.jsxs)("button",{type:"button",className:"apl-action",onClick:()=>l.current?.go(1),children:[(0,Tt.jsx)("span",{children:"Exploded view"}),(0,Tt.jsx)("span",{"aria-hidden":"true",children:"\u2193"})]})]}),(0,Tt.jsxs)("div",{ref:a,className:"apl-breakdown",inert:c!==1?"":void 0,children:[(0,Tt.jsx)("div",{className:"apl-stage-head",children:(0,Tt.jsx)("p",{className:"apl-overline apl-overline-center",children:"INSIDE THE LENS \xB7 EXPLODED VIEW"})}),b&&!p&&(0,Tt.jsx)("i",{className:"apl-pin","aria-hidden":"true"}),(0,Tt.jsxs)("div",{className:"apl-inspect",children:[(0,Tt.jsx)("button",{type:"button",className:"apl-nav-btn",onClick:()=>x(-1),"aria-label":"Previous lens part",children:(0,Tt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Tt.jsx)("path",{d:"m15 18-6-6 6-6"})})}),(0,Tt.jsxs)("div",{className:"apl-part-copy","aria-live":"polite","aria-atomic":"true",children:[(0,Tt.jsx)("span",{className:"apl-part-meta",children:d>=0?`Element ${String(d+1).padStart(2,"0")} / ${String(ai.length).padStart(2,"0")}`:"8 optical elements"}),(0,Tt.jsx)("strong",{children:b?b.name:"Inside the lens"}),(0,Tt.jsx)("span",{className:"apl-part-desc",children:b?b.info:"Hover, tap, or use the arrows to inspect each optical element."})]}),(0,Tt.jsx)("button",{type:"button",className:"apl-nav-btn",onClick:()=>x(1),"aria-label":"Next lens part",children:(0,Tt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Tt.jsx)("path",{d:"m9 18 6-6-6-6"})})})]})]}),(0,Tt.jsxs)("div",{ref:r,className:"apl-lab",inert:c!==2?"":void 0,children:[(0,Tt.jsxs)("div",{className:"apl-setting",children:[(0,Tt.jsx)("p",{className:"apl-overline apl-overline-center",children:"DEPTH OF FIELD \xB7 APERTURE"}),(0,Tt.jsxs)("output",{className:"apl-fstop","aria-live":"polite",children:["f/",Ui[f]]}),(0,Tt.jsxs)("div",{className:"apl-dial",children:[(0,Tt.jsxs)("div",{className:"apl-ticks","aria-hidden":"true",children:[Array.from({length:43},(M,S)=>(0,Tt.jsx)("i",{className:S%6===0?"apl-major":S%3===0?"apl-minor":""},S)),(0,Tt.jsx)("b",{ref:o})]}),(0,Tt.jsx)("div",{className:"apl-numbers",children:Ui.map((M,S)=>(0,Tt.jsx)("button",{type:"button","aria-pressed":f===S,"aria-label":`Set f/${M}`,onClick:()=>l.current?.setStop(S),children:M},M))}),(0,Tt.jsx)("input",{type:"range",min:"0",max:"7",step:"1",value:f,onChange:M=>l.current?.setStop(Number(M.currentTarget.value)),"aria-label":"Aperture","aria-valuetext":`f/${Ui[f]}`})]}),(0,Tt.jsx)("p",{className:"apl-dial-note",children:"Scroll or drag the dial to change the depth of field."})]}),(0,Tt.jsx)(P4,{value:f,far:v,onFocusChange:g,frameRef:s})]}),(0,Tt.jsxs)("div",{className:"apl-footer-bar",children:[(0,Tt.jsx)("span",{className:"apl-footer-hint",children:c===0?"Scroll to explore \xB7 Drag to rotate":c===1?"Scroll for depth of field":"Continue scrolling for gallery"}),(0,Tt.jsx)("div",{className:"apl-footer-right",children:(0,Tt.jsx)("button",{type:"button",className:"apl-nav-btn apl-reset-btn",onClick:()=>{l.current?.reset(),g(!1)},"aria-label":"Reset lens view",title:"Reset view",children:(0,Tt.jsxs)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Tt.jsx)("path",{d:"M3 12a9 9 0 1 0 3-6.7L3 8"}),(0,Tt.jsx)("path",{d:"M3 3v5h5"})]})})})]})]})})}var ba=hn(gr()),Ia=hn(pi()),I2=.98,wx=.6,Ex=wx*1.5,B2=8,s0=1/Math.tan(15*Math.PI/180),B4=`#version 300 es
in vec2 aPos;
uniform float uS;
uniform float uW;
uniform float uCanvasH;
uniform float uH;
uniform float uU;
uniform float uTime;
uniform float uVel;
uniform float uBend;
uniform float uHoverS;
uniform float uHover;
out vec2 vUv;
out float vShade;
out float vS;
void main() {
  vUv = vec2(aPos.x + 0.5, 0.5 - aPos.y);
  float S = uS + aPos.x * uU;
  float ly = aPos.y * uH;
  vS = S;
  float n = S / (uW * 0.5);
  float a = uBend * (0.2 * n * abs(n) + 0.07 * sin(uTime * 0.45 + S * 0.0032)) + uVel * 0.006 * n;
  float wave = uBend * (0.13 + abs(uVel) * 0.007) * sin(S * 0.0038 - uTime * 0.6) * uH;
  float g = exp(-pow((S - uHoverS) / (uU * 0.85), 2.0));
  vec3 p = vec3(S, ly * cos(a) + wave + uHover * 0.05 * uH * g, ly * sin(a) - uBend * 0.07 * n * n * uW + uHover * 46.0 * g);
  vShade = (0.8 + 0.2 * cos(a)) * clamp(1.0 + p.z / (uW * 0.75), 0.55, 1.0) * (1.0 + uHover * (0.05 * g - 0.16 * (1.0 - g)));
  float f = ${s0.toFixed(6)};
  gl_Position = vec4(f * p.x * uCanvasH / uW, f * p.y, 0.0, uCanvasH * 0.5 * f - p.z);
}`,z4=`#version 300 es
precision highp float;
in vec2 vUv;
in float vShade;
in float vS;
uniform sampler2D uTex;
uniform float uHead;
out vec4 outColor;
void main() {
  if (vS < uHead) discard;
  vec4 c = texture(uTex, vUv);
  if (c.a < 0.5) discard;
  outColor = vec4(c.rgb * vShade, 1.0);
}`,F4=(e,t)=>(e%t+t)%t;function z2({items:e,label:t="",drift:n=20,bend:i=1,onSelect:a,className:r=""}){let s=(0,ba.useRef)(null),o=(0,ba.useRef)(null),l=(0,ba.useRef)(null),[c,u]=(0,ba.useState)(!1),[d,h]=(0,ba.useState)(!1),[f,_]=(0,ba.useState)(0),v=(0,ba.useRef)({drift:n,bend:i,onSelect:a});return(0,ba.useEffect)(()=>{v.current={drift:n,bend:i,onSelect:a}},[n,i,a]),(0,ba.useEffect)(()=>{let g=s.current,p=o.current;if(!g||!p||!e.length)return;let m=p.getContext("webgl2",{antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!m||window.matchMedia("(prefers-reduced-motion: reduce)").matches){h(!0);return}let b=K=>K.preventDefault(),x=()=>_(K=>K+1);p.addEventListener("webglcontextlost",b),p.addEventListener("webglcontextrestored",x);let M=(K,R)=>{let V=m.createShader(K);return m.shaderSource(V,R),m.compileShader(V),V},S=m.createProgram(),y=M(m.VERTEX_SHADER,B4),T=M(m.FRAGMENT_SHADER,z4);m.attachShader(S,y),m.attachShader(S,T),m.linkProgram(S);let A=new Map,C=K=>(A.has(K)||A.set(K,m.getUniformLocation(S,K)),A.get(K)),L=40,O=[];for(let K=0;K<L;K++){let[R,V]=[K/L-.5,(K+1)/L-.5];O.push(R,-.5,V,-.5,R,.5,R,.5,V,-.5,V,.5)}let F=m.createVertexArray();m.bindVertexArray(F);let D=m.createBuffer();m.bindBuffer(m.ARRAY_BUFFER,D),m.bufferData(m.ARRAY_BUFFER,new Float32Array(O),m.STATIC_DRAW);let U=m.getAttribLocation(S,"aPos");m.enableVertexAttribArray(U),m.vertexAttribPointer(U,2,m.FLOAT,!1,0,0),m.bindVertexArray(null);let z=m.getExtension("EXT_texture_filter_anisotropic"),P=e.map(()=>{let K=m.createTexture();return m.bindTexture(m.TEXTURE_2D,K),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,1,1,0,m.RGBA,m.UNSIGNED_BYTE,new Uint8Array([18,18,18,255])),K}),$=e.length,k=$*Math.ceil(24/$),J=new Float32Array(k),tt=0,mt=0,_t=-1,X=0,rt=1,et=1,ot=1,G=1,lt=0,pt=0,ht=-1,At=-1,Nt=0,vt=0,Bt=!1,Zt=!1,Ht=null,Ot=()=>{let K=Math.min(window.devicePixelRatio||1,2),R=p.getBoundingClientRect();rt=Math.max(1,R.width),et=Math.max(1,R.height),p.width=Math.round(rt*K),p.height=Math.round(et*K),ot=rt<810?Math.max(150,g.offsetHeight*.78):Math.max(180,g.offsetHeight);let V=G===1;G=ot*I2,V&&(Nt=-G*.4)},Kt=new ResizeObserver(Ot);Kt.observe(g);let te=K=>{let R=G*k;return F4(K*G+Nt+X+G/2-rt/2+R/2,R)-R/2},Dt=(K,R)=>{let V=v.current.bend,Q=K/(rt*.5),dt=V*(.2*Q*Math.abs(Q)+.07*Math.sin(lt*.45+K*.0032))+pt*.006*Q,ct=V*(.13+Math.abs(pt)*.007)*Math.sin(K*.0038-lt*.6)*ot,gt=K,bt=R*Math.cos(dt)+ct,Xt=R*Math.sin(dt)-V*.07*Q*Q*rt,ut=et*.5*s0-Xt,Lt=s0*gt*et/rt/ut,zt=s0*bt/ut;return{x:(Lt+1)/2*rt,y:(1-zt)/2*et}},jt=(K,R)=>{let V=ot*Ex,Q=ot*wx,dt=-1;for(let ct=0;ct<k;ct++){let gt=J[ct];if(Math.abs(gt)>rt*.75)continue;let bt=[];for(let ut of[1,-1])for(let Lt=0;Lt<=6;Lt++){let zt=ut===1?Lt/6:1-Lt/6;bt.push(Dt(gt-V/2+V*zt,ut*Q/2))}let Xt=!1;for(let ut=0,Lt=bt.length-1;ut<bt.length;Lt=ut++){let[zt,xt]=[bt[ut],bt[Lt]];zt.y>R!=xt.y>R&&K<(xt.x-zt.x)*(R-zt.y)/(xt.y-zt.y)+zt.x&&(Xt=!Xt)}Xt&&(dt<0||Math.abs(gt)<Math.abs(J[dt]))&&(dt=ct)}return dt},Pe=()=>{m.viewport(0,0,p.width,p.height),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),m.useProgram(S),m.bindVertexArray(F),m.uniform1f(C("uW"),rt),m.uniform1f(C("uCanvasH"),et),m.uniform1f(C("uH"),ot),m.uniform1f(C("uU"),G),m.uniform1f(C("uTime"),lt),m.uniform1f(C("uVel"),pt),m.uniform1f(C("uBend"),v.current.bend),m.uniform1f(C("uHoverS"),tt),m.uniform1f(C("uHover"),mt),m.uniform1f(C("uHead"),_t>=0?X-rt*1.2:-1e9),m.uniform1i(C("uTex"),0),m.activeTexture(m.TEXTURE0);let K=Array.from({length:k},(R,V)=>V).filter(R=>Math.abs(J[R])<rt*1.6).sort((R,V)=>Math.abs(J[V])-Math.abs(J[R]));for(let R of K)m.uniform1f(C("uS"),J[R]),m.bindTexture(m.TEXTURE_2D,P[R%$]),m.drawArrays(m.TRIANGLES,0,O.length/2);m.bindVertexArray(null)},I=0,Ae=0,me=!0,ve=K=>{let R=Ae?Math.min(.05,(K-Ae)/1e3):.016666666666666666;Ae=K;let V=R*60;(!Ht||Ht.lockedAxis!=="x")&&(Nt+=vt*V,vt*=.94**V,Math.abs(vt)<.02&&(vt=0),!Bt&&vt===0&&(Nt-=v.current.drift*R)),lt+=R;let Q=0;if(_t>=0){_t+=R;let ct=Math.min(1,_t/1.8),gt=X;X=rt*1.8*(1-ct)**3,Q=(X-gt)/V,ct>=1&&(_t=-1,X=0)}pt+=(Math.max(-10,Math.min(10,vt+Q))-pt)*(1-.88**V);for(let ct=0;ct<k;ct++)J[ct]=te(ct);let dt=ht>=0?ht:At;dt>=0?(tt=mt<.02?J[dt]:tt+(J[dt]-tt)*(1-.8**V),mt+=(1-mt)*(1-.9**V)):mt+=(0-mt)*(1-.88**V),Pe(),I=me&&!document.hidden?requestAnimationFrame(ve):0,I||(Ae=0)},St=()=>{!I&&me&&!document.hidden&&(I=requestAnimationFrame(ve))},Le=new IntersectionObserver(([K])=>{me=K.isIntersecting,St()},{rootMargin:"120px 0px"});Le.observe(g),document.addEventListener("visibilitychange",St);let kt=!1;(async()=>{let K=getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim()||"ui-monospace, monospace";await document.fonts?.ready.catch(()=>{});let R=512,V=Math.round(R*I2);await Promise.all(e.map(async(Q,dt)=>{let ct=await new Promise(xt=>{let ne=new Image;ne.crossOrigin="anonymous",ne.decoding="async",ne.onload=()=>xt(ne),ne.onerror=()=>xt(null),ne.src=Q.src});if(await ct?.decode().catch(()=>{}),kt||m.isContextLost())return;let gt=document.createElement("canvas");gt.width=V,gt.height=R;let bt=gt.getContext("2d");bt.fillStyle="#121212",bt.fillRect(0,0,V,R);let Xt=V/B2;bt.globalCompositeOperation="destination-out";for(let xt=0;xt<B2;xt++)for(let ne of[R*.025,R*(1-.025-.055)])bt.beginPath(),bt.roundRect(xt*Xt+Xt*.3,ne,Xt*.4,R*.055,3),bt.fill();bt.globalCompositeOperation="source-over",bt.fillStyle="#9d9d99",bt.font=`500 ${Math.round(R*.04)}px ${K}`,bt.textBaseline="middle";let ut=(V-R*Ex)/2;bt.fillText(`${dt+4}  \u25B8 ${dt+4}A`,ut+R*.02,R*.87),dt%3===0&&t&&bt.fillText(t,V*.45,R*.13);let Lt=R*Ex,zt=R*wx;if(bt.save(),bt.beginPath(),bt.roundRect(ut,(R-zt)/2,Lt,zt,4),bt.clip(),ct&&ct.naturalWidth>0&&ct.naturalHeight>0){let xt=Math.max(Lt/ct.naturalWidth,zt/ct.naturalHeight),[ne,un]=[Lt/xt,zt/xt];bt.drawImage(ct,(ct.naturalWidth-ne)/2,(ct.naturalHeight-un)/2,ne,un,ut,(R-zt)/2,Lt,zt)}else bt.fillStyle="#242426",bt.fillRect(ut,(R-zt)/2,Lt,zt);bt.restore(),m.bindTexture(m.TEXTURE_2D,P[dt]),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,m.RGBA,m.UNSIGNED_BYTE,gt),m.generateMipmap(m.TEXTURE_2D),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),z&&m.texParameterf(m.TEXTURE_2D,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,m.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))})),kt||(_t=0,u(!0))})();let N=K=>{let R=p.getBoundingClientRect();return{x:K.clientX-R.left,y:K.clientY-R.top}},E=K=>{let R=K%$;v.current.onSelect?.(R),e[R].href&&window.location.assign(e[R].href)},H=K=>{K.button===0&&(Ht={start:K.clientX,startY:K.clientY,x:Nt,last:K.clientX,t:performance.now(),lockedAxis:null},Zt=!1)},ft=K=>{if(!Ht){if(Bt&&K.pointerType==="mouse"){let dt=N(K);ht=jt(dt.x,dt.y),ht>=0?g.dataset.over="":delete g.dataset.over}return}let R=K.clientX-Ht.start,V=K.clientY-Ht.startY;if(!Ht.lockedAxis&&(Math.abs(R)>6||Math.abs(V)>6)&&(Ht.lockedAxis=Math.abs(R)>=Math.abs(V)?"x":"y",Ht.lockedAxis==="x")){Zt=!0,vt=0;try{g.setPointerCapture(K.pointerId)}catch{}g.dataset.dragging="",ht=-1}if(Ht.lockedAxis!=="x")return;let Q=performance.now();vt=(K.clientX-Ht.last)/Math.max(Q-Ht.t,1)*16,Ht.last=K.clientX,Ht.t=Q,Nt=Ht.x+R},at=()=>{Ht=null,delete g.dataset.dragging},yt=K=>{if(Zt)return;let R=N(K),V=jt(R.x,R.y);V>=0&&E(V)},Mt=K=>{Math.abs(K.deltaX)<=Math.abs(K.deltaY)||(K.preventDefault(),vt-=K.deltaX*.08)},nt=()=>{Bt=!0},it=()=>{Bt=!1,ht=-1,delete g.dataset.over};return l.current={goTo:K=>{let R=-1;for(let V=K;V<k;V+=$)(R<0||Math.abs(te(V))<Math.abs(te(R)))&&(R=V);Nt-=te(R),vt=0,At=R},focus:K=>{At=K},select:K=>{let R=K;for(let V=K;V<k;V+=$)Math.abs(te(V))<Math.abs(te(R))&&(R=V);E(R)}},g.addEventListener("pointerdown",H),window.addEventListener("pointermove",ft),window.addEventListener("pointerup",at),window.addEventListener("pointercancel",at),g.addEventListener("click",yt),g.addEventListener("wheel",Mt,{passive:!1}),g.addEventListener("pointerenter",nt),g.addEventListener("pointerleave",it),Ot(),St(),()=>{kt=!0,cancelAnimationFrame(I),Kt.disconnect(),Le.disconnect(),document.removeEventListener("visibilitychange",St),l.current=null,p.removeEventListener("webglcontextlost",b),p.removeEventListener("webglcontextrestored",x),g.removeEventListener("pointerdown",H),window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",at),window.removeEventListener("pointercancel",at),g.removeEventListener("click",yt),g.removeEventListener("wheel",Mt),g.removeEventListener("pointerenter",nt),g.removeEventListener("pointerleave",it),P.forEach(K=>m.deleteTexture(K)),m.deleteBuffer(D),m.deleteVertexArray(F),m.deleteShader(y),m.deleteShader(T),m.deleteProgram(S)}},[e,t,f]),e.length?d?(0,Ia.jsx)("div",{className:`flr-plain ${r}`,children:e.map((g,p)=>(0,Ia.jsx)("button",{type:"button",className:"flr-plain-item",onClick:()=>{a?.(p),g.href&&window.location.assign(g.href)},children:(0,Ia.jsx)("img",{src:g.src,alt:g.alt,loading:"lazy",decoding:"async"})},g.src))}):(0,Ia.jsx)("div",{className:`flr-root ${r}`,children:(0,Ia.jsxs)("div",{ref:s,className:"flr-band","aria-label":"Interactive 35mm film reel",children:[(0,Ia.jsx)("canvas",{ref:o,"aria-hidden":"true",className:`flr-canvas${c?" is-ready":""}`}),(0,Ia.jsx)("ul",{className:"flr-sr",children:e.map((g,p)=>(0,Ia.jsx)("li",{children:(0,Ia.jsx)("button",{type:"button",onFocus:()=>l.current?.goTo(p),onBlur:()=>l.current?.focus(-1),onClick:()=>l.current?.select(p),children:g.alt})},g.src))})]})}):null}var ri="https://reacthive.dev/library/photos/film",F2=[{src:`${ri}/hvar-square.webp`,alt:"People crossing a stone town square under a bell tower"},{src:`${ri}/agnes.webp`,alt:"A woman in a brown jumper standing in front of the sea"},{src:`${ri}/villa-pool.webp`,alt:"A hotel pool under palm trees, sun loungers along the far side"},{src:`${ri}/coast-morning.webp`,alt:"A wide empty beach with mountains across the bay"},{src:`${ri}/rust-wall.webp`,alt:"A small car parked in front of a rusted steel wall"},{src:`${ri}/ama.webp`,alt:"A woman with curly hair in a red patterned top, trees behind her"},{src:`${ri}/hvar-beach.webp`,alt:"A crowded pebble beach with a lifeguard tower"},{src:`${ri}/villa-terrace.webp`,alt:"A terrace looking over pine trees to the sea"},{src:`${ri}/lifeguard.webp`,alt:"A lifeguard chair on a quiet beach in the morning"},{src:`${ri}/yellow-cup.webp`,alt:"A yellow cup casting a long shadow on a stone floor"},{src:`${ri}/noon.webp`,alt:"A woman with her eyes closed in bright midday light"},{src:`${ri}/hvar-lane.webp`,alt:"A woman walking a dog down a lane between fields"},{src:`${ri}/shingle.webp`,alt:"A shingle beach running out to a low island"},{src:`${ri}/tomas.webp`,alt:"A young man in a red fleece jacket looking away, dry grass behind"},{src:`${ri}/island.webp`,alt:"A small rocky island in a calm green sea"},{src:`${ri}/grass.webp`,alt:"A woman sitting in tall grass by the water"}];var q=hn(pi()),k4={from:"center",colors:["#0b3fb8","#0a6cff","#5aa9ff","#d6e9ff"]};function k2({onEnter:e,isTransitioning:t}){return(0,q.jsxs)(bw,{material:"tinted",size:"lg",className:"bg-[#0a6cff] text-white",sweep:k4,onAction:e,isTransitioning:t,disabled:t,ariaLabel:"Enter Beyond the Screen personal mode",children:[(0,q.jsx)("span",{className:"gab-label-full",children:"Explore Beyond the Screen"}),(0,q.jsx)("span",{className:"gab-label-short","aria-hidden":"true",children:"Beyond the Screen"})]})}var H4=[{id:"warmth",title:"Warmth",group:"Read",color:"#e8a8b8",textColor:"#26161c",accent:"#7c2f44",thickness:34},{id:"tips-to-study-better",title:"Tips to Study Better",group:"Read",color:"#f2cf5b",textColor:"#1f1907",accent:"#8c6500",thickness:32},{id:"can-we-be-strangers-again",title:"Can We Be Strangers Again?",group:"Read",color:"#b9dcc0",textColor:"#16261a",accent:"#2f6b3e",thickness:38},{id:"until-love-sets-us-apart",title:"Until Love Sets Us Apart",group:"Read",color:"#f7f6f2",textColor:"#1c1917",accent:"#e8363c",thickness:36},{id:"designing-data-intensive-apps",title:"Designing Data-Intensive Applications",author:"Martin Kleppmann",group:"Read",color:"#1d4f5f",textColor:"#fafaf9",accent:"#7fd1e2",thickness:54},{id:"what-if",title:"What If?",author:"Randall Munroe",group:"Science",color:"#c44536",textColor:"#fafaf9",accent:"#ffd2c8",thickness:38},{id:"thing-explainer",title:"Thing Explainer",author:"Randall Munroe",group:"Science",color:"#1f4e79",textColor:"#fafaf9",accent:"#9cc9f5",thickness:44},{id:"the-way-things-work-now",title:"The Way Things Work Now",author:"David Macaulay",group:"Engineering",color:"#b88b3b",textColor:"#1c1917",accent:"#2e1f08",thickness:50},{id:"how-to-invent-everything",title:"How to Invent Everything",author:"Ryan North",group:"Science",color:"#3f5d47",textColor:"#fafaf9",accent:"#c9e0ce",thickness:42},{id:"hello-world",title:"Hello World",author:"Hannah Fry",group:"Tech",color:"#2b2f36",textColor:"#fafaf9",accent:"#e8363c",thickness:36},{id:"the-code-book",title:"The Code Book",author:"Simon Singh",group:"Tech",color:"#6e2c30",textColor:"#fafaf9",accent:"#f3b7ba",thickness:40},{id:"the-boy-who-harnessed-the-wind",title:"The Boy Who Harnessed the Wind",author:"William Kamkwamba",group:"Engineering",color:"#b55233",textColor:"#fafaf9",accent:"#f7d1c0",thickness:36},{id:"the-design-of-everyday-things",title:"The Design of Everyday Things",author:"Don Norman",group:"Design",color:"#d8d0be",textColor:"#1c1917",accent:"#e8363c",thickness:38},{id:"the-cartoon-guide-to-physics",title:"The Cartoon Guide to Physics",author:"Larry Gonick",group:"Science",color:"#333a63",textColor:"#fafaf9",accent:"#c5cdf5",thickness:34},{id:"the-innovators",title:"The Innovators",author:"Walter Isaacson",group:"Tech",color:"#1f2328",textColor:"#fafaf9",accent:"#a8b3c2",thickness:52}];var G4=[{id:"film-01",index:"01",title:"Feature Film Slot",meta:"Year \xB7 Director",note:"Why this film stayed with me."},{id:"film-02",index:"02",title:"Feature Film Slot",meta:"Year \xB7 Director",note:"Why this film stayed with me."},{id:"film-03",index:"03",title:"Feature Film Slot",meta:"Year \xB7 Director",note:"Why this film stayed with me."}],V4=[{id:"spidey-01",label:"Chapter I",title:"Poster Slot"},{id:"spidey-02",label:"Chapter II",title:"Poster Slot"},{id:"spidey-03",label:"Chapter III",title:"Poster Slot"}],X4=[{name:"Krishna Das",quote:"We'll see what happens next; what's happening right now is already hard enough to watch.",highlight:"already hard enough to watch",href:"https://www.linkedin.com/in/krishna-das-a897303a3/"},{name:"Dilip Chaudhary",quote:"Take your work seriously, but never yourself. A little laughter makes the hard days easier and the journey worth it.",highlight:"makes the hard days easier",href:"https://www.linkedin.com/in/dilip-chaudhary-5816aa393/"},{name:"Sai Ganesh",quote:"The effort you put into learning today will open doors you haven't even imagined tomorrow.",highlight:"open doors you haven't even imagined",href:"https://www.linkedin.com/in/saiganesh-yalamanchi-714801309/"},{name:"Pragnesh Shah",quote:"True education is not just about gaining knowledge; it is about questioning ideas, thinking independently, and helping others learn.",highlight:"thinking independently, and helping others learn",href:"https://www.linkedin.com/in/pragneshshah22/"}],W4=[{rank:"01",title:"Avengers: Endgame",year:"2019",src:"/about/marvel/marvel-avengers-endgame.jpg",alt:"Avengers: Endgame (2019) theatrical poster"},{rank:"02",title:"Spider-Man: No Way Home",year:"2021",src:"/about/marvel/marvel-spiderman-no-way-home.jpg",alt:"Spider-Man: No Way Home (2021) theatrical poster"},{rank:"03",title:"Iron Man",year:"2008",src:"/about/marvel/marvel-iron-man.jpg",alt:"Iron Man (2008) theatrical poster"}];function H2({onExit:e,isActive:t,isTransitioning:n,reducedMotion:i}){let a=(0,Wc.useRef)(null),r=(0,Wc.useRef)(null);return(0,Wc.useEffect)(()=>{if(!t||!a.current)return;let s=a.current.querySelectorAll("[data-abm-reveal]");Qe.set(s,{opacity:1,y:0,clearProps:"transform"})},[t]),(0,Wc.useEffect)(()=>{if(t&&r.current){let s=window.setTimeout(()=>r.current?.focus({preventScroll:!0}),120);return()=>window.clearTimeout(s)}},[t]),(0,q.jsxs)("div",{ref:a,className:"abm-personal","data-about-modes":"personal-inner",children:[(0,q.jsx)("div",{className:"abm-top-return","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap abm-top-return-inner",children:[(0,q.jsxs)("div",{className:"abm-mode-pill","aria-label":"Current mode: Beyond the Screen",children:[(0,q.jsx)("span",{className:"abm-entry-dot","aria-hidden":"true"}),(0,q.jsx)("span",{children:"Beyond the Screen"})]}),(0,q.jsxs)("button",{ref:r,type:"button",className:"abm-btn abm-btn-return-compact",onClick:e,disabled:n,"aria-label":"Back to Professional Profile",children:[(0,q.jsx)("span",{className:"abm-btn-icon abm-btn-icon-back","aria-hidden":"true",children:(0,q.jsx)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:(0,q.jsx)("path",{d:"M13 8H3M7 4 3 8l4 4"})})}),(0,q.jsx)("span",{children:"Back to Professional Profile"})]})]})}),(0,q.jsx)("header",{className:"abm-hero","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap",children:[(0,q.jsx)("p",{className:"abm-eyebrow",children:"(Beyond the Screen \xB7 Personal Archive)"}),(0,q.jsxs)("h1",{className:"abm-hero-title",children:["The person ",(0,q.jsx)("em",{children:"behind"})," the terminal."]}),(0,q.jsx)("p",{className:"abm-hero-sub",children:"A curated personal space for the books, records, frames, and films that shape how I see design and life. Personal entries below are structured placeholders ready for real content."})]})}),(0,q.jsx)("section",{className:"abm-section","aria-labelledby":"abm-sec-01","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap",children:[(0,q.jsxs)("div",{className:"abm-section-head",children:[(0,q.jsx)("span",{className:"abm-num",children:"01"}),(0,q.jsx)("h2",{id:"abm-sec-01",className:"abm-section-title",children:"A Little More About Me"})]}),(0,q.jsxs)("div",{className:"abm-about-grid",children:[(0,q.jsx)("div",{className:"abm-portrait-frame",role:"img","aria-label":"Portrait placeholder for personal mode",children:(0,q.jsxs)("div",{className:"abm-portrait-placeholder",children:[(0,q.jsx)("span",{className:"abm-placeholder-tag",children:"PORTRAIT \xB7 4:5"}),(0,q.jsx)("p",{className:"abm-placeholder-caption",children:"Space reserved for a personal candid photograph."})]})}),(0,q.jsxs)("div",{className:"abm-about-copy",children:[(0,q.jsx)("p",{className:"abm-lead-note",children:"Personal biography placeholder \u2014 a few warm, unhurried paragraphs about life outside engineering, everyday curiosities, and what energizes me off the clock."}),(0,q.jsxs)("div",{className:"abm-meta-grid",children:[(0,q.jsxs)("div",{className:"abm-meta-card",children:[(0,q.jsx)("span",{className:"abm-meta-label",children:"Currently Exploring"}),(0,q.jsx)("span",{className:"abm-meta-value",children:"Placeholder entry"})]}),(0,q.jsxs)("div",{className:"abm-meta-card",children:[(0,q.jsx)("span",{className:"abm-meta-label",children:"Outside Work"}),(0,q.jsx)("span",{className:"abm-meta-value",children:"Placeholder entry"})]}),(0,q.jsxs)("div",{className:"abm-meta-card",children:[(0,q.jsx)("span",{className:"abm-meta-label",children:"Favourite Ritual"}),(0,q.jsx)("span",{className:"abm-meta-value",children:"Placeholder entry"})]}),(0,q.jsxs)("div",{className:"abm-meta-card",children:[(0,q.jsx)("span",{className:"abm-meta-label",children:"Note"}),(0,q.jsx)("span",{className:"abm-meta-value",children:"No fabricated entries"})]})]})]})]}),(0,q.jsxs)("div",{className:"abm-editorial","aria-label":"Where It All Started and My Marvel Top Three",children:[(0,q.jsxs)("div",{className:"abm-journey","aria-labelledby":"abm-journey-heading",children:[(0,q.jsxs)("div",{className:"abm-editorial-head",children:[(0,q.jsx)("p",{className:"abm-editorial-eyebrow",children:"WHERE IT ALL STARTED"}),(0,q.jsx)("h3",{id:"abm-journey-heading",className:"abm-editorial-title",children:"A small full circle."})]}),(0,q.jsxs)("ol",{className:"abm-journey-timeline","aria-label":"Creative and technical journey",children:[(0,q.jsxs)("li",{className:"abm-journey-step",children:[(0,q.jsx)("span",{className:"abm-journey-icon","aria-hidden":"true",children:(0,q.jsxs)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,q.jsx)("path",{d:"M12 20h9"}),(0,q.jsx)("path",{d:"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"})]})}),(0,q.jsx)("span",{className:"abm-journey-step-title",children:"Drawing"}),(0,q.jsx)("span",{className:"abm-journey-step-sub",children:"The beginning"})]}),(0,q.jsxs)("li",{className:"abm-journey-step",children:[(0,q.jsx)("span",{className:"abm-journey-icon","aria-hidden":"true",children:(0,q.jsxs)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,q.jsx)("polyline",{points:"16 18 22 12 16 6"}),(0,q.jsx)("polyline",{points:"8 6 2 12 8 18"})]})}),(0,q.jsx)("span",{className:"abm-journey-step-title",children:"Tech"}),(0,q.jsx)("span",{className:"abm-journey-step-sub",children:"A new curiosity"})]}),(0,q.jsxs)("li",{className:"abm-journey-step abm-journey-step-accent",children:[(0,q.jsx)("span",{className:"abm-journey-icon","aria-hidden":"true",children:(0,q.jsxs)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,q.jsx)("path",{d:"M12 19l7-7 3 3-7 7-3-3Z"}),(0,q.jsx)("path",{d:"M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"}),(0,q.jsx)("path",{d:"M2 2l7.586 7.586"}),(0,q.jsx)("circle",{cx:"11",cy:"11",r:"2"})]})}),(0,q.jsx)("span",{className:"abm-journey-step-title",children:"Design"}),(0,q.jsx)("span",{className:"abm-journey-step-sub",children:"Both, together"})]})]}),(0,q.jsx)("div",{className:"abm-journey-quotes",children:(0,q.jsx)(Cw,{testimonials:X4,interval:6500})})]}),(0,q.jsxs)("div",{className:"abm-marvel","aria-labelledby":"abm-marvel-heading",children:[(0,q.jsxs)("div",{className:"abm-editorial-head",children:[(0,q.jsx)("p",{className:"abm-editorial-eyebrow",children:"MOVIE NIGHT FAVOURITES"}),(0,q.jsx)("h3",{id:"abm-marvel-heading",className:"abm-editorial-title",children:"My Marvel top three."})]}),(0,q.jsx)("ol",{className:"abm-marvel-grid",children:W4.map(s=>(0,q.jsx)("li",{className:"abm-marvel-item",children:(0,q.jsxs)("figure",{className:"abm-marvel-figure",children:[(0,q.jsx)("div",{className:"abm-marvel-frame",children:(0,q.jsx)("div",{className:"abm-marvel-poster",children:(0,q.jsx)("img",{src:s.src,alt:s.alt,loading:"lazy",decoding:"async",draggable:!1})})}),(0,q.jsxs)("figcaption",{className:"abm-marvel-caption",children:[(0,q.jsx)("span",{className:"abm-marvel-name",children:s.title}),(0,q.jsx)("span",{className:"abm-marvel-year",children:s.year})]})]})},s.rank))})]})]})]})}),(0,q.jsx)("section",{className:"abm-section abm-section-alt","aria-labelledby":"abm-sec-02","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap",children:[(0,q.jsxs)("div",{className:"abm-section-head",children:[(0,q.jsx)("span",{className:"abm-num",children:"02"}),(0,q.jsxs)("div",{children:[(0,q.jsx)("h2",{id:"abm-sec-02",className:"abm-section-title",children:"My Bookshelf"}),(0,q.jsx)("p",{className:"abm-section-sub",children:"Books I\u2019ve read alongside science, technology, and engineering favourites."})]})]}),(0,q.jsx)("div",{className:"abm-shelf-stage","data-abm-slot":"bookshelf",children:(0,q.jsx)(Ew,{books:H4,defaultValue:"designing-data-intensive-apps"})})]})}),(0,q.jsx)("section",{className:"abm-section","aria-labelledby":"abm-sec-03","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap",children:[(0,q.jsxs)("div",{className:"abm-section-head",children:[(0,q.jsx)("span",{className:"abm-num",children:"03"}),(0,q.jsxs)("div",{children:[(0,q.jsx)("h2",{id:"abm-sec-03",className:"abm-section-title",children:"Currently on Repeat"}),(0,q.jsx)("p",{className:"abm-section-sub",children:"Prepared for a future custom vinyl player \u2014 no audio autoplays."})]})]}),(0,q.jsxs)("div",{className:"abm-vinyl-panel","data-abm-slot":"vinyl-player",children:[(0,q.jsxs)("div",{className:"abm-vinyl-visual","aria-hidden":"true",children:[(0,q.jsx)("div",{className:"abm-vinyl-sleeve",children:(0,q.jsx)("span",{className:"abm-placeholder-tag",children:"ALBUM ART"})}),(0,q.jsx)("div",{className:"abm-vinyl-disc",children:(0,q.jsx)("div",{className:"abm-vinyl-label",children:(0,q.jsx)("span",{children:"SIDE A"})})})]}),(0,q.jsxs)("div",{className:"abm-vinyl-info",children:[(0,q.jsx)("span",{className:"abm-eyebrow",children:"Track Slot \xB7 Ready for Player"}),(0,q.jsx)("h3",{className:"abm-vinyl-title",children:"Track Title Placeholder"}),(0,q.jsx)("p",{className:"abm-vinyl-artist",children:"Artist Name \xB7 Album \xB7 Year"}),(0,q.jsxs)("div",{className:"abm-vinyl-controls-preview","aria-label":"Future player controls placeholder",children:[(0,q.jsx)("span",{className:"abm-vinyl-chip",children:"No autoplay"}),(0,q.jsx)("span",{className:"abm-vinyl-chip",children:"Interactive player slot"})]})]})]})]})}),(0,q.jsxs)("section",{className:"abm-section abm-section-alt abm-lens-section","aria-labelledby":"abm-sec-04","data-abm-reveal":!0,children:[(0,q.jsx)("div",{className:"abm-wrap",children:(0,q.jsxs)("div",{className:"abm-section-head",children:[(0,q.jsx)("span",{className:"abm-num",children:"04"}),(0,q.jsxs)("div",{children:[(0,q.jsx)("h2",{id:"abm-sec-04",className:"abm-section-title",children:"Through My Lens"}),(0,q.jsx)("p",{className:"abm-section-sub",children:"Responsive gallery layout ready for a future photography carousel."})]})]})}),(0,q.jsx)(P2,{}),(0,q.jsx)("div",{className:"abm-film-reel-slot","data-abm-slot":"photography-gallery",children:(0,q.jsx)(z2,{items:F2,label:"",bend:1,drift:20})})]}),(0,q.jsx)("section",{className:"abm-section","aria-labelledby":"abm-sec-05","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap",children:[(0,q.jsxs)("div",{className:"abm-section-head",children:[(0,q.jsx)("span",{className:"abm-num",children:"05"}),(0,q.jsxs)("div",{children:[(0,q.jsx)("h2",{id:"abm-sec-05",className:"abm-section-title",children:"My Cinema Universe"}),(0,q.jsx)("p",{className:"abm-section-sub",children:"Editorial movie shelf with a dedicated Spider-Man collection area."})]})]}),(0,q.jsx)("div",{className:"abm-cinema-grid","data-abm-slot":"cinema-universe",children:G4.map(s=>(0,q.jsxs)("article",{className:"abm-film-card",children:[(0,q.jsx)("div",{className:"abm-film-poster","aria-hidden":"true",children:(0,q.jsxs)("span",{className:"abm-placeholder-tag",children:["POSTER ",s.index]})}),(0,q.jsx)("h3",{className:"abm-card-title",children:s.title}),(0,q.jsx)("p",{className:"abm-card-sub",children:s.meta}),(0,q.jsx)("p",{className:"abm-card-note",children:s.note})]},s.id))}),(0,q.jsxs)("div",{className:"abm-spidey-block","data-abm-slot":"spiderman-collection",children:[(0,q.jsxs)("div",{className:"abm-spidey-head",children:[(0,q.jsx)("span",{className:"abm-entry-dot","aria-hidden":"true"}),(0,q.jsx)("h3",{className:"abm-spidey-title",children:"Spider-Man Collection"}),(0,q.jsx)("span",{className:"abm-spidey-tag",children:"Dedicated Shelf"})]}),(0,q.jsx)("div",{className:"abm-spidey-grid",children:V4.map(s=>(0,q.jsxs)("div",{className:"abm-spidey-card",children:[(0,q.jsx)("div",{className:"abm-spidey-poster",children:(0,q.jsx)("span",{className:"abm-placeholder-tag",children:s.label})}),(0,q.jsx)("p",{className:"abm-card-sub",children:s.title})]},s.id))})]})]})}),(0,q.jsx)("footer",{className:"abm-bottom-return","data-abm-reveal":!0,children:(0,q.jsxs)("div",{className:"abm-wrap abm-bottom-return-inner",children:[(0,q.jsx)("p",{className:"abm-bottom-note",children:"Ready to head back to the engineering side?"}),(0,q.jsxs)("button",{type:"button",className:"abm-btn abm-btn-return-large",onClick:e,disabled:n,children:[(0,q.jsx)("span",{className:"abm-btn-icon abm-btn-icon-back","aria-hidden":"true",children:(0,q.jsx)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:(0,q.jsx)("path",{d:"M13 8H3M7 4 3 8l4 4"})})}),(0,q.jsx)("span",{children:"Back to Professional Profile"})]})]})})]})}var Dx=hn(pi()),q4=`
/* Reserve the vertical scrollbar gutter so it never appears/disappears between
   modes, which would shift the viewport horizontally (a visible "shake") on
   classic-scrollbar browsers. Applied only while the mode-switch is active. */
html.abm-mode-stable {
  scrollbar-gutter: stable;
  overflow-x: clip;
  max-width: 100%;
}

[data-about-modes="entry-mount"] {
  /* Shared mode-switch slot: anchored to the top-right of the hero, at the
     same coordinates as the Personal-mode return button (right edge aligns to
     the .abm-wrap column; top matches the personal top-return padding). */
  position: absolute;
  top: clamp(5.5rem, 8vw, 7rem);
  right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  z-index: 30;
  display: flex;
  justify-content: flex-end;
}

[data-about-modes="entry-mount"] .gab-label-short {
  display: none;
}

[data-about-modes="entry-mount"] .gab-label-full {
  display: inline;
}

.abm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
}

.abm-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 3px;
}

.abm-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.abm-btn-icon {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #ffffff;
  color: #0a0a0a;
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
}

.abm-btn-icon svg {
  width: 0.9rem;
  height: 0.9rem;
}

.abm-btn-return-compact {
  height: 2.5rem;
  padding: 0 1rem 0 0.35rem;
  background: rgba(10, 10, 10, 0.06);
  color: #0a0a0a;
  border-color: rgba(10, 10, 10, 0.14);
  font-size: 0.8125rem;
}

.abm-btn-return-compact:hover:not(:disabled) {
  background: #0a0a0a;
  color: #fff;
  border-color: #0a0a0a;
}

.abm-btn-return-compact .abm-btn-icon {
  width: 1.85rem;
  height: 1.85rem;
  background: rgba(10, 10, 10, 0.1);
  color: #0a0a0a;
}

.abm-btn-return-compact:hover:not(:disabled) .abm-btn-icon {
  background: #fff;
  color: #0a0a0a;
  transform: translateX(-2px);
}

.abm-btn-return-large {
  height: 3.1rem;
  padding: 0 1.4rem 0 0.45rem;
  background: #0a0a0a;
  color: #fff;
}

.abm-btn-return-large:hover:not(:disabled) {
  background: var(--color-ember, #e8363c);
  color: #fff;
}

.abm-btn-return-large:hover:not(:disabled) .abm-btn-icon {
  background: #fff;
  color: var(--color-ember, #e8363c);
  transform: translateX(-2px);
}

/* Personal Mode Container */
[data-about-modes="personal-mount"] {
  background: #ffffff;
  color: #0a0a0a;
  min-height: 100svh;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
}

[data-about-modes="personal-mount"][hidden] {
  display: none !important;
}

.abm-personal {
  background: #ffffff;
  color: #0a0a0a;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.abm-wrap {
  width: min(100% - clamp(2rem, 5vw, 5rem), 78rem);
  margin-inline: auto;
}

.abm-top-return {
  padding-top: clamp(5.5rem, 8vw, 7rem);
  padding-bottom: 1rem;
}

.abm-top-return-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.abm-mode-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.14);
  background: rgba(10, 10, 10, 0.04);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.8);
}

.abm-hero {
  padding: clamp(2rem, 5vw, 4.5rem) 0 clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid rgba(10, 10, 10, 0.1);
}

.abm-eyebrow {
  margin: 0 0 1rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.56);
}

.abm-hero-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(2.6rem, 6.2vw, 5.2rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 0.96;
  max-width: 14ch;
  color: #0a0a0a;
}

.abm-hero-title em {
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-weight: 400;
  color: var(--color-ember, #e8363c);
}

.abm-hero-sub {
  margin: 1.5rem 0 0;
  max-width: 40rem;
  font-size: clamp(0.95rem, 1.3vw, 1.1rem);
  line-height: 1.65;
  color: rgba(10, 10, 10, 0.68);
}

.abm-section {
  padding: clamp(3.5rem, 7vw, 6rem) 0;
  border-bottom: 1px solid rgba(10, 10, 10, 0.08);
  background: #ffffff;
}

.abm-section-alt {
  background: #ffffff;
}

.abm-section-head {
  display: flex;
  align-items: baseline;
  gap: clamp(0.85rem, 2vw, 1.5rem);
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.abm-num {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8125rem;
  color: var(--color-ember, #e8363c);
  letter-spacing: 0.08em;
}

.abm-section-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #0a0a0a;
}

.abm-section-sub {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  color: rgba(10, 10, 10, 0.56);
}

.abm-placeholder-tag {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.5);
}

/* 01 About Me */
.abm-about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.abm-portrait-frame {
  aspect-ratio: 4 / 5;
  border-radius: 1.25rem;
  border: 1px dashed rgba(10, 10, 10, 0.22);
  background: linear-gradient(160deg, rgba(10, 10, 10, 0.04), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
  padding: 1.5rem;
  text-align: center;
}

.abm-portrait-placeholder {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-placeholder-caption {
  margin: 0;
  font-size: 0.8125rem;
  color: rgba(10, 10, 10, 0.52);
}

.abm-lead-note {
  margin: 0 0 2rem;
  font-size: clamp(1.05rem, 1.7vw, 1.3rem);
  line-height: 1.6;
  color: rgba(10, 10, 10, 0.84);
}

.abm-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.abm-meta-card {
  padding: 1.1rem 1.25rem;
  border-radius: 0.9rem;
  border: 1px solid rgba(10, 10, 10, 0.1);
  background: rgba(10, 10, 10, 0.025);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.abm-meta-label {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.52);
}

.abm-meta-value {
  font-size: 0.95rem;
  color: #0a0a0a;
}

/* Two-column editorial composition (inside 01 A Little More About Me) */
.abm-editorial {
  margin-top: clamp(3rem, 5.5vw, 4.75rem);
  padding-top: clamp(2.5rem, 4.5vw, 3.75rem);
  border-top: 1px solid rgba(10, 10, 10, 0.08);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: start;
}

.abm-editorial-head {
  margin: 0 0 clamp(1.75rem, 3vw, 2.25rem);
}

.abm-editorial-eyebrow {
  margin: 0 0 0.65rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.5);
}

.abm-editorial-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(1.75rem, 2.8vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.06;
  color: #0a0a0a;
}

/* Left Column \u2014 Where It All Started */
.abm-journey {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.abm-journey-timeline {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.abm-journey-timeline::before {
  content: "";
  position: absolute;
  top: 23px;
  left: 16.666%;
  right: 16.666%;
  height: 1px;
  background: rgba(10, 10, 10, 0.14);
  z-index: 0;
}

.abm-journey-step {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.3rem;
  min-width: 0;
}

.abm-journey-icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(10, 10, 10, 0.16);
  color: #18181b;
  display: grid;
  place-items: center;
  margin-bottom: 0.45rem;
  box-shadow: 0 1px 2px rgba(10, 10, 10, 0.03);
}

.abm-journey-step-accent .abm-journey-icon {
  border: 1.5px solid var(--color-ember, #e8363c);
  color: var(--color-ember, #e8363c);
  box-shadow: 0 0 0 4px rgba(232, 54, 60, 0.07);
}

.abm-journey-step-title {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: #0a0a0a;
}

.abm-journey-step-accent .abm-journey-step-title {
  color: #0a0a0a;
}

.abm-journey-step-sub {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.02em;
  line-height: 1.3;
  color: rgba(10, 10, 10, 0.5);
}

/* Testimonial Highlight (replaces summary quote below Drawing/Tech/Design timeline) */
.abm-journey-quotes {
  margin-top: clamp(1.75rem, 3vw, 2.35rem);
}

.thl-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  padding: clamp(1.15rem, 2.2vw, 1.5rem);
  border-radius: 1rem;
  background: #ffffff;
  border: 1px solid rgba(10, 10, 10, 0.09);
  border-left: 2px solid var(--color-ember, #e8363c);
  box-shadow: 0 1px 2px rgba(10, 10, 10, 0.03), 0 8px 22px -16px rgba(10, 10, 10, 0.16);
}

.thl-body {
  display: grid;
  gap: 0.7rem;
}

.thl-qmark {
  width: 22px;
  height: 16px;
  fill: rgba(10, 10, 10, 0.14);
}

.thl-stack {
  display: grid;
}

.thl-quote {
  grid-area: 1 / 1;
  margin: 0;
  transition: opacity 0.45s cubic-bezier(0.23, 1, 0.32, 1), transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), filter 0.45s cubic-bezier(0.23, 1, 0.32, 1), visibility 0.45s;
}

.thl-state-active {
  opacity: 1;
  transform: translateY(0);
  filter: none;
  visibility: visible;
}

.thl-state-past {
  opacity: 0;
  transform: translateY(-4px);
  filter: blur(2px);
  visibility: hidden;
  transition-duration: 0.2s;
  transition-timing-function: ease-out;
}

.thl-state-future {
  opacity: 0;
  transform: translateY(10px);
  filter: blur(3px);
  visibility: hidden;
  transition-duration: 0s;
}

.thl-text {
  position: relative;
  isolation: isolate;
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(0.95rem, 1.15vw, 1.05rem);
  font-weight: 500;
  line-height: 1.56;
  letter-spacing: -0.012em;
  color: #0a0a0a;
  text-wrap: pretty;
}

.thl-filter-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.thl-stroke {
  pointer-events: none;
  position: absolute;
  z-index: -1;
  overflow: visible;
}

.thl-stroke-fill {
  fill: rgba(250, 224, 96, 0.72);
}

.thl-mark {
  background: transparent;
  color: inherit;
}

.thl-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.thl-author-slot {
  position: relative;
  min-width: 0;
  flex: 1;
  height: 2rem;
}

.thl-author {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  opacity: 0;
  transform: translateX(-8px);
  filter: blur(3px);
  transition: opacity 0.32s cubic-bezier(0.23, 1, 0.32, 1), transform 0.32s cubic-bezier(0.23, 1, 0.32, 1), filter 0.32s cubic-bezier(0.23, 1, 0.32, 1);
  pointer-events: none;
}

.thl-author.is-visible {
  opacity: 1;
  transform: translateX(0);
  filter: none;
  pointer-events: auto;
}

.thl-avatar {
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: rgba(10, 10, 10, 0.05);
  border: 1px solid rgba(10, 10, 10, 0.1);
  color: #18181b;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.thl-author-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-width: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: #0a0a0a;
  text-decoration: none;
  transition: color 0.2s ease;
}

.thl-author-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.thl-author-link svg {
  flex-shrink: 0;
  opacity: 0.5;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.thl-author-link:hover {
  color: var(--color-ember, #e8363c);
}

.thl-author-link:hover svg {
  opacity: 1;
  transform: translate(1px, -1px);
}

.thl-author-link:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
  border-radius: 4px;
}

.thl-controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
}

.thl-dots {
  display: flex;
  align-items: center;
}

.thl-dot-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 2rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}

.thl-dot-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 1px;
}

.thl-dot {
  position: relative;
  height: 5px;
  width: 5px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(10, 10, 10, 0.16);
  transition: width 0.28s cubic-bezier(0.77, 0, 0.175, 1), background-color 0.2s ease;
}

.thl-dot.is-on {
  width: 1.25rem;
  background: rgba(10, 10, 10, 0.12);
}

.thl-dot-btn:hover .thl-dot:not(.is-on) {
  background: rgba(10, 10, 10, 0.42);
}

.thl-dot-fill {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  transform-origin: left center;
  transform: scaleX(0);
  background: var(--color-ember, #e8363c);
}

.thl-pause-btn {
  display: grid;
  place-items: center;
  width: 1.9rem;
  height: 1.9rem;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: rgba(10, 10, 10, 0.5);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.thl-pause-btn:hover {
  color: #0a0a0a;
  background: rgba(10, 10, 10, 0.05);
}

.thl-pause-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 1px;
}

.thl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Right Column \u2014 My Marvel Top Three */
.abm-marvel {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.abm-marvel-grid {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0.5rem 0 0.25rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.35rem);
  align-items: start;
}

.abm-marvel-item {
  position: relative;
  min-width: 0;
  z-index: 1;
}

.abm-marvel-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.abm-marvel-frame {
  background: #ffffff;
  padding: 0.35rem 0.35rem 0.75rem;
  border-radius: 0.2rem;
  border: 1px solid rgba(10, 10, 10, 0.09);
  box-shadow:
    0 2px 4px rgba(10, 10, 10, 0.04),
    0 12px 24px -14px rgba(10, 10, 10, 0.22);
  transform-origin: center center;
  will-change: transform;
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.38s ease;
}

.abm-marvel-item:nth-child(1) .abm-marvel-frame {
  transform: rotate(-3deg);
}

.abm-marvel-item:nth-child(2) .abm-marvel-frame {
  transform: translateY(-6px) rotate(0.6deg);
}

.abm-marvel-item:nth-child(3) .abm-marvel-frame {
  transform: rotate(2.8deg);
}

.abm-marvel-poster {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 0.1rem;
  background: #f5f5f4;
}

.abm-marvel-poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

@media (hover: hover) {
  .abm-marvel-item:hover {
    z-index: 10;
  }
  .abm-marvel-item:hover .abm-marvel-frame {
    transform: translateY(-8px) rotate(0deg) scale(1.045);
    border-color: rgba(10, 10, 10, 0.16);
    box-shadow:
      0 6px 14px rgba(10, 10, 10, 0.07),
      0 22px 38px -16px rgba(10, 10, 10, 0.3);
  }
}

.abm-marvel-caption {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding-inline: 0.15rem;
}

.abm-marvel-name {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.28;
  color: #0a0a0a;
}

.abm-marvel-year {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.03em;
  color: rgba(10, 10, 10, 0.5);
}

@media (max-width: 960px) {
  .abm-editorial {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .abm-marvel-grid {
    max-width: 34rem;
  }
}

@media (max-width: 600px) {
  .abm-journey-timeline::before {
    top: 21px;
  }
  .abm-journey-icon {
    width: 42px;
    height: 42px;
  }
  .abm-journey-step-title {
    font-size: 0.875rem;
  }
  .abm-journey-step-sub {
    font-size: 0.625rem;
  }
  .abm-marvel-grid {
    gap: 0.6rem;
    padding-inline: 0.15rem;
  }
  .abm-marvel-frame {
    padding: 0.25rem 0.25rem 0.55rem;
  }
  .abm-marvel-name {
    font-size: 0.7rem;
  }
  .abm-marvel-year {
    font-size: 0.62rem;
  }
}

/* 02 Bookshelf \u2014 BeUI 3D Interactive Shelf (silent, zero Sound toggle) */
.abm-shelf-stage {
  width: 100%;
  padding: clamp(0.5rem, 1.5vw, 1.25rem) 0;
}

.bsh-root {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.bsh-frame {
  position: relative;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  touch-action: pan-y;
  clip-path: inset(0);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

.bsh-frame.bsh-fade {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent);
}

.bsh-scale {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
}

.bsh-list {
  position: absolute;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
  width: 0;
  list-style: none;
}

.bsh-book {
  position: absolute;
  top: 0;
  left: 0;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-pan {
  position: absolute;
  inset: 0;
  display: block;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-visual {
  pointer-events: none;
  position: absolute;
  inset: 0;
  display: block;
  transform-style: preserve-3d;
}

.bsh-pull {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transform-origin: 50% 100% 0;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-shadow {
  pointer-events: none;
  position: absolute;
  left: 0;
  display: block;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.38), rgba(0, 0, 0, 0));
  transition: opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1), transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-tilt {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transition: transform 0.18s ease-out;
}

.bsh-turn {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-spine {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  border-radius: 2px;
  padding: 12px 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: opacity 0.2s ease;
}

.bsh-spine-gloss {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.26), rgba(255, 255, 255, 0.14) 28%, rgba(255, 255, 255, 0) 55%, rgba(0, 0, 0, 0.2));
}

.bsh-spine-rule {
  pointer-events: none;
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: currentColor;
  opacity: 0.28;
}

.bsh-spine-rule-top { top: 8px; }
.bsh-spine-rule-bot { bottom: 8px; }

.bsh-spine-author {
  position: relative;
  max-height: 30%;
  min-height: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.72;
  writing-mode: vertical-rl;
}

.bsh-spine-title {
  position: relative;
  margin-top: 10px;
  min-height: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-serif, Georgia, serif);
  font-size: 13px;
  line-height: 1;
  writing-mode: vertical-rl;
}

.bsh-cover {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  border-radius: 2px 4px 4px 2px;
  text-align: left;
  transform-origin: 0 50%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: opacity 0.2s ease;
}

.bsh-face-light {
  box-shadow: inset 0 0 0 1px rgba(10, 10, 10, 0.12);
}

.bsh-cover-hinge {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.28), rgba(255, 255, 255, 0.12) 3%, rgba(0, 0, 0, 0.1) 5%, rgba(0, 0, 0, 0) 9%);
}

.bsh-cover-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 18px 18px 16px 20px;
  box-sizing: border-box;
}

.bsh-cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.72;
}

.bsh-cover-main {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-block: auto;
  padding-block: 10px;
}

.bsh-cover-bar {
  width: 24px;
  height: 2px;
  border-radius: 1px;
  opacity: 0.85;
}

.bsh-cover-title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 20px;
  line-height: 1.12;
  letter-spacing: -0.015em;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bsh-cover-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid currentColor;
  border-color: color-mix(in srgb, currentColor 22%, transparent);
}

.bsh-cover-author {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.78;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsh-cover-mark {
  font-size: 10px;
  opacity: 0.55;
  flex-shrink: 0;
}

.bsh-shade {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: #000;
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-hit {
  position: absolute;
  top: 0;
  left: 0;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  outline: none;
}

.bsh-book:has(.bsh-hit:focus-visible) .bsh-spine,
.bsh-book:has(.bsh-hit:focus-visible) .bsh-cover {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

.bsh-hint {
  margin: 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.03em;
  color: rgba(10, 10, 10, 0.52);
  text-align: center;
}

.abm-card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
  color: #0a0a0a;
}

.abm-card-sub {
  margin: 0.2rem 0 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

.abm-card-note {
  margin: 0.45rem 0 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(10, 10, 10, 0.66);
}

/* 03 Vinyl */
.abm-vinyl-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1.75rem, 5vw, 4rem);
  align-items: center;
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  border-radius: 1.5rem;
  border: 1px solid rgba(10, 10, 10, 0.12);
  background: rgba(10, 10, 10, 0.025);
}

.abm-vinyl-visual {
  position: relative;
  display: flex;
  align-items: center;
  padding-right: 4.5rem;
}

.abm-vinyl-sleeve {
  position: relative;
  z-index: 2;
  width: clamp(9.5rem, 18vw, 13.5rem);
  aspect-ratio: 1;
  border-radius: 0.75rem;
  border: 1px dashed rgba(10, 10, 10, 0.24);
  background: linear-gradient(135deg, rgba(10, 10, 10, 0.06), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
}

.abm-vinyl-disc {
  position: absolute;
  right: 0;
  width: clamp(8.75rem, 16.5vw, 12.25rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    repeating-radial-gradient(circle at center, rgba(255, 255, 255, 0.06) 0 1px, rgba(0, 0, 0, 0) 1px 6px),
    radial-gradient(circle at center, #111 0%, #09090b 68%, #1d1d21 100%);
  border: 1px solid rgba(10, 10, 10, 0.15);
  display: grid;
  place-items: center;
}

.abm-vinyl-label {
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-ember, #e8363c);
  display: grid;
  place-items: center;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.5625rem;
  letter-spacing: 0.08em;
  color: #fff;
}

.abm-vinyl-title {
  margin: 0.25rem 0 0;
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  color: #0a0a0a;
}

.abm-vinyl-artist {
  margin: 0.5rem 0 1.25rem;
  font-size: 0.95rem;
  color: rgba(10, 10, 10, 0.66);
}

.abm-vinyl-controls-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.abm-vinyl-chip {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.16);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  color: rgba(10, 10, 10, 0.72);
}

/* 04 Photography \u2014 Scroll-driven 3D Lens (3 stages) + Editorial Carousel */
.abm-lens-section {
  background: #ffffff;
}

.apl-track {
  position: relative;
  width: 100%;
  max-width: 100%;
  height: 460svh;
  overflow-x: clip;
  background: #ffffff;
}

.apl-sticky {
  --apl-home: 1;
  --apl-inspect: 0;
  --apl-sample: 0;
  --apl-accent: var(--color-ember, #e8363c);
  --apl-gutter: clamp(1.25rem, 4.7vw, 4.5rem);
  position: sticky;
  top: 0;
  width: 100%;
  max-width: 100%;
  height: 100svh;
  overflow: hidden;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.apl-shadow {
  position: absolute;
  pointer-events: none;
  left: 68.1%;
  top: calc(50% + min(17vw, 24svh));
  width: min(62vw, 90svh);
  aspect-ratio: 4.65;
  transform: translate(-50%, -50%) skewY(-10deg);
  transform-origin: 0 0;
  opacity: 0;
  will-change: transform, opacity;
  background:
    radial-gradient(ellipse 32.26% 22.5%, #000c, #02020299 50%, transparent 100%),
    radial-gradient(ellipse 38.39% 36% at 52.5% 45%, #0008, #01010255 47%, transparent 100%),
    radial-gradient(ellipse 48.71% 48%, #03030350, transparent);
}

.apl-sticky[data-ready="true"] .apl-shadow {
  width: 930px;
  left: 0;
  top: 0;
}

.apl-rear-shadow {
  opacity: 0;
}

.apl-canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: auto;
  cursor: grab;
  touch-action: pan-y pinch-zoom;
  background: transparent;
}

.apl-canvas:active {
  cursor: grabbing;
}

.apl-sticky[data-view="2"] .apl-canvas,
.apl-sticky[data-fallback="true"] .apl-canvas {
  pointer-events: none;
  cursor: auto;
}

.apl-sticky[data-fallback="true"] .apl-canvas {
  visibility: hidden;
}

.apl-canvas:focus-visible {
  outline: 2px solid var(--apl-accent);
  outline-offset: -4px;
}

.apl-fallback-img {
  position: absolute;
  left: 50%;
  top: 48%;
  transform: translate(-50%, -50%);
  width: min(82vw, 72svh);
  max-height: 70svh;
  object-fit: contain;
  pointer-events: none;
  z-index: 1;
}

/* Top Stage Navigation \u2014 editorial sans-serif, subtle active pill, zero red dots */
.apl-stage-nav {
  position: absolute;
  top: clamp(5rem, 9svh, 6.25rem);
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(10, 10, 10, 0.09);
  box-shadow: 0 2px 10px -6px rgba(10, 10, 10, 0.14);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  white-space: nowrap;
}

.apl-stage-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.48rem 1rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1;
  color: rgba(10, 10, 10, 0.56);
  cursor: pointer;
  transition: color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
}

.apl-stage-btn:hover {
  color: #0a0a0a;
  background: rgba(10, 10, 10, 0.045);
}

.apl-stage-btn[aria-current="step"] {
  color: #ffffff;
  background: #0a0a0a;
  box-shadow: 0 2px 6px -2px rgba(10, 10, 10, 0.28);
}

.apl-stage-btn:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

/* Overline label */
.apl-overline {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: clamp(0.65rem, 0.8vw, 0.75rem);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.56);
}

.apl-overline::before {
  content: "";
  width: 1.5rem;
  height: 1.5px;
  background: var(--apl-accent);
}

.apl-overline-center {
  justify-content: center;
}

/* Stage 01 \u2014 Overview */
.apl-overview {
  position: absolute;
  top: 50%;
  left: var(--apl-gutter);
  z-index: 3;
  max-width: min(36vw, 28rem);
  pointer-events: none;
  opacity: var(--apl-home, 1);
  transform: translate(calc(-6% + 6% * var(--apl-home, 1)), -50%);
  will-change: opacity, transform;
}

.apl-hero-spec {
  margin: 0.35rem 0 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(3.5rem, min(8.2vw, 14svh), 7.5rem);
  font-weight: 500;
  line-height: 0.94;
  letter-spacing: -0.06em;
  color: #0a0a0a;
}

.apl-hero-spec span {
  display: block;
  font-weight: 300;
  letter-spacing: -0.04em;
  color: rgba(10, 10, 10, 0.42);
}

.apl-overview-note {
  margin: 1rem 0 1.4rem;
  max-width: 24rem;
  font-size: clamp(0.84rem, 1vw, 0.95rem);
  line-height: 1.55;
  color: rgba(10, 10, 10, 0.62);
}

.apl-action {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  height: 2.75rem;
  padding: 0 1.3rem;
  border-radius: 999px;
  border: 1px solid #0a0a0a;
  background: #0a0a0a;
  color: #ffffff;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  pointer-events: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.apl-sticky[data-interactive="home"] .apl-action {
  pointer-events: auto;
}

.apl-action:hover {
  background: var(--apl-accent);
  border-color: var(--apl-accent);
}

.apl-action:focus-visible {
  outline: 2px solid var(--apl-accent);
  outline-offset: 3px;
}

/* Stage 02 \u2014 Inside the lens */
.apl-breakdown {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: max(0.001, var(--apl-inspect, 0));
  will-change: opacity;
}

.apl-stage-head {
  position: absolute;
  top: clamp(8.25rem, 15svh, 9.75rem);
  left: 0;
  right: 0;
  text-align: center;
  pointer-events: none;
}

.apl-pin {
  position: absolute;
  z-index: 3;
  top: var(--apl-pin-y, 50%);
  left: var(--apl-pin-x, 50%);
  width: 10px;
  height: 10px;
  border: 2px solid #ffffff;
  background: var(--apl-accent);
  border-radius: 999px;
  box-shadow: 0 0 0 6px rgba(232, 54, 60, 0.22);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.apl-inspect {
  position: absolute;
  bottom: clamp(4.25rem, 9svh, 5.5rem);
  left: 50%;
  transform: translateX(-50%);
  width: min(100% - clamp(2rem, 5vw, 5rem), 38rem);
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.05rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(10, 10, 10, 0.1);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow:
    0 2px 6px rgba(10, 10, 10, 0.03),
    0 18px 40px -22px rgba(10, 10, 10, 0.22);
  pointer-events: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.apl-sticky[data-interactive="parts"] .apl-inspect {
  pointer-events: auto;
}

.apl-sticky[data-interactive="parts"] .apl-inspect:hover {
  border-color: rgba(10, 10, 10, 0.16);
  box-shadow:
    0 4px 10px rgba(10, 10, 10, 0.04),
    0 22px 46px -22px rgba(10, 10, 10, 0.26);
}

.apl-part-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.18rem;
  text-align: center;
  padding-inline: 0.35rem;
}

.apl-part-meta {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.44);
}

.apl-part-copy strong {
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: #0a0a0a;
}

.apl-part-desc {
  font-size: 0.8rem;
  line-height: 1.4;
  color: rgba(10, 10, 10, 0.6);
  max-width: 30rem;
}

.apl-nav-btn {
  width: 2.45rem;
  height: 2.45rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.12);
  background: #fafafa;
  color: #0a0a0a;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.18s ease;
}

.apl-nav-btn:hover {
  background: #0a0a0a;
  border-color: #0a0a0a;
  color: #ffffff;
  transform: scale(1.04);
}

.apl-nav-btn:active {
  transform: scale(0.96);
}

.apl-nav-btn:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

/* Stage 03 \u2014 Depth of Field */
.apl-lab {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: max(0.001, var(--apl-sample, 0));
  transform: translateY(calc(12px - 12px * var(--apl-sample, 0)));
  will-change: opacity, transform;
}

.apl-setting {
  position: absolute;
  left: 26.7%;
  top: 66%;
  transform: translateX(-50%);
  width: min(32vw, 28rem);
  text-align: center;
}

.apl-fstop {
  display: block;
  margin-top: 0.35rem;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: clamp(2.1rem, 3.4vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.055em;
  color: #0a0a0a;
}

.apl-dial {
  position: relative;
  width: 100%;
  margin: 0.9rem 0 0.45rem;
}

.apl-ticks,
.apl-numbers {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  position: relative;
}

.apl-ticks {
  height: 24px;
}

.apl-ticks i {
  background: rgba(10, 10, 10, 0.25);
  width: 1px;
  height: 7px;
}

.apl-ticks .apl-minor {
  height: 11px;
}

.apl-ticks .apl-major {
  height: 18px;
  background: rgba(10, 10, 10, 0.65);
}

.apl-ticks b {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 25px;
  transform: translateX(28.57%);
  pointer-events: none;
}

.apl-ticks b::before {
  content: "";
  position: absolute;
  left: -1.5px;
  width: 3px;
  height: 100%;
  background: var(--apl-accent);
  border-radius: 1px;
}

.apl-numbers {
  margin: 0 -16px;
}

.apl-numbers button {
  width: 36px;
  height: 32px;
  border: 0;
  background: transparent;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.78rem;
  color: rgba(10, 10, 10, 0.56);
  cursor: pointer;
}

.apl-numbers button[aria-pressed="true"] {
  color: var(--apl-accent);
  font-weight: 600;
}

.apl-dial input {
  appearance: none;
  display: block;
  position: absolute;
  width: calc(100% + 28px);
  height: 38px;
  left: -14px;
  top: -8px;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}

.apl-dial:has(input:focus-visible) {
  outline: 2px solid var(--apl-accent);
  outline-offset: 4px;
  border-radius: 6px;
}

.apl-dial-note {
  margin: 0.35rem 0 0;
  font-size: 0.8rem;
  line-height: 1.45;
  color: rgba(10, 10, 10, 0.58);
}

.apl-sticky[data-interactive="lab"] .apl-dial,
.apl-sticky[data-interactive="lab"] .apl-photo a,
.apl-sticky[data-interactive="lab"] .apl-frame button {
  pointer-events: auto;
}

.apl-photo {
  margin: 0;
  position: absolute;
  top: 52%;
  left: 71%;
  width: min(46vw, 82svh);
  transform: translate(-50%, -48%);
}

.apl-frame {
  position: relative;
  container-type: inline-size;
  overflow: hidden;
  border-radius: 1rem;
  box-shadow: 0 22px 54px -20px rgba(10, 10, 10, 0.28);
  background: #252527;
}

.apl-frame img,
.apl-frame canvas,
.apl-background,
.apl-defocus,
.apl-distant {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  user-select: none;
  pointer-events: none;
}

.apl-frame canvas {
  will-change: opacity;
}

.apl-distant {
  opacity: 0;
  transition: opacity 0.32s ease;
}

.apl-frame[data-far="true"] .apl-distant {
  opacity: 1;
}

.apl-defocus {
  mask-image: radial-gradient(ellipse 16% 49% at 50% 61%, black 71%, transparent 100%), linear-gradient(transparent 64%, black 83%);
  -webkit-mask-image: radial-gradient(ellipse 16% 49% at 50% 61%, black 71%, transparent 100%), linear-gradient(transparent 64%, black 83%);
}

.apl-frame .apl-ground {
  mask-image: linear-gradient(transparent 67%, black 82%);
  -webkit-mask-image: linear-gradient(transparent 67%, black 82%);
}

.apl-refocus,
.apl-retry {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: crosshair;
  outline-offset: -4px;
}

.apl-retry {
  color: #ffffff;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8rem;
  cursor: pointer;
}

.apl-sight {
  position: absolute;
  top: 43%;
  left: 50%;
  width: 21%;
  height: 37%;
  transform: translate(-50%, -50%);
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4));
  transition: top 0.32s ease, left 0.32s ease, width 0.32s ease, height 0.32s ease;
}

.apl-frame[data-far="true"] .apl-sight {
  left: 27%;
  top: 41%;
  width: 23%;
  height: 28%;
}

.apl-sight i {
  border: solid rgba(255, 255, 255, 0.9);
  border-width: 1.5px 0 0 1.5px;
  width: clamp(10px, 2.2cqw, 18px);
  aspect-ratio: 1;
}

.apl-sight i:nth-child(even) {
  justify-self: end;
  scale: -1 1;
}

.apl-sight i:nth-child(n + 3) {
  align-self: end;
  transform: scaleY(-1);
}

.apl-focus-caption {
  position: absolute;
  bottom: 5%;
  left: 4%;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(16, 17, 20, 0.86);
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  color: #ffffff;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(0.68rem, 2cqw, 0.82rem);
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.apl-focus-caption span {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--apl-accent);
}

.apl-figcaption {
  margin-top: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.6);
}

.apl-figcaption a {
  color: rgba(10, 10, 10, 0.56);
  text-decoration: none;
  font-family: var(--font-sans, system-ui, sans-serif);
}

.apl-figcaption a:hover {
  color: var(--apl-accent);
  text-decoration: underline;
}

/* Bottom Hint & Reset (scroll progress indicator removed) */
.apl-footer-bar {
  position: absolute;
  left: var(--apl-gutter);
  right: var(--apl-gutter);
  bottom: clamp(1rem, 2.8svh, 1.75rem);
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  pointer-events: none;
}

.apl-footer-hint {
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 0.72rem;
  font-weight: 450;
  letter-spacing: 0.01em;
  color: rgba(10, 10, 10, 0.48);
}

.apl-footer-right {
  display: inline-flex;
  align-items: center;
  pointer-events: auto;
}

.apl-reset-btn {
  width: 2rem;
  height: 2rem;
}

/* Portrait (Tablet / Mobile) */
.apl-sticky[data-portrait="true"] .apl-overview {
  top: 23%;
  left: 0;
  right: 0;
  max-width: none;
  padding-inline: 1.25rem;
  text-align: center;
  transform: translateY(-50%);
}

.apl-sticky[data-portrait="true"] .apl-overline {
  justify-content: center;
}

.apl-sticky[data-portrait="true"] .apl-hero-spec {
  font-size: min(14vw, 8.2svh);
}

.apl-sticky[data-portrait="true"] .apl-hero-spec span {
  display: inline;
  margin-left: 0.22em;
}

.apl-sticky[data-portrait="true"] .apl-overview-note {
  margin: 0.65rem auto 0;
  max-width: 20rem;
  font-size: 0.8rem;
}

.apl-sticky[data-portrait="true"] .apl-action {
  display: none;
}

.apl-sticky[data-portrait="true"] .apl-setting {
  top: 41%;
  left: 50%;
  width: min(82vw, 24rem);
}

.apl-sticky[data-portrait="true"] .apl-dial-note {
  display: none;
}

.apl-sticky[data-portrait="true"] .apl-photo {
  left: 50%;
  top: 71%;
  width: min(88vw, 46svh);
  transform: translate(-50%, -50%);
}

.apl-sticky[data-portrait="true"] .apl-stage-head {
  top: 7.25rem;
}

@media (max-width: 767px) {
  .apl-track {
    height: 420svh;
  }
  .apl-stage-nav {
    top: 4.9rem;
    gap: 0.15rem;
    padding: 0.24rem;
  }
  .apl-stage-btn {
    padding: 0.42rem 0.72rem;
    font-size: 0.68rem;
    letter-spacing: -0.005em;
  }
  .apl-inspect {
    border-radius: 1.75rem;
    padding: 0.7rem 0.75rem;
    gap: 0.55rem;
    bottom: 4.25rem;
  }
  .apl-part-copy strong {
    font-size: 0.88rem;
  }
  .apl-part-desc {
    font-size: 0.72rem;
  }
  .apl-nav-btn {
    width: 2.15rem;
    height: 2.15rem;
  }
  .apl-footer-hint {
    font-size: 0.65rem;
  }
  /* Mobile-only Depth of Field vertical spacing: prevent overlap between f-stop numbers and image/focus control */
  .apl-sticky[data-portrait="true"] .apl-setting {
    top: 37%;
  }
  .apl-sticky[data-portrait="true"] .apl-photo {
    top: 74%;
    width: min(88vw, 41svh);
  }
  .apl-fstop {
    font-size: 1.85rem;
  }
  .apl-numbers button {
    font-size: 0.68rem;
    width: 28px;
  }
}

.abm-lens-gallery {
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

/* 35mm WebGL2 Film Reel (visual-only photography strip below Section 04 lens) */
.abm-film-reel-slot {
  position: relative;
  width: 100%;
  max-width: 100%;
  margin-top: clamp(2rem, 4vw, 3.25rem);
  padding-block: clamp(3.5rem, 8svh, 5.5rem);
  overflow-x: clip;
  overflow-y: visible;
  background: #ffffff;
}

.flr-root {
  position: relative;
  width: 100%;
  max-width: 100%;
}

.flr-band {
  position: relative;
  width: 100%;
  height: 36svh;
  min-height: 15rem;
  max-height: 24rem;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.flr-band[data-dragging] {
  cursor: grabbing;
}

.flr-band[data-over] {
  cursor: pointer;
}

.flr-canvas {
  pointer-events: none;
  position: absolute;
  left: 0;
  right: 0;
  top: -45%;
  width: 100%;
  height: 190%;
  opacity: 0;
  transition: opacity 0.65s ease;
}

.flr-canvas.is-ready {
  opacity: 1;
}

.flr-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  list-style: none;
}

.flr-plain {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 1.5rem clamp(1rem, 4vw, 2.5rem);
  background: #121212;
  scrollbar-width: none;
}

.flr-plain::-webkit-scrollbar {
  display: none;
}

.flr-plain-item {
  flex: 0 0 min(70vw, 24rem);
  padding: 0;
  border: 0;
  background: transparent;
  scroll-snap-align: center;
  cursor: pointer;
}

.flr-plain-item img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 3px;
}

@media (max-width: 767px) {
  .abm-film-reel-slot {
    padding-block: clamp(2.5rem, 6svh, 4rem);
  }
  .flr-band {
    height: 36svh;
    min-height: 13.5rem;
  }
}

/* Editorial Horizontal Photography Carousel */
.pcr-root {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  width: 100%;
  max-width: 100%;
}

.pcr-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.pcr-counter {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
  color: rgba(10, 10, 10, 0.56);
}

.pcr-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pcr-btn {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.16);
  background: #ffffff;
  color: #0a0a0a;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
}

.pcr-btn:hover:not(:disabled) {
  background: #0a0a0a;
  border-color: #0a0a0a;
  color: #ffffff;
}

.pcr-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.pcr-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

.pcr-viewport {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y pan-x;
  cursor: grab;
  padding-bottom: 0.25rem;
}

.pcr-viewport::-webkit-scrollbar {
  display: none;
}

.pcr-viewport.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
  scroll-behavior: auto;
}

.pcr-viewport:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 4px;
  border-radius: 0.5rem;
}

.pcr-track {
  display: flex;
  align-items: flex-end;
  gap: clamp(1rem, 2vw, 1.75rem);
  width: max-content;
  max-width: none;
}

.pcr-slide {
  margin: 0;
  flex: 0 0 auto;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.pcr-ratio-wide {
  width: clamp(17rem, 52vw, 40rem);
}

.pcr-ratio-square {
  width: clamp(15rem, 34vw, 26rem);
}

.pcr-ratio-tall {
  width: clamp(14rem, 28vw, 22rem);
}

.pcr-frame {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 0.5rem;
  border: 1px dashed rgba(10, 10, 10, 0.18);
  background: #fafafa;
  display: grid;
  place-items: center;
}

.pcr-ratio-wide .pcr-frame {
  aspect-ratio: 16 / 10;
}

.pcr-ratio-square .pcr-frame {
  aspect-ratio: 1 / 1;
}

.pcr-ratio-tall .pcr-frame {
  aspect-ratio: 4 / 5;
}

.pcr-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.pcr-caption {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

.pcr-dots {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.pcr-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.18);
  cursor: pointer;
  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.pcr-dot.is-active {
  width: 22px;
  background: var(--color-ember, #e8363c);
}

.pcr-dot:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

@media (max-width: 767px) {
  .apl-track {
    height: 220svh;
  }
  .apl-inspect {
    border-radius: 1rem;
    padding: 0.55rem 0.6rem;
    gap: 0.45rem;
  }
  .apl-part-copy strong {
    font-size: 0.82rem;
  }
  .apl-part-copy span {
    font-size: 0.7rem;
  }
  .apl-reset-btn {
    display: none;
  }
  .pcr-ratio-wide,
  .pcr-ratio-square,
  .pcr-ratio-tall {
    width: 82vw;
  }
}

.abm-photo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-photo-tile {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-photo-frame {
  aspect-ratio: 16 / 10;
  border-radius: 1rem;
  border: 1px dashed rgba(10, 10, 10, 0.2);
  background: linear-gradient(155deg, rgba(10, 10, 10, 0.045), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
}

.abm-photo-caption {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

/* 05 Cinema */
.abm-cinema-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-film-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.abm-film-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.9rem;
  border: 1px dashed rgba(10, 10, 10, 0.22);
  background: linear-gradient(160deg, rgba(10, 10, 10, 0.05), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

.abm-spidey-block {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: 1.25rem;
  border: 1px solid rgba(232, 54, 60, 0.35);
  background: linear-gradient(135deg, rgba(232, 54, 60, 0.06), rgba(10, 10, 10, 0.015));
}

.abm-spidey-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.abm-spidey-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 500;
  color: #0a0a0a;
}

.abm-spidey-tag {
  margin-left: auto;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-ember, #e8363c);
}

.abm-spidey-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.abm-spidey-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.75rem;
  border: 1px dashed rgba(232, 54, 60, 0.38);
  background: rgba(10, 10, 10, 0.03);
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

/* Bottom Return */
.abm-bottom-return {
  padding-top: clamp(3rem, 6vw, 5rem);
  background: #ffffff;
}

.abm-bottom-return-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

.abm-bottom-note {
  margin: 0;
  font-size: 0.95rem;
  color: rgba(10, 10, 10, 0.62);
}

@media (max-width: 1023px) {
  .abm-about-grid {
    grid-template-columns: 1fr;
  }
  .abm-portrait-frame {
    max-width: 22rem;
  }
}

@media (max-width: 767px) {
  [data-about-modes="entry-mount"] {
    /* On mobile keep the switch compact and top-right, at the same offset as
       the personal return button, above the profile card heading. The right
       edge aligns to the same centered .abm-wrap column as the personal button. */
    top: clamp(5.5rem, 8vw, 7rem);
    right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  }
  [data-about-modes="entry-mount"] .gab {
    /* Compact mobile switch: reduced height, padding, font-size, and arrow
       spacing, while preserving the blue glass surface and hover/press state. */
    width: auto;
    height: 2.5rem;
    padding: 0 1rem;
    font-size: 0.8125rem;
    gap: 0.4rem;
    justify-content: center;
    white-space: nowrap;
  }
  [data-about-modes="entry-mount"] .gab-arrow {
    margin-left: 0.3rem;
    font-size: 0.9em;
  }
  [data-about-modes="entry-mount"] .gab-label-full {
    display: none;
  }
  [data-about-modes="entry-mount"] .gab-label-short {
    display: inline;
  }
  .abm-vinyl-panel {
    grid-template-columns: 1fr;
    text-align: left;
  }
  .abm-photo-grid,
  .abm-cinema-grid,
  .abm-spidey-grid,
  .abm-meta-grid {
    grid-template-columns: 1fr;
  }
  .abm-top-return-inner {
    /* Stack the return button at the top-right (same coordinates as the public
       switch) with the mode pill beneath it, rather than wrapping the button
       to a second line left-aligned. */
    flex-direction: column-reverse;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .abm-btn,
  .abm-btn-icon,
  .bsh-book,
  .bsh-pan,
  .bsh-pull,
  .bsh-turn,
  .bsh-tilt,
  .bsh-shadow,
  .bsh-shade,
  .abm-marvel-frame,
  .abm-marvel-poster img,
  .thl-quote,
  .thl-author,
  .thl-dot,
  .thl-author-link,
  .thl-pause-btn {
    transition: none;
  }
  .abm-marvel-item:hover .abm-marvel-frame,
  .abm-marvel-item:hover .abm-marvel-poster img {
    transform: none;
  }
}
`,Ye=null,Ax=null,Cx=!1;function q2(){let e=window.location.pathname;return e==="/about"||e==="/about/"||e==="/about.html"}function Lx(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Y4(){if(!document.head||document.querySelector('style[data-about-modes-css="1"]'))return;let e=document.createElement("style");e.setAttribute("data-about-modes-css","1"),e.textContent=q4,document.head.appendChild(e)}function Ko(e){let t=Lx();e.entryRoot.render((0,Dx.jsx)(k2,{onEnter:Z4,isTransitioning:e.transitioning})),e.personalRoot.render((0,Dx.jsx)(H2,{onExit:J4,isActive:e.mode==="personal",isTransitioning:e.transitioning,reducedMotion:t}))}function Y2(e){let t=new Set;Array.from(e.children).forEach(i=>{i instanceof HTMLElement&&i.tagName==="SECTION"&&t.add(i)});let n=document.querySelector("main#main");if(n)for(let i of["#experience-timeline","#contribution-skyline"]){let a=n.querySelector(i);a&&!a.closest('[data-about-modes="personal-mount"]')&&t.add(a)}return Array.from(t)}function Z4(){if(!Ye||Ye.mode==="personal")return;let e=Ye;e.transitioning=!0,e.savedScrollY=window.scrollY,e.publicSections=Y2(e.pageEl),Ko(e);let t=Lx();if(Qe.set(e.personalContainer,{clearProps:"all"}),t){e.publicSections.forEach(i=>{Qe.set(i,{clearProps:"all"}),i.hidden=!0,i.setAttribute("aria-hidden","true")}),e.personalContainer.hidden=!1,e.personalContainer.setAttribute("aria-hidden","false"),e.mode="personal",e.transitioning=!1,window.scrollTo({top:0,behavior:"auto"}),Ko(e);return}window.scrollTo({top:0,behavior:"auto"}),e.personalContainer.hidden=!1,e.personalContainer.setAttribute("aria-hidden","false"),Qe.set(e.personalContainer,{position:"fixed",top:0,left:0,right:0,bottom:0,overflowY:"auto",opacity:0,clearProps:"transform,filter,visibility"}),Qe.timeline({onComplete:()=>{e.publicSections.forEach(i=>{i.hidden=!0,i.setAttribute("aria-hidden","true"),Qe.set(i,{clearProps:"all"})}),Qe.set(e.personalContainer,{clearProps:"all"}),e.mode="personal",e.transitioning=!1,window.scrollTo({top:0,behavior:"auto"}),Ko(e)}}).to(e.publicSections,{opacity:0,duration:.32,ease:"power2.inOut"},0).to(e.personalContainer,{opacity:1,duration:.42,ease:"power2.inOut"},.06)}function J4(){if(!Ye||Ye.mode==="public")return;let e=Ye;e.transitioning=!0,Ko(e);let t=Lx();if(Qe.set(e.personalContainer,{clearProps:"all"}),t){e.personalContainer.hidden=!0,e.personalContainer.setAttribute("aria-hidden","true"),e.publicSections.forEach(i=>{Qe.set(i,{clearProps:"all"}),i.hidden=!1,i.removeAttribute("aria-hidden")}),e.mode="public",e.transitioning=!1,window.scrollTo({top:e.savedScrollY,behavior:"auto"}),Ko(e);return}window.scrollTo({top:e.savedScrollY,behavior:"auto"}),e.publicSections.forEach(i=>{Qe.set(i,{clearProps:"all"}),i.hidden=!1,i.removeAttribute("aria-hidden"),Qe.set(i,{opacity:0})}),Qe.set(e.personalContainer,{position:"fixed",top:0,left:0,right:0,bottom:0,overflowY:"auto",clearProps:"transform,filter,visibility"}),Qe.timeline({onComplete:()=>{Qe.set(e.personalContainer,{clearProps:"all"}),e.personalContainer.hidden=!0,e.personalContainer.setAttribute("aria-hidden","true"),e.publicSections.forEach(i=>{Qe.set(i,{clearProps:"all"})}),e.mode="public",e.transitioning=!1,window.scrollTo({top:e.savedScrollY,behavior:"auto"}),Ko(e)}}).to(e.personalContainer,{opacity:0,duration:.32,ease:"power2.inOut"},0).to(e.publicSections,{opacity:1,duration:.42,ease:"power2.inOut"},.06)}function o0(){if(Ye){Ye.publicSections.forEach(e=>{e.hidden=!1,e.removeAttribute("aria-hidden"),Qe.set(e,{clearProps:"opacity,transform"})}),document.documentElement.classList.remove("abm-mode-stable");try{Ye.entryRoot.unmount()}catch{}try{Ye.personalRoot.unmount()}catch{}Ye.entryContainer.isConnected&&Ye.entryContainer.remove(),Ye.personalContainer.isConnected&&Ye.personalContainer.remove(),Ye=null}}function Z2(){if(!q2()){o0();return}let e=document.querySelector('main#main > [data-page="true"]');if(!e){o0();return}if(Ye&&Ye.pageEl===e&&Ye.entryContainer.isConnected&&Ye.personalContainer.isConnected)return;o0(),Y4();let t=e.querySelector('section[data-tone="ink"]'),n=t?.querySelector(".wrap");if(!t||!n)return;let i=Y2(e);if(i.length===0)return;let a=n.querySelector('[data-about-modes="entry-mount"]'),r=a??document.createElement("div");a||(r.setAttribute("data-about-modes","entry-mount"),n.appendChild(r));let s=document.createElement("div");s.style.display="contents",r.replaceChildren(s);let o=e.querySelector('[data-about-modes="personal-mount"]'),l=o??document.createElement("div");o||(l.setAttribute("data-about-modes","personal-mount"),l.setAttribute("role","region"),l.setAttribute("aria-label","Beyond the Screen personal mode"),l.hidden=!0,l.setAttribute("aria-hidden","true"),e.appendChild(l));let c=(0,Rx.createRoot)(s),u=(0,Rx.createRoot)(l);document.documentElement.classList.add("abm-mode-stable"),Ye={pageEl:e,entryContainer:r,personalContainer:l,entryRoot:c,personalRoot:u,publicSections:i,mode:"public",transitioning:!1,savedScrollY:0},Ko(Ye)}function G2(){Cx||(Cx=!0,queueMicrotask(()=>{Cx=!1,Z2()}))}var qc=null,Nx=!1;function V2(){return!document.querySelector("next-route-announcer")?!1:!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.contains("lenis")}function K4(){qc&&(qc.disconnect(),qc=null)}function X2(){Nx||(Nx=!0,K4(),Z2(),!Ax&&document.body&&(Ax=new MutationObserver(()=>{if(!q2()){Ye&&o0();return}let e=document.querySelector('main#main > [data-page="true"]');(!e||!Ye||Ye.pageEl!==e||!Ye.entryContainer.isConnected)&&G2()}),Ax.observe(document.body,{childList:!0,subtree:!0})),window.addEventListener("popstate",G2,{passive:!0}))}function W2(){if(!Nx){if(V2()){window.setTimeout(X2,0);return}window.MutationObserver&&!qc&&(qc=new MutationObserver(()=>{V2()&&window.setTimeout(X2,0)}),qc.observe(document.documentElement,{attributes:!0,attributeFilter:["class"],childList:!0,subtree:!0}))}}document.readyState==="complete"?W2():window.addEventListener("load",W2,{once:!0});})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

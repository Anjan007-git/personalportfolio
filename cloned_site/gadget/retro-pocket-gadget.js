"use strict";(()=>{var dT=Object.create;var wv=Object.defineProperty;var pT=Object.getOwnPropertyDescriptor;var mT=Object.getOwnPropertyNames;var gT=Object.getPrototypeOf,_T=Object.prototype.hasOwnProperty;var _s=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var vT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of mT(t))!_T.call(e,s)&&s!==n&&wv(e,s,{get:()=>t[s],enumerable:!(i=pT(t,s))||i.enumerable});return e};var vr=(e,t,n)=>(n=e!=null?dT(gT(e)):{},vT(t||!e||!e.__esModule?wv(n,"default",{value:e,enumerable:!0}):n,e));var Hv=_s(Jt=>{"use strict";var Xp=Symbol.for("react.transitional.element"),yT=Symbol.for("react.portal"),xT=Symbol.for("react.fragment"),ST=Symbol.for("react.strict_mode"),MT=Symbol.for("react.profiler"),bT=Symbol.for("react.consumer"),ET=Symbol.for("react.context"),TT=Symbol.for("react.forward_ref"),AT=Symbol.for("react.suspense"),wT=Symbol.for("react.memo"),Lv=Symbol.for("react.lazy"),RT=Symbol.for("react.activity"),CT=Symbol.for("react.view_transition"),Rv=Symbol.iterator;function NT(e){return e===null||typeof e!="object"?null:(e=Rv&&e[Rv]||e["@@iterator"],typeof e=="function"?e:null)}var Uv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ov=Object.assign,Iv={};function co(e,t,n){this.props=e,this.context=t,this.refs=Iv,this.updater=n||Uv}co.prototype.isReactComponent={};co.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};co.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Pv(){}Pv.prototype=co.prototype;function Wp(e,t,n){this.props=e,this.context=t,this.refs=Iv,this.updater=n||Uv}var qp=Wp.prototype=new Pv;qp.constructor=Wp;Ov(qp,co.prototype);qp.isPureReactComponent=!0;var Cv=Array.isArray;function kp(){}var ze={H:null,A:null,T:null,S:null},Bv=Object.prototype.hasOwnProperty;function Yp(e,t,n){var i=n.ref;return{$$typeof:Xp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function DT(e,t){return Yp(e.type,t,e.props)}function Zp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xp}function LT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Nv=/\/+/g;function Vp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?LT(""+e.key):t.toString(36)}function UT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(kp,kp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function lo(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Xp:case yT:r=!0;break;case Lv:return r=e._init,lo(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Vp(e,0):i,Cv(s)?(n="",r!=null&&(n=r.replace(Nv,"$&/")+"/"),lo(s,t,n,"",function(c){return c})):s!=null&&(Zp(s)&&(s=DT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Nv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Cv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Vp(i,l),r+=lo(i,t,n,a,s);else if(l=NT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Vp(i,l++),r+=lo(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return lo(UT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function ih(e,t,n){if(e==null)return e;var i=[],s=0;return lo(e,i,"","",function(a){return t.call(n,a,s++)}),i}function OT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Dv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function zv(e){var t=ze.T,n={};n.types=t!==null?t.types:null,ze.T=n;try{var i=e(),s=ze.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(kp,Dv)}catch(a){Dv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),ze.T=t}}function Fv(e){var t=ze.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else zv(Fv.bind(null,e))}var IT={map:ih,forEach:function(e,t,n){ih(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ih(e,function(){t++}),t},toArray:function(e){return ih(e,function(t){return t})||[]},only:function(e){if(!Zp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Jt.Activity=RT;Jt.Children=IT;Jt.Component=co;Jt.Fragment=xT;Jt.Profiler=MT;Jt.PureComponent=Wp;Jt.StrictMode=ST;Jt.Suspense=AT;Jt.ViewTransition=CT;Jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ze;Jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ze.H.useMemoCache(e)}};Jt.addTransitionType=Fv;Jt.cache=function(e){return function(){return e.apply(null,arguments)}};Jt.cacheSignal=function(){return null};Jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Ov({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!Bv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return Yp(e.type,s,i)};Jt.createContext=function(e){return e={$$typeof:ET,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:bT,_context:e},e};Jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)Bv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Yp(e,a,s)};Jt.createRef=function(){return{current:null}};Jt.forwardRef=function(e){return{$$typeof:TT,render:e}};Jt.isValidElement=Zp;Jt.lazy=function(e){return{$$typeof:Lv,_payload:{_status:-1,_result:e},_init:OT}};Jt.memo=function(e,t){return{$$typeof:wT,type:e,compare:t===void 0?null:t}};Jt.startTransition=zv;Jt.unstable_useCacheRefresh=function(){return ze.H.useCacheRefresh()};Jt.use=function(e){return ze.H.use(e)};Jt.useActionState=function(e,t,n){return ze.H.useActionState(e,t,n)};Jt.useCallback=function(e,t){return ze.H.useCallback(e,t)};Jt.useContext=function(e){return ze.H.useContext(e)};Jt.useDebugValue=function(){};Jt.useDeferredValue=function(e,t){return ze.H.useDeferredValue(e,t)};Jt.useEffect=function(e,t){return ze.H.useEffect(e,t)};Jt.useEffectEvent=function(e){return ze.H.useEffectEvent(e)};Jt.useId=function(){return ze.H.useId()};Jt.useImperativeHandle=function(e,t,n){return ze.H.useImperativeHandle(e,t,n)};Jt.useInsertionEffect=function(e,t){return ze.H.useInsertionEffect(e,t)};Jt.useLayoutEffect=function(e,t){return ze.H.useLayoutEffect(e,t)};Jt.useMemo=function(e,t){return ze.H.useMemo(e,t)};Jt.useOptimistic=function(e,t){return ze.H.useOptimistic(e,t)};Jt.useReducer=function(e,t,n){return ze.H.useReducer(e,t,n)};Jt.useRef=function(e){return ze.H.useRef(e)};Jt.useState=function(e){return ze.H.useState(e)};Jt.useSyncExternalStore=function(e,t,n){return ze.H.useSyncExternalStore(e,t,n)};Jt.useTransition=function(){return ze.H.useTransition()};Jt.version="19.3.1"});var Kl=_s((vU,Gv)=>{"use strict";Gv.exports=Hv()});var Qv=_s(Ze=>{"use strict";function jp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<sh(s,t))e[i]=t,e[n]=s,n=i;else break t}}function vs(e){return e.length===0?null:e[0]}function rh(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>sh(o,n))l<s&&0>sh(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>sh(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function sh(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Vv=performance,Ze.unstable_now=function(){return Vv.now()}):(Jp=Date,kv=Jp.now(),Ze.unstable_now=function(){return Jp.now()-kv});var Vv,Jp,kv,Ws=[],Ma=[],PT=1,Ci=null,Bn=3,$p=!1,Ql=!1,jl=!1,tm=!1,qv=typeof setTimeout=="function"?setTimeout:null,Yv=typeof clearTimeout=="function"?clearTimeout:null,Xv=typeof setImmediate<"u"?setImmediate:null;function ah(e){for(var t=vs(Ma);t!==null;){if(t.callback===null)rh(Ma);else if(t.startTime<=e)rh(Ma),t.sortIndex=t.expirationTime,jp(Ws,t);else break;t=vs(Ma)}}function em(e){if(jl=!1,ah(e),!Ql)if(vs(Ws)!==null)Ql=!0,ho||(ho=!0,uo());else{var t=vs(Ma);t!==null&&nm(em,t.startTime-e)}}var ho=!1,$l=-1,Zv=5,Jv=-1;function Kv(){return tm?!0:!(Ze.unstable_now()-Jv<Zv)}function Kp(){if(tm=!1,ho){var e=Ze.unstable_now();Jv=e;var t=!0;try{t:{Ql=!1,jl&&(jl=!1,Yv($l),$l=-1),$p=!0;var n=Bn;try{e:{for(ah(e),Ci=vs(Ws);Ci!==null&&!(Ci.expirationTime>e&&Kv());){var i=Ci.callback;if(typeof i=="function"){Ci.callback=null,Bn=Ci.priorityLevel;var s=i(Ci.expirationTime<=e);if(e=Ze.unstable_now(),typeof s=="function"){Ci.callback=s,ah(e),t=!0;break e}Ci===vs(Ws)&&rh(Ws),ah(e)}else rh(Ws);Ci=vs(Ws)}if(Ci!==null)t=!0;else{var a=vs(Ma);a!==null&&nm(em,a.startTime-e),t=!1}}break t}finally{Ci=null,Bn=n,$p=!1}t=void 0}}finally{t?uo():ho=!1}}}var uo;typeof Xv=="function"?uo=function(){Xv(Kp)}:typeof MessageChannel<"u"?(Qp=new MessageChannel,Wv=Qp.port2,Qp.port1.onmessage=Kp,uo=function(){Wv.postMessage(null)}):uo=function(){qv(Kp,0)};var Qp,Wv;function nm(e,t){$l=qv(function(){e(Ze.unstable_now())},t)}Ze.unstable_IdlePriority=5;Ze.unstable_ImmediatePriority=1;Ze.unstable_LowPriority=4;Ze.unstable_NormalPriority=3;Ze.unstable_Profiling=null;Ze.unstable_UserBlockingPriority=2;Ze.unstable_cancelCallback=function(e){e.callback=null};Ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Zv=0<e?Math.floor(1e3/e):5};Ze.unstable_getCurrentPriorityLevel=function(){return Bn};Ze.unstable_next=function(e){switch(Bn){case 1:case 2:case 3:var t=3;break;default:t=Bn}var n=Bn;Bn=t;try{return e()}finally{Bn=n}};Ze.unstable_requestPaint=function(){tm=!0};Ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Bn;Bn=e;try{return t()}finally{Bn=n}};Ze.unstable_scheduleCallback=function(e,t,n){var i=Ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:PT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,jp(Ma,e),vs(Ws)===null&&e===vs(Ma)&&(jl?(Yv($l),$l=-1):jl=!0,nm(em,n-i))):(e.sortIndex=s,jp(Ws,e),Ql||$p||(Ql=!0,ho||(ho=!0,uo()))),e};Ze.unstable_shouldYield=Kv;Ze.unstable_wrapCallback=function(e){var t=Bn;return function(){var n=Bn;Bn=t;try{return e.apply(this,arguments)}finally{Bn=n}}}});var $v=_s((xU,jv)=>{"use strict";jv.exports=Qv()});var ny=_s(zn=>{"use strict";var BT=Kl();function ey(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ba(){}var kn={d:{f:ba,r:function(){throw Error(ey(522))},D:ba,C:ba,L:ba,m:ba,X:ba,S:ba,M:ba},p:0,findDOMNode:null},zT=Symbol.for("react.portal"),FT=Symbol.for("react.recoverable"),ty=Symbol.for("react.optimistic_key");function HT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zT,key:i==null?null:i===ty?ty:""+i,children:e,containerInfo:t,implementation:n}}var tc=BT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function oh(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kn;zn.browser=function(e){return{$$typeof:FT,_reason:e}};zn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(ey(299));return HT(e,t,null,n)};zn.flushSync=function(e){var t=tc.T,n=kn.p;try{if(tc.T=null,kn.p=2,e)return e()}finally{tc.T=t,kn.p=n,kn.d.f()}};zn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,kn.d.C(e,t))};zn.prefetchDNS=function(e){typeof e=="string"&&kn.d.D(e)};zn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=oh(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?kn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&kn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};zn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=oh(t.as,t.crossOrigin);kn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&kn.d.M(e)};zn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=oh(n,t.crossOrigin);kn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};zn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=oh(t.as,t.crossOrigin);kn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else kn.d.m(e)};zn.requestFormReset=function(e){kn.d.r(e)};zn.unstable_batchedUpdates=function(e,t){return e(t)};zn.useFormState=function(e,t,n){return tc.H.useFormState(e,t,n)};zn.useFormStatus=function(){return tc.H.useHostTransitionStatus()};zn.version="19.3.1"});var ay=_s((MU,sy)=>{"use strict";function iy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iy)}catch(e){console.error(e)}}iy(),sy.exports=ny()});var Wb=_s(kf=>{"use strict";var _n=$v(),Xx=Kl(),GT=ay();function j(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Gc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function qx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Yx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ry(e){if(Gc(e)!==e)throw Error(j(188))}function VT(e){var t=e.alternate;if(!t){if(t=Gc(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return ry(s),e;if(a===i)return ry(s),t;a=a.sibling}throw Error(j(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(j(189))}}if(n.alternate!==i)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function Zx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Zx(e),t!==null)return t;e=e.sibling}return null}function ri(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ri(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Fr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function oy(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Jx(e){var t=[null,null],n=Fr(e);return n===null||Kx(t,e,n.child,{foundSelf:!1}),t}function Kx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Kx(e,t,n.child,i))return!0;n=n.sibling}return!1}function gn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(j(559))}}var yo=null,Om=null;function kT(e,t,n){return e===n?!0:e===t?(yo=e,!0):!1}function XT(e,t,n){return e===n?(Om=e,!1):e===t?(Om!==null&&(yo=e),!0):!1}function ly(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Im(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Be=Object.assign,WT=Symbol.for("react.element"),lh=Symbol.for("react.transitional.element"),oc=Symbol.for("react.portal"),xo=Symbol.for("react.fragment"),Qx=Symbol.for("react.strict_mode"),Pm=Symbol.for("react.profiler"),jx=Symbol.for("react.consumer"),Es=Symbol.for("react.context"),W0=Symbol.for("react.forward_ref"),Bm=Symbol.for("react.suspense"),zm=Symbol.for("react.suspense_list"),q0=Symbol.for("react.memo"),wa=Symbol.for("react.lazy"),Fm=Symbol.for("react.activity"),qT=Symbol.for("react.legacy_hidden"),YT=Symbol.for("react.memo_cache_sentinel"),Hm=Symbol.for("react.view_transition"),ZT=Symbol.for("react.recoverable"),cy=Symbol.iterator;function ec(e){return e===null||typeof e!="object"?null:(e=cy&&e[cy]||e["@@iterator"],typeof e=="function"?e:null)}var JT=Symbol.for("react.client.reference");function Gm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===JT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case xo:return"Fragment";case Pm:return"Profiler";case Qx:return"StrictMode";case Bm:return"Suspense";case zm:return"SuspenseList";case Fm:return"Activity";case Hm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case oc:return"Portal";case Es:return e.displayName||"Context";case jx:return(e._context.displayName||"Context")+".Consumer";case W0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case q0:return t=e.displayName||null,t!==null?t:Gm(e.type)||"Memo";case wa:t=e._payload,e=e._init;try{return Gm(e(t))}catch{}}return null}var lc=Array.isArray,Wt=Xx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be=GT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ar={pending:!1,data:null,method:null,action:null},Vm=[],So=-1;function Ds(e){return{current:e}}function Un(e){0>So||(e.current=Vm[So],Vm[So]=null,So--)}function Ge(e,t){So++,Vm[So]=e.current,e.current=t}var Rs=Ds(null),Tc=Ds(null),Pa=Ds(null),Zh=Ds(null);function Jh(e,t){switch(Ge(Pa,t),Ge(Tc,e),Ge(Rs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?bx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=bx(t),e=xb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Un(Rs),Ge(Rs,e)}function Go(){Un(Rs),Un(Tc),Un(Pa)}function km(e){var t=e.memoizedState;t!==null&&(Qo._currentValue=t.memoizedState,Ge(Zh,e)),t=Rs.current;var n=xb(t,e.type);t!==n&&(Ge(Tc,e),Ge(Rs,n))}function Kh(e){Tc.current===e&&(Un(Rs),Un(Tc)),Zh.current===e&&(Un(Zh),Qo._currentValue=Ar)}var im,uy;function Ta(e){if(im===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);im=t&&t[1]||"",uy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+im+e+uy}var sm=!1;function am(e,t){if(!e||sm)return"";sm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var h=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){h=_}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(_){h=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&h&&typeof _.stack=="string")return[_.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{sm=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ta(n):""}function KT(e,t){switch(e.tag){case 26:case 27:case 5:return Ta(e.type);case 16:return Ta("Lazy");case 13:return e.child!==t&&t!==null?Ta("Suspense Fallback"):Ta("Suspense");case 19:return Ta("SuspenseList");case 0:case 15:return am(e.type,!1);case 11:return am(e.type.render,!1);case 1:return am(e.type,!0);case 31:return Ta("Activity");case 30:return Ta("ViewTransition");default:return""}}function hy(e){try{var t="",n=null;do t+=KT(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Xm=Object.prototype.hasOwnProperty,Y0=_n.unstable_scheduleCallback,rm=_n.unstable_cancelCallback,QT=_n.unstable_shouldYield,jT=_n.unstable_requestPaint,_i=_n.unstable_now,$T=_n.unstable_getCurrentPriorityLevel,$x=_n.unstable_ImmediatePriority,tS=_n.unstable_UserBlockingPriority,Qh=_n.unstable_NormalPriority,tA=_n.unstable_LowPriority,eS=_n.unstable_IdlePriority,eA=_n.log,nA=_n.unstable_setDisableYieldValue,Vc=null,vi=null;function Na(e){if(typeof eA=="function"&&nA(e),vi&&typeof vi.setStrictMode=="function")try{vi.setStrictMode(Vc,e)}catch{}}var yi=Math.clz32?Math.clz32:aA,iA=Math.log,sA=Math.LN2;function aA(e){return e>>>=0,e===0?32:31-(iA(e)/sA|0)|0}var ch=256,uh=262144,hh=4194304;function Sr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ef(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Sr(i):(r&=o,r!==0?s=Sr(r):n||(n=o&~e,n!==0&&(s=Sr(n))))):(o=i&~a,o!==0?s=Sr(o):r!==0?s=Sr(r):n||(n=i&~e,n!==0&&(s=Sr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function kc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nS(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-yi(n),s=1<<i;t|=e[i],n&=~s}return t}function rA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function iS(){var e=hh;return hh<<=1,(hh&62914560)===0&&(hh=4194304),e}function om(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Xc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function oA(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-yi(n),p=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~p}i!==0&&sS(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function sS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-yi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function aS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-yi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function rS(e,t){var n=t&-t;return n=(n&42)!==0?1:Z0(n),(n&(e.suspendedLanes|t))!==0?0:n}function Z0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function J0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function oS(){var e=be.p;return e!==0?e:(e=window.event,e===void 0?32:Vb(e.type))}function fy(e,t){var n=be.p;try{return be.p=e,t()}finally{be.p=n}}var sa=Math.random().toString(36).slice(2),Dn="__reactFiber$"+sa,oi="__reactProps$"+sa,tl="__reactContainer$"+sa,dy="__reactEvents$"+sa,lA="__reactListeners$"+sa,cA="__reactHandles$"+sa,py="__reactResources$"+sa,Wc="__reactMarker$"+sa,jh="__reactLoad$"+sa;function Tf(e){delete e[Dn],delete e[oi],delete e[lA],delete e[cA]}function Er(e){var t;if(t=e[Dn])return t;for(var n=e.parentNode;n;){if(t=n[tl]||n[Dn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Dx(e);e!==null;){if(n=e[Dn])return n;e=Dx(e)}return t}e=n,n=e.parentNode}return null}function el(e){if(e=e[Dn]||e[tl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function cc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(j(33))}function Do(e){var t=e[py];return t||(t=e[py]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function En(e){e[Wc]=!0}function lS(e){e[jh]=void 0}var cS=new Set,uS={};function Hr(e,t){Vo(e,t),Vo(e+"Capture",t)}function Vo(e,t){for(uS[e]=t,e=0;e<t.length;e++)cS.add(t[e])}var uA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),my={},gy={};function hA(e){return Xm.call(gy,e)?!0:Xm.call(my,e)?!1:uA.test(e)?gy[e]=!0:(my[e]=!0,!1)}var Se=!1;function _y(){var e=Se;return Se=!1,e}function Ch(e,t,n){if(hA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function fh(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function qs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function di(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function hS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function fA(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wm(e){if(!e._valueTracker){var t=hS(e)?"checked":"value";e._valueTracker=fA(e,t,""+e[t])}}function fS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=hS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var dA=/[\n"\\]/g;function Oi(e){return e.replace(dA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function qm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+di(t)):e.value!==""+di(t)&&(e.value=""+di(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?lm(e,di(e.value)):lm(e,di(t)):n!=null?lm(e,di(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+di(o):e.removeAttribute("name")}function dS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Wm(e);return}n=n!=null?""+di(n):"",t=t!=null?""+di(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Wm(e)}function lm(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Lo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+di(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function pS(e,t,n){if(t!=null&&(t=""+di(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+di(n):""}function mS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(j(92));if(lc(i)){if(1<i.length)throw Error(j(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=di(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Wm(e)}function ko(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var pA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vy(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||pA.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function gS(e,t,n){if(t!=null&&typeof t!="object")throw Error(j(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",Se=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(vy(e,s,i),Se=!0)}else for(var a in t)t.hasOwnProperty(a)&&vy(e,a,t[a])}function K0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nh(e){return gA.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ts(){}var Ym=null;function Q0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mo=null,Uo=null;function yy(e){var t=el(e);if(t&&(e=t.stateNode)){var n=e[oi]||null;t:switch(e=t.stateNode,t.type){case"input":if(qm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Oi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[oi]||null;if(!s)throw Error(j(90));qm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&fS(i)}break t;case"textarea":pS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Lo(e,!!n.multiple,t,!1)}}}var cm=!1;function _S(e,t,n){if(cm)return e(t,n);cm=!0;try{var i=e(t);return i}finally{if(cm=!1,(Mo!==null||Uo!==null)&&(Ff(),Mo&&(t=Mo,e=Uo,Uo=Mo=null,yy(t),e)))for(t=0;t<e.length;t++)yy(e[t])}}function Ac(e,t){var n=e.stateNode;if(n===null)return null;var i=n[oi]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var js=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zm=!1;if(js)try{fo={},Object.defineProperty(fo,"passive",{get:function(){Zm=!0}}),window.addEventListener("test",fo,fo),window.removeEventListener("test",fo,fo)}catch{Zm=!1}var fo,Da=null,j0=null,Dh=null;function vS(){if(Dh)return Dh;var e,t=j0,n=t.length,i,s="value"in Da?Da.value:Da.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Dh=s.slice(e,1<i?1-i:void 0)}function Lh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function dh(){return!0}function xy(){return!1}function Yn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?dh:xy,this.isPropagationStopped=xy,this}return Be(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=dh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=dh)},persist:function(){},isPersistent:dh}),t}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Af=Yn(Qa),qc=Be({},Qa,{view:0,detail:0}),_A=Yn(qc),um,hm,nc,wf=Be({},qc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==nc&&(nc&&e.type==="mousemove"?(um=e.screenX-nc.screenX,hm=e.screenY-nc.screenY):hm=um=0,nc=e),um)},movementY:function(e){return"movementY"in e?e.movementY:hm}}),Sy=Yn(wf),vA=Be({},wf,{dataTransfer:0}),yA=Yn(vA),xA=Be({},qc,{relatedTarget:0}),fm=Yn(xA),SA=Be({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),MA=Yn(SA),bA=Be({},Qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),EA=Yn(bA),TA=Be({},Qa,{data:0}),My=Yn(TA),AA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},RA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CA(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=RA[e])?!!t[e]:!1}function $0(){return CA}var NA=Be({},qc,{key:function(e){if(e.key){var t=AA[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Lh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wA[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$0,charCode:function(e){return e.type==="keypress"?Lh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Lh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),DA=Yn(NA),LA=Be({},wf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),by=Yn(LA),UA=Be({},Qa,{submitter:0}),OA=Yn(UA),IA=Be({},qc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$0}),PA=Yn(IA),BA=Be({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),zA=Yn(BA),FA=Be({},wf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),HA=Yn(FA),GA=Be({},Qa,{newState:0,oldState:0,source:0}),VA=Yn(GA),kA=[9,13,27,32],tg=js&&"CompositionEvent"in window,fc=null;js&&"documentMode"in document&&(fc=document.documentMode);var XA=js&&"TextEvent"in window&&!fc,yS=js&&(!tg||fc&&8<fc&&11>=fc),Ey=" ",Ty=!1;function xS(e,t){switch(e){case"keyup":return kA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function SS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var bo=!1;function WA(e,t){switch(e){case"compositionend":return SS(t);case"keypress":return t.which!==32?null:(Ty=!0,Ey);case"textInput":return e=t.data,e===Ey&&Ty?null:e;default:return null}}function qA(e,t){if(bo)return e==="compositionend"||!tg&&xS(e,t)?(e=vS(),Dh=j0=Da=null,bo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return yS&&t.locale!=="ko"?null:t.data;default:return null}}var YA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ay(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!YA[e.type]:t==="textarea"}function MS(e,t,n,i){Mo?Uo?Uo.push(i):Uo=[i]:Mo=i,t=Sf(t,"onChange"),0<t.length&&(n=new Af("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var dc=null,wc=null;function ZA(e){_b(e,0)}function Rf(e){var t=cc(e);if(fS(t))return e}function wy(e,t){if(e==="change")return t}var bS=!1;js&&(js?(mh="oninput"in document,mh||(dm=document.createElement("div"),dm.setAttribute("oninput","return;"),mh=typeof dm.oninput=="function"),ph=mh):ph=!1,bS=ph&&(!document.documentMode||9<document.documentMode));var ph,mh,dm;function Ry(){dc&&(dc.detachEvent("onpropertychange",ES),wc=dc=null)}function ES(e){if(e.propertyName==="value"&&Rf(wc)){var t=[];MS(t,wc,e,Q0(e)),_S(ZA,t)}}function JA(e,t,n){e==="focusin"?(Ry(),dc=t,wc=n,dc.attachEvent("onpropertychange",ES)):e==="focusout"&&Ry()}function KA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Rf(wc)}function QA(e,t){if(e==="click")return Rf(t)}function jA(e,t){if(e==="input"||e==="change")return Rf(t)}function $A(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Si=typeof Object.is=="function"?Object.is:$A;function Rc(e,t){if(Si(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Xm.call(t,s)||!Si(e[s],t[s]))return!1}return!0}function Jm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Cy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ny(e,t){var n=Cy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Cy(n)}}function TS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?TS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function AS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Jm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Jm(e.document)}return t}function eg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var tw=js&&"documentMode"in document&&11>=document.documentMode,Eo=null,Km=null,pc=null,Qm=!1;function Dy(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qm||Eo==null||Eo!==Jm(i)||(i=Eo,"selectionStart"in i&&eg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),pc&&Rc(pc,i)||(pc=i,i=Sf(Km,"onSelect"),0<i.length&&(t=new Af("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Eo)))}function yr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var To={animationend:yr("Animation","AnimationEnd"),animationiteration:yr("Animation","AnimationIteration"),animationstart:yr("Animation","AnimationStart"),transitionrun:yr("Transition","TransitionRun"),transitionstart:yr("Transition","TransitionStart"),transitioncancel:yr("Transition","TransitionCancel"),transitionend:yr("Transition","TransitionEnd")},pm={},wS={};js&&(wS=document.createElement("div").style,"AnimationEvent"in window||(delete To.animationend.animation,delete To.animationiteration.animation,delete To.animationstart.animation),"TransitionEvent"in window||delete To.transitionend.transition);function Gr(e){if(pm[e])return pm[e];if(!To[e])return e;var t=To[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wS)return pm[e]=t[n];return e}var RS=Gr("animationend"),CS=Gr("animationiteration"),NS=Gr("animationstart"),ew=Gr("transitionrun"),nw=Gr("transitionstart"),iw=Gr("transitioncancel"),DS=Gr("transitionend"),LS=new Map,jm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jm.push("scrollEnd");function es(e,t){LS.set(e,t),Hr(t,[e])}var sw=0;function $s(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ts.identifierPrefix;var n=sw++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Ly(e){if(e==null||typeof e=="string")return e;var t=null,n=Ho;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function aa(e,t){return e=Ly(e),t=Ly(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var $h=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Di=[],Ao=0,ng=0;function Cf(){for(var e=Ao,t=ng=Ao=0;t<e;){var n=Di[t];Di[t++]=null;var i=Di[t];Di[t++]=null;var s=Di[t];Di[t++]=null;var a=Di[t];if(Di[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&US(n,s,a)}}function Nf(e,t,n,i){Di[Ao++]=e,Di[Ao++]=t,Di[Ao++]=n,Di[Ao++]=i,ng|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function ig(e,t,n,i){return Nf(e,t,n,i),tf(e)}function Vr(e,t){return Nf(e,null,null,t),tf(e)}function US(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-yi(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function tf(e){if(50<Ec)throw Ec=0,Vh=null,Error(j(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var wo={};function aw(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,t,n,i){return new aw(e,t,n,i)}function sg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ks(e,t){var n=e.alternate;return n===null?(n=si(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function OS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Uh(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")sg(i)&&(r=1);else if(typeof i=="string")r=DR(e,n,Rs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Fm:return e=si(31,n,t,s),e.elementType=Fm,e.lanes=a,e;case xo:return wr(n.children,s,a,t);case Qx:r=8,s|=24;break;case Pm:return e=si(12,n,t,s|2),e.elementType=Pm,e.lanes=a,e;case Bm:return e=si(13,n,t,s),e.elementType=Bm,e.lanes=a,e;case zm:return e=si(19,n,t,s),e.elementType=zm,e.lanes=a,e;case qT:case Hm:return e=s|32,e=si(30,n,t,e),e.elementType=Hm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Es:r=10;break t;case jx:r=9;break t;case W0:r=11;break t;case q0:r=14;break t;case wa:r=16,i=null;break t}r=29,n=Error(j(130,e===null?"null":typeof e,"")),i=null}return t=si(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function wr(e,t,n,i){return e=si(7,e,i,t),e.lanes=n,e}function mm(e,t,n){return e=si(6,e,null,t),e.lanes=n,e}function IS(e){var t=si(18,null,null,0);return t.stateNode=e,t}function gm(e,t,n){return t=si(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Uy=new WeakMap;function Ii(e,t){if(typeof e=="object"&&e!==null){var n=Uy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:hy(t)},Uy.set(e,t),t)}return{value:e,source:t,stack:hy(t)}}var Ro=[],Co=0,ef=null,Cc=0,Li=[],Ui=0,qa=null,As=1,ws="";function Zs(e,t){Ro[Co++]=Cc,Ro[Co++]=ef,ef=e,Cc=t}function PS(e,t,n){Li[Ui++]=As,Li[Ui++]=ws,Li[Ui++]=qa,qa=e;var i=As;e=ws;var s=32-yi(i)-1;i&=~(1<<s),n+=1;var a=32-yi(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,As=1<<32-yi(t)+s|n<<s|i,ws=a+e}else As=1<<a|n<<s|i,ws=e}function Df(e){e.return!==null&&(Zs(e,1),PS(e,1,0))}function ag(e){for(;e===ef;)ef=Ro[--Co],Ro[Co]=null,Cc=Ro[--Co],Ro[Co]=null;for(;e===qa;)qa=Li[--Ui],Li[Ui]=null,ws=Li[--Ui],Li[Ui]=null,As=Li[--Ui],Li[Ui]=null}function BS(e,t){Li[Ui++]=As,Li[Ui++]=ws,Li[Ui++]=qa,As=t.id,ws=t.overflow,qa=e}var Tn=null,He=null,ce=!1,Ba=null,Pi=!1,$m=Error(j(519));function Ya(e){var t=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Nc(Ii(t,e)),$m}function Oy(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Dn]=e,t[oi]=i,n){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(n=0;n<Oc.length;n++)fe(Oc[n],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),dS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),mS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||yb(t.textContent,n)?(i.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),i.onScroll!=null&&fe("scroll",t),i.onScrollEnd!=null&&fe("scrollend",t),i.onClick!=null&&(t.onclick=Ts),t=!0):t=!1,t||Ya(e,!0)}function nf(e){for(Tn=e.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:Pi=!1;return;case 27:case 3:Pi=!0;return;default:Tn=Tn.return}}function po(e){if(e!==Tn)return!1;if(!ce)return nf(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||B0(e.type,e.memoizedProps)),n=!n),n&&He&&Ya(e),nf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));He=Nx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));He=Nx(e)}else t===27?(t=He,ja(e.type)?(e=G0,G0=null,He=e):He=t):He=Tn?Bi(e.stateNode.nextSibling):null;return!0}function Dr(){He=Tn=null,ce=!1}function _m(){var e=Ba;return e!==null&&(ni===null?ni=e:ni.push.apply(ni,e),Ba=null),e}function Nc(e){Ba===null?Ba=[e]:Ba.push(e)}var t0=Ds(null),kr=null,Js=null;function La(e,t,n){Ge(t0,t._currentValue),t._currentValue=n}function Qs(e){e._currentValue=t0.current,Un(t0)}function Oh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function e0(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Oh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(j(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Oh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Oh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Lr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(j(387));if(r=r.memoizedProps,r!==null){var o=s.type;Si(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Zh.current){if(r=s.alternate,r===null)throw Error(j(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Qo):e=[Qo])}s=s.return}return e!==null&&e0(t,e,n,i),t.flags|=262144,e!==null}function sf(e){for(e=e.firstContext;e!==null;){if(!Si(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ur(e){kr=e,Js=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ln(e){return zS(kr,e)}function gh(e,t){return kr===null&&Ur(e),zS(e,t)}function zS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Js===null){if(e===null)throw Error(j(308));Js=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Js=Js.next=t;return n}var rw=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},ow=_n.unstable_scheduleCallback,lw=_n.unstable_NormalPriority,cn={$$typeof:Es,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rg(){return{controller:new rw,data:new Map,refCount:0}}function Yc(e){e.refCount--,e.refCount===0&&ow(lw,function(){e.controller.abort()})}function Iy(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var uc=null;function cw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var mc=null,n0=0,Or=0,Oo=null;function uw(e,t){if(mc===null){var n=mc=[];n0=0,Or=Og(),Oo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return n0++,t.then(Py,Py),t}function Py(){if(--n0===0&&(uc=null,mc!==null)){Oo!==null&&(Oo.status="fulfilled");var e=mc;mc=null,Or=0,Oo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function hw(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var By=Wt.S;Wt.S=function(e,t){if(nb=_i(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&uw(e,t),uc!==null)for(var n=Zo;n!==null;)Iy(n,uc),n=n.next;if(n=e.types,n!==null){for(var i=Zo;i!==null;)Iy(i,n),i=i.next;if(Or!==0){i=uc,i===null&&(i=uc=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}By!==null&&By(e,t)};var Rr=Ds(null);function og(){var e=Rr.current;return e!==null?e:Pe.pooledCache}function Ih(e,t){t===null?Ge(Rr,Rr.current):Ge(Rr,t.pool)}function FS(){var e=og();return e===null?null:{parent:cn._currentValue,pool:e}}var nl=Error(j(460)),lg=Error(j(474)),Lf=Error(j(542)),af={then:function(){}};function zy(e){return e=e.status,e==="fulfilled"||e==="rejected"}function HS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ts,Ts),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Hy(e),e===void 0&&!("reason"in t)?Error(j(600)):e;default:if(typeof t.status=="string")t.then(Ts,Ts);else{if(e=Pe,e!==null&&100<e.shellSuspendCounter)throw Error(j(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Hy(e),e}throw Cr=t,nl}}function Mr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Cr=n,nl):n}}var Cr=null;function Fy(){if(Cr===null)throw Error(j(459));var e=Cr;return Cr=null,e}function Hy(e){if(e===nl||e===Lf)throw Error(j(483))}var Io=null,Dc=0;function _h(e){var t=Dc;return Dc+=1,Io===null&&(Io=[]),HS(Io,e,t)}function Ea(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function vh(e,t){throw t.$$typeof===WT?Error(j(525)):(e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function GS(e){function t(d,g){if(e){var x=d.deletions;x===null?(d.deletions=[g],d.flags|=16):x.push(g)}}function n(d,g){if(!e)return null;for(;g!==null;)t(d,g),g=g.sibling;return null}function i(d){for(var g=new Map;d!==null;)d.key===null?g.set(d.index,d):g.set(d.key,d),d=d.sibling;return g}function s(d,g){return d=Ks(d,g),d.index=0,d.sibling=null,d}function a(d,g,x){return d.index=x,e?(x=d.alternate,x!==null?(x=x.index,x<g?(d.flags|=2,g):x):(d.flags|=134217730,g)):(d.flags|=1048576,g)}function r(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,g,x,y){return g===null||g.tag!==6?(g=mm(x,d.mode,y),g.return=d,g):(g=s(g,x),g.return=d,g)}function l(d,g,x,y){var T=x.type;return T===xo?(d=u(d,g,x.props.children,y,x.key),Ea(d,x),d):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===wa&&Mr(T)===g.type)?(g=s(g,x.props),Ea(g,x),g.return=d,g):(g=Uh(x.type,x.key,x.props,null,d.mode,y),Ea(g,x),g.return=d,g)}function c(d,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=gm(x,d.mode,y),g.return=d,g):(g=s(g,x.children||[]),g.return=d,g)}function u(d,g,x,y,T){return g===null||g.tag!==7?(g=wr(x,d.mode,y,T),g.return=d,g):(g=s(g,x),g.return=d,g)}function p(d,g,x){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=mm(""+g,d.mode,x),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case lh:return x=Uh(g.type,g.key,g.props,null,d.mode,x),Ea(x,g),x.return=d,x;case oc:return g=gm(g,d.mode,x),g.return=d,g;case wa:return g=Mr(g),p(d,g,x)}if(lc(g)||ec(g))return g=wr(g,d.mode,x,null),g.return=d,g;if(typeof g.then=="function")return p(d,_h(g),x);if(g.$$typeof===Es)return p(d,gh(d,g),x);vh(d,g)}return null}function h(d,g,x,y){var T=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return T!==null?null:o(d,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case lh:return x.key===T?l(d,g,x,y):null;case oc:return x.key===T?c(d,g,x,y):null;case wa:return x=Mr(x),h(d,g,x,y)}if(lc(x)||ec(x))return T!==null?null:u(d,g,x,y,null);if(typeof x.then=="function")return h(d,g,_h(x),y);if(x.$$typeof===Es)return h(d,g,gh(d,x),y);vh(d,x)}return null}function f(d,g,x,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return d=d.get(x)||null,o(g,d,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case lh:return d=d.get(y.key===null?x:y.key)||null,l(g,d,y,T);case oc:return d=d.get(y.key===null?x:y.key)||null,c(g,d,y,T);case wa:return y=Mr(y),f(d,g,x,y,T)}if(lc(y)||ec(y))return d=d.get(x)||null,u(g,d,y,T,null);if(typeof y.then=="function")return f(d,g,x,_h(y),T);if(y.$$typeof===Es)return f(d,g,x,gh(g,y),T);vh(g,y)}return null}function _(d,g,x,y){for(var T=null,w=null,v=g,E=g=0,O=null;v!==null&&E<x.length;E++){v.index>E?(O=v,v=null):O=v.sibling;var A=h(d,v,x[E],y);if(A===null){v===null&&(v=O);break}e&&v&&A.alternate===null&&t(d,v),g=a(A,g,E),w===null?T=A:w.sibling=A,w=A,v=O}if(E===x.length)return n(d,v),ce&&Zs(d,E),T;if(v===null){for(;E<x.length;E++)v=p(d,x[E],y),v!==null&&(g=a(v,g,E),w===null?T=v:w.sibling=v,w=v);return ce&&Zs(d,E),T}for(v=i(v);E<x.length;E++)O=f(v,d,E,x[E],y),O!==null&&(e&&(A=O.alternate,A!==null&&v.delete(A.key===null?E:A.key)),g=a(O,g,E),w===null?T=O:w.sibling=O,w=O);return e&&v.forEach(function(C){return t(d,C)}),ce&&Zs(d,E),T}function S(d,g,x,y){if(x==null)throw Error(j(151));for(var T=null,w=null,v=g,E=g=0,O=null,A=x.next();v!==null&&!A.done;E++,A=x.next()){v.index>E?(O=v,v=null):O=v.sibling;var C=h(d,v,A.value,y);if(C===null){v===null&&(v=O);break}e&&v&&C.alternate===null&&t(d,v),g=a(C,g,E),w===null?T=C:w.sibling=C,w=C,v=O}if(A.done)return n(d,v),ce&&Zs(d,E),T;if(v===null){for(;!A.done;E++,A=x.next())A=p(d,A.value,y),A!==null&&(g=a(A,g,E),w===null?T=A:w.sibling=A,w=A);return ce&&Zs(d,E),T}for(v=i(v);!A.done;E++,A=x.next())A=f(v,d,E,A.value,y),A!==null&&(e&&(O=A.alternate,O!==null&&v.delete(O.key===null?E:O.key)),g=a(A,g,E),w===null?T=A:w.sibling=A,w=A);return e&&v.forEach(function(P){return t(d,P)}),ce&&Zs(d,E),T}function m(d,g,x,y){if(typeof x=="object"&&x!==null&&x.type===xo&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case lh:t:{for(var T=x.key;g!==null;){if(g.key===T){if(T=x.type,T===xo){if(g.tag===7){n(d,g.sibling),y=s(g,x.props.children),Ea(y,x),y.return=d,d=y;break t}}else if(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===wa&&Mr(T)===g.type){n(d,g.sibling),y=s(g,x.props),Ea(y,x),y.return=d,d=y;break t}n(d,g);break}else t(d,g);g=g.sibling}x.type===xo?(y=wr(x.props.children,d.mode,y,x.key),Ea(y,x),y.return=d,d=y):(y=Uh(x.type,x.key,x.props,null,d.mode,y),Ea(y,x),y.return=d,d=y)}return r(d);case oc:t:{for(T=x.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(d,g.sibling),y=s(g,x.children||[]),y.return=d,d=y;break t}else{n(d,g);break}else t(d,g);g=g.sibling}y=gm(x,d.mode,y),y.return=d,d=y}return r(d);case wa:return x=Mr(x),m(d,g,x,y)}if(lc(x))return _(d,g,x,y);if(ec(x)){if(T=ec(x),typeof T!="function")throw Error(j(150));return x=T.call(x),S(d,g,x,y)}if(typeof x.then=="function")return m(d,g,_h(x),y);if(x.$$typeof===Es)return m(d,g,gh(d,x),y);vh(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,g!==null&&g.tag===6?(n(d,g.sibling),y=s(g,x),y.return=d,d=y):(n(d,g),y=mm(x,d.mode,y),y.return=d,d=y),r(d)):n(d,g)}return function(d,g,x,y){try{Dc=0;var T=m(d,g,x,y);return Io=null,T}catch(v){if(v===nl||v===Lf)throw v;var w=si(29,v,null,d.mode);return w.lanes=y,w.return=d,w}}}var Ir=GS(!0),VS=GS(!1),Ra=!1;function cg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function i0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Me&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=tf(e),US(e,null,n),t}return Nf(e,i,t,n),tf(e)}function gc(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,aS(e,n)}}function vm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var s0=!1;function _c(){if(s0){var e=Oo;if(e!==null)throw e}}function vc(e,t,n,i){s0=!1;var s=e.updateQueue;Ra=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,u=c=l=null,o=a;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(me&h)===h:(i&h)===h){h!==0&&h===Or&&(s0=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,S=o;h=t;var m=n;switch(S.tag){case 1:if(_=S.payload,typeof _=="function"){p=_.call(m,p,h);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,h=typeof _=="function"?_.call(m,p,h):_,h==null)break t;p=Be({},p,h);break t;case 2:Ra=!0}}h=o.callback,h!==null&&(e.flags|=64,f&&(e.flags|=8192),f=s.callbacks,f===null?s.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=p):u=u.next=f,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);u===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Ka|=r,e.lanes=r,e.memoizedState=p}}function kS(e,t){if(typeof e!="function")throw Error(j(191,e));e.call(t)}function XS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)kS(n[e],t)}var Za=Ds(null),rf=Ds(0);function Gy(e,t){e=ia,Ge(rf,e),Ge(Za,t),ia=e|t.baseLanes}function a0(){Ge(rf,ia),Ge(Za,Za.current)}function ug(){ia=rf.current,Un(Za),Un(rf)}var Pn=Ds(null),Fn=null;function Ha(e){var t=e.alternate;Ge(On,On.current&1),Ge(Pn,e),Fn===null&&(t===null||Za.current!==null||t.memoizedState!==null)&&(Fn=e)}function r0(e){Ge(On,On.current),Ge(Pn,e),Fn===null&&(Fn=e)}function WS(e){e.tag===22?(Ge(On,On.current),Ge(Pn,e),Fn===null&&(Fn=e)):Ga()}function Ga(){Ge(On,On.current),Ge(Pn,Pn.current)}function pi(e){Un(Pn),Fn===e&&(Fn=null),Un(On)}var On=Ds(0);function Lc(e,t){Ge(Pn,Pn.current),Ge(On,t)}function hg(e){Un(On),Un(Pn),Fn===e&&(Fn=null)}function of(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||H0(n)||zg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ta=0,te=null,Oe=null,ln=null,lf=!1,Po=!1,Pr=!1,cf=0,Uc=0,Bo=null,fw=0;function nn(){throw Error(j(321))}function fg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Si(e[n],t[n]))return!1;return!0}function dg(e,t,n,i,s,a){return ta=a,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Wt.H=e===null||e.memoizedState===null?MM:bM,Pr=!1,a=n(i,s),Pr=!1,Po&&(a=YS(t,n,i,s)),qS(e),a}function qS(e){Wt.H=uf;var t=Oe!==null&&Oe.next!==null;if(ta=0,ln=Oe=te=null,lf=!1,Uc=0,Bo=null,t)throw Error(j(300));e===null||un||(e=e.dependencies,e!==null&&sf(e)&&(un=!0))}function YS(e,t,n,i){te=e;var s=0;do{if(Po&&(Bo=null),Uc=0,Po=!1,25<=s)throw Error(j(301));if(s+=1,ln=Oe=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Wt.H=xw,a=t(n,i)}while(Po);return a}function dw(){var e=Wt.H,t=e.useState()[0];return t=typeof t.then=="function"?Zc(t):t,e=e.useState()[0],(Oe!==null?Oe.memoizedState:null)!==e&&(te.flags|=1024),t}function pg(){var e=cf!==0;return cf=0,e}function mg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function gg(e){if(lf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}lf=!1}ta=0,ln=Oe=te=null,Po=!1,Uc=cf=0,Bo=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?te.memoizedState=ln=e:ln=ln.next=e,ln}function an(){if(Oe===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=Oe.next;var t=ln===null?te.memoizedState:ln.next;if(t!==null)ln=t,Oe=e;else{if(e===null)throw te.alternate===null?Error(j(467)):Error(j(310));Oe=e,e={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},ln===null?te.memoizedState=ln=e:ln=ln.next=e}return ln}function Uf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zc(e){var t=Uc;return Uc+=1,Bo===null&&(Bo=[]),e=HS(Bo,e,t),t=te,(ln===null?t.memoizedState:ln.next)===null&&(t=t.alternate,Wt.H=t===null||t.memoizedState===null?MM:bM),e}function Of(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zc(e);if(e.$$typeof===ZT)return;if(e.$$typeof===Es)return Ln(e)}throw Error(j(438,String(e)))}function _g(e){var t=null,n=te.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=te.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Uf(),te.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=YT;return t.index++,n}function ea(e,t){return typeof t=="function"?t(e):t}function Ph(e){var t=an();return vg(t,Oe,e)}function vg(e,t,n){var i=e.queue;if(i===null)throw Error(j(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(me&p)===p:(ta&p)===p){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Or&&(u=!0);else if((ta&h)===h){c=c.next,h===Or&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,te.lanes|=h,Ka|=h;p=c.action,Pr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else h={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,te.lanes|=p,Ka|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Si(a,e.memoizedState)&&(un=!0,u&&(n=Oo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function ym(e){var t=an(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Si(a,t.memoizedState)||(un=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function ZS(e,t,n){var i=te,s=an(),a=ce;if(a){if(n===void 0)throw Error(j(407));n=n()}else n=t();var r=!Si((Oe||s).memoizedState,n);if(r&&(s.memoizedState=n,un=!0),s=s.queue,yg(QS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||ln!==null&&(ln.memoizedState.tag&1)!==0,Xo(e?9:8,{destroy:void 0},KS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Pe===null)throw Error(j(349));a||(ta&127)!==0||JS(i,t,n)}return n}function JS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=te.updateQueue,t===null?(t=Uf(),te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function KS(e,t,n,i){t.value=n,t.getSnapshot=i,jS(t)&&$S(e)}function QS(e,t,n){return n(function(){jS(t)&&$S(e)})}function jS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Si(e,n)}catch{return!0}}function $S(e){var t=Vr(e,2);t!==null&&ai(t,e,2)}function o0(e){var t=qn();if(typeof e=="function"){var n=e;if(e=n(),Pr){Na(!0);try{n()}finally{Na(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:e},t}function tM(e,t,n,i){return e.baseState=n,vg(e,Oe,typeof i=="function"?i:ea)}function pw(e,t,n,i,s){if(Pf(e))throw Error(j(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Wt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,eM(t,a)):(a.next=n.next,t.pending=n.next=a)}}function eM(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Wt.T,r={};r.types=a!==null?a.types:null,Wt.T=r;try{var o=n(s,i),l=Wt.S;l!==null&&l(r,o),Vy(e,t,o)}catch(c){l0(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Wt.T=a}}else try{a=n(s,i),Vy(e,t,a)}catch(c){l0(e,t,c)}}function Vy(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ky(e,t,i)},function(i){return l0(e,t,i)}):ky(e,t,n)}function ky(e,t,n){t.status="fulfilled",t.value=n,nM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,eM(e,n)))}function l0(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,nM(t),t=t.next;while(t!==i)}e.action=null}function nM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function iM(e,t){return t}function Xy(e,t){if(ce){var n=Pe.formState;if(n!==null){t:{var i=te;if(ce){if(He){e:{for(var s=He,a=Pi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Bi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){He=Bi(s.nextSibling),i=s.data==="F!";break t}}Ya(i)}i=!1}i&&(t=n[0])}}return n=qn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:iM,lastRenderedState:t},n.queue=i,n=yM.bind(null,te,i),i.dispatch=n,i=o0(!1),a=bg.bind(null,te,!1,i.queue),i=qn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=pw.bind(null,te,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function Wy(e){var t=an();return sM(t,Oe,e)}function sM(e,t,n){if(t=vg(e,t,iM)[0],e=Ph(ea)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Zc(t)}catch(r){throw r===nl?Lf:r}else i=t;t=an();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(te.flags|=2048,Xo(9,{destroy:void 0},mw.bind(null,s,n),null)),[i,a,e]}function mw(e,t){e.action=t}function qy(e){var t=an(),n=Oe;if(n!==null)return sM(t,n,e);an(),t=t.memoizedState,n=an();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Xo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=te.updateQueue,t===null&&(t=Uf(),te.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function aM(){return an().memoizedState}function Bh(e,t,n,i){var s=qn();te.flags|=e,s.memoizedState=Xo(1|t,{destroy:void 0},n,i===void 0?null:i)}function If(e,t,n,i){var s=an();i=i===void 0?null:i;var a=s.memoizedState.inst;Oe!==null&&i!==null&&fg(i,Oe.memoizedState.deps)?s.memoizedState=Xo(t,a,n,i):(te.flags|=e,s.memoizedState=Xo(1|t,a,n,i))}function Yy(e,t){Bh(8390656,8,e,t)}function yg(e,t){If(2048,8,e,t)}function gw(e){te.flags|=4;var t=te.updateQueue;if(t===null)t=Uf(),te.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function rM(e){var t=an().memoizedState;return gw({ref:t,nextImpl:e}),function(){if((Me&2)!==0)throw Error(j(440));return t.impl.apply(void 0,arguments)}}function oM(e,t){return If(4,2,e,t)}function lM(e,t){return If(4,4,e,t)}function cM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function uM(e,t,n){n=n!=null?n.concat([e]):null,If(4,4,cM.bind(null,t,e),n)}function xg(){}function hM(e,t){var n=an();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&fg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function fM(e,t){var n=an();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&fg(t,i[1]))return i[0];if(i=e(),Pr){Na(!0);try{e()}finally{Na(!1)}}return n.memoizedState=[i,t],i}function Sg(e,t,n){return n===void 0||(ta&1073741824)!==0&&(me&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=sb(),te.lanes|=e,Ka|=e,n)}function dM(e,t,n,i){return Si(n,t)?n:Za.current!==null?(e=Sg(e,n,i),Si(e,t)||(un=!0),e):(ta&106)===0||(ta&1073741824)!==0&&(me&261930)===0?(un=!0,e.memoizedState=n):(e=sb(),te.lanes|=e,Ka|=e,t)}function pM(e,t,n,i,s){var a=be.p;be.p=a!==0&&8>a?a:8;var r=Wt.T,o={};o.types=r!==null?r.types:null,Wt.T=o,bg(e,!1,t,n);try{var l=s(),c=Wt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=hw(l,i);yc(e,t,u,xi(e))}else yc(e,t,i,xi(e))}catch(p){yc(e,t,{then:function(){},status:"rejected",reason:p},xi())}finally{be.p=a,r!==null&&o.types!==null&&(r.types=o.types),Wt.T=r}}function _w(){}function c0(e,t,n,i){if(e.tag!==5)throw Error(j(476));var s=mM(e).queue;pM(e,s,t,Ar,n===null?_w:function(){return gM(e),n(i)})}function mM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ar,baseState:Ar,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:Ar},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function gM(e){var t=mM(e);t.next===null&&(t=e.alternate.memoizedState),yc(e,t.next.queue,{},xi())}function Mg(){return Ln(Qo)}function _M(){return an().memoizedState}function vM(){return an().memoizedState}function vw(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=xi();e=za(n);var i=Fa(t,e,n);i!==null&&(ai(i,t,n),gc(i,t,n)),t={cache:rg()},e.payload=t;return}t=t.return}}function yw(e,t,n){var i=xi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Pf(e)?xM(t,n):(n=ig(e,t,n,i),n!==null&&(ai(n,e,i),SM(n,t,i)))}function yM(e,t,n){var i=xi();yc(e,t,n,i)}function yc(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pf(e))xM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Si(o,r))return Nf(e,t,s,0),Pe===null&&Cf(),!1}catch{}if(n=ig(e,t,s,i),n!==null)return ai(n,e,i),SM(n,t,i),!0}return!1}function bg(e,t,n,i){if(i={lane:2,revertLane:Og(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Pf(e)){if(t)throw Error(j(479))}else t=ig(e,n,i,2),t!==null&&ai(t,e,2)}function Pf(e){var t=e.alternate;return e===te||t!==null&&t===te}function xM(e,t){Po=lf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function SM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,aS(e,n)}}var uf={readContext:Ln,use:Of,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},MM={readContext:Ln,use:Of,useCallback:function(e,t){return qn().memoizedState=[e,t===void 0?null:t],e},useContext:Ln,useEffect:Yy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Bh(4194308,4,cM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bh(4194308,4,e,t)},useInsertionEffect:function(e,t){Bh(4,2,e,t)},useMemo:function(e,t){var n=qn();t=t===void 0?null:t;var i=e();if(Pr){Na(!0);try{e()}finally{Na(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=qn();if(n!==void 0){var s=n(t);if(Pr){Na(!0);try{n(t)}finally{Na(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=yw.bind(null,te,e),[i.memoizedState,e]},useRef:function(e){var t=qn();return e={current:e},t.memoizedState=e},useState:function(e){e=o0(e);var t=e.queue,n=yM.bind(null,te,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xg,useDeferredValue:function(e,t){var n=qn();return Sg(n,e,t)},useTransition:function(){var e=o0(!1);return e=pM.bind(null,te,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=te,s=qn();if(ce){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),Pe===null)throw Error(j(349));(me&127)!==0||JS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,Yy(QS.bind(null,i,a,e),[e]),i.flags|=2048,Xo(9,{destroy:void 0},KS.bind(null,i,a,n,t),null),n},useId:function(){var e=qn(),t=Pe.identifierPrefix;if(ce){var n=ws,i=As;n=(i&~(1<<32-yi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=cf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=fw++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Mg,useFormState:Xy,useActionState:Xy,useOptimistic:function(e){var t=qn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=bg.bind(null,te,!0,n),n.dispatch=t,[e,t]},useMemoCache:_g,useCacheRefresh:function(){return qn().memoizedState=vw.bind(null,te)},useEffectEvent:function(e){var t=qn(),n={impl:e};return t.memoizedState=n,function(){if((Me&2)!==0)throw Error(j(440));return n.impl.apply(void 0,arguments)}}},bM={readContext:Ln,use:Of,useCallback:hM,useContext:Ln,useEffect:yg,useImperativeHandle:uM,useInsertionEffect:oM,useLayoutEffect:lM,useMemo:fM,useReducer:Ph,useRef:aM,useState:function(){return Ph(ea)},useDebugValue:xg,useDeferredValue:function(e,t){var n=an();return dM(n,Oe.memoizedState,e,t)},useTransition:function(){var e=Ph(ea)[0],t=an().memoizedState;return[typeof e=="boolean"?e:Zc(e),t]},useSyncExternalStore:ZS,useId:_M,useHostTransitionStatus:Mg,useFormState:Wy,useActionState:Wy,useOptimistic:function(e,t){var n=an();return tM(n,Oe,e,t)},useMemoCache:_g,useCacheRefresh:vM,useEffectEvent:rM},xw={readContext:Ln,use:Of,useCallback:hM,useContext:Ln,useEffect:yg,useImperativeHandle:uM,useInsertionEffect:oM,useLayoutEffect:lM,useMemo:fM,useReducer:ym,useRef:aM,useState:function(){return ym(ea)},useDebugValue:xg,useDeferredValue:function(e,t){var n=an();return Oe===null?Sg(n,e,t):dM(n,Oe.memoizedState,e,t)},useTransition:function(){var e=ym(ea)[0],t=an().memoizedState;return[typeof e=="boolean"?e:Zc(e),t]},useSyncExternalStore:ZS,useId:_M,useHostTransitionStatus:Mg,useFormState:qy,useActionState:qy,useOptimistic:function(e,t){var n=an();return Oe!==null?tM(n,Oe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:_g,useCacheRefresh:vM,useEffectEvent:rM};function xm(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Be({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var u0={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=xi(),s=za(i);s.payload=t,n!=null&&(s.callback=n),t=Fa(e,s,i),t!==null&&(ai(t,e,i),gc(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=xi(),s=za(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Fa(e,s,i),t!==null&&(ai(t,e,i),gc(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=xi(),i=za(n);i.tag=2,t!=null&&(i.callback=t),t=Fa(e,i,n),t!==null&&(ai(t,e,n),gc(t,e,n))}};function Zy(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Rc(n,i)||!Rc(s,a):!0}function Jy(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&u0.enqueueReplaceState(t,t.state,null)}function Br(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Be({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function EM(e){$h(e)}function TM(e){console.error(e)}function AM(e){$h(e)}function hf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Ky(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function h0(e,t,n){return n=za(n),n.tag=3,n.payload={element:null},n.callback=function(){hf(e,t)},n}function wM(e){return e=za(e),e.tag=3,e}function RM(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Ky(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Ky(t,n,i),typeof s!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Sw(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Lr(t,n,s,!0),n=Pn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fn===null?yf():n.alternate===null&&sn===0&&(sn=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===af?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),wm(e,i,s)),!1;case 22:return n.flags|=65536,i===af?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),wm(e,i,s)),!1}throw Error(j(435,n.tag))}return wm(e,i,s),yf(),!1}if(ce)return t=Pn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==$m&&(e=Error(j(422),{cause:i}),Nc(Ii(e,n)))):(i!==$m&&(t=Error(j(423),{cause:i}),Nc(Ii(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ii(i,n),s=h0(e.stateNode,i,s),vm(e,s),sn!==4&&(sn=2)),!1;var a=Error(j(520),{cause:i});if(a=Ii(a,n),bc===null?bc=[a]:bc.push(a),sn!==4&&(sn=2),t===null)return!0;i=Ii(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=h0(n.stateNode,i,e),vm(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Va===null||!Va.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=wM(s),RM(s,e,n,i),vm(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Eg=Error(j(461)),un=!1;function mn(e,t,n,i){t.child=e===null?VS(t,null,n,i):Ir(t,e.child,n,i)}function Qy(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ur(t),i=dg(e,t,n,r,a,s),o=pg(),e!==null&&!un?(mg(e,t,s),na(e,t,s)):(ce&&o&&Df(t),t.flags|=1,mn(e,t,i,s),t.child)}function jy(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!sg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,CM(e,t,a,i,s)):(e=Uh(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ag(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Rc,n(r,i)&&e.ref===t.ref)return na(e,t,s)}return t.flags|=1,e=Ks(a,i),e.ref=t.ref,e.return=t,t.child=e}function CM(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Rc(a,i)&&e.ref===t.ref)if(un=!1,t.pendingProps=i=a,Ag(e,s))(e.flags&131072)!==0&&(un=!0);else return t.lanes=e.lanes,na(e,t,s)}return f0(e,t,n,i,s)}function NM(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return $y(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ih(t,a!==null?a.cachePool:null),a!==null?Gy(t,a):a0(),WS(t);else return i=t.lanes=536870912,$y(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Ih(t,a.cachePool),Gy(t,a),Ga(),t.memoizedState=null):(e!==null&&Ih(t,null),a0(),Ga());return mn(e,t,s,n),t.child}function xc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function $y(e,t,n,i,s){var a=og();return a=a===null?null:{parent:cn._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ih(t,null),a0(),WS(t),e!==null&&Lr(e,t,i,!0),t.childLanes=s,null}function zh(e,t){return t=Bf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function tx(e,t,n){return Ir(t,e.child,null,n),e=zh(t,t.pendingProps),e.flags|=2,pi(t),t.memoizedState=null,e}function Mw(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ce){if(i.mode==="hidden")return e=zh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},xc(null,e);if(r0(t),(e=He)?(e=Nb(e,Pi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:qa!==null?{id:As,overflow:ws}:null,retryLane:536870912,hydrationErrors:null},n=IS(e),n.return=t,t.child=n,Tn=t,He=null)):e=null,e===null)throw Ya(t);return t.lanes=536870912,null}return zh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(r0(t),s)if(t.flags&256)t.flags&=-257,t=tx(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(j(558));else if(un||Lr(e,t,n,!1),s=(n&e.childLanes)!==0,un||s){if(Za.current===null){if(i=Pe,i!==null&&(r=rS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Vr(e,r),ai(i,e,r),Eg;yf()}t=tx(e,t,n)}else e=a.treeContext,He=Bi(r.nextSibling),Tn=t,ce=!0,Ba=null,Pi=!1,e!==null&&BS(t,e),t=zh(t,i),t.flags|=134221824;return t}return e=Ks(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function go(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(j(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function f0(e,t,n,i,s){return Ur(t),n=dg(e,t,n,i,void 0,s),i=pg(),e!==null&&!un?(mg(e,t,s),na(e,t,s)):(ce&&i&&Df(t),t.flags|=1,mn(e,t,n,s),t.child)}function ex(e,t,n,i,s,a){return Ur(t),t.updateQueue=null,n=YS(t,i,n,s),qS(e),i=pg(),e!==null&&!un?(mg(e,t,a),na(e,t,a)):(ce&&i&&Df(t),t.flags|=1,mn(e,t,n,a),t.child)}function nx(e,t,n,i,s){if(Ur(t),t.stateNode===null){var a=wo,r=n.contextType;typeof r=="object"&&r!==null&&(a=Ln(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=u0,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},cg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Ln(r):wo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(xm(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&u0.enqueueReplaceState(a,a.state,null),vc(t,i,a,s),_c(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Br(n,o);a.props=l;var c=a.context,u=n.contextType;r=wo,typeof u=="object"&&u!==null&&(r=Ln(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&Jy(t,a,i,r),Ra=!1;var h=t.memoizedState;a.state=h,vc(t,i,a,s),_c(),c=t.memoizedState,o||h!==c||Ra?(typeof p=="function"&&(xm(t,n,p,i),c=t.memoizedState),(l=Ra||Zy(t,n,l,i,h,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,i0(e,t),r=t.memoizedProps,u=Br(n,r),a.props=u,p=t.pendingProps,h=a.context,c=n.contextType,l=wo,typeof c=="object"&&c!==null&&(l=Ln(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||h!==l)&&Jy(t,a,i,l),Ra=!1,h=t.memoizedState,a.state=h,vc(t,i,a,s),_c();var f=t.memoizedState;r!==p||h!==f||Ra||e!==null&&e.dependencies!==null&&sf(e.dependencies)?(typeof o=="function"&&(xm(t,n,o,i),f=t.memoizedState),(u=Ra||Zy(t,n,u,i,h,f,l)||e!==null&&e.dependencies!==null&&sf(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,f,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),a.props=i,a.state=f,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,go(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Ir(t,e.child,null,s),t.child=Ir(t,null,n,s)):mn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=na(e,t,s),e}function ix(e,t,n,i){return Dr(),t.flags|=256,mn(e,t,n,i),t.child}var d0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function p0(e){return{baseLanes:e,cachePool:FS()}}function m0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=gi),e}function DM(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(On.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(s?Ha(t):Ga(),(e=He)?(e=Nb(e,Pi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:qa!==null?{id:As,overflow:ws}:null,retryLane:536870912,hydrationErrors:null},n=IS(e),n.return=t,t.child=n,Tn=t,He=null)):e=null,e===null)throw Ya(t);return zg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Ga(),s=t.mode,a=Bf({mode:"hidden",children:a},s),i=wr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=p0(n),i.childLanes=m0(e,r,n),t.memoizedState=d0,xc(null,i)):(Ha(t),Tg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return bw(e,t,a,r,i,l,o,n)}return s?(Ga(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ks(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ks(l,s):(s=wr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,xc(null,i),i=t.child,s=e.child.memoizedState,s===null?s=p0(n):(a=s.cachePool,a!==null?(o=cn._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=FS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=m0(e,r,n),t.memoizedState=d0,xc(e.child,i)):(Ha(t),n=e.child,e=n.sibling,n=Ks(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Tg(e,t){return t=Bf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Bf(e,t){return e=si(22,e,null,t),e.lanes=0,e}function yh(e,t,n){return Ir(t,e.child,null,n),e=Tg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function bw(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ha(t),t.flags&=-257,yh(e,t,o)):t.memoizedState!==null?(Ga(),t.child=e.child,t.flags|=128,null):(Ga(),a=s.fallback,r=t.mode,s=Bf({mode:"visible",children:s.children},r),a=wr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,Ir(t,e.child,null,o),s=t.child,s.memoizedState=p0(o),s.childLanes=m0(e,i,o),t.memoizedState=d0,xc(null,s));if(Ha(t),zg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(j(419)),s.stack="",s.digest=i,Nc({value:s,source:null,stack:null})),yh(e,t,o)}if(un||Lr(e,t,o,!1),i=(o&e.childLanes)!==0,un||i){if(Za.current!==null)return yh(e,t,o);if(i=Pe,i!==null&&(s=rS(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Vr(e,s),ai(i,e,s),Eg;return H0(a)||yf(),yh(e,t,o)}return H0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,He=Bi(a.nextSibling),Tn=t,ce=!0,Ba=null,Pi=!1,e!==null&&BS(t,e),t=Tg(t,s.children),t.flags|=134221824,t)}function sx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Oh(e.return,t,n)}function ax(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&of(n)===null&&(t=e),e=e.sibling}return t}function xh(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Sm(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function g0(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=On.current;if(t.flags&128)return Lc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Lc(t,r),s==="backwards"&&e!==null?(Sm(e),mn(e,t,i,n),Sm(e)):mn(e,t,i,n),i=ce?Cc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&sx(e,n,t);else if(e.tag===19)sx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=ax(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Sm(t)),xh(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&of(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}xh(t,!0,n,null,a,i);break;case"together":xh(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=ax(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),xh(t,!1,s,n,a,i)}return t.child}function rx(e,t,n){var i=t.pendingProps;return La(t,t.type,i.value),mn(e,t,i.children,n),t.child}function na(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ka|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Lr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=Ks(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ks(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ag(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&sf(e)))}function Ew(e,t,n){switch(t.tag){case 3:Jh(t,t.stateNode.containerInfo),La(t,cn,e.memoizedState.cache),Dr();break;case 27:case 5:km(t);break;case 4:Jh(t,t.stateNode.containerInfo);break;case 10:La(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,r0(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ha(t),t.flags|=128,null;i=Lr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?DM(e,t,n):(Ha(t),e=na(e,t,n),e!==null?e.sibling:null)}Ha(t);break;case 19:if(t.flags&128)return g0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(Lr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return g0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Lc(t,On.current),i)break;return null;case 22:return t.lanes=0,NM(e,t,n,t.pendingProps);case 24:La(t,cn,e.memoizedState.cache)}return na(e,t,n)}function LM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)un=!0;else{if(!Ag(e,n)&&(t.flags&128)===0)return un=!1,Ew(e,t,n);un=(e.flags&131072)!==0}else un=!1,ce&&(t.flags&1048576)!==0&&PS(t,Cc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Mr(t.elementType),t.type=e,typeof e=="function")sg(e)?(i=Br(e,i),t.tag=1,t=nx(null,t,e,i,n)):(t.tag=0,t=f0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===W0){t.tag=11,t=Qy(null,t,e,i,n);break t}else if(s===q0){t.tag=14,t=jy(null,t,e,i,n);break t}else if(s===Es){t.tag=10,t.type=e,t=rx(null,t,n);break t}}throw t=Gm(e)||e,Error(j(306,t,""))}}return t;case 0:return f0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Br(i,t.pendingProps),nx(e,t,i,s,n);case 3:t:{if(Jh(t,t.stateNode.containerInfo),e===null)throw Error(j(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,i0(e,t),vc(t,i,null,n);var r=t.memoizedState;if(i=r.cache,La(t,cn,i),i!==a.cache&&e0(t,[cn],n,!0),_c(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=ix(e,t,i,n);break t}else if(i!==s){s=Ii(Error(j(424)),t),Nc(s),t=ix(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,He=Bi(e.firstChild),Tn=t,ce=!0,Ba=null,Pi=!0,n=VS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Dr(),i===s){t=na(e,t,n);break t}mn(e,t,i,n)}t=t.child}return t;case 26:return go(e,t),e===null?(n=Ux(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(t.stateNode=Sb(t.type,t.pendingProps,Pa.current,t)):t.memoizedState=Ux(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return km(t),e===null&&ce&&(i=t.stateNode=Db(t.type,t.pendingProps,Pa.current),Tn=t,Pi=!0,s=He,ja(t.type)?(G0=s,He=Bi(i.firstChild)):He=s),mn(e,t,t.pendingProps.children,n),go(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((s=i=He)&&(i=gR(i,t.type,t.pendingProps,Pi),i!==null?(t.stateNode=i,Tn=t,He=Bi(i.firstChild),Pi=!1,s=!0):s=!1),s||Ya(t)),km(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,B0(s,a)?i=null:r!==null&&B0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=dg(e,t,dw,null,null,n),Qo._currentValue=s),go(e,t),mn(e,t,i,n),t.child;case 6:return e===null&&ce&&((e=n=He)&&(n=_R(n,t.pendingProps,Pi),n!==null?(t.stateNode=n,Tn=t,He=null,e=!0):e=!1),e||Ya(t)),null;case 13:return DM(e,t,n);case 4:return Jh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ir(t,null,i,n):mn(e,t,i,n),t.child;case 11:return Qy(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,go(e,t),mn(e,t,i,n),t.child;case 8:return mn(e,t,t.pendingProps.children,n),t.child;case 12:return mn(e,t,t.pendingProps.children,n),t.child;case 10:return rx(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,Ur(t),s=Ln(s),i=i(s),t.flags|=1,mn(e,t,i,n),t.child;case 14:return jy(e,t,t.type,t.pendingProps,n);case 15:return CM(e,t,t.type,t.pendingProps,n);case 19:return g0(e,t,n);case 31:return Mw(e,t,n);case 22:return NM(e,t,n,t.pendingProps);case 24:return Ur(t),i=Ln(cn),e===null?(s=og(),s===null&&(s=Pe,a=rg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},cg(t),La(t,cn,s)):((e.lanes&n)!==0&&(i0(e,t),vc(t,null,null,n),_c()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),La(t,cn,i)):(i=a.cache,La(t,cn,i),i!==s.cache&&e0(t,[cn],n,!0))),mn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ce&&Df(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:go(e,t),mn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(j(156,t.tag))}function Ys(e){e.flags|=4}function Mm(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Px(t,i):Px(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(ob())e.flags|=8192;else throw Cr=af,lg}else e.flags&=-16777217}function ox(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Ib(t))if(ob())e.flags|=8192;else throw Cr=af,lg}function Sh(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?iS():536870912,e.lanes|=t,Wo|=t)}function ic(e,t){if(!ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Tw(e,t,n){var i=t.pendingProps;switch(ag(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Fe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Qs(cn),Go(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(po(t)?Ys(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,_m())),Fe(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ys(t),a!==null?(Fe(t),ox(t,a)):(Fe(t),Mm(t,s,null,i,n))):a?a!==e.memoizedState?(Ys(t),Fe(t),ox(t,a)):(Fe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ys(t),Fe(t),Mm(t,s,e,i,n)),null;case 27:if(Kh(t),n=Pa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ys(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Fe(t),t.subtreeFlags&=-33554433,null}e=Rs.current,po(t)?Oy(t,e):(e=Db(s,i,n),t.stateNode=e,Ys(t))}return Fe(t),t.subtreeFlags&=-33554433,null;case 5:if(Kh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ys(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Fe(t),t.subtreeFlags&=-33554433,null}if(a=Rs.current,po(t))Oy(t,a);else{var r=Pc(Pa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Dn]=t,a[oi]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(In(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ys(t)}}return Fe(t),t.subtreeFlags&=-33554433,Mm(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ys(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(j(166));if(e=Pa.current,po(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=Tn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[Dn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||yb(e.nodeValue,n)),e||Ya(t,!0)}else e=Pc(e).createTextNode(i),e[Dn]=t,t.stateNode=e}return Fe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=po(t),n!==null){if(e===null){if(!i)throw Error(j(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(557));e[Dn]=t}else Dr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),e=!1}else n=_m(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(pi(t),t):(pi(t),null);if((t.flags&128)!==0)throw Error(j(558))}return Fe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=po(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[Dn]=t}else Dr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),s=!1}else s=_m(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(pi(t),t):(pi(t),null)}return pi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Sh(t,t.updateQueue),Fe(t),null);case 4:return Go(),e===null&&Ig(t.stateNode.containerInfo),t.flags|=67108864,Fe(t),null;case 10:return Qs(t.type),Fe(t),null;case 19:if(hg(t),i=t.memoizedState,i===null)return Fe(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)ic(i,!1);else{if(sn!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=of(e),a!==null){for(t.flags|=128,ic(i,!1),e=a.updateQueue,t.updateQueue=e,Sh(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)OS(n,e),n=n.sibling;return Lc(t,On.current&1|2),ce&&Zs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&_i()>_f&&(t.flags|=128,s=!0,ic(i,!1),t.lanes=4194304)}else{if(!s)if(e=of(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Sh(t,e),ic(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ce)return Fe(t),null}else 2*_i()-i.renderingStartTime>_f&&n!==536870912&&(t.flags|=128,s=!0,ic(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=_i(),e.sibling=null,a=On.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ce?Lc(t,a):(n=a,Ge(Pn,t),Ge(On,n),Fn===null&&(Fn=t)),ce&&Zs(t,i.treeForkCount),e}return Fe(t),null;case 22:case 23:return pi(t),ug(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),n=t.updateQueue,n!==null&&Sh(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Un(Rr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Qs(cn),Fe(t),null;case 25:return null;case 30:return t.flags|=33554432,Fe(t),null}throw Error(j(156,t.tag))}function Aw(e,t){switch(ag(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Qs(cn),Go(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Kh(t),null;case 31:if(t.memoizedState!==null){if(pi(t),t.alternate===null)throw Error(j(340));Dr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(pi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));Dr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return hg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Go(),null;case 10:return Qs(t.type),null;case 22:case 23:return pi(t),ug(),e!==null&&Un(Rr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Qs(cn),null;case 25:return null;default:return null}}function UM(e,t){switch(ag(t),t.tag){case 3:Qs(cn),Go();break;case 26:case 27:case 5:Kh(t);break;case 4:Go();break;case 31:t.memoizedState!==null&&pi(t);break;case 13:pi(t);break;case 19:hg(t);break;case 10:Qs(t.type);break;case 22:case 23:pi(t),ug(),e!==null&&Un(Rr);break;case 24:Qs(cn)}}function Jc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ue(t,t.return,o)}}function Ja(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){Ue(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Ue(t,t.return,u)}}function OM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{XS(t,n)}catch(i){Ue(e,e.return,i)}}}function IM(e,t,n){n.props=Br(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ue(e,t,i)}}function Ms(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=$s(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Tb(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new Mi(e);ri(e.child,!1,pR,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Ue(e,t,o)}}function Nn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Ue(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Ue(e,t,s)}else n.current=null}function ff(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Cb(e.stateNode,t[n])}function lx(e){for(var t=e.return;t!==null&&(Rg(t)&&Cb(e.stateNode,t.stateNode),!wg(t));)t=t.return}function Sc(e){for(var t=e.return;t!==null&&(Rg(t)&&mR(e.stateNode,t.stateNode),!wg(t));)t=t.return}function wg(e){return e.tag===5||e.tag===3||e.tag===27}function Rg(e){return e&&e.tag===7&&e.stateNode!==null}function _0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ue(e,e.return,s)}}function bm(e,t,n){try{var i=e.stateNode;Kw(i,e.type,n,t),i[oi]=t}catch(s){Ue(e,e.return,s)}}function PM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ja(e.type)||e.tag===4}function Em(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||PM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ja(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function v0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ts)),ff(e,i),Se=!0;else if(s!==4&&(s===27&&(ff(e,i),i=null,ja(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(v0(e,t,n,i),e=e.sibling;e!==null;)v0(e,t,n,i),e=e.sibling}function df(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),ff(e,i),Se=!0;else if(s!==4&&(s===27&&(ff(e,i),i=null,ja(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(df(e,t,n,i),e=e.sibling;e!==null;)df(e,t,n,i),e=e.sibling}function BM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);In(t,i,n),t[Dn]=e,t[oi]=n}catch(a){Ue(e,e.return,a)}}var pf=!1,mi=null;function cx(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(pf=!0)}var bs=null;function ux(){var e=bs;return bs=null,e}var ii=0;function il(e,t,n,i,s){return ii=0,zM(e.child,t,n,i,s)}function zM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=z0(r);i.push(o),o.view&&(a=!0)}else a||z0(r).view&&(a=!0);pf=!0,Mb(r,ii===0?t:t+"_"+ii,n),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||zM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function Ns(e,t){for(;e!==null;)e.tag===5?bb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ns(e.child,t)),e=e.sibling}function Fh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Fh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(j(544));var n=t.name;t=aa(t.default,t.share),t!=="none"&&(il(e,n,t,null,!1)||Ns(e.child,!1))}e=e.sibling}}function y0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=$s(i,n),a=aa(i.default,n.paired?i.share:i.enter);a!=="none"?il(e,s,a,null,!1)?(Fh(e),n.paired||t||qo(e,i.onEnter)):Ns(e.child,!1):Fh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)y0(e,t),e=e.sibling;else Fh(e)}function x0(e){if(mi!==null&&mi.size!==0){var t=mi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=aa(n.default,n.share);if(a!=="none"&&(il(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,qo(e,n.onShare)):Ns(e.child,!1)),t.delete(i),t.size===0)break}}}x0(e)}e=e.sibling}}}function S0(e){if(e.tag===30){var t=e.memoizedProps,n=$s(t,e.stateNode),i=mi!==null?mi.get(n):void 0,s=aa(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(il(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,mi.delete(n),qo(e,t.onShare)):qo(e,t.onExit):Ns(e.child,!1)),mi!==null&&x0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)S0(e),e=e.sibling;else mi!==null&&x0(e)}function FM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=$s(t,e.stateNode);t=aa(t.default,t.update),e.flags&=-5,t!=="none"&&il(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&FM(e);e=e.sibling}}function M0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ns(e.child,!1))}M0(e)}e=e.sibling}}function Hh(e){if(e.tag===30)e.stateNode.paired=null,Ns(e.child,!1),M0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hh(e),e=e.sibling;else M0(e)}function HM(e){for(e=e.child;e!==null;)e.tag===30?Ns(e.child,!1):(e.subtreeFlags&33554432)!==0&&HM(e),e=e.sibling}function Cg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&ii<a.length){var c=a[ii],u=z0(l);(c.view||u.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var h=u.rect;p=p.y!==h.y||p.x!==h.x||p.height!==h.height||p.width!==h.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Mb(l,ii===0?n:n+"_"+ii,s),o&&(e.flags&4)!==0||(bs===null&&(bs=[]),bs.push(l,ii===0?i:i+"_"+ii,t.memoizedProps)),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Cg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function GM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=$s(n,i),a=aa(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(nR)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ii=0,s=Cg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||qo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&GM(e,t);e=e.sibling}}var Mn=!1,Ae=!1,ys=!1,Tm=!1,hx=typeof WeakSet=="function"?WeakSet:Set,bn=null,xs=!1,hc=!1,mf=!1,b0=!1;function ww(e,t,n){if(e=e.containerInfo,I0=jo,e=AS(e),eg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,p=0,h=e,f=null;e:for(;;){for(var _;h!==i||a!==0&&h.nodeType!==3||(l=o+a),h!==r||s!==0&&h.nodeType!==3||(c=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(_=h.firstChild)!==null;)f=h,h=_;for(;;){if(h===e)break e;if(f===i&&++u===a&&(l=o),f===r&&++p===s&&(c=o),(_=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(P0={focusedElem:e,selectionRange:i},jo=!1,n=(n&335544064)===n,bn=t,t=n?9270:1024;bn!==null;){if(e=bn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&S0(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&cx(e),Mh(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&S0(i),Mh(n);continue}else if(i!==null&&i.memoizedState!==null){n&&cx(e),Mh(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,bn=i):(n&&FM(e),Mh(n))}}mi=null}function Mh(e){for(;bn!==null;){var t=bn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Br(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Ue(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)F0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":F0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=$s(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=aa(s.default,s.update),s!=="none"&&il(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(j(163))}if(i=t.sibling,i!==null){i.return=t.return,bn=i;break}bn=t.return}}function VM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ss(e,n),i&4&&Jc(5,n);break;case 1:if(Ss(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Ue(n,n.return,r)}else{var s=Br(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ue(n,n.return,r)}}i&64&&OM(n),i&512&&Ms(n,n.return);break;case 3:if(Ss(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{XS(e,t)}catch(r){Ue(n,n.return,r)}}break;case 27:t===null&&i&4&&BM(n);case 26:case 5:Ss(e,n),t===null&&i&4&&_0(n),i&512&&Ms(n,n.return);break;case 12:Ss(e,n);break;case 31:Ss(e,n),i&4&&qM(e,n);break;case 13:Ss(e,n),i&4&&YM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Fw.bind(null,n),vR(e,n))));break;case 22:if(i=n.memoizedState!==null||Mn,!i){var a=t!==null&&t.memoizedState!==null||Ae;t=Mn,s=Ae,Mn=i,(Ae=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Qi(e,n,i)):Ss(e,n),Mn=t,Ae=s}break;case 30:Ss(e,n),i&512&&Ms(n,n.return);break;case 7:i&512&&Ms(n,n.return);default:Ss(e,n)}}function E0(e,t){for(e=e.child;e!==null;)kM(e,t),e=e.sibling}function kM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Ue(e,e.return,l)}T0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Se=!0}catch(l){Ue(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?wx(o,!0):wx(e.stateNode,!1)}catch(l){Ue(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&E0(e,t);break;default:E0(e,t)}}function T0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:kM(n,i);break t;case 22:n.memoizedState===null&&T0(n,i);break t;default:T0(n,i)}}e=e.sibling}}function XM(e){var t=e.alternate;t!==null&&(e.alternate=null,XM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Je=null,ei=!1;function Ki(e,t,n){for(n=n.child;n!==null;)WM(e,t,n),n=n.sibling}function WM(e,t,n){if(vi&&typeof vi.onCommitFiberUnmount=="function")try{vi.onCommitFiberUnmount(Vc,n)}catch{}switch(n.tag){case 26:Ae||Nn(n,t),Ki(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ae&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ae||Nn(n,t),Sc(n);var i=Je,s=ei;ja(n.type)&&(Je=n.stateNode,ei=!1),Ki(e,t,n),Lb(n.stateNode,n.type,n.memoizedProps),Je=i,ei=s;break;case 5:Ae||Nn(n,t),Sc(n);case 6:if(n.tag===6&&Sc(n),i=Je,s=ei,Je=null,Ki(e,t,n),Je=i,ei=s,Je!==null)if(ei)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(n.stateNode),Se=!0}catch(a){Ue(n,t,a)}else try{Je.removeChild(n.stateNode),Se=!0}catch(a){Ue(n,t,a)}break;case 18:Je!==null&&(ei?(e=Je,Ax(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),$o(e)):Ax(Je,n.stateNode));break;case 4:i=Je,s=ei,Je=n.stateNode.containerInfo,ei=!0,Ki(e,t,n),Je=i,ei=s;break;case 0:case 11:case 14:case 15:Ja(2,n,t),Ae||Ja(4,n,t),Ki(e,t,n);break;case 1:Ae||(Nn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&IM(n,t,i)),Ki(e,t,n);break;case 21:Ki(e,t,n);break;case 22:Ae=(i=Ae)||n.memoizedState!==null,Ki(e,t,n),Ae=i;break;case 30:Nn(n,t),Ki(e,t,n);break;case 7:Ae||Nn(n,t),Ki(e,t,n);break;default:Ki(e,t,n)}}function qM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$o(e)}catch(n){Ue(t,t.return,n)}}}function YM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$o(e)}catch(n){Ue(t,t.return,n)}}function Rw(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new hx),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new hx),t;default:throw Error(j(435,e.tag))}}function bh(e,t){var n=Rw(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=Hw.bind(null,e,i);i.then(s,s)}})}function Xn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(ja(l.type)){Je=l.stateNode,ei=!1;break t}break;case 5:Je=l.stateNode,ei=!1;break t;case 3:case 4:Je=l.stateNode.containerInfo,ei=!0;break t}l=l.return}if(Je===null)throw Error(j(160));WM(r,o,a),Je=null,ei=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ZM(t,e,n),t=t.sibling}var ji=null;function ZM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Xn(t,e,n),Wn(e),s&4&&(Ja(3,e,e.return),Jc(3,e),Ja(5,e,e.return));break;case 1:Xn(t,e,n),Wn(e),s&512&&(Ae||i===null||Nn(i,i.return)),s&64&&Mn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ji,Xn(t,e,n),Wn(e),s&512&&(Ae||i===null||Nn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(Mn)e.stateNode=Sb(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Wc]||i[Dn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),In(i,t,n),i[Dn]=e,En(i),t=i;break t;case"link":if(a=Ix("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),In(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Ix("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),In(i,t,n),s.head.appendChild(i);break;default:throw Error(j(468,t))}i[Dn]=e,En(i),t=i}e.stateNode=t}else Mn||V0(a,e.type,e.stateNode);else e.stateNode=Ox(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||Ae||t.parentNode.removeChild(t)):s.count--,n===null?Mn||V0(a,e.type,e.stateNode):Ox(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&bm(e,e.memoizedProps,i.memoizedProps);break;case 27:Xn(t,e,n),Wn(e),s&512&&(Ae||i===null||Nn(i,i.return)),i!==null&&s&4&&bm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ys,ys=!1,Xn(t,e,n),ys=a,Wn(e),s&512&&(Ae||i===null||Nn(i,i.return)),e.flags&32){t=e.stateNode;try{ko(t,""),Se=!0}catch(u){Ue(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,bm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Tm=!0);break;case 6:if(Xn(t,e,n),Wn(e),s&4){if(e.stateNode===null)throw Error(j(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Se=!0}catch(u){Ue(e,e.return,u)}}break;case 3:if(Se=!1,Xh=null,a=ji,ji=Bc(t.containerInfo),Xn(t,e,n),ji=a,Wn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{$o(t.containerInfo)}catch(u){Ue(e,e.return,u)}Tm&&(Tm=!1,JM(e)),Se=!1;break;case 4:s=ys,ys=Mn,i=_y(),a=ji,ji=Bc(e.stateNode.containerInfo),Xn(t,e,n),Wn(e),ji=a,Se&&hc&&(mf=!0),Se=i,ys=s;break;case 12:Xn(t,e,n),Wn(e);break;case 31:Xn(t,e,n),Wn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 13:Xn(t,e,n),Wn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(zf=_i()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=Mn,l=Ae,c=ys;Mn=o||a,ys=c||a,Ae=l||r,Xn(t,e,n),Ae=l,ys=c,Mn=o,Wn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||Mn||Ae||(t=r||Ae,n=Mn,i=Ae,Mn=a||Mn,Ae=t,Aa(e,2),Mn=n,Ae=i),!a&&ys||E0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bh(e,n))));break;case 19:Xn(t,e,n),Wn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 30:s&512&&(Ae||i===null||Nn(i,i.return)),s=_y(),a=hc,r=(n&335544064)===n,o=e.memoizedProps,hc=r&&aa(o.default,o.update)!=="none",Xn(t,e,n),Wn(e),r&&i!==null&&Se&&(e.flags|=4),hc=a,Se=s;break;case 21:break;case 7:s&512&&(Ae||i===null||Nn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Xn(t,e,n),Wn(e)}}function Wn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(PM(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Rg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(wg(s))break;s=s.return}var r=i;if(n==null)throw Error(j(160));switch(n.tag){case 27:var o=n.stateNode,l=Em(e);df(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(ko(c,""),n.flags&=-33);var u=Em(e);df(e,u,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,h=Em(e);v0(e,h,p,r);break;default:throw Error(j(161))}}catch(f){Ue(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function JM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;JM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,jo=!0,t.reset(),jo=!1),e=e.sibling}}function mo(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)KM(t,e),t=t.sibling;else GM(t,!1)}function KM(e,t){var n=e.alternate;if(n===null)y0(e,!1);else switch(e.tag){case 3:if(b0=xs=!1,ux(),mo(t,e),!xs&&!mf){if(e=bs,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];bb(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),b0=!0}bs=null;break;case 5:mo(t,e);break;case 4:i=xs,xs=!1,mo(t,e),xs&&(mf=!0),xs=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?y0(e,!1):mo(t,e));break;case 30:i=xs,s=ux(),xs=!1,mo(t,e),xs&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=$s(a,r),r=$s(n.memoizedProps,r);var o=aa(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ii=0,t=Cg(e,n,t,r,o,a,!0),ii!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(qo(e,e.memoizedProps.onUpdate),bs=s):s!==null&&(s.push.apply(s,bs),bs=s),xs=(e.flags&32)!==0?!0:i;break;default:mo(t,e)}}function Ss(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)VM(e,t.alternate,t),t=t.sibling}function Aa(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ja(4,n,n.return),Aa(n,i);break;case 1:Nn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&IM(n,n.return,s),Aa(n,i);break;case 27:(i&2)!==0&&Lb(n.stateNode,n.type,n.memoizedProps);case 5:Nn(n,n.return),n.tag!==5&&n.tag!==27||Sc(n),Aa(n,i);break;case 6:Sc(n);break;case 26:Nn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||Ae||s.parentNode.removeChild(s),Aa(n,i);break;case 22:n.memoizedState===null&&Aa(n,i);break;case 30:Nn(n,n.return),Aa(n,i);break;case 7:Nn(n,n.return);default:Aa(n,i)}e=e.sibling}}function Qi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Qi(s,a,n),Jc(4,a);break;case 1:if(Qi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){Ue(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)kS(c[s],l)}catch(u){Ue(i,i.return,u)}}o&&r&64&&OM(a),Ms(a,a.return);break;case 27:(n&2)!==0&&BM(a);case 5:a.tag!==5&&a.tag!==27||lx(a),Qi(s,a,n),o&&i===null&&r&4&&_0(a),Ms(a,a.return);break;case 6:lx(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||Mn||V0(Bc(l.ownerDocument),a.type,l),Qi(s,a,n),o&&i===null&&r&4&&_0(a),Ms(a,a.return);break;case 12:Qi(s,a,n);break;case 31:Qi(s,a,n),o&&r&4&&qM(s,a);break;case 13:Qi(s,a,n),o&&r&4&&YM(s,a);break;case 22:a.memoizedState===null&&Qi(s,a,n),Ms(a,a.return);break;case 30:Qi(s,a,n),Ms(a,a.return);break;case 7:Ms(a,a.return);default:Qi(s,a,n)}t=t.sibling}}function Ng(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Yc(n))}function Dg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Yc(e))}function Ni(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)QM(e,t,n,i),t=t.sibling;else s&&HM(t)}function QM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Hh(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ni(e,t,n,i),a&2048&&Jc(9,t);break;case 1:Ni(e,t,n,i);break;case 3:Ni(e,t,n,i),s&&b0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Yc(a)));break;case 12:if(a&2048){Ni(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Ue(t,t.return,c)}}else Ni(e,t,n,i);break;case 31:Ni(e,t,n,i);break;case 13:Ni(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Hh(o),r._visibility&2?Ni(e,t,n,i):Mc(e,t)):(s&&o!==null&&o.memoizedState!==null&&Hh(t),r._visibility&2?Ni(e,t,n,i):(r._visibility|=2,_o(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Ng(o,t);break;case 24:Ni(e,t,n,i),a&2048&&Dg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(Ns(a.child,!0),Ns(t.child,!0))),Ni(e,t,n,i);break;default:Ni(e,t,n,i)}}function _o(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:_o(a,r,o,l,s),Jc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?_o(a,r,o,l,s):Mc(a,r):(u._visibility|=2,_o(a,r,o,l,s)),s&&c&2048&&Ng(r.alternate,r);break;case 24:_o(a,r,o,l,s),s&&c&2048&&Dg(r.alternate,r);break;default:_o(a,r,o,l,s)}t=t.sibling}}function Mc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Mc(n,i),s&2048&&Ng(i.alternate,i);break;case 24:Mc(n,i),s&2048&&Dg(i.alternate,i);break;default:Mc(n,i)}t=t.sibling}}var br=8192;function xr(e,t,n){if(e.subtreeFlags&br)for(e=e.child;e!==null;)jM(e,t,n),e=e.sibling}function jM(e,t,n){switch(e.tag){case 26:xr(e,t,n),e.flags&br&&(e.memoizedState!==null?LR(n,ji,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Bx(n,e)));break;case 5:xr(e,t,n),e.flags&br&&(e=e.stateNode,(t&335544128)===t&&Bx(n,e));break;case 3:case 4:var i=ji;ji=Bc(e.stateNode.containerInfo),xr(e,t,n),ji=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=br,br=16777216,xr(e,t,n),br=i):xr(e,t,n));break;case 30:if((e.flags&br)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,mi===null&&(mi=new Map),mi.set(i,s)}xr(e,t,n);break;default:xr(e,t,n)}}function $M(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function sc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];bn=i,eb(i,e)}$M(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)tb(e),e=e.sibling}function tb(e){switch(e.tag){case 0:case 11:case 15:sc(e),e.flags&2048&&Ja(9,e,e.return);break;case 3:sc(e);break;case 12:sc(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Gh(e)):sc(e);break;default:sc(e)}}function Gh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];bn=i,eb(i,e)}$M(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ja(8,t,t.return),Gh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Gh(t));break;default:Gh(t)}e=e.sibling}}function eb(e,t){for(;bn!==null;){var n=bn;switch(n.tag){case 0:case 11:case 15:Ja(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Yc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,bn=i;else t:for(n=e;bn!==null;){i=bn;var s=i.sibling,a=i.return;if(XM(i),i===n){bn=null;break t}if(s!==null){s.return=a,bn=s;break t}bn=a}}}var Cw={getCacheForType:function(e){var t=Ln(cn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ln(cn).controller.signal}},Nw=typeof WeakMap=="function"?WeakMap:Map,Me=0,Pe=null,de=null,me=0,De=0,fi=null,Ua=!1,sl=!1,Lg=!1,ia=0,sn=0,Ka=0,Nr=0,gf=0,gi=0,Wo=0,bc=null,ni=null,A0=!1,zf=0,nb=0,_f=1/0,vf=null,Va=null,$e=0,ts=null,zr=null,Cs=0,w0=0,R0=null,ib=null,zo=null,Fo=null,Ho=null,Ec=0,Vh=null;function xi(){return(Me&2)!==0&&me!==0?me&-me:Wt.T!==null?Og():oS()}function sb(){if(gi===0)if((me&536870912)===0||ce){var e=uh;uh<<=1,(uh&3932160)===0&&(uh=262144),gi=e}else gi=536870912;return e=Pn.current,e!==null&&(e.flags|=32),gi}function qo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Tb($s(e.memoizedProps,n))),Fo===null&&(Fo=[]),Fo.push(t.bind(null,i))}}function ai(e,t,n){(e===Pe&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(Yo(e,0),Oa(e,me,gi,!1)),Xc(e,n),((Me&2)===0||e!==Pe)&&(e===Pe&&((Me&2)===0&&(Nr|=n),sn===4&&Oa(e,me,gi,!1)),Ls(e))}function ab(e,t,n){if((Me&6)!==0)throw Error(j(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||kc(e,t),s=i?Uw(e,t):Am(e,t,!0),a=i;do{if(s===0){sl&&!i&&Oa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Dw(n)){s=Am(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=bc;var l=o.current.memoizedState.isDehydrated;if(l&&(Yo(o,r).flags|=256),r=Am(o,r,!1),r!==2&&r!==6){if(Lg&&!l){o.errorRecoveryDisabledLanes|=a,Nr|=a,s=4;break t}a=ni,ni=s,a!==null&&(ni===null?ni=a:ni.push.apply(ni,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Yo(e,0),Oa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(j(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Oa(i,t,gi,!Ua);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(j(329))}if((t&62914560)===t&&(s=zf+300-_i(),10<s)){if(Oa(i,t,gi,!Ua),Ef(i,0,!0)!==0)break t;Cs=t,i.timeoutHandle=Pg(fx.bind(null,i,n,ni,vf,A0,t,gi,Nr,Wo,Ua,a,"Throttled",-0,0),s);break t}fx(i,n,ni,vf,A0,t,gi,Nr,Wo,Ua,a,null,-0,0)}}break}while(!0);Ls(e)}function fx(e,t,n,i,s,a,r,o,l,c,u,p,h,f){e.timeoutHandle=-1;var _=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ts},mi=null,jM(t,a,p),S&&(_=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(_.count++,_.waitingForViewTransition=!0,_=zc.bind(_),S.finished.then(_,_))),_=(a&62914560)===a?zf-_i():(a&4194048)===a?nb-_i():0,_=UR(p,_),_!==null)){Cs=a,e.cancelPendingCommit=_(px.bind(null,e,t,a,n,i,s,r,o,l,c,u,p,null,h,f)),Oa(e,a,r,!c);return}px(e,t,a,n,i,s,r,o,l,c,u,p)}function Dw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Si(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Oa(e,t,n,i){t=nS(e,t),t&=~gf,t&=~Nr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-yi(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&sS(e,n,t)}function Ff(){return(Me&6)===0?(Kc(0,!1),!1):!0}function Ug(){if(de!==null){if(De===0)var e=de.return;else e=de,Js=kr=null,gg(e),Io=null,Dc=0,e=de;for(;e!==null;)UM(e.alternate,e),e=e.return;de=null}}function Yo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,$w(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Cs=0,Ug(),Pe=e,de=n=Ks(e.current,null),me=t,De=0,fi=null,Ua=!1,sl=kc(e,t),Lg=!1,Wo=gi=gf=Nr=Ka=sn=0,ni=bc=null,A0=!1,ia=nS(e,t),Cf(),n}function rb(e,t){te=null,Wt.H=uf,t===nl||t===Lf?(t=Fy(),De=3):t===lg?(t=Fy(),De=4):De=t===Eg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,fi=t,de===null&&(sn=1,hf(e,Ii(t,e.current)))}function ob(){var e=Pn.current;return e===null?!0:(me&4194048)===me?Fn===null:(me&62914560)===me||(me&536870912)!==0?e===Fn:!1}function lb(){var e=Wt.H;return Wt.H=uf,e===null?uf:e}function cb(){var e=Wt.A;return Wt.A=Cw,e}function yf(){sn=4,Ua||(me&4194048)!==me&&Pn.current!==null||(sl=!0),(Ka&134217727)===0&&(Nr&134217727)===0||Pe===null||Oa(Pe,me,gi,!1)}function Am(e,t,n){var i=Me;Me|=2;var s=lb(),a=cb();(Pe!==e||me!==t)&&(vf=null,Yo(e,t)),t=!1;var r=sn;t:do try{if(De!==0&&de!==null){var o=de,l=fi;switch(De){case 8:Ug(),r=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(t=!0);var c=De;if(De=0,fi=null,No(e,o,l,c),n&&sl){r=0;break t}break;default:c=De,De=0,fi=null,No(e,o,l,c)}}Lw(),r=sn;break}catch(u){rb(e,u)}while(!0);return t&&e.shellSuspendCounter++,Js=kr=null,Me=i,Wt.H=s,Wt.A=a,de===null&&(Pe=null,me=0,Cf()),r}function Lw(){for(;de!==null;)ub(de)}function Uw(e,t){var n=Me;Me|=2;var i=lb(),s=cb();Pe!==e||me!==t?(vf=null,_f=_i()+500,Yo(e,t)):sl=kc(e,t);t:do try{if(De!==0&&de!==null){t=de;var a=fi;e:switch(De){case 1:De=0,fi=null,No(e,t,a,1);break;case 2:case 9:if(zy(a)){De=0,fi=null,dx(t);break}t=function(){De!==2&&De!==9||Pe!==e||(De=7),Ls(e)},a.then(t,t);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:zy(a)?(De=0,fi=null,dx(t)):(De=0,fi=null,No(e,t,a,7));break;case 5:var r=null;switch(de.tag){case 26:r=de.memoizedState;case 5:case 27:var o=de;if(r?Ib(r):o.stateNode.complete){De=0,fi=null;var l=o.sibling;if(l!==null)de=l;else{var c=o.return;c!==null?(de=c,Hf(c)):de=null}break e}}De=0,fi=null,No(e,t,a,5);break;case 6:De=0,fi=null,No(e,t,a,6);break;case 8:Ug(),sn=6;break t;default:throw Error(j(462))}}Ow();break}catch(u){rb(e,u)}while(!0);return Js=kr=null,Wt.H=i,Wt.A=s,Me=n,de!==null?0:(Pe=null,me=0,Cf(),sn)}function Ow(){for(;de!==null&&!QT();)ub(de)}function ub(e){var t=LM(e.alternate,e,ia);e.memoizedProps=e.pendingProps,t===null?Hf(e):de=t}function dx(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ex(n,t,t.pendingProps,t.type,void 0,me);break;case 11:t=ex(n,t,t.pendingProps,t.type.render,t.ref,me);break;case 5:gg(t);var i=t;i===Tn&&(ce?(nf(i),i.tag===5&&i.stateNode!=null&&(He=i.stateNode)):(nf(i),ce=!0));default:UM(n,t),t=de=OS(t,ia),t=LM(n,t,ia)}e.memoizedProps=e.pendingProps,t===null?Hf(e):de=t}function No(e,t,n,i){Js=kr=null,gg(t),Io=null,Dc=0;var s=t.return;try{if(Sw(e,s,t,n,me)){sn=1,hf(e,Ii(n,e.current)),de=null;return}}catch(a){if(s!==null)throw de=s,a;sn=1,hf(e,Ii(n,e.current)),de=null;return}t.flags&32768?(ce||i===1?e=!0:sl||(me&536870912)!==0?e=!1:(Ua=e=!0,(i===2||i===9||i===3||i===6)&&(i=Pn.current,i!==null&&i.tag===13&&(i.flags|=16384))),hb(t,e)):Hf(t)}function Hf(e){var t=e;do{if((t.flags&32768)!==0){hb(t,Ua);return}e=t.return;var n=Tw(t.alternate,t,ia);if(n!==null){de=n;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);sn===0&&(sn=5)}function hb(e,t){do{var n=Aw(e.alternate,e);if(n!==null){n.flags&=32767,de=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){de=e;return}de=e=n}while(e!==null);sn=6,de=null}function px(e,t,n,i,s,a,r,o,l,c,u,p){e.cancelPendingCommit=null;do Gf();while($e!==0);if((Me&6)!==0)throw Error(j(327));if(t!==null){if(t===e.current)throw Error(j(177));e===Pe&&(de=Pe=null,me=0),zr=t,ts=e,Cs=n,R0=s,ib=i,Iw(e,t,n,r,o,l,p)}}function Iw(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(w0=o,o|=ng,oA(e,n,o,i,s,a),Fo=null,(n&335544064)===n?(Ho=cw(e),i=10262):(Ho=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Gw(Qh,function(){return L0(),null})):(e.callbackNode=null,e.callbackPriority=0),pf=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Wt.T,Wt.T=null,s=be.p,be.p=2,a=Me,Me|=4;try{ww(e,t,n)}finally{Me=a,be.p=s,Wt.T=i}}$e=1,pf?zo=aR(r,e.containerInfo,Ho,C0,N0,Bw,D0,L0,Pw,null,null):(C0(),N0(),D0())}function Pw(e){if($e!==0){var t=ts.onRecoverableError;t(e,{componentStack:null})}}function Bw(){$e===3&&($e=0,KM(zr,ts),$e=4)}function C0(){if($e===1){$e=0;var e=ts,t=zr,n=Cs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Wt.T,Wt.T=null;var s=be.p;be.p=2;var a=Me;Me|=4;try{hc=mf=!1,ZM(t,e,n),n=P0;var r=AS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&TS(o.ownerDocument.documentElement,o)){if(l!==null&&eg(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var p=o.ownerDocument||document,h=p&&p.defaultView||window;if(h.getSelection){var f=h.getSelection(),_=o.textContent.length,S=Math.min(l.start,_),m=l.end===void 0?S:Math.min(l.end,_);!f.extend&&S>m&&(r=m,m=S,S=r);var d=Ny(o,S),g=Ny(o,m);if(d&&g&&(f.rangeCount!==1||f.anchorNode!==d.node||f.anchorOffset!==d.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var x=p.createRange();x.setStart(d.node,d.offset),f.removeAllRanges(),S>m?(f.addRange(x),f.extend(g.node,g.offset)):(x.setEnd(g.node,g.offset),f.addRange(x))}}}}for(p=[],f=o;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}jo=!!I0,P0=I0=null}finally{Me=a,be.p=s,Wt.T=i}}e.current=t,$e=2}}function N0(){if($e===2){$e=0;var e=ts,t=zr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Wt.T,Wt.T=null;var i=be.p;be.p=2;var s=Me;Me|=4;try{VM(e,t.alternate,t)}finally{Me=s,be.p=i,Wt.T=n}}$e=3}}function D0(){if($e===4||$e===3){$e=0;var e=zo;zo=null,jT();var t=ts,n=zr,i=Cs,s=ib,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?$e=5:($e=0,zr=ts=null,fb(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Va=null),J0(i),n=n.stateNode,vi&&typeof vi.onCommitFiberRoot=="function")try{vi.onCommitFiberRoot(Vc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Wt.T,a=be.p,be.p=2,Wt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Wt.T=n,be.p=a}}if(s=Fo,r=Ho,Ho=null,s!==null&&(Fo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(Cs&3)!==0&&Gf(),Ls(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Vh?Ec++:(Ec=0,Vh=t):(Ec=0,Vh=null),Kc(0,!1)}}function fb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Yc(t)))}function Gf(){return zo!==null&&(zo.skipTransition(),zo=null),C0(),N0(),D0(),L0()}function L0(){if($e!==5)return!1;var e=ts,t=w0;w0=0;var n=J0(Cs),i=Wt.T,s=be.p;try{be.p=32>n?32:n,Wt.T=null,n=R0,R0=null;var a=ts,r=Cs;if($e=0,zr=ts=null,Cs=0,(Me&6)!==0)throw Error(j(331));var o=Me;if(Me|=4,tb(a.current),QM(a,a.current,r,n),Me=o,Kc(0,!1),vi&&typeof vi.onPostCommitFiberRoot=="function")try{vi.onPostCommitFiberRoot(Vc,a)}catch{}return!0}finally{be.p=s,Wt.T=i,fb(e,t)}}function mx(e,t,n){t=Ii(n,t),t=h0(e.stateNode,t,2),e=Fa(e,t,2),e!==null&&(Xc(e,2),Ls(e))}function Ue(e,t,n){if(e.tag===3)mx(e,e,n);else for(;t!==null;){if(t.tag===3){mx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Va===null||!Va.has(i))){e=Ii(n,e),n=wM(2),i=Fa(t,n,2),i!==null&&(RM(n,i,t,e),Xc(i,2),Ls(i));break}}t=t.return}}function wm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Nw;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Lg=!0,s.add(n),e=zw.bind(null,e,t,n),t.then(e,e))}function zw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Pe===e&&(me&n)===n&&((sn===4||sn===3&&(me&62914560)===me&&300>_i()-zf)&&(Me&2)===0?Yo(e,0):gf|=n,Wo===me&&(Wo=0)),Ls(e)}function db(e,t){t===0&&(t=iS()),e=Vr(e,t),e!==null&&(Xc(e,t),Ls(e))}function Fw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),db(e,n)}function Hw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(j(314))}i!==null&&i.delete(t),db(e,n)}function Gw(e,t){return Y0(e,t)}var Zo=null,vo=null,U0=!1,xf=!1,Rm=!1,Ia=0;function Ls(e){e!==vo&&e.next===null&&(vo===null?Zo=vo=e:vo=vo.next=e),xf=!0,U0||(U0=!0,kw())}function Kc(e,t){if(!Rm&&xf){Rm=!0;do for(var n=!1,i=Zo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-yi(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,gx(i,a))}else a=me,a=Ef(i,i===Pe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||kc(i,a)||(n=!0,gx(i,a));i=i.next}while(n);Rm=!1}}function Vw(){pb()}function pb(){xf=U0=!1;var e=0;Ia!==0&&jw()&&(e=Ia);for(var t=_i(),n=null,i=Zo;i!==null;){var s=i.next,a=mb(i,t);a===0?(i.next=null,n===null?Zo=s:n.next=s,s===null&&(vo=n)):(n=i,(e!==0||(a&3)!==0)&&(xf=!0)),i=s}$e!==0&&$e!==5||Kc(e,!1),Ia!==0&&(Ia=0)}function mb(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-yi(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=rA(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Pe,n=me,n=Ef(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(De===2||De===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&rm(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||kc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&rm(i),J0(n)){case 2:case 8:n=tS;break;case 32:n=Qh;break;case 268435456:n=eS;break;default:n=Qh}return i=gb.bind(null,e),n=Y0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&rm(i),e.callbackPriority=2,e.callbackNode=null,2}function gb(e,t){if($e!==0&&$e!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gf()&&e.callbackNode!==n)return null;var i=me;return i=Ef(e,e===Pe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(ab(e,i,t),mb(e,_i()),e.callbackNode!=null&&e.callbackNode===n?gb.bind(null,e):null)}function gx(e,t){if(Gf())return null;ab(e,t,!0)}function kw(){tR(function(){(Me&6)!==0?Y0($x,Vw):pb()})}function Og(){if(Ia===0){var e=Or;e===0&&(e=ch,ch<<=1,(ch&261888)===0&&(ch=256)),Ia=e}return Ia}function _x(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Nh(e)}function Xw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=_x((s[oi]||null).action),r=i.submitter;r&&(t=(t=r[oi]||null)?_x(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Af("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ia!==0){var l=new FormData(s,r);c0(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),c0(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Eh=0;Eh<jm.length;Eh++)Th=jm[Eh],vx=Th.toLowerCase(),yx=Th[0].toUpperCase()+Th.slice(1),es(vx,"on"+yx);var Th,vx,yx,Eh;es(RS,"onAnimationEnd");es(CS,"onAnimationIteration");es(NS,"onAnimationStart");es("dblclick","onDoubleClick");es("focusin","onFocus");es("focusout","onBlur");es(ew,"onTransitionRun");es(nw,"onTransitionStart");es(iw,"onTransitionCancel");es(DS,"onTransitionEnd");Vo("onMouseEnter",["mouseout","mouseover"]);Vo("onMouseLeave",["mouseout","mouseover"]);Vo("onPointerEnter",["pointerout","pointerover"]);Vo("onPointerLeave",["pointerout","pointerover"]);Hr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Hr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Hr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Hr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Hr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Hr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ww=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oc));function _b(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){$h(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){$h(u)}s.currentTarget=null,a=l}}}}function fe(e,t){var n=t[dy];n===void 0&&(n=t[dy]=new Set);var i=e+"__bubble";n.has(i)||(vb(t,e,2,!1),n.add(i))}function Cm(e,t,n){var i=0;t&&(i|=4),vb(n,e,i,t)}var Ah="_reactListening"+Math.random().toString(36).slice(2);function Ig(e){if(!e[Ah]){e[Ah]=!0,cS.forEach(function(n){n!=="selectionchange"&&(Ww.has(n)||Cm(n,!1,e),Cm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ah]||(t[Ah]=!0,Cm("selectionchange",!1,t))}}function vb(e,t,n,i){switch(Vb(t)){case 2:var s=BR;break;case 8:s=zR;break;default:s=Vg}n=s.bind(null,t,n,e),s=void 0,!Zm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Nm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Er(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}_S(function(){var c=a,u=Q0(n),p=[];t:{var h=LS.get(e);if(h!==void 0){var f=Af,_=e;switch(e){case"keypress":if(Lh(n)===0)break t;case"keydown":case"keyup":f=DA;break;case"focusin":_="focus",f=fm;break;case"focusout":_="blur",f=fm;break;case"beforeblur":case"afterblur":f=fm;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Sy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=yA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=PA;break;case RS:case CS:case NS:f=MA;break;case DS:f=zA;break;case"scroll":case"scrollend":f=_A;break;case"wheel":f=HA;break;case"copy":case"cut":case"paste":f=EA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=by;break;case"submit":f=OA;break;case"toggle":case"beforetoggle":f=VA}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),d=S?h!==null?h+"Capture":null:h;S=[];for(var g=c,x;g!==null;){var y=g;if(x=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||x===null||d===null||(y=Ac(g,d),y!=null&&S.push(Ic(g,y,x))),m)break;g=g.return}0<S.length&&(h=new f(h,_,null,n,u),p.push({event:h,listeners:S}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&n!==Ym&&(_=n.relatedTarget||n.fromElement)&&(Er(_)||_[tl]))break t;(h||f)&&(_=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(f=n.relatedTarget||n.toElement,h=c,f=f?Er(f):null,f!==null&&(m=Gc(f),S=f.tag,f!==m||S!==5&&S!==27&&S!==6)&&(f=null)):(h=null,f=c),h!==f&&(S=Sy,y="onMouseLeave",d="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(S=by,y="onPointerLeave",d="onPointerEnter",g="pointer"),m=h==null?_:cc(h),x=f==null?_:cc(f),_=new S(y,g+"leave",h,n,u),_.target=m,_.relatedTarget=x,y=null,Er(u)===c&&(S=new S(d,g+"enter",f,n,u),S.target=x,S.relatedTarget=m,y=S),m=y,S=h&&f?Im(h,f,qw):null,h!==null&&xx(p,_,h,S,!1),f!==null&&m!==null&&xx(p,m,f,S,!0)))}t:{if(h=c?cc(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var T=wy;else if(Ay(h))if(bS)T=jA;else{T=KA;var w=JA}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&K0(c.elementType)&&(T=wy):T=QA;if(T&&(T=T(e,c))){MS(p,T,n,u);break t}w&&w(e,h,c)}switch(w=c?cc(c):window,e){case"focusin":(Ay(w)||w.contentEditable==="true")&&(Eo=w,Km=c,pc=null);break;case"focusout":pc=Km=Eo=null;break;case"mousedown":Qm=!0;break;case"contextmenu":case"mouseup":case"dragend":Qm=!1,Dy(p,n,u);break;case"selectionchange":if(tw)break;case"keydown":case"keyup":Dy(p,n,u)}var v;if(tg)t:{switch(e){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else bo?xS(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(yS&&n.locale!=="ko"&&(bo||E!=="onCompositionStart"?E==="onCompositionEnd"&&bo&&(v=vS()):(Da=u,j0="value"in Da?Da.value:Da.textContent,bo=!0)),w=Sf(c,E),0<w.length&&(E=new My(E,e,null,n,u),p.push({event:E,listeners:w}),v?E.data=v:(v=SS(n),v!==null&&(E.data=v)))),(v=XA?WA(e,n):qA(e,n))&&(E=Sf(c,"onBeforeInput"),0<E.length&&(w=new My("onBeforeInput","beforeinput",null,n,u),p.push({event:w,listeners:E}),w.data=v)),Xw(p,e,c,n,u)}_b(p,t)})}function Ic(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Sf(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Ac(e,n),s!=null&&i.unshift(Ic(e,s,a)),s=Ac(e,t),s!=null&&i.push(Ic(e,s,a))),e.tag===3)return i;e=e.return}return[]}function qw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function xx(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Ac(n,a),c!=null&&r.unshift(Ic(n,c,l))):s||(c=Ac(n,a),c!=null&&r.push(Ic(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Yw=/\r\n?/g,Zw=/\u0000|\uFFFD/g;function Sx(e){return(typeof e=="string"?e:""+e).replace(Yw,`
`).replace(Zw,"")}function yb(e,t){return t=Sx(t),Sx(e)===t}function Le(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||ko(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&ko(e,""+i);else return;break;case"className":fh(e,"class",i);break;case"tabIndex":fh(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":fh(e,n,i);break;case"style":gS(e,i,a);return;case"data":if(t!=="object"){fh(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Nh(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Le(e,t,"name",s.name,s,null),Le(e,t,"formEncType",s.formEncType,s,null),Le(e,t,"formMethod",s.formMethod,s,null),Le(e,t,"formTarget",s.formTarget,s,null)):(Le(e,t,"encType",s.encType,s,null),Le(e,t,"method",s.method,s,null),Le(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Nh(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ts);return;case"onScroll":i!=null&&fe("scroll",e);return;case"onScrollEnd":i!=null&&fe("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Nh(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":fe("beforetoggle",e),fe("toggle",e),Ch(e,"popover",i);break;case"xlinkActuate":qs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":qs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":qs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":qs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":qs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":qs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":qs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":qs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":qs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ch(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=mA.get(n)||n,Ch(e,n,i);else return}Se=!0}function O0(e,t,n,i,s,a){switch(n){case"style":gS(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")ko(e,i);else if(typeof i=="number"||typeof i=="bigint")ko(e,""+i);else return;break;case"onScroll":i!=null&&fe("scroll",e);return;case"onScrollEnd":i!=null&&fe("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Ts);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!uS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[oi]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}Se=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ch(e,n,i)}return}Se=!0}function In(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:Le(e,t,a,r,n,null)}}s&&Le(e,t,"srcSet",n.srcSet,n,null),i&&Le(e,t,"src",n.src,n,null);return;case"input":fe("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(j(137,t));break;default:Le(e,t,i,u,n,null)}}dS(e,a,o,l,c,r,s,!1);return;case"select":fe("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Le(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Lo(e,!!i,t,!1):n!=null&&Lo(e,!!i,n,!0);return;case"textarea":fe("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:Le(e,t,r,o,n,null)}mS(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Le(e,t,l,i,n,null));return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(i=0;i<Oc.length;i++)fe(Oc[i],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:Le(e,t,c,i,n,null)}return;default:if(K0(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&O0(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Le(e,t,o,i,n,null))}var Jw={};function Kw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(f)||Le(e,t,f,null,i,p)}}for(var h in i){var f=i[h];if(p=n[h],i.hasOwnProperty(h)&&(f!=null||p!=null))switch(h){case"type":f!==p&&(Se=!0),a=f;break;case"name":f!==p&&(Se=!0),s=f;break;case"checked":f!==p&&(Se=!0),c=f;break;case"defaultChecked":f!==p&&(Se=!0),u=f;break;case"value":f!==p&&(Se=!0),r=f;break;case"defaultValue":f!==p&&(Se=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(j(137,t));break;default:f!==p&&Le(e,t,h,f,i,p)}}qm(e,r,o,l,c,u,a,s);return;case"select":f=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(a)||Le(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(Se=!0),h=a;break;case"defaultValue":a!==l&&(Se=!0),o=a;break;case"multiple":a!==l&&(Se=!0),r=a;default:a!==l&&Le(e,t,s,a,i,l)}t=o,n=r,i=f,h!=null?Lo(e,!!n,h,!1):!!i!=!!n&&(t!=null?Lo(e,!!n,t,!0):Lo(e,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Le(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(Se=!0),h=s;break;case"defaultValue":s!==a&&(Se=!0),f=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(j(91));break;default:s!==a&&Le(e,t,r,s,i,a)}pS(e,h,f);return;case"option":for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:Le(e,t,_,null,i,h));for(l in i)h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?(h!==f&&(Se=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Le(e,t,l,h,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)h=n[S],n.hasOwnProperty(S)&&h!=null&&!i.hasOwnProperty(S)&&Le(e,t,S,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(j(137,t));break;default:Le(e,t,c,h,i,f)}return;default:if(K0(t)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&O0(e,t,m,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||O0(e,t,u,h,i,f);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!i.hasOwnProperty(d)&&Le(e,t,d,null,i,h);for(p in i)h=i[p],f=n[p],!i.hasOwnProperty(p)||h===f||h==null&&f==null||Le(e,t,p,h,i,f)}function Mx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Qw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Mx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,p=l.initiatorType;u&&Mx(p)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var I0=null,P0=null;function Pc(e){return e.nodeType===9?e:e.ownerDocument}function bx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Sb(e,t,n,i){return n=Pc(n).createElement(e),n[Dn]=i,n[oi]=t,In(n,e,t),En(n),n}function B0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Dm=null;function jw(){var e=window.event;return e&&e.type==="popstate"?e===Dm?!1:(Dm=e,!0):(Dm=null,!1)}var Pg=typeof setTimeout=="function"?setTimeout:void 0,$w=typeof clearTimeout=="function"?clearTimeout:void 0,Ex=typeof Promise=="function"?Promise:void 0,Tx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pg,tR=typeof queueMicrotask=="function"?queueMicrotask:typeof Ex<"u"?function(e){return Ex.resolve(null).then(e).catch(eR)}:Pg;function eR(e){setTimeout(function(){throw e})}function ja(e){return e==="head"}function Ax(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),$o(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Um(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Um(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Wc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Um(e.ownerDocument.body);n=s}while(n);$o(t)}function wx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Mb(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function bb(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Eb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function z0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Eb(t,n,e)}function nR(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Eb(t,n,e)}function iR(e){return e.documentElement.clientHeight}function sR(e){this.addEventListener("load",e),this.addEventListener("error",e)}function aR(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,f=h.navigation&&h.navigation.transition,_=c.fonts.status;i();var S=[];if(_==="loaded"&&(iR(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),_=S.length,e!==null)for(var m=e.suspenseyImages,d=0,g=0;g<m.length;g++){var x=m[g];if(!x.complete){var y=x.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<h.innerHeight&&y.left<h.innerWidth){if(d+=Pb(x),d>Wh){S.length=_;break}x=new Promise(sR.bind(x)),S.push(x)}}}if(0<S.length)return h=Promise.race([Promise.all(S),new Promise(function(T){return setTimeout(T,500)})]).then(s,s),(f?Promise.allSettled([f.finished,h]):h).then(a,a);if(s(),f)return f.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),f=0;f<h.length;f++){var _=h[f],S=_.effect,m=S.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){p.push(_),_=S.getKeyframes();for(var d=m=void 0,g=!0,x=0;x<_.length;x++){var y=_[x],T=y.width;if(m===void 0)m=T;else if(m!==T){g=!1;break}if(T=y.height,d===void 0)d=T;else if(d!==T){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&m!==void 0&&d!==void 0&&(S.setKeyframes(_),g=getComputedStyle(S.target,S.pseudoElement),g.width!==m||g.height!==d)&&(g=_[0],g.width=m,g.height=d,g=_[_.length-1],g.width=m,g.height=d,S.setKeyframes(_))}}r()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var h=0;h<p.length;h++)p[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function Tr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Tr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Be({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Tr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};Tr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tb(e){return{name:e,group:new Tr("group",e),imagePair:new Tr("image-pair",e),old:new Tr("old",e),new:new Tr("new",e)}}function Mi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Mi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Ab(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Jo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),ri(this._fragmentFiber.child,!1,rR,e,o,i)}this._eventListeners=a}};function rR(e,t,n,i){return gn(e).addEventListener(t,n,i),!1}Mi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=Ab(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Jo(s.optionsOrUseCapture),ri(this._fragmentFiber.child,!1,oR,e,n,s),i.splice(t,1),a!==null&&a()}};function oR(e,t,n,i){return gn(e).removeEventListener(t,n,i),!1}function Jo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Rx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ab(e,t,n,i){if(e.length===0)return-1;i=Rx(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Rx(a.optionsOrUseCapture)===i)return s}return-1}Mi.prototype.dispatchEvent=function(e){var t=Fr(this._fragmentFiber);if(t===null)return!0;t=gn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Jo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Jo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};Mi.prototype.focus=function(e){ri(this._fragmentFiber.child,!0,wb,e,void 0,void 0)};function wb(e,t){return e.tag===6?!1:(e=gn(e),yR(e,t))}Mi.prototype.focusLast=function(e){var t=[];ri(this._fragmentFiber.child,!0,Bg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!wb(t[n],e);n--);};function Bg(e,t){return t.push(e),!1}Mi.prototype.blur=function(){var e=Fr(this._fragmentFiber);e!==null&&(e=gn(e),e=Pc(e).activeElement,e!==null&&ri(this._fragmentFiber.child,!1,lR,e,void 0,void 0))};function lR(e,t){return e.tag===6?!1:(e=gn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Mi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ri(this._fragmentFiber.child,!1,cR,e,void 0,void 0)};function cR(e,t){return e.tag===6||(e=gn(e),t.observe(e)),!1}Mi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ri(this._fragmentFiber.child,!1,uR,e,void 0,void 0);for(var n=t=0;n<$i.length;n++){var i=$i[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):$i[t++]=i}$i.length=t}};function uR(e,t){return e.tag===6||(e=gn(e),t.unobserve(e)),!1}var $i=[],Lm=!1;function hR(e,t,n){$i.push({fragmentInstance:e,observer:t,instance:n}),Lm||(Lm=!0,xR(function(){Lm=!1;var i=$i;$i=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}Mi.prototype.getClientRects=function(){var e=[];return ri(this._fragmentFiber.child,!1,fR,e,void 0,void 0),e};function fR(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=gn(e),t.push.apply(t,e.getClientRects());return!1}Mi.prototype.getRootNode=function(e){var t=Fr(this._fragmentFiber);return t===null?this:gn(t).getRootNode(e)};Mi.prototype.compareDocumentPosition=function(e){var t=Fr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ri(this._fragmentFiber.child,!1,Bg,n,void 0,void 0);var i=gn(t);if(n.length===0){if(n=i,oy(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Jx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=gn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=gn(n[0]),s=gn(n[n.length-1]);var a=oy(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||dR(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function dR(e,t,n,i,s){var a=Er(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Fr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Im(n,a,ly),t===null?t=!1:(ri(t,!0,kT,a,n),a=yo,yo=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Im(i,a,ly),t===null?t=!1:(ri(t,!0,XT,a,i),a=yo,Om=yo=null,t=a!==null)),t):!1}function Cx(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Mi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(j(566));var t=[];ri(this._fragmentFiber.child,!1,Bg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Jx(this._fragmentFiber);if(i=n?i[1]||i[0]||Fr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=gn(i),Cx(e,n);return}if(i=gn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=gn(s),Cx(s,n)):gn(s).scrollIntoView(e),i+=n?-1:1}};function pR(e,t){return e=gn(e),Rb(e,t),!1}function Rb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Cb(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Jo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<$i.length;o++){var l=$i[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&($i[r++]=l)}$i.length=r,a.observe(e)}),Rb(e,t))}function mR(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Jo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?hR(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function F0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":F0(n),Tf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function gR(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Wc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Bi(e.nextSibling),e===null)break}return null}function _R(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Bi(e.nextSibling),e===null))return null;return e}function Nb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Bi(e.nextSibling),e===null))return null;return e}function H0(e){return e.data==="$?"||e.data==="$~"}function zg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function vR(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Bi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var G0=null;function Nx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Bi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Dx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function yR(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function xR(e){Tx(function(){Tx(function(t){return e(t)})})}function Db(e,t,n){switch(t=Pc(n),e){case"html":if(e=t.documentElement,!e)throw Error(j(452));return e;case"head":if(e=t.head,!e)throw Error(j(453));return e;case"body":if(e=t.body,!e)throw Error(j(454));return e;default:throw Error(j(451))}}function Lb(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Le(e,t,i,null,Jw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ts&&(e.onclick=null),Tf(e)}function Um(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tf(e)}var zi=new Map,Lx=new Set;function Bc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ra=be.d;be.d={f:SR,r:MR,D:bR,C:ER,L:TR,m:AR,X:RR,S:wR,M:CR};function SR(){var e=ra.f(),t=Ff();return e||t}function MR(e){var t=el(e);t!==null&&t.tag===5&&t.type==="form"?gM(t):ra.r(e)}var al=typeof document>"u"?null:document;function Ub(e,t,n){var i=al;if(i&&typeof t=="string"&&t){var s=Oi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Lx.has(s)||(Lx.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),In(t,"link",e),En(t),i.head.appendChild(t)))}}function bR(e){ra.D(e),Ub("dns-prefetch",e,null)}function ER(e,t){ra.C(e,t),Ub("preconnect",e,t)}function TR(e,t,n){ra.L(e,t,n);var i=al;if(i&&e&&t){var s='link[rel="preload"][as="'+Oi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Oi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Oi(n.imageSizes)+'"]')):s+='[href="'+Oi(e)+'"]';var a=s;switch(t){case"style":a=Ko(e);break;case"script":a=rl(e)}if(!(zi.has(a)||(e=Be({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),zi.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Qc(a))||t==="script"&&i.querySelector(jc(a))))){var r=i.createElement("link");In(r,"link",e),t==="style"&&(r[jh]=!0,r.onload=r.onerror=function(){lS(r)}),En(r),i.head.appendChild(r)}}}function AR(e,t){ra.m(e,t);var n=al;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Oi(i)+'"][href="'+Oi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=rl(e)}if(!zi.has(a)&&(e=Be({rel:"modulepreload",href:e},t),zi.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(jc(a)))return}i=n.createElement("link"),In(i,"link",e),En(i),n.head.appendChild(i)}}}function wR(e,t,n){ra.S(e,t,n);var i=al;if(i&&e){var s=Do(i).hoistableStyles,a=Ko(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Qc(a)))o.loading=5;else{e=Be({rel:"stylesheet",href:e,"data-precedence":t},n),(n=zi.get(a))&&Fg(e,n);var l=r=i.createElement("link");En(l),In(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,kh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function RR(e,t){ra.X(e,t);var n=al;if(n&&e){var i=Do(n).hoistableScripts,s=rl(e),a=i.get(s);a||(a=n.querySelector(jc(s)),a||(e=Be({src:e,async:!0},t),(t=zi.get(s))&&Hg(e,t),a=n.createElement("script"),En(a),In(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function CR(e,t){ra.M(e,t);var n=al;if(n&&e){var i=Do(n).hoistableScripts,s=rl(e),a=i.get(s);a||(a=n.querySelector(jc(s)),a||(e=Be({src:e,async:!0,type:"module"},t),(t=zi.get(s))&&Hg(e,t),a=n.createElement("script"),En(a),In(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Ux(e,t,n,i){var s=(s=Pa.current)?Bc(s):null;if(!s)throw Error(j(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ko(n.href),t=Do(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ko(n.href);var a=Do(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Qc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=zi.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},zi.set(e,a)),NR(s,e,a,r.state))),t&&i===null)throw Error(j(528,""));return r}if(t&&i!==null)throw Error(j(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=rl(n),t=Do(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,e))}}function Ko(e){return'href="'+Oi(e)+'"'}function Qc(e){return'link[rel="stylesheet"]['+e+"]"}function Ob(e){return Be({},e,{"data-precedence":e.precedence,precedence:null})}function NR(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[jh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[jh]=!0,t.onload=t.onerror=lS.bind(null,t),In(t,"link",n),En(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function rl(e){return'[src="'+Oi(e)+'"]'}function jc(e){return"script[async]"+e}function Ox(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Oi(n.href)+'"]');if(i)return t.instance=i,En(i),i;var s=Be({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),En(i),In(i,"style",s),kh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Ko(n.href);var a=e.querySelector(Qc(s));if(a)return t.state.loading|=4,t.instance=a,En(a),a;i=Ob(n),(s=zi.get(s))&&Fg(i,s),a=(e.ownerDocument||e).createElement("link"),En(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),In(a,"link",i),t.state.loading|=4,kh(a,n.precedence,e),t.instance=a;case"script":return a=rl(n.src),(s=e.querySelector(jc(a)))?(t.instance=s,En(s),s):(i=n,(s=zi.get(a))&&(i=Be({},n),Hg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),En(s),In(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(j(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,kh(i,n.precedence,e));return t.instance}function kh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Fg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Xh=null;function Ix(e,t,n){if(Xh===null){var i=new Map,s=Xh=new Map;s.set(n,i)}else s=Xh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Wc]||a[Dn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function V0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function DR(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Px(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Ib(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Pb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Bx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Pb(t),e.suspenseyImages.push(t)),e=OR.bind(e),t.decode().then(e,e))}function LR(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ko(i.href),a=t.querySelector(Qc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=zc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,En(a);return}a=t.ownerDocument||t,i=Ob(i),(s=zi.get(s))&&Fg(i,s),a=a.createElement("link"),En(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),In(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=zc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Wh=0;function UR(e,t){return e.stylesheets&&e.count===0&&qh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&qh(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Wh===0&&(Wh=62500*Qw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&qh(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Wh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function Bb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)qh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function zc(){this.count--,Bb(this)}function OR(){this.imgCount--,Bb(this)}var Mf=null;function qh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Mf=new Map,t.forEach(IR,e),Mf=null,zc.call(e))}function IR(e,t){if(!(t.state.loading&4)){var n=Mf.get(e);if(n)var i=n.get(null);else{n=new Map,Mf.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=zc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Qo={$$typeof:Es,Provider:null,Consumer:null,_currentValue:Ar,_currentValue2:Ar,_threadCount:0};function PR(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=om(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=om(0),this.hiddenUpdates=om(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function zb(e,t,n,i,s,a,r,o,l,c,u,p){return e=new PR(e,t,n,r,l,c,u,p,o),t=1,a===!0&&(t|=24),a=si(3,null,null,t),e.current=a,a.stateNode=e,t=rg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},cg(a),e}function Fb(e){return e?(e=wo,e):wo}function Hb(e,t,n,i,s,a){s=Fb(s),i.context===null?i.context=s:i.pendingContext=s,i=za(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Fa(e,i,t),n!==null&&(ai(n,e,t),gc(n,e,t))}function zx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Gg(e,t){zx(e,t),(e=e.alternate)&&zx(e,t)}function Gb(e){if(e.tag===13||e.tag===31){var t=Vr(e,67108864);t!==null&&ai(t,e,67108864),Gg(e,67108864)}}function Fx(e){if(e.tag===13||e.tag===31){var t=xi();t=Z0(t);var n=Vr(e,t);n!==null&&ai(n,e,t),Gg(e,t)}}var jo=!0;function BR(e,t,n,i){var s=Wt.T;Wt.T=null;var a=be.p;try{be.p=2,Vg(e,t,n,i)}finally{be.p=a,Wt.T=s}}function zR(e,t,n,i){var s=Wt.T;Wt.T=null;var a=be.p;try{be.p=8,Vg(e,t,n,i)}finally{be.p=a,Wt.T=s}}function Vg(e,t,n,i){if(jo){var s=k0(i);if(s===null)Nm(e,t,i,bf,n),Hx(e,i);else if(HR(s,e,t,n,i))i.stopPropagation();else if(Hx(e,i),t&4&&-1<FR.indexOf(e)){for(;s!==null;){var a=el(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Sr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-yi(r);o.entanglements[1]|=l,r&=~l}Ls(a),(Me&6)===0&&(_f=_i()+500,Kc(0,!1))}}break;case 31:case 13:o=Vr(a,2),o!==null&&ai(o,a,2),Ff(),Gg(a,2)}if(a=k0(i),a===null&&Nm(e,t,i,bf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Nm(e,t,i,null,n)}}function k0(e){return e=Q0(e),kg(e)}var bf=null;function kg(e){if(bf=null,e=Er(e),e!==null){var t=Gc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=qx(t),e!==null)return e;e=null}else if(n===31){if(e=Yx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return bf=e,null}function Vb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch($T()){case $x:return 2;case tS:return 8;case Qh:case tA:return 32;case eS:return 268435456;default:return 32}default:return 32}}var X0=!1,ka=null,Xa=null,Wa=null,Fc=new Map,Hc=new Map,Ca=[],FR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hx(e,t){switch(e){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Xa=null;break;case"mouseover":case"mouseout":Wa=null;break;case"pointerover":case"pointerout":Fc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hc.delete(t.pointerId)}}function ac(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=el(t),t!==null&&Gb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function HR(e,t,n,i,s){switch(t){case"focusin":return ka=ac(ka,e,t,n,i,s),!0;case"dragenter":return Xa=ac(Xa,e,t,n,i,s),!0;case"mouseover":return Wa=ac(Wa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Fc.set(a,ac(Fc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Hc.set(a,ac(Hc.get(a)||null,e,t,n,i,s)),!0}return!1}function kb(e){var t=Er(e.target);if(t!==null){var n=Gc(t);if(n!==null){if(t=n.tag,t===13){if(t=qx(n),t!==null){e.blockedOn=t,fy(e.priority,function(){Fx(n)});return}}else if(t===31){if(t=Yx(n),t!==null){e.blockedOn=t,fy(e.priority,function(){Fx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=k0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ym=i,n.target.dispatchEvent(i),Ym=null}else return t=el(n),t!==null&&Gb(t),e.blockedOn=n,!1;t.shift()}return!0}function Gx(e,t,n){Yh(e)&&n.delete(t)}function GR(){X0=!1,ka!==null&&Yh(ka)&&(ka=null),Xa!==null&&Yh(Xa)&&(Xa=null),Wa!==null&&Yh(Wa)&&(Wa=null),Fc.forEach(Gx),Hc.forEach(Gx)}function wh(e,t){e.blockedOn===t&&(e.blockedOn=null,X0||(X0=!0,_n.unstable_scheduleCallback(_n.unstable_NormalPriority,GR)))}var Rh=null;function Vx(e){Rh!==e&&(Rh=e,_n.unstable_scheduleCallback(_n.unstable_NormalPriority,function(){Rh===e&&(Rh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(kg(i||n)===null)continue;break}var a=el(n);a!==null&&(e.splice(t,3),t-=3,c0(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function $o(e){function t(l){return wh(l,e)}ka!==null&&wh(ka,e),Xa!==null&&wh(Xa,e),Wa!==null&&wh(Wa,e),Fc.forEach(t),Hc.forEach(t);for(var n=0;n<Ca.length;n++){var i=Ca[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ca.length&&(n=Ca[0],n.blockedOn===null);)kb(n),n.blockedOn===null&&Ca.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[oi]||null;if(typeof a=="function")r||Vx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[oi]||null)o=r.formAction;else if(kg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Vx(n)}}}function Xb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Xg(e){this._internalRoot=e}Vf.prototype.render=Xg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));var n=t.current,i=xi();Hb(n,i,e,t,null,null)};Vf.prototype.unmount=Xg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Hb(e.current,2,null,e,null,null),Ff(),t[tl]=null}};function Vf(e){this._internalRoot=e}Vf.prototype.unstable_scheduleHydration=function(e){if(e){var t=oS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ca.length&&t!==0&&t<Ca[n].priority;n++);Ca.splice(n,0,e),n===0&&kb(e)}};var kx=Xx.version;if(kx!=="19.3.1")throw Error(j(527,kx,"19.3.1"));be.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=VT(t),e=e!==null?Zx(e):null,e=e===null?null:e.stateNode,e};var VR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(rc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!rc.isDisabled&&rc.supportsFiber))try{Vc=rc.inject(VR),vi=rc}catch{}var rc;kf.createRoot=function(e,t){if(!Wx(e))throw Error(j(299));var n=!1,i="",s=EM,a=TM,r=AM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=zb(e,1,!1,null,null,n,i,null,s,a,r,Xb),e[tl]=t.current,Ig(e),new Xg(t)};kf.hydrateRoot=function(e,t,n){if(!Wx(e))throw Error(j(299));var i=!1,s="",a=EM,r=TM,o=AM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=zb(e,1,!0,t,n??null,i,s,l,a,r,o,Xb),t.context=Fb(null),n=t.current,i=xi(),i=Z0(i),s=za(i),s.callback=null,Fa(n,s,i),n=i,t.current.lanes=n,Xc(t,n),Ls(t),e[tl]=t.current,Ig(e),new Vf(t)};kf.version="19.3.1"});var Zb=_s((EU,Yb)=>{"use strict";function qb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qb)}catch(e){console.error(e)}}qb(),Yb.exports=Wb()});var eT=_s(Hp=>{"use strict";var jL=Symbol.for("react.transitional.element"),$L=Symbol.for("react.fragment");function tT(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:jL,type:e,key:i,ref:t!==void 0?t:null,props:n}}Hp.Fragment=$L;Hp.jsx=tT;Hp.jsxs=tT});var Ju=_s((WP,nT)=>{"use strict";nT.exports=eT()});var rn=vr(Kl()),lT=vr(Zb());var Wi=vr(Kl());var w1=0,A_=1,R1=2;var Ou=1,C1=2,Il=3,hr=0,jn=1,ki=2,to=0,Pl=1,w_=2,R_=3,C_=4,N1=5;var eo=100,D1=101,L1=102,U1=103,O1=104,I1=200,P1=201,B1=202,z1=203,N_=204,D_=205,F1=206,H1=207,G1=208,V1=209,k1=210,X1=211,W1=212,q1=213,Y1=214,pd=0,md=1,gd=2,Sl=3,_d=4,vd=5,yd=6,xd=7,L_=0,Z1=1,J1=2,Fs=0,U_=1,O_=2,I_=3,Iu=4,P_=5,B_=6,z_=7;var F_=300,no=301,Bl=302,Zd=303,Jd=304,Jr=1e3,Os=1001,Sd=1002,wn=1003,K1=1004;var Pu=1005;var Rn=1006,Kd=1007;var va=1008;var ui=1009,H_=1010,G_=1011,zl=1012,Qd=1013,ls=1014,cs=1015,us=1016,jd=1017,$d=1018,io=1020,V_=35902,k_=35899,X_=1021,W_=1022,hs=1023,da=1026,ya=1027,q_=1028,tp=1029,fr=1030,ep=1031;var np=1033,Bu=33776,zu=33777,Fu=33778,Hu=33779,ip=35840,sp=35841,ap=35842,rp=35843,op=36196,lp=37492,cp=37496,up=37488,hp=37489,Gu=37490,fp=37491,dp=37808,pp=37809,mp=37810,gp=37811,_p=37812,vp=37813,yp=37814,xp=37815,Sp=37816,Mp=37817,bp=37818,Ep=37819,Tp=37820,Ap=37821,wp=36492,Rp=36494,Cp=36495,Np=36283,Dp=36284,Vu=36285,Lp=36286;var lu=2300,Md=2301,fd=2302,p_=2303,m_=2400,g_=2401,__=2402;var Q1=3200;var Up=0,j1=1,xa="",vn="srgb",cu="srgb-linear",uu="linear",we="srgb";var dd=7680;var $1=519,tE=512,eE=513,nE=514,Y_=515,iE=516,sE=517,Z_=518,J_=519,aE=35044;var K_="300 es",Hi=2e3,Ml=2001;function kR(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function XR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hu(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rE(){let e=hu("canvas");return e.style.display="block",e}var Jb={},bl=null;function Q_(...e){let t="THREE."+e.shift();bl?bl("log",t,...e):console.log(t,...e)}function oE(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ht(...e){e=oE(e);let t="THREE."+e.shift();if(bl)bl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Vt(...e){e=oE(e);let t="THREE."+e.shift();if(bl)bl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Zr(...e){let t=e.join(" ");t in Jb||(Jb[t]=!0,Ht(...e))}function lE(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var cE={[pd]:pd,[gd]:yd,[_d]:_d,[Sl]:vd,[md]:md,[yd]:gd,[xd]:xd,[vd]:Sl},Ps=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kb=1234567,su=Math.PI/180,El=180/Math.PI;function so(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[e&255]+Hn[e>>8&255]+Hn[e>>16&255]+Hn[e>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[n&63|128]+Hn[n>>8&255]+"-"+Hn[n>>16&255]+Hn[n>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function ue(e,t,n){return Math.max(t,Math.min(n,e))}function j_(e,t){return(e%t+t)%t}function WR(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function qR(e,t,n){return e!==t?(n-e)/(t-e):0}function au(e,t,n){return(1-n)*e+n*t}function YR(e,t,n,i){return au(e,t,1-Math.exp(-n*i))}function ZR(e,t=1){return t-Math.abs(j_(e,t*2)-t)}function JR(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function KR(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function QR(e,t){return e+Math.floor(Math.random()*(t-e+1))}function jR(e,t){return e+Math.random()*(t-e)}function $R(e){return e*(.5-Math.random())}function tC(e){e!==void 0&&(Kb=e);let t=Kb+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eC(e){return e*su}function nC(e){return e*El}function iC(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function sC(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function $_(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function aC(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),u=r((t+i)/2),p=a((t-i)/2),h=r((t-i)/2),f=a((i-t)/2),_=r((i-t)/2);switch(s){case"XYX":e.set(o*u,l*p,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*p,o*c);break;case"ZXZ":e.set(l*p,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*_,l*f,o*c);break;case"YXY":e.set(l*f,o*u,l*_,o*c);break;case"ZYZ":e.set(l*_,l*f,o*u,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uE(e,t){if(t.constructor===Float32Array)return e;let n=tv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function hE(e,t){if(t.constructor===Float32Array)return e;let n=tv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Op={DEG2RAD:su,RAD2DEG:El,generateUUID:so,clamp:ue,euclideanModulo:j_,mapLinear:WR,inverseLerp:qR,lerp:au,damp:YR,pingpong:ZR,smoothstep:JR,smootherstep:KR,randInt:QR,randFloat:jR,randFloatSpread:$R,seededRandom:tC,degToRad:eC,radToDeg:nC,isPowerOfTwo:iC,ceilPowerOfTwo:sC,floorPowerOfTwo:$_,setQuaternionFromProperEuler:aC,normalize:hE,denormalize:uE},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=a[r+0],f=a[r+1],_=a[r+2],S=a[r+3];if(p!==S||l!==h||c!==f||u!==_){let m=l*h+c*f+u*_+p*S;m<0&&(h=-h,f=-f,_=-_,S=-S,m=-m);let d=1-o;if(m<.9995){let g=Math.acos(m),x=Math.sin(g);d=Math.sin(d*g)/x,o=Math.sin(o*g)/x,l=l*d+h*o,c=c*d+f*o,u=u*d+_*o,p=p*d+S*o}else{l=l*d+h*o,c=c*d+f*o,u=u*d+_*o,p=p*d+S*o;let g=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=g,c*=g,u*=g,p*=g}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],h=a[r+1],f=a[r+2],_=a[r+3];return t[n]=o*_+u*p+l*f-c*h,t[n+1]=l*_+u*h+c*p-o*f,t[n+2]=c*_+u*f+o*h-l*p,t[n+3]=u*_-o*p-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),h=l(i/2),f=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=h*u*p+c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p-h*f*_;break;case"YXZ":this._x=h*u*p+c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p+h*f*_;break;case"ZXY":this._x=h*u*p-c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p-h*f*_;break;case"ZYX":this._x=h*u*p-c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p+h*f*_;break;case"YZX":this._x=h*u*p+c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p-h*f*_;break;case"XZY":this._x=h*u*p-c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p+h*f*_;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],h=i+o+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Qb.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Qb.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wg.copy(this).projectOnVector(t),this.sub(Wg)}reflect(t){return this.sub(Wg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wg=new I,Qb=new Gi,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],f=i[5],_=i[8],S=s[0],m=s[3],d=s[6],g=s[1],x=s[4],y=s[7],T=s[2],w=s[5],v=s[8];return a[0]=r*S+o*g+l*T,a[3]=r*m+o*x+l*w,a[6]=r*d+o*y+l*v,a[1]=c*S+u*g+p*T,a[4]=c*m+u*x+p*w,a[7]=c*d+u*y+p*v,a[2]=h*S+f*g+_*T,a[5]=h*m+f*x+_*w,a[8]=h*d+f*y+_*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*r-o*c,h=o*l-u*a,f=c*a-r*l,_=n*p+i*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=p*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*r)*S,t[3]=h*S,t[4]=(u*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=f*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qg.makeScale(t,n)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qg.makeRotation(-t)),this}translate(t,n){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qg=new Yt,jb=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$b=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rC(){let e={enabled:!0,workingColorSpace:cu,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===we&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(s.r=xl(s.r),s.g=xl(s.g),s.b=xl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xa?uu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[cu]:{primaries:t,whitePoint:i,transfer:uu,toXYZ:jb,fromXYZ:$b,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:jb,fromXYZ:$b,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}var ge=rC();function fa(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function xl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ol,bd=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ol===void 0&&(ol=hu("canvas")),ol.width=t.width,ol.height=t.height;let s=ol.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ol}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=hu("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=fa(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(fa(n[i]/255)*255):n[i]=fa(n[i]);return{data:n,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oC=0,Tl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oC++}),this.uuid=so(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Yg(s[r].image)):a.push(Yg(s[r]))}else a=Yg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Yg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?bd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var lC=0,Zg=new I,Kn=class e extends Ps{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Os,s=Os,a=Rn,r=va,o=hs,l=ui,c=e.DEFAULT_ANISOTROPY,u=xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lC++}),this.uuid=so(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zg).x}get height(){return this.source.getSize(Zg).y}get depth(){return this.source.getSize(Zg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==F_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Sd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Sd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=F_;Kn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],_=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,y=(f+1)/2,T=(d+1)/2,w=(u+h)/4,v=(p+S)/4,E=(_+m)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=w/i,a=v/i):y>T?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=w/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=v/a,s=E/a),this.set(i,s,a,n),this}let g=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(p-S)/g,this.z=(h-u)/g,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ue(this.x,t.x,n.x),this.y=ue(this.y,t.y,n.y),this.z=ue(this.z,t.z,n.z),this.w=ue(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ue(this.x,t,n),this.y=ue(this.y,t,n),this.z=ue(this.z,t,n),this.w=ue(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ed=class extends Ps{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ke(0,0,t,n),this.scissorTest=!1,this.viewport=new Ke(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Kn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Tl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Ed{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},fu=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Td=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,m)}set(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,m){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=_,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/ll.setFromMatrixColumn(t,0).length(),a=1/ll.setFromMatrixColumn(t,1).length(),r=1/ll.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let h=r*u,f=r*p,_=o*u,S=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=f+_*c,n[5]=h-S*c,n[9]=-o*l,n[2]=S-h*c,n[6]=_+f*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*u,f=l*p,_=c*u,S=c*p;n[0]=h+S*o,n[4]=_*o-f,n[8]=r*c,n[1]=r*p,n[5]=r*u,n[9]=-o,n[2]=f*o-_,n[6]=S+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*u,f=l*p,_=c*u,S=c*p;n[0]=h-S*o,n[4]=-r*p,n[8]=_+f*o,n[1]=f+_*o,n[5]=r*u,n[9]=S-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*u,f=r*p,_=o*u,S=o*p;n[0]=l*u,n[4]=_*c-f,n[8]=h*c+S,n[1]=l*p,n[5]=S*c+h,n[9]=f*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,f=r*c,_=o*l,S=o*c;n[0]=l*u,n[4]=S-h*p,n[8]=_*p+f,n[1]=p,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*p+_,n[10]=h-S*p}else if(t.order==="XZY"){let h=r*l,f=r*c,_=o*l,S=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=h*p+S,n[5]=r*u,n[9]=f*p-_,n[2]=_*p-f,n[6]=o*u,n[10]=S*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cC,t,uC)}lookAt(t,n,i){let s=this.elements;return bi.subVectors(t,n),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),$a.crossVectors(i,bi),$a.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),$a.crossVectors(i,bi)),$a.normalize(),Xf.crossVectors(bi,$a),s[0]=$a.x,s[4]=Xf.x,s[8]=bi.x,s[1]=$a.y,s[5]=Xf.y,s[9]=bi.y,s[2]=$a.z,s[6]=Xf.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],f=i[13],_=i[2],S=i[6],m=i[10],d=i[14],g=i[3],x=i[7],y=i[11],T=i[15],w=s[0],v=s[4],E=s[8],O=s[12],A=s[1],C=s[5],P=s[9],V=s[13],L=s[2],z=s[6],W=s[10],G=s[14],it=s[3],X=s[7],tt=s[11],$=s[15];return a[0]=r*w+o*A+l*L+c*it,a[4]=r*v+o*C+l*z+c*X,a[8]=r*E+o*P+l*W+c*tt,a[12]=r*O+o*V+l*G+c*$,a[1]=u*w+p*A+h*L+f*it,a[5]=u*v+p*C+h*z+f*X,a[9]=u*E+p*P+h*W+f*tt,a[13]=u*O+p*V+h*G+f*$,a[2]=_*w+S*A+m*L+d*it,a[6]=_*v+S*C+m*z+d*X,a[10]=_*E+S*P+m*W+d*tt,a[14]=_*O+S*V+m*G+d*$,a[3]=g*w+x*A+y*L+T*it,a[7]=g*v+x*C+y*z+T*X,a[11]=g*E+x*P+y*W+T*tt,a[15]=g*O+x*V+y*G+T*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],f=t[14],_=t[3],S=t[7],m=t[11],d=t[15],g=l*f-c*h,x=o*f-c*p,y=o*h-l*p,T=r*f-c*u,w=r*h-l*u,v=r*p-o*u;return n*(S*g-m*x+d*y)-i*(_*g-m*T+d*w)+s*(_*x-S*T+d*v)-a*(_*y-S*w+m*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],f=t[11],_=t[12],S=t[13],m=t[14],d=t[15],g=n*o-i*r,x=n*l-s*r,y=n*c-a*r,T=i*l-s*o,w=i*c-a*o,v=s*c-a*l,E=u*S-p*_,O=u*m-h*_,A=u*d-f*_,C=p*m-h*S,P=p*d-f*S,V=h*d-f*m,L=g*V-x*P+y*C+T*A-w*O+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*V-l*P+c*C)*z,t[1]=(s*P-i*V-a*C)*z,t[2]=(S*v-m*w+d*T)*z,t[3]=(h*w-p*v-f*T)*z,t[4]=(l*A-r*V-c*O)*z,t[5]=(n*V-s*A+a*O)*z,t[6]=(m*y-_*v-d*x)*z,t[7]=(u*v-h*y+f*x)*z,t[8]=(r*P-o*A+c*E)*z,t[9]=(i*A-n*P-a*E)*z,t[10]=(_*w-S*y+d*g)*z,t[11]=(p*y-u*w-f*g)*z,t[12]=(o*O-r*C-l*E)*z,t[13]=(n*C-i*O+s*E)*z,t[14]=(S*x-_*T-m*g)*z,t[15]=(u*T-p*x+h*g)*z,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,p=o+o,h=a*c,f=a*u,_=a*p,S=r*u,m=r*p,d=o*p,g=l*c,x=l*u,y=l*p,T=i.x,w=i.y,v=i.z;return s[0]=(1-(S+d))*T,s[1]=(f+y)*T,s[2]=(_-x)*T,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(h+d))*w,s[6]=(m+g)*w,s[7]=0,s[8]=(_+x)*v,s[9]=(m-g)*v,s[10]=(1-(h+S))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=ll.set(s[0],s[1],s[2]).length(),o=ll.set(s[4],s[5],s[6]).length(),l=ll.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ns.copy(this);let c=1/r,u=1/o,p=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=p,ns.elements[9]*=p,ns.elements[10]*=p,n.setFromRotationMatrix(ns),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Hi,l=!1){let c=this.elements,u=2*a/(n-t),p=2*a/(i-s),h=(n+t)/(n-t),f=(i+s)/(i-s),_,S;if(l)_=a/(r-a),S=r*a/(r-a);else if(o===Hi)_=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Ml)_=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Hi,l=!1){let c=this.elements,u=2/(n-t),p=2/(i-s),h=-(n+t)/(n-t),f=-(i+s)/(i-s),_,S;if(l)_=1/(r-a),S=r/(r-a);else if(o===Hi)_=-2/(r-a),S=-(r+a)/(r-a);else if(o===Ml)_=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},ll=new I,ns=new Ve,cC=new I(0,0,0),uC=new I(1,1,1),$a=new I,Xf=new I,bi=new I,t1=new Ve,e1=new Gi,pa=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ue(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return t1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return e1.setFromEuler(this),this.setFromQuaternion(e1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pa.DEFAULT_ORDER="XYZ";var Al=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hC=0,n1=new I,cl=new Gi,oa=new Ve,Wf=new I,$c=new I,fC=new I,dC=new Gi,i1=new I(1,0,0),s1=new I(0,1,0),a1=new I(0,0,1),r1={type:"added"},pC={type:"removed"},ul={type:"childadded",child:null},Jg={type:"childremoved",child:null},Cn=class e extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hC++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new pa,i=new Gi,s=new I(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Yt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return cl.setFromAxisAngle(t,n),this.quaternion.multiply(cl),this}rotateOnWorldAxis(t,n){return cl.setFromAxisAngle(t,n),this.quaternion.premultiply(cl),this}rotateX(t){return this.rotateOnAxis(i1,t)}rotateY(t){return this.rotateOnAxis(s1,t)}rotateZ(t){return this.rotateOnAxis(a1,t)}translateOnAxis(t,n){return n1.copy(t).applyQuaternion(this.quaternion),this.position.add(n1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(i1,t)}translateY(t){return this.translateOnAxis(s1,t)}translateZ(t){return this.translateOnAxis(a1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oa.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Wf.copy(t):Wf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$c.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oa.lookAt($c,Wf,this.up):oa.lookAt(Wf,$c,this.up),this.quaternion.setFromRotationMatrix(oa),s&&(oa.extractRotation(s.matrixWorld),cl.setFromRotationMatrix(oa),this.quaternion.premultiply(cl.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r1),ul.child=t,this.dispatchEvent(ul),ul.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(pC),Jg.child=t,this.dispatchEvent(Jg),Jg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oa.multiply(t.parent.matrixWorld)),t.applyMatrix4(oa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r1),ul.child=t,this.dispatchEvent(ul),ul.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($c,t,fC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($c,dC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),p=r(t.shapes),h=r(t.skeletons),f=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new I(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mC={type:"move"},wl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},fE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},qf={h:0,s:0,l:0};function Kg(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Kt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ge.workingColorSpace){return this.r=t,this.g=n,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ge.workingColorSpace){if(t=j_(t,1),n=ue(n,0,1),i=ue(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Kg(r,a,t+1/3),this.g=Kg(r,a,t),this.b=Kg(r,a,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,n=vn){function i(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){let i=fE[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}copyLinearToSRGB(t){return this.r=xl(t.r),this.g=xl(t.g),this.b=xl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ge.workingToColorSpace(Gn.copy(this),t),Math.round(ue(Gn.r*255,0,255))*65536+Math.round(ue(Gn.g*255,0,255))*256+Math.round(ue(Gn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ge.workingColorSpace){ge.workingToColorSpace(Gn.copy(this),n);let i=Gn.r,s=Gn.g,a=Gn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=ge.workingColorSpace){return ge.workingToColorSpace(Gn.copy(this),n),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=vn){ge.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,i=Gn.g,s=Gn.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+n,tr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(tr),t.getHSL(qf);let i=au(tr.h,qf.h,n),s=au(tr.s,qf.s,n),a=au(tr.l,qf.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Kt;Kt.NAMES=fE;var Rl=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pa,this.environmentIntensity=1,this.environmentRotation=new pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},is=new I,la=new I,Qg=new I,ca=new I,hl=new I,fl=new I,o1=new I,jg=new I,$g=new I,t_=new I,e_=new Ke,n_=new Ke,i_=new Ke,sr=class e{constructor(t=new I,n=new I,i=new I){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),is.subVectors(t,n),s.cross(is);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){is.subVectors(s,n),la.subVectors(i,n),Qg.subVectors(t,n);let r=is.dot(is),o=is.dot(la),l=is.dot(Qg),c=la.dot(la),u=la.dot(Qg),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let h=1/p,f=(c*l-o*u)*h,_=(r*u-o*l)*h;return a.set(1-f-_,_,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ca)===null?!1:ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ca)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ca.x),l.addScaledVector(r,ca.y),l.addScaledVector(o,ca.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return e_.setScalar(0),n_.setScalar(0),i_.setScalar(0),e_.fromBufferAttribute(t,n),n_.fromBufferAttribute(t,i),i_.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(e_,a.x),r.addScaledVector(n_,a.y),r.addScaledVector(i_,a.z),r}static isFrontFacing(t,n,i,s){return is.subVectors(i,n),la.subVectors(t,n),is.cross(la).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),la.subVectors(this.a,this.b),is.cross(la).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;hl.subVectors(s,i),fl.subVectors(a,i),jg.subVectors(t,i);let l=hl.dot(jg),c=fl.dot(jg);if(l<=0&&c<=0)return n.copy(i);$g.subVectors(t,s);let u=hl.dot($g),p=fl.dot($g);if(u>=0&&p<=u)return n.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector(hl,r);t_.subVectors(t,a);let f=hl.dot(t_),_=fl.dot(t_);if(_>=0&&f<=_)return n.copy(a);let S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(fl,o);let m=u*_-f*p;if(m<=0&&p-u>=0&&f-_>=0)return o1.subVectors(a,s),o=(p-u)/(p-u+(f-_)),n.copy(s).addScaledVector(o1,o);let d=1/(m+S+h);return r=S*d,o=h*d,n.copy(i).addScaledVector(hl,r).addScaledVector(fl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ar=class{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ss.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ss.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ss.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ss):ss.fromBufferAttribute(a,r),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yf.copy(i.boundingBox)),Yf.applyMatrix4(t.matrixWorld),this.union(Yf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tu),Zf.subVectors(this.max,tu),dl.subVectors(t.a,tu),pl.subVectors(t.b,tu),ml.subVectors(t.c,tu),er.subVectors(pl,dl),nr.subVectors(ml,pl),Xr.subVectors(dl,ml);let n=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Xr.z,Xr.y,er.z,0,-er.x,nr.z,0,-nr.x,Xr.z,0,-Xr.x,-er.y,er.x,0,-nr.y,nr.x,0,-Xr.y,Xr.x,0];return!s_(n,dl,pl,ml,Zf)||(n=[1,0,0,0,1,0,0,0,1],!s_(n,dl,pl,ml,Zf))?!1:(Jf.crossVectors(er,nr),n=[Jf.x,Jf.y,Jf.z],s_(n,dl,pl,ml,Zf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ua),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ua=[new I,new I,new I,new I,new I,new I,new I,new I],ss=new I,Yf=new ar,dl=new I,pl=new I,ml=new I,er=new I,nr=new I,Xr=new I,tu=new I,Zf=new I,Jf=new I,Wr=new I;function s_(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Wr.fromArray(e,a);let o=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),l=t.dot(Wr),c=n.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hn=new I,Kf=new mt,gC=0,li=class extends Ps{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=aE,this.updateRanges=[],this.gpuType=cs,this.version=0,this._normalizationScale=t!==void 0?tv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Kf.fromBufferAttribute(this,n),Kf.applyMatrix3(t),this.setXY(n,Kf.x,Kf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):uE(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):hE(t,this.array)}};var du=class extends li{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var pu=class extends li{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var en=class extends li{constructor(t,n,i){super(new Float32Array(t),n,i)}},_C=new ar,eu=new I,a_=new I,Cl=class{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):_C.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eu.subVectors(t,this.center);let n=eu.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(eu,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(a_.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eu.copy(t.center).add(a_)),this.expandByPoint(eu.copy(t.center).sub(a_))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vC=0,Fi=new Ve,r_=new Cn,gl=new I,Ei=new ar,nu=new ar,An=new I,ci=class e extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kR(t)?pu:du)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Yt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,n,i){return Fi.makeTranslation(t,n,i),this.applyMatrix4(Fi),this}scale(t,n,i){return Fi.makeScale(t,n,i),this.applyMatrix4(Fi),this}lookAt(t){return r_.lookAt(t),r_.updateMatrix(),this.applyMatrix4(r_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gl).negate(),this.translate(gl.x,gl.y,gl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Ei.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];nu.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(Ei.min,nu.min),Ei.expandByPoint(An),An.addVectors(Ei.max,nu.max),Ei.expandByPoint(An)):(Ei.expandByPoint(nu.min),Ei.expandByPoint(nu.max))}Ei.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)An.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(An));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)An.fromBufferAttribute(o,c),l&&(gl.fromBufferAttribute(t,c),An.add(gl)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new li(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new I,l[O]=new I;let u=new I,p=new I,h=new I,f=new mt,_=new mt,S=new mt,m=new I,d=new I;function g(O,A,C){c[O]=c[A]=c[C]=1,u.fromBufferAttribute(i,O),p.fromBufferAttribute(i,A),h.fromBufferAttribute(i,C),f.fromBufferAttribute(a,O),_.fromBufferAttribute(a,A),S.fromBufferAttribute(a,C),p.sub(u),h.sub(u),_.sub(f),S.sub(f);let P=1/(_.x*S.y-S.x*_.y);isFinite(P)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(P),d.copy(h).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(P),o[O].add(m),o[A].add(m),o[C].add(m),l[O].add(d),l[A].add(d),l[C].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let O=0,A=x.length;O<A;++O){let C=x[O],P=C.start,V=C.count;for(let L=P,z=P+V;L<z;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new I,T=new I,w=new I,v=new I;function E(O){w.fromBufferAttribute(s,O),v.copy(w);let A=o[O];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),T.crossVectors(v,A);let P=T.dot(l[O])<0?-1:1;r.setXYZW(O,y.x,y.y,y.z,P)}for(let O=0,A=i.count;O<A;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new li(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new I,a=new I,r=new I,o=new I,l=new I,c=new I,u=new I,p=new I;if(t)for(let h=0,f=t.count;h<f;h+=3){let _=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)An.fromBufferAttribute(t,n),An.normalize(),t.setXYZ(n,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let d=0;d<u;d++)h[_++]=c[f++]}return new li(h,u,p)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=t(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],p=a[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var o_=new I,yC=new I,xC=new Yt,as=class{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=o_.subVectors(i,n).cross(yC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(o_),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||xC.getNormalMatrix(t),s=this.coplanarPoint(o_).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},SC=0,rr=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SC++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Pl,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=N_,this.blendDst=D_,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dd,this.stencilZFail=dd,this.stencilZPass=dd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ht(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new as().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ha=new I,l_=new I,Qf=new I,jf=new I,mu=class{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ha)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ha.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ha.copy(this.origin).addScaledVector(this.direction,n),ha.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){l_.copy(t).add(n).multiplyScalar(.5),Qf.copy(n).sub(t).normalize(),jf.copy(this.origin).sub(l_);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Qf),o=jf.dot(this.direction),l=-jf.dot(Qf),c=jf.lengthSq(),u=Math.abs(1-r*r),p,h,f,_;if(u>0)if(p=r*l-o,h=r*o-l,_=a*u,p>=0)if(h>=-_)if(h<=_){let S=1/u;p*=S,h*=S,f=p*(p+r*h+2*o)+h*(r*p+h+2*l)+c}else h=a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h=-a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-_?(p=Math.max(0,-(-r*a+o)),h=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c):h<=_?(p=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+c):(p=Math.max(0,-(r*a+o)),h=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c);else h=r>0?-a:a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(l_).addScaledVector(Qf,h),f}intersectSphere(t,n){if(t.radius<0)return null;ha.subVectors(t.center,this.origin);let i=ha.dot(this.direction),s=ha.dot(ha)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ha)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-r.x,h=t.y-r.y,f=t.z-r.z,_=n.x-r.x,S=n.y-r.y,m=n.z-r.z,d=i.x-r.x,g=i.y-r.y,x=i.z-r.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(u),v,E,O,A,C,P,V,L,z,W,G,it;if(y>=T&&y>=w?(O=l,P=p,z=_,it=d,l>=0?(v=c,E=u,A=h,C=f,V=S,L=m,W=g,G=x):(v=u,E=c,A=f,C=h,V=m,L=S,W=x,G=g)):T>=w?(O=c,P=h,z=S,it=g,c>=0?(v=u,E=l,A=f,C=p,V=m,L=_,W=x,G=d):(v=l,E=u,A=p,C=f,V=_,L=m,W=d,G=x)):(O=u,P=f,z=m,it=x,u>=0?(v=l,E=c,A=p,C=h,V=_,L=S,W=d,G=g):(v=c,E=l,A=h,C=p,V=S,L=_,W=g,G=d)),O===0)return null;let X=v/O,tt=E/O,$=1/O,wt=A-X*P,Ot=C-tt*P,Y=V-X*z,vt=L-tt*z,Tt=W-X*it,It=G-tt*it,yt=Tt*vt-It*Y,Pt=wt*It-Ot*Tt,Ie=Y*Ot-vt*wt;if(s){if(yt<0||Pt<0||Ie<0)return null}else if((yt<0||Pt<0||Ie<0)&&(yt>0||Pt>0||Ie>0))return null;let zt=yt+Pt+Ie;if(zt===0)return null;let jt=$*(yt*P+Pt*z+Ie*it);return(zt>0?jt<0:jt>0)?null:this.at(jt/zt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=L_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},l1=new Ve,qr=new mu,$f=new Cl,c1=new I,td=new I,ed=new I,nd=new I,c_=new I,id=new I,u1=new I,sd=new I,ne=class extends Cn{constructor(t=new ci,n=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){id.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(c_.fromBufferAttribute(p,t),r?id.addScaledVector(c_,u):id.addScaledVector(c_.sub(n),u))}n.add(id)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$f.copy(i.boundingSphere),$f.applyMatrix4(a),qr.copy(t.ray).recast(t.near),!($f.containsPoint(qr.origin)===!1&&(qr.intersectSphere($f,c1)===null||qr.origin.distanceToSquared(c1)>(t.far-t.near)**2))&&(l1.copy(a).invert(),qr.copy(t.ray).applyMatrix4(l1),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,qr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,S=h.length;_<S;_++){let m=h[_],d=r[m.materialIndex],g=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=g,T=x;y<T;y+=3){let w=o.getX(y),v=o.getX(y+1),E=o.getX(y+2);s=ad(this,d,t,i,c,u,p,w,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=_,d=S;m<d;m+=3){let g=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=ad(this,r,t,i,c,u,p,g,x,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,S=h.length;_<S;_++){let m=h[_],d=r[m.materialIndex],g=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=g,T=x;y<T;y+=3){let w=y,v=y+1,E=y+2;s=ad(this,d,t,i,c,u,p,w,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=_,d=S;m<d;m+=3){let g=m,x=m+1,y=m+2;s=ad(this,r,t,i,c,u,p,g,x,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function MC(e,t,n,i,s,a,r,o){let l;if(t.side===jn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===hr,o),l===null)return null;sd.copy(o),sd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sd);return c<n.near||c>n.far?null:{distance:c,point:sd.clone(),object:e}}function ad(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,td),e.getVertexPosition(l,ed),e.getVertexPosition(c,nd);let u=MC(e,t,n,i,td,ed,nd,u1);if(u){let p=new I;sr.getBarycoord(u1,td,ed,nd,p),s&&(u.uv=sr.getInterpolatedAttribute(s,o,l,c,p,new mt)),a&&(u.uv1=sr.getInterpolatedAttribute(a,o,l,c,p,new mt)),r&&(u.normal=sr.getInterpolatedAttribute(r,o,l,c,p,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};sr.getNormal(td,ed,nd,h.normal),u.face=h,u.barycoord=p}return u}var Ad=class extends Kn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=wn,u=wn,p,h){super(null,r,o,l,c,u,s,a,p,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=new Cl,bC=new mt(.5,.5),rd=new I,or=class{constructor(t=new as,n=new as,i=new as,s=new as,a=new as,r=new as){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Hi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],h=a[6],f=a[7],_=a[8],S=a[9],m=a[10],d=a[11],g=a[12],x=a[13],y=a[14],T=a[15];if(s[0].setComponents(c-r,f-u,d-_,T-g).normalize(),s[1].setComponents(c+r,f+u,d+_,T+g).normalize(),s[2].setComponents(c+o,f+p,d+S,T+x).normalize(),s[3].setComponents(c-o,f-p,d-S,T-x).normalize(),i)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,f-h,d-m,T-y).normalize();else if(s[4].setComponents(c-l,f-h,d-m,T-y).normalize(),n===Hi)s[5].setComponents(c+l,f+h,d+m,T+y).normalize();else if(n===Ml)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let n=bC.distanceTo(t.center);return Yr.radius=.7071067811865476+n,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(rd.x=s.normal.x>0?t.max.x:t.min.x,rd.y=s.normal.y>0?t.max.y:t.min.y,rd.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},h1=new Ve,wd=class e{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];h1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new or),i[s].setFromProjectionMatrix(h1,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new or),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var gu=class extends Kn{constructor(t=[],n=no,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Kn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ga=class extends Kn{constructor(t,n,i=ls,s,a,r,o=wn,l=wn,c,u=da,p=1){if(u!==da&&u!==ya)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:p};super(h,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},_u=class extends ga{constructor(t,n=ls,i=no,s,a,r=wn,o=wn,l,c=da){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vu=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class e extends ci{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],h=0,f=0;_("z","y","x",-1,-1,i,n,t,r,a,0),_("z","y","x",1,-1,i,n,-t,r,a,1),_("x","z","y",1,1,t,i,n,s,r,2),_("x","z","y",1,-1,t,i,-n,s,r,3),_("x","y","z",1,-1,t,n,i,s,a,4),_("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(p,2));function _(S,m,d,g,x,y,T,w,v,E,O){let A=y/v,C=T/E,P=y/2,V=T/2,L=w/2,z=v+1,W=E+1,G=0,it=0,X=new I;for(let tt=0;tt<W;tt++){let $=tt*C-V;for(let wt=0;wt<z;wt++){let Ot=wt*A-P;X[S]=Ot*g,X[m]=$*x,X[d]=L,c.push(X.x,X.y,X.z),X[S]=0,X[m]=0,X[d]=w>0?1:-1,u.push(X.x,X.y,X.z),p.push(wt/v),p.push(1-tt/E),G+=1}}for(let tt=0;tt<E;tt++)for(let $=0;$<v;$++){let wt=h+$+z*tt,Ot=h+$+z*(tt+1),Y=h+($+1)+z*(tt+1),vt=h+($+1)+z*tt;l.push(wt,Ot,vt),l.push(Ot,Y,vt),it+=6}o.addGroup(f,it,O),f+=it,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Nl=class e extends ci{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let a=[],r=[],o=[],l=[],c=new I,u=new mt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){let f=i+p/n*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=n;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new en(r,3)),this.setAttribute("normal",new en(o,3)),this.setAttribute("uv",new en(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bs=class e extends ci{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],p=[],h=[],f=[],_=0,S=[],m=i/2,d=0;g(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(f,2));function g(){let y=new I,T=new I,w=0,v=(n-t)/i;for(let E=0;E<=a;E++){let O=[],A=E/a,C=A*(n-t)+t;for(let P=0;P<=s;P++){let V=P/s,L=V*l+o,z=Math.sin(L),W=Math.cos(L);T.x=C*z,T.y=-A*i+m,T.z=C*W,p.push(T.x,T.y,T.z),y.set(z,v,W).normalize(),h.push(y.x,y.y,y.z),f.push(V,1-A),O.push(_++)}S.push(O)}for(let E=0;E<s;E++)for(let O=0;O<a;O++){let A=S[O][E],C=S[O+1][E],P=S[O+1][E+1],V=S[O][E+1];(t>0||O!==0)&&(u.push(A,C,V),w+=3),(n>0||O!==a-1)&&(u.push(C,P,V),w+=3)}c.addGroup(d,w,0),d+=w}function x(y){let T=_,w=new mt,v=new I,E=0,O=y===!0?t:n,A=y===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),_++;let C=_;for(let P=0;P<=s;P++){let L=P/s*l+o,z=Math.cos(L),W=Math.sin(L);v.x=O*W,v.y=m*A,v.z=O*z,p.push(v.x,v.y,v.z),h.push(0,A,0),w.x=z*.5+.5,w.y=W*.5*A+.5,f.push(w.x,w.y),_++}for(let P=0;P<s;P++){let V=T+P,L=C+P;y===!0?u.push(L,L+1,V):u.push(L+1,L,V),E+=3}c.addGroup(d,E,y===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],h=i[s+1]-u,f=(r-u)/h;return(s+f)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new mt:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new I,s=[],a=[],r=[],o=new I,l=new Ve;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ue(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,_))}r[f].crossVectors(s[f],a[f])}if(n===!0){let f=Math.acos(ue(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let _=1;_<=t;_++)a[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),r[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dl=class extends Ai{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new mt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rd=class extends Dl{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ev(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let h=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+p)+(l-o)/p;h*=u,f*=u,s(r,o,h,f)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var f1=new I,d1=new I,u_=new ev,h_=new ev,f_=new ev,Cd=class extends Ai{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new I){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(d1.subVectors(s[0],s[1]).add(s[0]),c=d1);let p=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(f1.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=f1),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);S<1e-4&&(S=1),_<1e-4&&(_=S),m<1e-4&&(m=S),u_.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,_,S,m),h_.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,_,S,m),f_.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,_,S,m)}else this.curveType==="catmullrom"&&(u_.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),h_.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),f_.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return i.set(u_.calc(l),h_.calc(l),f_.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function p1(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function EC(e,t){let n=1-e;return n*n*t}function TC(e,t){return 2*(1-e)*e*t}function AC(e,t){return e*e*t}function ru(e,t,n,i){return EC(e,t)+TC(e,n)+AC(e,i)}function wC(e,t){let n=1-e;return n*n*n*t}function RC(e,t){let n=1-e;return 3*n*n*e*t}function CC(e,t){return 3*(1-e)*e*e*t}function NC(e,t){return e*e*e*t}function ou(e,t,n,i,s){return wC(e,t)+RC(e,n)+CC(e,i)+NC(e,s)}var yu=class extends Ai{constructor(t=new mt,n=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new mt){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(ou(t,s.x,a.x,r.x,o.x),ou(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Ai{constructor(t=new I,n=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(ou(t,s.x,a.x,r.x,o.x),ou(t,s.y,a.y,r.y,o.y),ou(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xu=class extends Ai{constructor(t=new mt,n=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new mt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new mt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nd=class extends Ai{constructor(t=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Su=class extends Ai{constructor(t=new mt,n=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new mt){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(ru(t,s.x,a.x,r.x),ru(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dd=class extends Ai{constructor(t=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(ru(t,s.x,a.x,r.x),ru(t,s.y,a.y,r.y),ru(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mu=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new mt){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(p1(o,l.x,c.x,u.x,p.x),p1(o,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new mt().fromArray(s))}return this}},v_=Object.freeze({__proto__:null,ArcCurve:Rd,CatmullRomCurve3:Cd,CubicBezierCurve:yu,CubicBezierCurve3:Ll,EllipseCurve:Dl,LineCurve:xu,LineCurve3:Nd,QuadraticBezierCurve:Su,QuadraticBezierCurve3:Dd,SplineCurve:Mu}),Ld=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new v_[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new v_[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bu=class extends Ld{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new xu(this.currentPoint.clone(),new mt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new Su(this.currentPoint.clone(),new mt(t,n),new mt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new yu(this.currentPoint.clone(),new mt(t,n),new mt(i,s),new mt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Mu(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new Dl(t,n,i,s,a,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends bu{constructor(t){super(t),this.uuid=so(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new bu().fromJSON(s))}return this}};function DC(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=dE(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=PC(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,p=l;for(let h=n;h<s;h+=n){let f=e[h],_=e[h+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>p&&(p=_)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return Eu(a,r,n,o,l,c,0),r}function dE(e,t,n,i,s){let a;if(s===YC(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=m1(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=m1(r/i|0,e[r],e[r+1],a);return a&&Ul(a,a.next)&&(Au(a),a=a.next),a}function jr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ul(n,n.next)||tn(n.prev,n,n.next)===0)){if(Au(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Eu(e,t,n,i,s,a,r){if(!e)return;!r&&a&&GC(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?UC(e,i,s,a):LC(e)){t.push(l.i,e.i,c.i),Au(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=OC(jr(e),t),Eu(e,t,n,i,s,a,2)):r===2&&IC(e,t,n,i,s,a):Eu(jr(e),t,n,i,s,a,1);break}}}function LC(e){let t=e.prev,n=e,i=e.next;if(tn(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),p=Math.min(o,l,c),h=Math.max(s,a,r),f=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=u&&_.x<=h&&_.y>=p&&_.y<=f&&iu(s,o,a,l,r,c,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function UC(e,t,n,i){let s=e.prev,a=e,r=e.next;if(tn(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,p=a.y,h=r.y,f=Math.min(o,l,c),_=Math.min(u,p,h),S=Math.max(o,l,c),m=Math.max(u,p,h),d=y_(f,_,t,n,i),g=y_(S,m,t,n,i),x=e.prevZ,y=e.nextZ;for(;x&&x.z>=d&&y&&y.z<=g;){if(x.x>=f&&x.x<=S&&x.y>=_&&x.y<=m&&x!==s&&x!==r&&iu(o,u,l,p,c,h,x.x,x.y)&&tn(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=S&&y.y>=_&&y.y<=m&&y!==s&&y!==r&&iu(o,u,l,p,c,h,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=f&&x.x<=S&&x.y>=_&&x.y<=m&&x!==s&&x!==r&&iu(o,u,l,p,c,h,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=f&&y.x<=S&&y.y>=_&&y.y<=m&&y!==s&&y!==r&&iu(o,u,l,p,c,h,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function OC(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Ul(i,s)&&mE(i,n,n.next,s)&&Tu(i,s)&&Tu(s,i)&&(t.push(i.i,n.i,s.i),Au(n),Au(n.next),n=e=s),n=n.next}while(n!==e);return jr(n)}function IC(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&XC(r,o)){let l=gE(r,o);r=jr(r,r.next),l=jr(l,l.next),Eu(r,t,n,i,s,a,0),Eu(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function PC(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=dE(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(kC(c))}s.sort(BC);for(let a=0;a<s.length;a++)n=zC(s[a],n);return n}function BC(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function zC(e,t){let n=FC(e,t);if(!n)return t;let i=gE(n,e);return jr(i,i.next),jr(n,n.next)}function FC(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(Ul(e,n))return n;do{if(Ul(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>a&&(a=p,r=n.x<n.next.x?n:n.next,p===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&pE(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);Tu(n,e)&&(p<u||p===u&&(n.x>r.x||n.x===r.x&&HC(r,n)))&&(r=n,u=p)}n=n.next}while(n!==o);return r}function HC(e,t){return tn(e.prev,e,t.prev)<0&&tn(t.next,e,e.next)<0}function GC(e,t,n,i){let s=e;do s.z===0&&(s.z=y_(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,VC(s)}function VC(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function y_(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function kC(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pE(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function iu(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&pE(e,t,n,i,s,a,r,o)}function XC(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!WC(e,t)&&(Tu(e,t)&&Tu(t,e)&&qC(e,t)&&(tn(e.prev,e,t.prev)||tn(e,t.prev,t))||Ul(e,t)&&tn(e.prev,e,e.next)>0&&tn(t.prev,t,t.next)>0)}function tn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ul(e,t){return e.x===t.x&&e.y===t.y}function mE(e,t,n,i){let s=ld(tn(e,t,n)),a=ld(tn(e,t,i)),r=ld(tn(n,i,e)),o=ld(tn(n,i,t));return!!(s!==a&&r!==o||s===0&&od(e,n,t)||a===0&&od(e,i,t)||r===0&&od(n,e,i)||o===0&&od(n,t,i))}function od(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ld(e){return e>0?1:e<0?-1:0}function WC(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mE(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Tu(e,t){return tn(e.prev,e,e.next)<0?tn(e,t,e.next)>=0&&tn(e,e.prev,t)>=0:tn(e,t,e.prev)<0||tn(e,e.next,t)<0}function qC(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function gE(e,t){let n=x_(e.i,e.x,e.y),i=x_(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function m1(e,t,n,i){let s=x_(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Au(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function x_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function YC(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var S_=class{static triangulate(t,n,i=2){return DC(t,n,i)}},Is=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];g1(t),_1(i,t);let r=t.length;n.forEach(g1);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,_1(i,n[l]);let o=S_.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function g1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Qn=class e extends ci{constructor(t=new Qr([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new en(s,3)),this.setAttribute("uv",new en(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,_=n.bevelSize!==void 0?n.bevelSize:f-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3,d=n.extrudePath,g=n.UVGenerator!==void 0?n.UVGenerator:ZC,x,y=!1,T,w,v,E;if(d){x=d.getSpacedPoints(u),y=!0,h=!1;let et=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,et),w=new I,v=new I,E=new I}h||(m=0,f=0,_=0,S=0);let O=o.extractPoints(c),A=O.shape,C=O.holes;if(!Is.isClockWise(A)){A=A.reverse();for(let et=0,lt=C.length;et<lt;et++){let ct=C[et];Is.isClockWise(ct)&&(C[et]=ct.reverse())}}function V(et){let ct=10000000000000001e-36,Mt=et[0];for(let _t=1;_t<=et.length;_t++){let qt=_t%et.length,Lt=et[qt],le=Lt.x-Mt.x,ee=Lt.y-Mt.y,$t=le*le+ee*ee,U=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Mt.x),Math.abs(Mt.y)),We=ct*U*U;if($t<=We){et.splice(qt,1),_t--;continue}Mt=Lt}}V(A),C.forEach(V);let L=C.length,z=A;for(let et=0;et<L;et++){let lt=C[et];A=A.concat(lt)}function W(et,lt,ct){return lt||Vt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(lt,ct)}let G=A.length;function it(et,lt,ct){let Mt,_t,qt,Lt=et.x-lt.x,le=et.y-lt.y,ee=ct.x-et.x,$t=ct.y-et.y,U=Lt*Lt+le*le,We=Lt*$t-le*ee;if(Math.abs(We)>Number.EPSILON){let ie=Math.sqrt(U),Re=Math.sqrt(ee*ee+$t*$t),gt=lt.x-le/ie,ke=lt.y+Lt/ie,Bt=ct.x-$t/Re,Gt=ct.y+ee/Re,R=((Bt-gt)*$t-(Gt-ke)*ee)/(Lt*$t-le*ee);Mt=gt+Lt*R-et.x,_t=ke+le*R-et.y;let M=Mt*Mt+_t*_t;if(M<=2)return new mt(Mt,_t);qt=Math.sqrt(M/2)}else{let ie=!1;Lt>Number.EPSILON?ee>Number.EPSILON&&(ie=!0):Lt<-Number.EPSILON?ee<-Number.EPSILON&&(ie=!0):Math.sign(le)===Math.sign($t)&&(ie=!0),ie?(Mt=-le,_t=Lt,qt=Math.sqrt(U)):(Mt=Lt,_t=le,qt=Math.sqrt(U/2))}return new mt(Mt/qt,_t/qt)}let X=[];for(let et=0,lt=z.length,ct=lt-1,Mt=et+1;et<lt;et++,ct++,Mt++)ct===lt&&(ct=0),Mt===lt&&(Mt=0),X[et]=it(z[et],z[ct],z[Mt]);let tt=[],$,wt=X.concat();for(let et=0,lt=L;et<lt;et++){let ct=C[et];$=[];for(let Mt=0,_t=ct.length,qt=_t-1,Lt=Mt+1;Mt<_t;Mt++,qt++,Lt++)qt===_t&&(qt=0),Lt===_t&&(Lt=0),$[Mt]=it(ct[Mt],ct[qt],ct[Lt]);tt.push($),wt=wt.concat($)}let Ot;if(m===0)Ot=Is.triangulateShape(z,C);else{let et=[],lt=[];for(let ct=0;ct<m;ct++){let Mt=ct/m,_t=f*Math.cos(Mt*Math.PI/2),qt=_*Math.sin(Mt*Math.PI/2)+S;for(let Lt=0,le=z.length;Lt<le;Lt++){let ee=W(z[Lt],X[Lt],qt);Pt(ee.x,ee.y,-_t),Mt===0&&et.push(ee)}for(let Lt=0,le=L;Lt<le;Lt++){let ee=C[Lt];$=tt[Lt];let $t=[];for(let U=0,We=ee.length;U<We;U++){let ie=W(ee[U],$[U],qt);Pt(ie.x,ie.y,-_t),Mt===0&&$t.push(ie)}Mt===0&&lt.push($t)}}Ot=Is.triangulateShape(et,lt)}let Y=Ot.length,vt=_+S;for(let et=0;et<G;et++){let lt=h?W(A[et],wt[et],vt):A[et];y?(v.copy(T.normals[0]).multiplyScalar(lt.x),w.copy(T.binormals[0]).multiplyScalar(lt.y),E.copy(x[0]).add(v).add(w),Pt(E.x,E.y,E.z)):Pt(lt.x,lt.y,0)}for(let et=1;et<=u;et++)for(let lt=0;lt<G;lt++){let ct=h?W(A[lt],wt[lt],vt):A[lt];y?(v.copy(T.normals[et]).multiplyScalar(ct.x),w.copy(T.binormals[et]).multiplyScalar(ct.y),E.copy(x[et]).add(v).add(w),Pt(E.x,E.y,E.z)):Pt(ct.x,ct.y,p/u*et)}for(let et=m-1;et>=0;et--){let lt=et/m,ct=f*Math.cos(lt*Math.PI/2),Mt=_*Math.sin(lt*Math.PI/2)+S;for(let _t=0,qt=z.length;_t<qt;_t++){let Lt=W(z[_t],X[_t],Mt);Pt(Lt.x,Lt.y,p+ct)}for(let _t=0,qt=C.length;_t<qt;_t++){let Lt=C[_t];$=tt[_t];for(let le=0,ee=Lt.length;le<ee;le++){let $t=W(Lt[le],$[le],Mt);y?Pt($t.x,$t.y+x[u-1].y,x[u-1].x+ct):Pt($t.x,$t.y,p+ct)}}}Tt(),It();function Tt(){let et=s.length/3;if(h){let lt=0,ct=G*lt;for(let Mt=0;Mt<Y;Mt++){let _t=Ot[Mt];Ie(_t[2]+ct,_t[1]+ct,_t[0]+ct)}lt=u+m*2,ct=G*lt;for(let Mt=0;Mt<Y;Mt++){let _t=Ot[Mt];Ie(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let lt=0;lt<Y;lt++){let ct=Ot[lt];Ie(ct[2],ct[1],ct[0])}for(let lt=0;lt<Y;lt++){let ct=Ot[lt];Ie(ct[0]+G*u,ct[1]+G*u,ct[2]+G*u)}}i.addGroup(et,s.length/3-et,0)}function It(){let et=s.length/3,lt=0;yt(z,lt),lt+=z.length;for(let ct=0,Mt=C.length;ct<Mt;ct++){let _t=C[ct];yt(_t,lt),lt+=_t.length}i.addGroup(et,s.length/3-et,1)}function yt(et,lt){let ct=et.length;for(;--ct>=0;){let Mt=ct,_t=ct-1;_t<0&&(_t=et.length-1);for(let qt=0,Lt=u+m*2;qt<Lt;qt++){let le=G*qt,ee=G*(qt+1),$t=lt+Mt+le,U=lt+_t+le,We=lt+_t+ee,ie=lt+Mt+ee;zt($t,U,We,ie)}}}function Pt(et,lt,ct){l.push(et),l.push(lt),l.push(ct)}function Ie(et,lt,ct){jt(et),jt(lt),jt(ct);let Mt=s.length/3,_t=g.generateTopUV(i,s,Mt-3,Mt-2,Mt-1);oe(_t[0]),oe(_t[1]),oe(_t[2])}function zt(et,lt,ct,Mt){jt(et),jt(lt),jt(Mt),jt(lt),jt(ct),jt(Mt);let _t=s.length/3,qt=g.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);oe(qt[0]),oe(qt[1]),oe(qt[3]),oe(qt[1]),oe(qt[2]),oe(qt[3])}function jt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function oe(et){a.push(et.x),a.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return JC(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new v_[s.type]().fromJSON(s)),new e(i,t.options)}},ZC={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new mt(a,r),new mt(o,l),new mt(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],h=t[s*3],f=t[s*3+1],_=t[s*3+2],S=t[a*3],m=t[a*3+1],d=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new mt(r,1-l),new mt(c,1-p),new mt(h,1-_),new mt(S,1-d)]:[new mt(o,1-l),new mt(u,1-p),new mt(f,1-_),new mt(m,1-d)]}};function JC(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var _a=class e extends ci{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=n/l,f=[],_=[],S=[],m=[];for(let d=0;d<u;d++){let g=d*h-r;for(let x=0;x<c;x++){let y=x*p-a;_.push(y,-g,0),S.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){let x=g+c*d,y=g+c*(d+1),T=g+1+c*(d+1),w=g+1+c*d;f.push(x,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new en(_,3)),this.setAttribute("normal",new en(S,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var wu=class e extends ci{constructor(t=new Qr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],a=[],r=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new en(s,3)),this.setAttribute("normal",new en(a,3)),this.setAttribute("uv",new en(r,2));function c(u){let p=s.length/3,h=u.extractPoints(n),f=h.shape,_=h.holes;Is.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=_.length;m<d;m++){let g=_[m];Is.isClockWise(g)===!0&&(_[m]=g.reverse())}let S=Is.triangulateShape(f,_);for(let m=0,d=_.length;m<d;m++){let g=_[m];f=f.concat(g)}for(let m=0,d=f.length;m<d;m++){let g=f[m];s.push(g.x,g.y,0),a.push(0,0,1),r.push(g.x,g.y)}for(let m=0,d=S.length;m<d;m++){let g=S[m],x=g[0]+p,y=g[1]+p,T=g[2]+p;i.push(x,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return KC(n,t)}static fromJSON(t,n){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let r=n[t.shapes[s]];i.push(r)}return new e(i,t.curveSegments)}};function KC(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}function ao(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(v1(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(v1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Vn(e){let t={};for(let n=0;n<e.length;n++){let i=ao(e[n]);for(let s in i)t[s]=i[s]}return t}function v1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function QC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var _E={clone:ao,merge:Vn},jC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$C=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zs=class extends rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jC,this.fragmentShader=$C,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ao(t.uniforms),this.uniformsGroups=QC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ud=class extends zs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Up,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},os=class extends rs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Od=class extends rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Id=class extends rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function cd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var lr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pd=class extends lr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:m_,endingEnd:m_}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case g_:a=t,o=2*n-i;break;case __:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case g_:r=t,l=2*i-n;break;case __:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(i-n)/(s-n),S=_*_,m=S*_,d=-h*m+2*h*S-h*_,g=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*_+1,x=(-1-f)*m+(1.5+f)*S+.5*_,y=f*m-f*S;for(let T=0;T!==o;++T)a[T]=d*r[u+T]+g*r[c+T]+x*r[l+T]+y*r[p+T];return a}},Bd=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),p=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*p+r[l+h]*u;return a}},zd=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fd=class extends lr{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let _=(i-n)/(s-n),S=1-_;for(let m=0;m!==o;++m)a[m]=r[c+m]*S+r[l+m]*_;return a}let h=o*2,f=t-1;for(let _=0;_!==o;++_){let S=r[c+_],m=r[l+_],d=f*h+_*2,g=p[d],x=p[d+1],y=t*h+_*2,T=u[y],w=u[y+1],v=e2(i,n,g,T,s);a[_]=vE(v,S,x,w,m)}return a}};function vE(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function t2(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function e2(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=vE(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=t2(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var wi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_l(n,this.TimeBufferType),this.values=_l(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:_l(t.times,Array),values:_l(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),cd(t.settings)&&(i.settings={inTangents:_l(t.settings.inTangents,Array),outTangents:_l(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Fd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case lu:n=this.InterpolantFactoryMethodDiscrete;break;case Md:n=this.InterpolantFactoryMethodLinear;break;case fd:n=this.InterpolantFactoryMethodSmooth;break;case p_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lu;case this.InterpolantFactoryMethodLinear:return Md;case this.InterpolantFactoryMethodSmooth:return fd;case this.InterpolantFactoryMethodBezier:return p_}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;cd(this.settings)&&(y1(this.settings.inTangents,t),y1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;cd(this.settings)&&(x1(this.settings.inTangents,t),x1(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&XR(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fd,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,h=p-i,f=p+i;for(let _=0;_!==i;++_){let S=n[p+_];if(S!==n[h+_]||S!==n[f+_]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,h=r*i;for(let f=0;f!==i;++f)n[h+f]=n[p+f]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,cd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function y1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function x1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Md;var cr=class extends wi{constructor(t,n,i){super(t,n,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=lu;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hd=class extends wi{constructor(t,n,i,s){super(t,n,i,s)}};Hd.prototype.ValueTypeName="color";var Gd=class extends wi{constructor(t,n,i,s){super(t,n,i,s)}};Gd.prototype.ValueTypeName="number";var Vd=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Gi.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ru=class extends wi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Vd(this.times,this.values,this.getValueSize(),t)}};Ru.prototype.ValueTypeName="quaternion";Ru.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends wi{constructor(t,n,i){super(t,n,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=lu;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var kd=class extends wi{constructor(t,n,i,s){super(t,n,i,s)}};kd.prototype.ValueTypeName="vector";var Xd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],_=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yE=new Xd,Wd=class{constructor(t){this.manager=t!==void 0?t:yE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cu=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Nu=class extends Cu{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},d_=new Ve,S1=new I,M1=new I,qd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;S1.setFromMatrixPosition(t.matrixWorld),n.position.copy(S1),M1.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(M1),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){d_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(d_,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ml||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(d_)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ud=new I,hd=new Gi,Us=new I,Du=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ud,hd,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,hd,Us.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(ud,hd,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ud,hd,Us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ir=new I,b1=new mt,E1=new mt,Zn=class extends Du{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,n){return this.getViewBounds(t,b1,E1),n.subVectors(E1,b1)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(su*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Lu=class extends Du{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},M_=class extends qd{constructor(){super(new Lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Cu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new M_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var vl=-90,yl=1,Ol=class extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(vl,yl,t,n);s.layers=this.layers,this.add(s);let a=new Zn(vl,yl,t,n);a.layers=this.layers,this.add(a);let r=new Zn(vl,yl,t,n);r.layers=this.layers,this.add(r);let o=new Zn(vl,yl,t,n);o.layers=this.layers,this.add(o);let l=new Zn(vl,yl,t,n);l.layers=this.layers,this.add(l);let c=new Zn(vl,yl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(p,h,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Yd=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iv="\\[\\]\\.:\\/",n2=new RegExp("["+iv+"]","g"),sv="[^"+iv+"]",i2="[^"+iv.replace("\\.","")+"]",s2=/((?:WC+[\/:])*)/.source.replace("WC",sv),a2=/(WCOD+)?/.source.replace("WCOD",i2),r2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sv),o2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sv),l2=new RegExp("^"+s2+a2+r2+o2+"$"),c2=["material","materials","bones","map"],b_=class{constructor(t,n,i){let s=i||Xe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Xe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n2,"")}static parseTrackName(t){let n=l2.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);c2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=b_;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TU=new Float32Array(1);var T1=new Ve,Uu=class{constructor(t,n,i=0,s=1/0){this.ray=new mu(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Vt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return T1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T1),this}intersectObject(t,n=!0,i=[]){return E_(t,this,i,n),i.sort(A1),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)E_(t[s],this,i,n);return i.sort(A1),i}};function A1(e,t){return e.distance-t.distance}function E_(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)E_(a[r],t,n,!0)}}var T_=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function av(e,t,n,i){let s=u2(i);switch(n){case X_:return e*t;case q_:return e*t/s.components*s.byteLength;case tp:return e*t/s.components*s.byteLength;case fr:return e*t*2/s.components*s.byteLength;case ep:return e*t*2/s.components*s.byteLength;case W_:return e*t*3/s.components*s.byteLength;case hs:return e*t*4/s.components*s.byteLength;case np:return e*t*4/s.components*s.byteLength;case Bu:case zu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fu:case Hu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sp:case rp:return Math.max(e,16)*Math.max(t,8)/4;case ip:case ap:return Math.max(e,8)*Math.max(t,8)/2;case op:case lp:case up:case hp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cp:case Gu:case fp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _p:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Sp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ep:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Tp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ap:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case wp:case Rp:case Cp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Np:case Dp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vu:case Lp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function u2(e){switch(e){case ui:case H_:return{byteLength:1,components:1};case zl:case G_:case us:return{byteLength:2,components:1};case jd:case $d:return{byteLength:2,components:4};case ls:case Qd:case cs:return{byteLength:4,components:1};case V_:case k_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function GE(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function f2(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,u);else{p.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<p.length;f++){let _=p[h],S=p[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++h,p[h]=S)}p.length=h+1;for(let f=0,_=p.length;f<_;f++){let S=p[f];e.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var d2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p2=`#ifdef USE_ALPHAHASH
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
#endif`,m2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y2=`#ifdef USE_AOMAP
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
#endif`,x2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S2=`#ifdef USE_BATCHING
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
#endif`,M2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A2=`#ifdef USE_IRIDESCENCE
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
#endif`,w2=`#ifdef USE_BUMPMAP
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
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P2=`#define PI 3.141592653589793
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
} // validated`,B2=`vec3 transformedNormal = objectNormal;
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
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V2="gl_FragColor = linearToOutputTexel( gl_FragColor );",k2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$2=`#ifdef USE_GRADIENTMAP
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
}`,t3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s3=`#ifdef USE_ENVMAP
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
#endif`,a3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c3=`PhysicalMaterial material;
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
#endif`,u3=`uniform sampler2D dfgLUT;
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
}`,h3=`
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
#endif`,f3=`#if defined( RE_IndirectDiffuse )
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
#endif`,d3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M3=`#if defined( USE_POINTS_UV )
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
#endif`,b3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A3=`#if defined( USE_MORPHCOLORS )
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
#endif`,w3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R3=`#ifdef USE_MORPHTARGETS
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
#endif`,C3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I3=`#ifdef USE_NORMALMAP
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
#endif`,P3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q3=`float getShadowMask() {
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
}`,j3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$3=`#ifdef USE_SKINNING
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
#endif`,tN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eN=`#ifdef USE_SKINNING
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
#endif`,nN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rN=`#ifdef USE_TRANSMISSION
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
#endif`,oN=`#ifdef USE_TRANSMISSION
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
#endif`,lN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dN=`uniform sampler2D t2D;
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
}`,pN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mN=`uniform float backgroundBlurriness;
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
}`,gN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_N=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vN=`#include <common>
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
}`,yN=`#if DEPTH_PACKING == 3200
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
}`,xN=`#define DISTANCE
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
}`,SN=`#define DISTANCE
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
}`,MN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EN=`uniform float scale;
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
}`,TN=`uniform vec3 diffuse;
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
}`,AN=`#include <common>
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
}`,wN=`uniform vec3 diffuse;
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
}`,RN=`#define LAMBERT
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
}`,CN=`#define LAMBERT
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
}`,NN=`#define MATCAP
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
}`,DN=`#define MATCAP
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
}`,LN=`#define NORMAL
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
}`,UN=`#define NORMAL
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
}`,ON=`#define PHONG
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
}`,IN=`#define PHONG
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
}`,PN=`#define STANDARD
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
}`,BN=`#define STANDARD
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
}`,zN=`#define TOON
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
}`,FN=`#define TOON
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
}`,HN=`uniform float size;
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
}`,GN=`uniform vec3 diffuse;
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
}`,VN=`#include <common>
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
}`,kN=`uniform vec3 color;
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
}`,XN=`uniform float rotation;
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
}`,WN=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:d2,alphahash_pars_fragment:p2,alphamap_fragment:m2,alphamap_pars_fragment:g2,alphatest_fragment:_2,alphatest_pars_fragment:v2,aomap_fragment:y2,aomap_pars_fragment:x2,batching_pars_vertex:S2,batching_vertex:M2,begin_vertex:b2,beginnormal_vertex:E2,bsdfs:T2,iridescence_fragment:A2,bumpmap_pars_fragment:w2,clipping_planes_fragment:R2,clipping_planes_pars_fragment:C2,clipping_planes_pars_vertex:N2,clipping_planes_vertex:D2,color_fragment:L2,color_pars_fragment:U2,color_pars_vertex:O2,color_vertex:I2,common:P2,defaultnormal_vertex:B2,displacementmap_pars_vertex:z2,displacementmap_vertex:F2,emissivemap_fragment:H2,emissivemap_pars_fragment:G2,colorspace_fragment:V2,colorspace_pars_fragment:k2,envmap_fragment:X2,envmap_common_pars_fragment:W2,envmap_pars_fragment:q2,envmap_pars_vertex:Y2,envmap_physical_pars_fragment:s3,envmap_vertex:Z2,fog_vertex:J2,fog_pars_vertex:K2,fog_fragment:Q2,fog_pars_fragment:j2,gradientmap_pars_fragment:$2,lightmap_pars_fragment:t3,lights_lambert_fragment:e3,lights_lambert_pars_fragment:n3,lights_pars_begin:i3,lights_toon_fragment:a3,lights_toon_pars_fragment:r3,lights_phong_fragment:o3,lights_phong_pars_fragment:l3,lights_physical_fragment:c3,lights_physical_pars_fragment:u3,lights_fragment_begin:h3,lights_fragment_maps:f3,lights_fragment_end:d3,lightprobes_pars_fragment:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:_3,logdepthbuf_vertex:v3,map_fragment:y3,map_pars_fragment:x3,map_particle_fragment:S3,map_particle_pars_fragment:M3,metalnessmap_fragment:b3,metalnessmap_pars_fragment:E3,morphinstance_vertex:T3,morphcolor_vertex:A3,morphnormal_vertex:w3,morphtarget_pars_vertex:R3,morphtarget_vertex:C3,normal_fragment_begin:N3,normal_fragment_maps:D3,normal_pars_fragment:L3,normal_pars_vertex:U3,normal_vertex:O3,normalmap_pars_fragment:I3,clearcoat_normal_fragment_begin:P3,clearcoat_normal_fragment_maps:B3,clearcoat_pars_fragment:z3,iridescence_pars_fragment:F3,opaque_fragment:H3,packing:G3,premultiplied_alpha_fragment:V3,project_vertex:k3,dithering_fragment:X3,dithering_pars_fragment:W3,roughnessmap_fragment:q3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:Z3,shadowmap_pars_vertex:J3,shadowmap_vertex:K3,shadowmask_pars_fragment:Q3,skinbase_vertex:j3,skinning_pars_vertex:$3,skinning_vertex:tN,skinnormal_vertex:eN,specularmap_fragment:nN,specularmap_pars_fragment:iN,tonemapping_fragment:sN,tonemapping_pars_fragment:aN,transmission_fragment:rN,transmission_pars_fragment:oN,uv_pars_fragment:lN,uv_pars_vertex:cN,uv_vertex:uN,worldpos_vertex:hN,background_vert:fN,background_frag:dN,backgroundCube_vert:pN,backgroundCube_frag:mN,cube_vert:gN,cube_frag:_N,depth_vert:vN,depth_frag:yN,distance_vert:xN,distance_frag:SN,equirect_vert:MN,equirect_frag:bN,linedashed_vert:EN,linedashed_frag:TN,meshbasic_vert:AN,meshbasic_frag:wN,meshlambert_vert:RN,meshlambert_frag:CN,meshmatcap_vert:NN,meshmatcap_frag:DN,meshnormal_vert:LN,meshnormal_frag:UN,meshphong_vert:ON,meshphong_frag:IN,meshphysical_vert:PN,meshphysical_frag:BN,meshtoon_vert:zN,meshtoon_frag:FN,points_vert:HN,points_frag:GN,shadow_vert:VN,shadow_frag:kN,sprite_vert:XN,sprite_frag:WN},Et={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Gs={basic:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Vn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Vn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Kt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Vn([Et.points,Et.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Vn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Vn([Et.common,Et.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Vn([Et.sprite,Et.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Vn([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Vn([Et.lights,Et.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Gs.physical={uniforms:Vn([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ip={r:0,b:0,g:0},qN=new Ve,VE=new Yt;VE.set(-1,0,0,0,1,0,0,0,1);function YN(e,t,n,i,s,a){let r=new Kt(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function f(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){let y=g.backgroundBlurriness>0;x=t.get(x,y)}return x}function _(g){let x=!1,y=f(g);y===null?m(r,o):y&&y.isColor&&(m(y,1),x=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(g,x){let y=f(x);y&&y.isCubeTexture?(c===void 0&&(c=new ne(new Vi(1,1,1),new zs({name:"BackgroundCubeMaterial",uniforms:ao(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qN.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(VE),c.material.toneMapped=ge.getTransfer(y.colorSpace)!==we,(u!==y||p!==y.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,h=e.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ne(new _a(2,2),new zs({name:"BackgroundMaterial",uniforms:ao(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ge.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,h=e.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function m(g,x){g.getRGB(Ip,nv(e)),n.buffers.color.setClear(Ip.r,Ip.g,Ip.b,x,a)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,x=1){r.set(g),o=x,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(r,o)},render:_,addToRenderList:S,dispose:d}}function ZN(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(C,P,V,L,z){let W=!1,G=p(C,L,V,P);a!==G&&(a=G,c(a.object)),W=f(C,L,V,z),W&&_(C,L,V,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(C,P,V,L),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function u(C){return e.deleteVertexArray(C)}function p(C,P,V,L){let z=L.wireframe===!0,W=i[P.id];W===void 0&&(W={},i[P.id]=W);let G=C.isInstancedMesh===!0?C.id:0,it=W[G];it===void 0&&(it={},W[G]=it);let X=it[V.id];X===void 0&&(X={},it[V.id]=X);let tt=X[z];return tt===void 0&&(tt=h(l()),X[z]=tt),tt}function h(C){let P=[],V=[],L=[];for(let z=0;z<n;z++)P[z]=0,V[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,P,V,L){let z=a.attributes,W=P.attributes,G=0,it=V.getAttributes();for(let X in it)if(it[X].location>=0){let $=z[X],wt=W[X];if(wt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(wt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(wt=C.instanceColor)),$===void 0||$.attribute!==wt||wt&&$.data!==wt.data)return!0;G++}return a.attributesNum!==G||a.index!==L}function _(C,P,V,L){let z={},W=P.attributes,G=0,it=V.getAttributes();for(let X in it)if(it[X].location>=0){let $=W[X];$===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let wt={};wt.attribute=$,$&&$.data&&(wt.data=$.data),z[X]=wt,G++}a.attributes=z,a.attributesNum=G,a.index=L}function S(){let C=a.newAttributes;for(let P=0,V=C.length;P<V;P++)C[P]=0}function m(C){d(C,0)}function d(C,P){let V=a.newAttributes,L=a.enabledAttributes,z=a.attributeDivisors;V[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),z[C]!==P&&(e.vertexAttribDivisor(C,P),z[C]=P)}function g(){let C=a.newAttributes,P=a.enabledAttributes;for(let V=0,L=P.length;V<L;V++)P[V]!==C[V]&&(e.disableVertexAttribArray(V),P[V]=0)}function x(C,P,V,L,z,W,G){G===!0?e.vertexAttribIPointer(C,P,V,z,W):e.vertexAttribPointer(C,P,V,L,z,W)}function y(C,P,V,L){S();let z=L.attributes,W=V.getAttributes(),G=P.defaultAttributeValues;for(let it in W){let X=W[it];if(X.location>=0){let tt=z[it];if(tt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){let $=tt.normalized,wt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let Y=Ot.buffer,vt=Ot.type,Tt=Ot.bytesPerElement,It=vt===e.INT||vt===e.UNSIGNED_INT||tt.gpuType===Qd;if(tt.isInterleavedBufferAttribute){let yt=tt.data,Pt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ie=tt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let zt=0;zt<X.locationSize;zt++)d(X.location+zt,yt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let zt=0;zt<X.locationSize;zt++)m(X.location+zt);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let zt=0;zt<X.locationSize;zt++)x(X.location+zt,wt/X.locationSize,vt,$,Pt*Tt,(Ie+wt/X.locationSize*zt)*Tt,It)}else{if(tt.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)d(X.location+yt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let yt=0;yt<X.locationSize;yt++)x(X.location+yt,wt/X.locationSize,vt,$,wt*Tt,wt/X.locationSize*yt*Tt,It)}}else if(G!==void 0){let $=G[it];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(X.location,$);break;case 3:e.vertexAttrib3fv(X.location,$);break;case 4:e.vertexAttrib4fv(X.location,$);break;default:e.vertexAttrib1fv(X.location,$)}}}}g()}function T(){O();for(let C in i){let P=i[C];for(let V in P){let L=P[V];for(let z in L){let W=L[z];for(let G in W)u(W[G].object),delete W[G];delete L[z]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let V in P){let L=P[V];for(let z in L){let W=L[z];for(let G in W)u(W[G].object),delete W[G];delete L[z]}}delete i[C.id]}function v(C){for(let P in i){let V=i[P];for(let L in V){let z=V[L];if(z[C.id]===void 0)continue;let W=z[C.id];for(let G in W)u(W[G].object),delete W[G];delete z[C.id]}}}function E(C){for(let P in i){let V=i[P],L=C.isInstancedMesh===!0?C.id:0,z=V[L];if(z!==void 0){for(let W in z){let G=z[W];for(let it in G)u(G[it].object),delete G[it];delete z[W]}delete V[L],Object.keys(V).length===0&&delete i[P]}}}function O(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:m,disableUnusedAttributes:g}}function JN(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function KN(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==hs&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ui&&v!==cs&&!E&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:w}}function QN(e){let t=this,n=null,i=0,s=!1,a=!1,r=new as,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||s;return s=h,i=p.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,f){let _=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,d=e.get(p);if(!s||_===null||_.length===0||a&&!m)a?u(null):c();else{let g=a?0:i,x=g*4,y=d.clippingState||null;l.value=y,y=u(_,h,x,f);for(let T=0;T!==x;++T)y[T]=n[T];d.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,h,f,_){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,_!==!0||m===null){let d=f+S*4,g=h.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,y=f;x!==S;++x,y+=4)r.copy(p[x]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Wu=class extends Ti{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gu(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),a=new zs({name:"CubemapFromEquirect",uniforms:ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:to});a.uniforms.tEquirect.value=n;let r=new ne(s,a),o=n.minFilter;return n.minFilter===va&&(n.minFilter=Rn),new Ol(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},xE=256,jN=3,$N=20,kE=256,XE=16,tD=3,eD=new I,nD=new Kt,Hl=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ol(1,10,null),this._boxMesh=new ne(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=eD}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(nD));let m=new Ol(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,t.background=S,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bE(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ME(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(xE,$_(t))}_fromTexture(t,n){t.mapping===no||t.mapping===Bl?this._setSize(t.image.length===0?xE:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=SE(t,!1,!1),i=Math.log2(t)-jN;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=SE(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===no||t.mapping===Bl?(this._cubemapMaterial===null&&(this._cubemapMaterial=bE()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ME()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iD(),this._integrationMaterial=sD());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/XE);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-tD)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(kE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=aD());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function SE(e,t,n){return new Wu(e,{minFilter:va,generateMipmaps:t,type:us,colorSpace:cu,depthBuffer:n})}function qu(e,t,n){return new zs({name:e,uniforms:t,vertexShader:re.cube_vert,fragmentShader:n,side:jn,blending:to,depthTest:!1,depthWrite:!1})}function iD(){return qu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kE}u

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
	`)}function sD(){return qu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:XE}},`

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
	`)}function aD(){return qu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$N}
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
	`)}function ME(){return qu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bE(){return qu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rD(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?r(h):a(h)}function a(h){if(h&&h.isTexture){let f=h.mapping;if(f===Zd||f===Jd)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new Wu(_.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===Zd||f===Jd,S=f===no||f===Bl;if(_||S){let m=n.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Hl(e)),m=_?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{let g=h.image;return _&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new Hl(e)),m=_?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Zd?h.mapping=no:f===Jd&&(h.mapping=Bl),h}function l(h){let f=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&f++;return f===_}function c(h){let f=h.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=n.get(f);_!==void 0&&(n.delete(f),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function oD(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Zr("WebGLRenderer: "+i+" extension not supported."),s}}}function lD(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],r.unregister(_);let S=a.get(_);S&&(t.remove(S),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function u(_){let S=_.attributes;for(let m in S)t.update(S[m],e.ARRAY_BUFFER)}function p(_){let S=_.index,m=_.attributes.position,d=0;if(m===void 0)return;let g=S!==null?S.array.length:m.array.length/3-1,x=m.count>=65535?pu:du,y=new x(Math.ceil(g/3)*6,1),T=y.array;if(S!==null){let v=S.array;d=S.version;for(let E=0,O=0;E<g;E+=3){let A=v[E+0],C=v[E+1],P=v[E+2];T[O++]=A,T[O++]=C,T[O++]=C,T[O++]=P,T[O++]=P,T[O++]=A}}else{d=m.version;for(let v=0,E=0;v<g;v+=3){let O=v+0,A=v+1,C=v+2;T[E++]=O,T[E++]=A,T[E++]=A,T[E++]=C,T[E++]=C,T[E++]=O}}y.version=d;let w=a.get(_);w&&t.remove(w),a.set(_,y)}function h(_){let S=a.get(_);if(S){let m=_.index;m!==null&&S.version<m.version&&p(_)}else p(_);return a.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function cD(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){e.drawElements(i,h,a,p*r),n.update(h,i,1)}function c(p,h,f){f!==0&&(e.drawElementsInstanced(i,h,a,p*r,f),n.update(h,i,f))}function u(p,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,f);let S=0;for(let m=0;m<f;m++)S+=h[m];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uD(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Vt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function hD(e,t,n){let i=new WeakMap,s=new Ke;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let O=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],x=0;f===!0&&(x=1),_===!0&&(x=2),S===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*p),v=new fu(w,y,T,p);v.type=cs,v.needsUpdate=!0;let E=x*4;for(let A=0;A<p;A++){let C=m[A],P=d[A],V=g[A],L=y*T*4*A;for(let z=0;z<C.count;z++){let W=z*E;f===!0&&(s.fromBufferAttribute(C,z),w[L+W+0]=s.x,w[L+W+1]=s.y,w[L+W+2]=s.z,w[L+W+3]=0),_===!0&&(s.fromBufferAttribute(P,z),w[L+W+4]=s.x,w[L+W+5]=s.y,w[L+W+6]=s.z,w[L+W+7]=0),S===!0&&(s.fromBufferAttribute(V,z),w[L+W+8]=s.x,w[L+W+9]=s.y,w[L+W+10]=s.z,w[L+W+11]=V.itemSize===4?s.w:1)}}h={count:p,texture:v,size:new mt(y,T)},i.set(o,h),o.addEventListener("dispose",O)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function fD(e,t,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return h}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var dD={[U_]:"LINEAR_TONE_MAPPING",[O_]:"REINHARD_TONE_MAPPING",[I_]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[B_]:"AGX_TONE_MAPPING",[z_]:"NEUTRAL_TONE_MAPPING",[P_]:"CUSTOM_TONE_MAPPING"};function pD(e,t,n,i,s,a){let r=new Ti(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ci;u.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new en([0,2,0,0,2,0],2));let p=new Ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ne(u,p),f=new Lu(-1,1,1,-1,0,1),_=null,S=null,m=!1,d,g=null,x=[],y=!1;this.setSize=function(T,w){r.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<x.length;v++){let E=x[v];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;let w=r.width,v=r.height;x.length>0&&o===null&&(o=new Ti(w,v,{type:us,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(w,v,{type:us,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&x.some(O=>O.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new ga(w,v),a===!0&&(c.format=ya,c.type=io)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let O=0;O<x.length;O++){let A=x[O];A.setSize&&A.setSize(w,v),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Fs&&x.length===0)return!1;if(g=w,w!==null){let v=w.width,E=w.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return y===!1&&T.setRenderTarget(r),d=T.toneMapping,T.toneMapping=Fs,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=d,m=!0;let v=r,E=o;for(let O=0;O<x.length;O++){let A=x[O];A.enabled!==!1&&(A.render(T,E,v,w),A.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(_!==T.outputColorSpace||S!==T.toneMapping){_=T.outputColorSpace,S=T.toneMapping,p.defines={},ge.getTransfer(_)===we&&(p.defines.SRGB_TRANSFER="");let O=dD[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(g),T.render(h,f),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var WE=new Kn,qE=new ga(1,1),YE=new _u(1),ZE=new fu,JE=new Td,KE=new gu,EE=[],TE=[],AE=new Float32Array(16),wE=new Float32Array(9),RE=new Float32Array(4);function Gl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=EE[s];if(a===void 0&&(a=new Float32Array(s),EE[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function yn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function xn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function zp(e,t){let n=TE[t];n===void 0&&(n=new Int32Array(t),TE[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function mD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2fv(this.addr,t),xn(n,t)}}function _D(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yn(n,t))return;e.uniform3fv(this.addr,t),xn(n,t)}}function vD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4fv(this.addr,t),xn(n,t)}}function yD(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;RE.set(i),e.uniformMatrix2fv(this.addr,!1,RE),xn(n,i)}}function xD(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;wE.set(i),e.uniformMatrix3fv(this.addr,!1,wE),xn(n,i)}}function SD(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;AE.set(i),e.uniformMatrix4fv(this.addr,!1,AE),xn(n,i)}}function MD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2iv(this.addr,t),xn(n,t)}}function ED(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3iv(this.addr,t),xn(n,t)}}function TD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4iv(this.addr,t),xn(n,t)}}function AD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2uiv(this.addr,t),xn(n,t)}}function RD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3uiv(this.addr,t),xn(n,t)}}function CD(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4uiv(this.addr,t),xn(n,t)}}function Fp(e){return e.version===0&&(e.compareFunction=J_,e.needsUpdate=!0),e}function ND(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Fp(qE):a=WE,n.setTexture2D(t||a,s)}function DD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||JE,s)}function LD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Fp(YE):a=KE,n.setTextureCube(t||a,s)}function UD(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||ZE,s)}function OD(e){switch(e){case 5126:return mD;case 35664:return gD;case 35665:return _D;case 35666:return vD;case 35674:return yD;case 35675:return xD;case 35676:return SD;case 5124:case 35670:return MD;case 35667:case 35671:return bD;case 35668:case 35672:return ED;case 35669:case 35673:return TD;case 5125:return AD;case 36294:return wD;case 36295:return RD;case 36296:return CD;case 35678:case 36198:case 36298:case 36306:case 35682:return ND;case 35679:case 36299:case 36307:return DD;case 35680:case 36300:case 36308:case 36293:return LD;case 36289:case 36303:case 36311:case 36292:return UD}}function ID(e,t){e.uniform1fv(this.addr,t)}function PD(e,t){let n=Gl(t,this.size,2);e.uniform2fv(this.addr,n)}function BD(e,t){let n=Gl(t,this.size,3);e.uniform3fv(this.addr,n)}function zD(e,t){let n=Gl(t,this.size,4);e.uniform4fv(this.addr,n)}function FD(e,t){let n=Gl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function HD(e,t){let n=Gl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function GD(e,t){let n=Gl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function VD(e,t){e.uniform1iv(this.addr,t)}function kD(e,t){e.uniform2iv(this.addr,t)}function XD(e,t){e.uniform3iv(this.addr,t)}function WD(e,t){e.uniform4iv(this.addr,t)}function qD(e,t){e.uniform1uiv(this.addr,t)}function YD(e,t){e.uniform2uiv(this.addr,t)}function ZD(e,t){e.uniform3uiv(this.addr,t)}function JD(e,t){e.uniform4uiv(this.addr,t)}function KD(e,t,n){let i=this.cache,s=t.length,a=zp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Fp(qE):r=WE;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function QD(e,t,n){let i=this.cache,s=t.length,a=zp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||JE,a[r])}function jD(e,t,n){let i=this.cache,s=t.length,a=zp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Fp(YE):r=KE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function $D(e,t,n){let i=this.cache,s=t.length,a=zp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||ZE,a[r])}function tL(e){switch(e){case 5126:return ID;case 35664:return PD;case 35665:return BD;case 35666:return zD;case 35674:return FD;case 35675:return HD;case 35676:return GD;case 5124:case 35670:return VD;case 35667:case 35671:return kD;case 35668:case 35672:return XD;case 35669:case 35673:return WD;case 5125:return qD;case 36294:return YD;case 36295:return ZD;case 36296:return JD;case 35678:case 36198:case 36298:case 36306:case 35682:return KD;case 35679:case 36299:case 36307:return QD;case 35680:case 36300:case 36308:case 36293:return jD;case 36289:case 36303:case 36311:case 36292:return $D}}var lv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=OD(n.type)}},cv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tL(n.type)}},uv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},rv=/(\w+)(\])?(\[|\.)?/g;function CE(e,t){e.seq.push(t),e.map[t.id]=t}function eL(e,t,n){let i=e.name,s=i.length;for(rv.lastIndex=0;;){let a=rv.exec(i),r=rv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){CE(n,c===void 0?new lv(o,e,t):new cv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new uv(o),CE(n,p)),n=p}}}var Fl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);eL(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function NE(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var nL=37297,iL=0;function sL(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var DE=new Yt;function aL(e){ge._getMatrix(DE,ge.workingColorSpace,e);let t=`mat3( ${DE.elements.map(n=>n.toFixed(4))} )`;switch(ge.getTransfer(e)){case uu:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function LE(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+sL(e.getShaderSource(t),o)}else return a}function rL(e,t){let n=aL(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oL={[U_]:"Linear",[O_]:"Reinhard",[I_]:"Cineon",[Iu]:"ACESFilmic",[B_]:"AgX",[z_]:"Neutral",[P_]:"Custom"};function lL(e,t){let n=oL[t];return n===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Pp=new I;function cL(){ge.getLuminanceCoefficients(Pp);let e=Pp.x.toFixed(4),t=Pp.y.toFixed(4),n=Pp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uL(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xu).join(`
`)}function hL(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function fL(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Xu(e){return e!==""}function UE(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function OE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dL=/^[ \t]*#include +<([\w\d./]+)>/gm;function hv(e){return e.replace(dL,pL)}function pL(e,t){let n=re[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hv(n)}var mL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function IE(e){return e.replace(mL,gL)}function gL(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function PE(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _L={[Ou]:"SHADOWMAP_TYPE_PCF",[Il]:"SHADOWMAP_TYPE_VSM"};function vL(e){return _L[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yL={[Bl]:"ENVMAP_MODE_REFRACTION"};function xL(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":yL[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SL={[L_]:"ENVMAP_BLENDING_MULTIPLY",[Z1]:"ENVMAP_BLENDING_MIX",[J1]:"ENVMAP_BLENDING_ADD"};function ML(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":SL[e.combine]||"ENVMAP_BLENDING_NONE"}function bL(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=vL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xL(n),p=ML(n),h=uL(n),f=hL(a),_=s.createProgram(),S,m,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Xu).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Xu).join(`
`),m.length>0&&(m+=`
`)):(S=[PE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xu).join(`
`),m=[PE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Fs?"#define TONE_MAPPING":"",n.toneMapping!==Fs?re.tonemapping_pars_fragment:"",n.toneMapping!==Fs?lL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,rL("linearToOutputTexel",n.outputColorSpace),cL(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xu).join(`
`)),r=hv(r),r=UE(r,n),r=OE(r,n),o=hv(o),o=UE(o,n),o=OE(o,n),r=IE(r),o=IE(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===K_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===K_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=d+S+r,x=d+m+o,y=NE(s,s.VERTEX_SHADER,g),T=NE(s,s.FRAGMENT_SHADER,x);s.attachShader(_,y),s.attachShader(_,T),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(T)||"",L=C.trim(),z=P.trim(),W=V.trim(),G=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,y,T);else{let X=LE(s,y,"vertex"),tt=LE(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+tt)}else L!==""?Ht("WebGLProgram: Program Info Log:",L):(z===""||W==="")&&(it=!1);it&&(A.diagnostics={runnable:G,programLog:L,vertexShader:{log:z,prefix:S},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new Fl(s,_),E=fL(s,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,nL)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iL++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=T,this}var EL=0,fv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new dv(t),n.set(t,i)),i}},dv=class{constructor(t){this.id=EL++,this.code=t,this.usedTimes=0}};function TL(e){return e===fr||e===Gu||e===Vu}function AL(e,t,n,i,s,a){let r=new Al,o=new fv,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,O,A,C,P){let V=A.fog,L=C.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||z,W),it=h[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let tt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=tt!==void 0?tt.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let Ot,Y,vt,Tt;if(it){let St=Gs[it];Ot=St.vertexShader,Y=St.fragmentShader}else{Ot=v.vertexShader,Y=v.fragmentShader;let St=o.getVertexShaderStage(v),xe=o.getFragmentShaderStage(v);o.update(v,St,xe),vt=St.id,Tt=xe.id}let It=e.getRenderTarget(),yt=e.state.buffers.depth.getReversed(),Pt=C.isInstancedMesh===!0,Ie=C.isBatchedMesh===!0,zt=!!v.map,jt=!!v.matcap,oe=!!G,et=oe&&G.isPMREMTexture===!0,lt=!!v.aoMap,ct=!!v.lightMap,Mt=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,qt=!!v.displacementMap,Lt=!!v.emissiveMap,le=!!v.metalnessMap,ee=!!v.roughnessMap,$t=v.anisotropy>0,U=v.clearcoat>0,We=v.diffuseRoughness>0,ie=v.dispersion>0,Re=v.retroreflectivity>0,gt=v.iridescence>0,ke=v.sheen>0,Bt=v.transmission>0,Gt=$t&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,M=U&&!!v.clearcoatNormalMap,F=U&&!!v.clearcoatRoughnessMap,nt=We&&!!v.diffuseRoughnessMap,Q=gt&&!!v.iridescenceMap,ot=gt&&!!v.iridescenceThicknessMap,ft=ke&&!!v.sheenColorMap,Z=ke&&!!v.sheenRoughnessMap,J=!!v.specularMap,at=!!v.specularColorMap,N=!!v.specularIntensityMap,K=Bt&&!!v.transmissionMap,q=Bt&&!!v.thicknessMap,ut=!!v.gradientMap,rt=!!v.alphaMap,ht=v.alphaTest>0,Dt=!!v.alphaHash,Qt=!!v.extensions,st=Fs;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=e.toneMapping);let Ut=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Zt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:Y,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ie,batchingColor:Ie&&C._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&C.instanceColor!==null,instancingMorph:Pt&&C.morphTexture!==null,outputColorSpace:It===null?e.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:jt,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:et,envMapMaxLod:et?Ut.length-1:null,envMapSize:et?Ut[0].width:null,aoMap:lt,lightMap:ct,bumpMap:Mt,normalMap:_t,displacementMap:qt,emissiveMap:Lt,normalMapObjectSpace:_t&&v.normalMapType===j1,normalMapTangentSpace:_t&&v.normalMapType===Up,packedNormalMap:_t&&v.normalMapType===Up&&TL(v.normalMap.format),metalnessMap:le,roughnessMap:ee,anisotropy:$t,anisotropyMap:Gt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:We,diffuseRoughnessMap:nt,dispersion:ie,retroreflection:Re,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:ke,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:at,specularIntensityMap:N,transmission:Bt,transmissionMap:K,thicknessMap:q,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Pl&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:ht,alphaHash:Dt,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:lt&&f(v.aoMap.channel),lightMapUv:ct&&f(v.lightMap.channel),bumpMapUv:Mt&&f(v.bumpMap.channel),normalMapUv:_t&&f(v.normalMap.channel),displacementMapUv:qt&&f(v.displacementMap.channel),emissiveMapUv:Lt&&f(v.emissiveMap.channel),metalnessMapUv:le&&f(v.metalnessMap.channel),roughnessMapUv:ee&&f(v.roughnessMap.channel),anisotropyMapUv:Gt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:at&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:K&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||$t),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(zt||rt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ki,flipSided:v.side===jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function S(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)E.push(O),E.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(m(E,v),d(E,v),E.push(e.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function g(v){let E=h[v.type],O;if(E){let A=Gs[E];O=_E.clone(A.uniforms)}else O=v.uniforms;return O}function x(v,E){let O=u.get(E);return O!==void 0?++O.usedTimes:(O=new bL(e,E,v,s),c.push(O),u.set(E,O)),O}function y(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function wL(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function RL(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function BE(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zE(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,S,m,d){let g=e[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:_,materialVariant:r(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:d},e[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=_,g.materialVariant=r(h),g.groupOrder=S,g.renderOrder=h.renderOrder,g.z=m,g.group=d),t++,g}function l(h,f,_,S,m,d,g){g.reversedDepth===!0&&(m=-m);let x=o(h,f,_,S,m,d);_.transmission>0?i.push(x):_.transparent===!0?s.push(x):n.push(x)}function c(h,f,_,S,m,d){let g=o(h,f,_,S,m,d);_.transmission>0?i.unshift(g):_.transparent===!0?s.unshift(g):n.unshift(g)}function u(h,f){n.length>1&&n.sort(h||RL),i.length>1&&i.sort(f||BE),s.length>1&&s.sort(f||BE)}function p(){for(let h=t,f=e.length;h<f;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function CL(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new zE,e.set(i,[r])):s>=a.length?(r=new zE,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function NL(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new Kt};break;case"SpotLight":n={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=n,n}}}function DL(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var LL=0;function UL(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function OL(e){let t=new NL,n=DL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,a=new Ve,r=new Ve;function o(c){let u=0,p=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,_=0,S=0,m=0,d=0,g=0,x=0,y=0,T=0,w=0,v=0,E=0,O=0,A=0;c.sort(UL);for(let P=0,V=c.length;P<V;P++){let L=c[P],z=L.color,W=L.intensity,G=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fr?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*W,p+=z.g*W,h+=z.b*W;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],W);A++}else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,$=n.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[_]=$,i.sunShadowMap[_]=it;let wt=tt.getViewportCount();for(let Ot=0;Ot<wt;Ot++)i.sunShadowMatrix[S+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[S+Ot]=tt._cascadeData[Ot];S+=wt,_++}i.sun[f]=X,f++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,$=n.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=X,m++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(z).multiplyScalar(W),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[g]=X;let tt=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,tt.updateMatrices(L),L.castShadow&&O++),i.spotLightMatrix[g]=tt.matrix,L.castShadow){let $=n.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=it,v++}g++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(z).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=X,x++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let tt=L.shadow,$=n.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,$.shadowCameraNear=tt.camera.near,$.shadowCameraFar=tt.camera.far,i.pointShadow[d]=$,i.pointShadowMap[d]=it,i.pointShadowMatrix[d]=L.shadow.matrix,w++}i.point[d]=X,d++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(W),X.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[y]=X,y++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==d||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==y||C.numSunShadows!==_||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=g,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=A,C.sunLength=f,C.directionalLength=m,C.pointLength=d,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=y,C.numSunShadows=_,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=A,i.version=LL++)}function l(c,u){let p=0,h=0,f=0,_=0,S=0,m=0,d=u.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let y=c[g];if(y.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),p++}else if(y.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(y.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),_++}else if(y.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),r.identity(),a.copy(y.matrixWorld),a.premultiply(d),r.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function FE(e){let t=new OL(e),n=[],i=[],s=[];function a(p){u.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function IL(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new FE(e),t.set(s,[o])):a>=r.length?(o=new FE(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var PL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BL=`uniform sampler2D shadow_pass;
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
}`,zL=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],FL=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],HE=new Ve,ku=new I,ov=new I;function HL(e,t,n){let i=new or,s=new mt,a=new mt,r=new Ke,o=new Od,l=new Id,c={},u=n.maxTextureSize,p={[hr]:jn,[jn]:hr,[ki]:ki},h=new zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:PL,fragmentShader:BL}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new ci;_.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ne(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let d=this.type;this.render=function(w,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===C1&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ou);let O=e.getRenderTarget(),A=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),P=e.state;P.setBlending(to),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let V=d!==this.type;V&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let W=w[L],G=W.shadow;if(G===void 0){Ht("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),a.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/it.x),s.x=a.x*it.x,G.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/it.y),s.y=a.y*it.y,G.mapSize.y=a.y));let X=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Il){if(W.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ti(s.x,s.y,{format:fr,type:us,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new ga(s.x,s.y,cs),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=da,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wn,G.map.depthTexture.magFilter=wn}else W.isPointLight?(G.map=new Wu(s.x),G.map.depthTexture=new _u(s.x,ls)):(G.map=new Ti(s.x,s.y),G.map.depthTexture=new ga(s.x,s.y,ls)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=da,this.type===Ou?(G.map.depthTexture.compareFunction=X?Z_:Y_,G.map.depthTexture.minFilter=Rn,G.map.depthTexture.magFilter=Rn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wn,G.map.depthTexture.magFilter=wn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,E);let $=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let wt=0;wt<tt;wt++){let Ot=G.getCamera(wt);if(W.isPointLight){let Y=G.camera,vt=G.matrix,Tt=W.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),ku.setFromMatrixPosition(W.matrixWorld),Y.position.copy(ku),ov.copy(Y.position),ov.add(zL[wt]),Y.up.copy(FL[wt]),Y.lookAt(ov),Y.updateMatrixWorld(),vt.makeTranslation(-ku.x,-ku.y,-ku.z),HE.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(HE,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,wt),e.clear();else{wt===0&&(e.setRenderTarget(G.map),e.clear());let Y=G.getViewport(wt);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),P.viewport(r)}i=G.getFrustum(wt),y(v,E,Ot,W,$,this.type)}G.isPointLightShadow!==!0&&this.type===Il&&g(G,E),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(O,A,C)};function g(w,v){let E=t.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ti(s.x,s.y,{format:fr,type:us}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(v,null,E,h,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(v,null,E,f,S,null)}function x(w,v,E,O){let A=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=E.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=A.uuid,V=v.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let z=L[V];z===void 0&&(z=A.clone(),L[V]=z,v.addEventListener("dispose",T)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,O===Il?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:p[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=e.properties.get(A);P.light=E}return A}function y(w,v,E,O,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Il)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let L=t.update(w),z=w.material;if(Array.isArray(z)){let W=L.groups;for(let G=0,it=W.length;G<it;G++){let X=W[G],tt=z[X.materialIndex];if(tt&&tt.visible){let $=x(w,tt,O,C);w.onBeforeShadow(e,w,v,E,L,$,X),e.renderBufferDirect(E,null,L,$,w,X),w.onAfterShadow(e,w,v,E,L,$,X)}}}else if(z.visible){let W=x(w,z,O,C);w.onBeforeShadow(e,w,v,E,L,W,null),e.renderBufferDirect(E,null,L,W,w,null),w.onAfterShadow(e,w,v,E,L,W,null)}}let V=w.children;for(let L=0,z=V.length;L<z;L++)y(V[L],v,E,O,A,C)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let O=c[E],A=w.target.uuid;A in O&&(O[A].dispose(),delete O[A])}}}function GL(e,t){function n(){let N=!1,K=new Ke,q=null,ut=new Ke(0,0,0,0);return{setMask:function(rt){q!==rt&&!N&&(e.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){N=rt},setClear:function(rt,ht,Dt,Qt,st){st===!0&&(rt*=Qt,ht*=Qt,Dt*=Qt),K.set(rt,ht,Dt,Qt),ut.equals(K)===!1&&(e.clearColor(rt,ht,Dt,Qt),ut.copy(K))},reset:function(){N=!1,q=null,ut.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,q=null,ut=null,rt=null;return{setReversed:function(ht){if(K!==ht){let Dt=t.get("EXT_clip_control");ht?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),K=ht;let Qt=rt;rt=null,this.setClear(Qt)}},getReversed:function(){return K},setTest:function(ht){ht?yt(e.DEPTH_TEST):Pt(e.DEPTH_TEST)},setMask:function(ht){q!==ht&&!N&&(e.depthMask(ht),q=ht)},setFunc:function(ht){if(K&&(ht=cE[ht]),ut!==ht){switch(ht){case pd:e.depthFunc(e.NEVER);break;case md:e.depthFunc(e.ALWAYS);break;case gd:e.depthFunc(e.LESS);break;case Sl:e.depthFunc(e.LEQUAL);break;case _d:e.depthFunc(e.EQUAL);break;case vd:e.depthFunc(e.GEQUAL);break;case yd:e.depthFunc(e.GREATER);break;case xd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ut=ht}},setLocked:function(ht){N=ht},setClear:function(ht){rt!==ht&&(rt=ht,K&&(ht=1-ht),e.clearDepth(ht))},reset:function(){N=!1,q=null,ut=null,rt=null,K=!1}}}function s(){let N=!1,K=null,q=null,ut=null,rt=null,ht=null,Dt=null,Qt=null,st=null;return{setTest:function(Ut){N||(Ut?yt(e.STENCIL_TEST):Pt(e.STENCIL_TEST))},setMask:function(Ut){K!==Ut&&!N&&(e.stencilMask(Ut),K=Ut)},setFunc:function(Ut,Zt,St){(q!==Ut||ut!==Zt||rt!==St)&&(e.stencilFunc(Ut,Zt,St),q=Ut,ut=Zt,rt=St)},setOp:function(Ut,Zt,St){(ht!==Ut||Dt!==Zt||Qt!==St)&&(e.stencilOp(Ut,Zt,St),ht=Ut,Dt=Zt,Qt=St)},setLocked:function(Ut){N=Ut},setClear:function(Ut){st!==Ut&&(e.clearStencil(Ut),st=Ut)},reset:function(){N=!1,K=null,q=null,ut=null,rt=null,ht=null,Dt=null,Qt=null,st=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},f=new WeakMap,_=[],S=null,m=!1,d=null,g=null,x=null,y=null,T=null,w=null,v=null,E=new Kt(0,0,0),O=0,A=!1,C=null,P=null,V=null,L=null,z=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=it>=2);let tt=null,$={},wt=e.getParameter(e.SCISSOR_BOX),Ot=e.getParameter(e.VIEWPORT),Y=new Ke().fromArray(wt),vt=new Ke().fromArray(Ot);function Tt(N,K,q,ut){let rt=new Uint8Array(4),ht=e.createTexture();e.bindTexture(N,ht),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<q;Dt++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,ut,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(K+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return ht}let It={};It[e.TEXTURE_2D]=Tt(e.TEXTURE_2D,e.TEXTURE_2D,1),It[e.TEXTURE_CUBE_MAP]=Tt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[e.TEXTURE_2D_ARRAY]=Tt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),It[e.TEXTURE_3D]=Tt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),yt(e.DEPTH_TEST),r.setFunc(Sl),Mt(!1),_t(A_),yt(e.CULL_FACE),lt(to);function yt(N){u[N]!==!0&&(e.enable(N),u[N]=!0)}function Pt(N){u[N]!==!1&&(e.disable(N),u[N]=!1)}function Ie(N,K){return h[N]!==K?(e.bindFramebuffer(N,K),h[N]=K,N===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=K),N===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=K),!0):!1}function zt(N,K){let q=_,ut=!1;if(N){q=f.get(K),q===void 0&&(q=[],f.set(K,q));let rt=N.textures;if(q.length!==rt.length||q[0]!==e.COLOR_ATTACHMENT0){for(let ht=0,Dt=rt.length;ht<Dt;ht++)q[ht]=e.COLOR_ATTACHMENT0+ht;q.length=rt.length,ut=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,ut=!0);ut&&e.drawBuffers(q)}function jt(N){return S!==N?(e.useProgram(N),S=N,!0):!1}let oe={[eo]:e.FUNC_ADD,[D1]:e.FUNC_SUBTRACT,[L1]:e.FUNC_REVERSE_SUBTRACT};oe[U1]=e.MIN,oe[O1]=e.MAX;let et={[I1]:e.ZERO,[P1]:e.ONE,[B1]:e.SRC_COLOR,[N_]:e.SRC_ALPHA,[k1]:e.SRC_ALPHA_SATURATE,[G1]:e.DST_COLOR,[F1]:e.DST_ALPHA,[z1]:e.ONE_MINUS_SRC_COLOR,[D_]:e.ONE_MINUS_SRC_ALPHA,[V1]:e.ONE_MINUS_DST_COLOR,[H1]:e.ONE_MINUS_DST_ALPHA,[X1]:e.CONSTANT_COLOR,[W1]:e.ONE_MINUS_CONSTANT_COLOR,[q1]:e.CONSTANT_ALPHA,[Y1]:e.ONE_MINUS_CONSTANT_ALPHA};function lt(N,K,q,ut,rt,ht,Dt,Qt,st,Ut){if(N===to){m===!0&&(Pt(e.BLEND),m=!1);return}if(m===!1&&(yt(e.BLEND),m=!0),N!==N1){if(N!==d||Ut!==A){if((g!==eo||T!==eo)&&(e.blendEquation(e.FUNC_ADD),g=eo,T=eo),Ut)switch(N){case Pl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case w_:e.blendFunc(e.ONE,e.ONE);break;case R_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case C_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case Pl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case w_:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case R_:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C_:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}x=null,y=null,w=null,v=null,E.set(0,0,0),O=0,d=N,A=Ut}return}rt=rt||K,ht=ht||q,Dt=Dt||ut,(K!==g||rt!==T)&&(e.blendEquationSeparate(oe[K],oe[rt]),g=K,T=rt),(q!==x||ut!==y||ht!==w||Dt!==v)&&(e.blendFuncSeparate(et[q],et[ut],et[ht],et[Dt]),x=q,y=ut,w=ht,v=Dt),(Qt.equals(E)===!1||st!==O)&&(e.blendColor(Qt.r,Qt.g,Qt.b,st),E.copy(Qt),O=st),d=N,A=!1}function ct(N,K){N.side===ki?Pt(e.CULL_FACE):yt(e.CULL_FACE);let q=N.side===jn;K&&(q=!q),Mt(q),N.blending===Pl&&N.transparent===!1?lt(to):lt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let ut=N.stencilWrite;o.setTest(ut),ut&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?yt(e.SAMPLE_ALPHA_TO_COVERAGE):Pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){C!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),C=N)}function _t(N){N!==w1?(yt(e.CULL_FACE),N!==P&&(N===A_?e.cullFace(e.BACK):N===R1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pt(e.CULL_FACE),P=N}function qt(N){N!==V&&(G&&e.lineWidth(N),V=N)}function Lt(N,K,q){N?(yt(e.POLYGON_OFFSET_FILL),(L!==K||z!==q)&&(L=K,z=q,r.getReversed()&&(K=-K,q=-q),e.polygonOffset(K,q))):Pt(e.POLYGON_OFFSET_FILL)}function le(N){N?yt(e.SCISSOR_TEST):Pt(e.SCISSOR_TEST)}function ee(N){N===void 0&&(N=e.TEXTURE0+W-1),tt!==N&&(e.activeTexture(N),tt=N)}function $t(N,K,q){q===void 0&&(tt===null?q=e.TEXTURE0+W-1:q=tt);let ut=$[q];ut===void 0&&(ut={type:void 0,texture:void 0},$[q]=ut),(ut.type!==N||ut.texture!==K)&&(tt!==q&&(e.activeTexture(q),tt=q),e.bindTexture(N,K||It[N]),ut.type=N,ut.texture=K)}function U(){let N=$[tt];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function We(){try{e.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ie(){try{e.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Re(){try{e.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function gt(){try{e.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Bt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Gt(){try{e.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function R(){try{e.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function M(){try{e.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function F(){try{e.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function nt(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function Q(N,K){p[N]!==K&&(e.pixelStorei(N,K),p[N]=K)}function ot(N){Y.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ft(N){vt.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function Z(N,K){let q=c.get(K);q===void 0&&(q=new WeakMap,c.set(K,q));let ut=q.get(N);ut===void 0&&(ut=e.getUniformBlockIndex(K,N.name),e.uniformBlockBinding(K,ut,ut),q.set(N,ut))}function J(N,K,q){let rt=c.get(K).get(N);l[rt]!==q&&(e.bindBufferBase(e.UNIFORM_BUFFER,rt,q),l[rt]=q)}function at(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},tt=null,$={},h={},l={},f=new WeakMap,_=[],S=null,m=!1,d=null,g=null,x=null,y=null,T=null,w=null,v=null,E=new Kt(0,0,0),O=0,A=!1,C=null,P=null,V=null,L=null,z=null,Y.set(0,0,e.canvas.width,e.canvas.height),vt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:yt,disable:Pt,bindFramebuffer:Ie,drawBuffers:zt,useProgram:jt,setBlending:lt,setMaterial:ct,setFlipSided:Mt,setCullFace:_t,setLineWidth:qt,setPolygonOffset:Lt,setScissorTest:le,activeTexture:ee,bindTexture:$t,unbindTexture:U,compressedTexImage2D:We,compressedTexImage3D:ie,texImage2D:M,texImage3D:F,pixelStorei:Q,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Gt,texStorage3D:R,texSubImage2D:Re,texSubImage3D:gt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Bt,scissor:ot,viewport:ft,reset:at}}function VL(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,u=new WeakMap,p=new Set,h,f=new WeakMap,_=new Set,S=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,M){return m?new OffscreenCanvas(R,M):hu("canvas")}function g(R,M,F){let nt=1,Q=Gt(R);if((Q.width>F||Q.height>F)&&(nt=F/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(nt*Q.width),ft=Math.floor(nt*Q.height);h===void 0&&(h=d(ot,ft));let Z=M?d(ot,ft):h;return Z.width=ot,Z.height=ft,Z.getContext("2d").drawImage(R,0,0,ot,ft),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ft+")."),Z}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function x(R){return R.generateMipmaps}function y(R){e.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(R,M,F,nt,Q,ot=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===e.RED&&(F===e.FLOAT&&(Z=e.R32F),F===e.HALF_FLOAT&&(Z=e.R16F),F===e.UNSIGNED_BYTE&&(Z=e.R8),F===e.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),F===e.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),M===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(Z=e.R8UI),F===e.UNSIGNED_SHORT&&(Z=e.R16UI),F===e.UNSIGNED_INT&&(Z=e.R32UI),F===e.BYTE&&(Z=e.R8I),F===e.SHORT&&(Z=e.R16I),F===e.INT&&(Z=e.R32I)),M===e.RG&&(F===e.FLOAT&&(Z=e.RG32F),F===e.HALF_FLOAT&&(Z=e.RG16F),F===e.UNSIGNED_BYTE&&(Z=e.RG8),F===e.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),F===e.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(Z=e.RG8UI),F===e.UNSIGNED_SHORT&&(Z=e.RG16UI),F===e.UNSIGNED_INT&&(Z=e.RG32UI),F===e.BYTE&&(Z=e.RG8I),F===e.SHORT&&(Z=e.RG16I),F===e.INT&&(Z=e.RG32I)),M===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),F===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),F===e.UNSIGNED_INT&&(Z=e.RGB32UI),F===e.BYTE&&(Z=e.RGB8I),F===e.SHORT&&(Z=e.RGB16I),F===e.INT&&(Z=e.RGB32I)),M===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),F===e.UNSIGNED_INT&&(Z=e.RGBA32UI),F===e.BYTE&&(Z=e.RGBA8I),F===e.SHORT&&(Z=e.RGBA16I),F===e.INT&&(Z=e.RGBA32I)),M===e.RGB&&(F===e.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),F===e.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),M===e.RGBA){let J=ot?uu:ge.getTransfer(Q);F===e.FLOAT&&(Z=e.RGBA32F),F===e.HALF_FLOAT&&(Z=e.RGBA16F),F===e.UNSIGNED_BYTE&&(Z=J===we?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),F===e.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,M){let F;return R?M===null||M===ls||M===io?F=e.DEPTH24_STENCIL8:M===cs?F=e.DEPTH32F_STENCIL8:M===zl&&(F=e.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ls||M===io?F=e.DEPTH_COMPONENT24:M===cs?F=e.DEPTH_COMPONENT32F:M===zl&&(F=e.DEPTH_COMPONENT16),F}function E(R,M){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Rn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function O(R){let M=new WeakRef(R);i.get(R).__ref=M,_.add(M),S.register(R,M,M)}function A(R){let M=i.get(R).__ref;M!==void 0&&(_.delete(M),S.unregister(M))}function C(R){V(R.target)}function P(R){L(R.target)}function V(R){R.removeEventListener("dispose",C),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function L(R){R.removeEventListener("dispose",P),A(R),it(R)}function z(){for(let R of _){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):V(M))}_.clear(),p.clear()}function W(R){let M=i.get(R);if(M.__webglInit===void 0)return;let F=R.source,nt=f.get(F);if(nt){let Q=nt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(nt).length===0&&f.delete(F)}i.remove(R)}function G(R){let M=i.get(R);e.deleteTexture(M.__webglTexture);let F=R.source,nt=f.get(F);delete nt[M.__cacheKey],r.memory.textures--}function it(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=R.depthTexture;if(F&&F.renderTarget===R&&V(F),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ot=0;ot<M.__webglFramebuffer[Q].length;ot++)e.deleteFramebuffer(M.__webglFramebuffer[Q][ot]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,ot=nt.length;Q<ot;Q++){let ft=i.get(nt[Q]);ft.__webglTexture&&(e.deleteTexture(ft.__webglTexture),r.memory.textures--),i.remove(nt[Q])}i.remove(R)}let X=0;function tt(){X=0}function $(){return X}function wt(R){X=R}function Ot(){let R=X;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function vt(R,M){let F=i.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let nt=R.image;if(nt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(F,R,M);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+M)}function Tt(R,M){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ct(F,R,M);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+M)}function It(R,M){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ct(F,R,M);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+M)}function yt(R,M){let F=i.get(R);if(R.version>0&&F.__version!==R.version){Mt(F,R,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+M)}let Pt={[Jr]:e.REPEAT,[Os]:e.CLAMP_TO_EDGE,[Sd]:e.MIRRORED_REPEAT},Ie={[wn]:e.NEAREST,[K1]:e.NEAREST_MIPMAP_NEAREST,[Pu]:e.NEAREST_MIPMAP_LINEAR,[Rn]:e.LINEAR,[Kd]:e.LINEAR_MIPMAP_NEAREST,[va]:e.LINEAR_MIPMAP_LINEAR},zt={[tE]:e.NEVER,[J_]:e.ALWAYS,[eE]:e.LESS,[Y_]:e.LEQUAL,[nE]:e.EQUAL,[Z_]:e.GEQUAL,[iE]:e.GREATER,[sE]:e.NOTEQUAL};function jt(R,M){if(M.type===cs&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Rn||M.magFilter===Kd||M.magFilter===Pu||M.magFilter===va||M.minFilter===Rn||M.minFilter===Kd||M.minFilter===Pu||M.minFilter===va)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,Pt[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Pt[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Pt[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ie[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ie[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,zt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wn||M.minFilter!==Pu&&M.minFilter!==va||M.type===cs&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function oe(R,M){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C),O(M));let nt=M.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ot=Y(M);if(ot!==R.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),Q[ot].usedTimes++;let ft=Q[R.__cacheKey];ft!==void 0&&(Q[R.__cacheKey].usedTimes--,ft.usedTimes===0&&G(M)),R.__cacheKey=ot,R.__webglTexture=Q[ot].texture}return F}function et(R,M,F){return Math.floor(Math.floor(R/F)/M)}function lt(R,M,F,nt){let ot=R.updateRanges;if(ot.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,F,nt,M.data);else{ot.sort((N,K)=>N.start-K.start);let ft=0;for(let N=1;N<ot.length;N++){let K=ot[ft],q=ot[N],ut=K.start+K.count,rt=et(q.start,M.width,4),ht=et(K.start,M.width,4);q.start<=ut+1&&rt===ht&&et(q.start+q.count-1,M.width,4)===rt?K.count=Math.max(K.count,q.start+q.count-K.start):(++ft,ot[ft]=q)}ot.length=ft+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),at=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let N=0,K=ot.length;N<K;N++){let q=ot[N],ut=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ht=ut%M.width,Dt=Math.floor(ut/M.width),Qt=rt,st=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(e.TEXTURE_2D,0,ht,Dt,Qt,st,F,nt,M.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,at)}}function ct(R,M,F){let nt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=e.TEXTURE_3D);let Q=oe(R,M),ot=M.source;n.bindTexture(nt,R.__webglTexture,e.TEXTURE0+F);let ft=i.get(ot);if(ot.version!==ft.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=ge.getPrimaries(ge.workingColorSpace),Ut=M.colorSpace===xa?null:ge.getPrimaries(M.colorSpace),Zt=M.colorSpace===xa||st===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let J=g(M.image,!1,s.maxTextureSize);J=Bt(M,J);let at=a.convert(M.format,M.colorSpace),N=a.convert(M.type),K=w(M.internalFormat,at,N,M.normalized,M.colorSpace,M.isVideoTexture);jt(nt,M);let q,ut=M.mipmaps,rt=M.isVideoTexture!==!0,ht=ft.__version===void 0||Q===!0,Dt=ot.dataReady,Qt=E(M,J);if(M.isDepthTexture)K=v(M.format===ya,M.type),ht&&(rt?n.texStorage2D(e.TEXTURE_2D,1,K,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,K,J.width,J.height,0,at,N,null));else if(M.isDataTexture)if(ut.length>0){rt&&ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,ut[0].width,ut[0].height);for(let st=0,Ut=ut.length;st<Ut;st++)q=ut[st],rt?Dt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,q.width,q.height,at,N,q.data):n.texImage2D(e.TEXTURE_2D,st,K,q.width,q.height,0,at,N,q.data);M.generateMipmaps=!1}else rt?(ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,J.width,J.height),Dt&&lt(M,J,at,N)):n.texImage2D(e.TEXTURE_2D,0,K,J.width,J.height,0,at,N,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,K,ut[0].width,ut[0].height,J.depth);for(let st=0,Ut=ut.length;st<Ut;st++)if(q=ut[st],M.format!==hs)if(at!==null)if(rt){if(Dt)if(M.layerUpdates.size>0){let Zt=av(q.width,q.height,M.format,M.type);for(let St of M.layerUpdates){let xe=q.data.subarray(St*Zt/q.data.BYTES_PER_ELEMENT,(St+1)*Zt/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,St,q.width,q.height,1,at,xe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,at,q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,K,q.width,q.height,J.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,at,N,q.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,K,q.width,q.height,J.depth,0,at,N,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&ht&&n.texStorage2D(e.TEXTURE_2D,Qt,K,ut[0].width,ut[0].height);for(let st=0,Ut=ut.length;st<Ut;st++)q=ut[st],M.format!==hs?at!==null?rt?Dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,q.width,q.height,at,q.data):n.compressedTexImage2D(e.TEXTURE_2D,st,K,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Dt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,q.width,q.height,at,N,q.data):n.texImage2D(e.TEXTURE_2D,st,K,q.width,q.height,0,at,N,q.data)}else if(M.isDataArrayTexture)if(rt){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,K,J.width,J.height,J.depth),Dt)if(M.layerUpdates.size>0){let st=av(J.width,J.height,M.format,M.type);for(let Ut of M.layerUpdates){let Zt=J.data.subarray(Ut*st/J.data.BYTES_PER_ELEMENT,(Ut+1)*st/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ut,J.width,J.height,1,at,N,Zt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,N,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,at,N,J.data);else if(M.isData3DTexture)rt?(ht&&n.texStorage3D(e.TEXTURE_3D,Qt,K,J.width,J.height,J.depth),Dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,N,J.data)):n.texImage3D(e.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,at,N,J.data);else if(M.isFramebufferTexture){if(ht)if(rt)n.texStorage2D(e.TEXTURE_2D,Qt,K,J.width,J.height);else{let st=J.width,Ut=J.height;for(let Zt=0;Zt<Qt;Zt++)n.texImage2D(e.TEXTURE_2D,Zt,K,st,Ut,0,at,N,null),st>>=1,Ut>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let st=e.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),p.add(M),st.onpaint=Ut=>{let Zt=Ut.changedElements;for(let St of p)Zt.includes(St.image)&&(St.needsUpdate=!0)},st.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let Zt=e.RGBA,St=e.RGBA,xe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Zt,St,xe,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ut.length>0){if(rt&&ht){let st=Gt(ut[0]);n.texStorage2D(e.TEXTURE_2D,Qt,K,st.width,st.height)}for(let st=0,Ut=ut.length;st<Ut;st++)q=ut[st],rt?Dt&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,at,N,q):n.texImage2D(e.TEXTURE_2D,st,K,at,N,q);M.generateMipmaps=!1}else if(rt){if(ht){let st=Gt(J);n.texStorage2D(e.TEXTURE_2D,Qt,K,st.width,st.height)}Dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,at,N,J)}else n.texImage2D(e.TEXTURE_2D,0,K,at,N,J);x(M)&&M.mipmapsAutoUpdate===!0&&y(nt),ft.__version=ot.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Mt(R,M,F){if(M.image.length!==6)return;let nt=oe(R,M),Q=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+F);let ot=i.get(Q);if(Q.version!==ot.__version||nt===!0){n.activeTexture(e.TEXTURE0+F);let ft=ge.getPrimaries(ge.workingColorSpace),Z=M.colorSpace===xa?null:ge.getPrimaries(M.colorSpace),J=M.colorSpace===xa||ft===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,K=[];for(let St=0;St<6;St++)!at&&!N?K[St]=g(M.image[St],!0,s.maxCubemapSize):K[St]=N?M.image[St].image:M.image[St],K[St]=Bt(M,K[St]);let q=K[0],ut=a.convert(M.format,M.colorSpace),rt=a.convert(M.type),ht=w(M.internalFormat,ut,rt,M.normalized,M.colorSpace),Dt=M.isVideoTexture!==!0,Qt=ot.__version===void 0||nt===!0,st=Q.dataReady,Ut=E(M,q);jt(e.TEXTURE_CUBE_MAP,M);let Zt;if(M.isDepthTexture){if(ht=v(M.format===ya,M.type),Qt)if(Dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let St=0;St<6;St++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,q.width,q.height,0,ut,rt,null)}else if(at){Dt&&Qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,ht,q.width,q.height);for(let St=0;St<6;St++){Zt=K[St].mipmaps;for(let xe=0;xe<Zt.length;xe++){let _e=Zt[xe];M.format!==hs?ut!==null?Dt?st&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,_e.width,_e.height,ut,_e.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,_e.width,_e.height,0,_e.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,_e.width,_e.height,ut,rt,_e.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,_e.width,_e.height,0,ut,rt,_e.data)}}}else{if(Zt=M.mipmaps,Dt&&Qt){Zt.length>0&&Ut++;let St=Gt(K[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,ht,St.width,St.height)}for(let St=0;St<6;St++)if(N){Dt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,K[St].width,K[St].height,ut,rt,K[St].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,K[St].width,K[St].height,0,ut,rt,K[St].data);for(let xe=0;xe<Zt.length;xe++){let Yi=Zt[xe].image[St].image;Dt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Yi.width,Yi.height,ut,rt,Yi.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,Yi.width,Yi.height,0,ut,rt,Yi.data)}}else{Dt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ut,rt,K[St]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,ut,rt,K[St]);for(let xe=0;xe<Zt.length;xe++){let _e=Zt[xe];Dt?st&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,ut,rt,_e.image[St]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,ut,rt,_e.image[St])}}}x(M)&&M.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ot.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _t(R,M,F,nt,Q,ot){let ft=a.convert(F.format,F.colorSpace),Z=a.convert(F.type),J=w(F.internalFormat,ft,Z,F.normalized,F.colorSpace),at=i.get(M),N=i.get(F);if(N.__renderTarget=M,!at.__hasExternalTextures){let K=Math.max(1,M.width>>ot),q=Math.max(1,M.height>>ot);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,ot,J,K,q,M.depth,0,ft,Z,null):n.texImage2D(Q,ot,J,K,q,0,ft,Z,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),gt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,nt,Q,N.__webglTexture,0,Re(M)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,nt,Q,N.__webglTexture,ot),n.bindFramebuffer(e.FRAMEBUFFER,null)}function qt(R,M,F){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let nt=M.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ot=v(M.stencilBuffer,Q),ft=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;gt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re(M),ot,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re(M),ot,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ot,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,R)}else{let nt=M.textures;for(let Q=0;Q<nt.length;Q++){let ot=nt[Q],ft=a.convert(ot.format,ot.colorSpace),Z=a.convert(ot.type),J=w(ot.internalFormat,ft,Z,ot.normalized,ot.colorSpace);gt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re(M),J,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re(M),J,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,J,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Lt(R,M,F){let nt=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let ot=nt?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),nt?yt(M.depthTexture,0):vt(M.depthTexture,0);let ft=Q.__webglTexture,Z=Re(M),J=nt?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,at=M.depthTexture.format===ya?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===da)gt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,J,ft,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,at,J,ft,0);else if(M.depthTexture.format===ya)gt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,J,ft,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,at,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(R){let M=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=nt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let nt=0;nt<6;nt++)Lt(M.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],R,0):Lt(M.__webglFramebuffer,R,0);else if(F){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=e.createRenderbuffer(),qt(M.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[nt];e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),qt(M.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,ot)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ee(R,M,F){let nt=i.get(R);M!==void 0&&_t(nt.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&le(R)}function $t(R){let M=R.texture,F=i.get(R),nt=i.get(M);R.addEventListener("dispose",P),O(R);let Q=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture()),nt.__version=M.version,r.memory.textures++),ot){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)F.__webglFramebuffer[Z][J]=e.createFramebuffer()}else F.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[Z]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(ft)for(let Z=0,J=Q.length;Z<J;Z++){let at=i.get(Q[Z]);at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&gt(R)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];F.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let at=a.convert(J.format,J.colorSpace),N=a.convert(J.type),K=w(J.internalFormat,at,N,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),q=Re(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,q,K,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),qt(F.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ot){n.bindTexture(e.TEXTURE_CUBE_MAP,nt.__webglTexture),jt(e.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_t(F.__webglFramebuffer[Z][J],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _t(F.__webglFramebuffer[Z],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(M)?y(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(ft){for(let Z=0,J=Q.length;Z<J;Z++){let at=Q[Z],N=i.get(at),K=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(K,N.__webglTexture),jt(K,at),_t(F.__webglFramebuffer,R,at,e.COLOR_ATTACHMENT0+Z,K,0),x(at)&&y(K)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Z,nt.__webglTexture),jt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_t(F.__webglFramebuffer[J],R,M,e.COLOR_ATTACHMENT0,Z,J);else _t(F.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,Z,0);x(M)?y(Z):M.mipmaps.length>0&&e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&le(R)}function U(R){let M=R.textures;for(let F=0,nt=M.length;F<nt;F++){let Q=M[F];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(R),ft=i.get(Q).__webglTexture;n.bindTexture(ot,ft),y(ot),n.unbindTexture()}}}let We=[];function ie(R){if(R.samples>0){if(gt(R)===!1){let M=R.textures,F=R.width,nt=R.height,Q=e.COLOR_BUFFER_BIT,ot=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ft=i.get(R),Z=M.length>1;if(Z)for(let at=0;at<M.length;at++)n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let at=0;at<M.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ft.__webglColorRenderbuffer[at]);let N=i.get(M[at]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,F,nt,0,0,F,nt,Q,e.NEAREST),l===!0&&(We.length=0,We.push(e.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&We.push(ot),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<M.length;at++){n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,ft.__webglColorRenderbuffer[at]);let N=i.get(M[at]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Re(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(R){let M=r.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Bt(R,M){let F=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==cu&&F!==xa&&(ge.getTransfer(F)===we?(nt!==hs||Q!==ui)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",F)),M}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=$,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=It,this.setTextureCube=yt,this.rebindTextures=ee,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=z}function kL(e,t){function n(i,s=xa){let a,r=ge.getTransfer(s);if(i===ui)return e.UNSIGNED_BYTE;if(i===jd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$d)return e.UNSIGNED_SHORT_5_5_5_1;if(i===V_)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===k_)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===H_)return e.BYTE;if(i===G_)return e.SHORT;if(i===zl)return e.UNSIGNED_SHORT;if(i===Qd)return e.INT;if(i===ls)return e.UNSIGNED_INT;if(i===cs)return e.FLOAT;if(i===us)return e.HALF_FLOAT;if(i===X_)return e.ALPHA;if(i===W_)return e.RGB;if(i===hs)return e.RGBA;if(i===da)return e.DEPTH_COMPONENT;if(i===ya)return e.DEPTH_STENCIL;if(i===q_)return e.RED;if(i===tp)return e.RED_INTEGER;if(i===fr)return e.RG;if(i===ep)return e.RG_INTEGER;if(i===np)return e.RGBA_INTEGER;if(i===Bu||i===zu||i===Fu||i===Hu)if(r===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Bu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Bu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ip||i===sp||i===ap||i===rp)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ip)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ap)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===op||i===lp||i===cp||i===up||i===hp||i===Gu||i===fp)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===op||i===lp)return r===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===cp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===up)return a.COMPRESSED_R11_EAC;if(i===hp)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Gu)return a.COMPRESSED_RG11_EAC;if(i===fp)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dp||i===pp||i===mp||i===gp||i===_p||i===vp||i===yp||i===xp||i===Sp||i===Mp||i===bp||i===Ep||i===Tp||i===Ap)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===dp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_p)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ep)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tp)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ap)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wp||i===Rp||i===Cp)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===wp)return r===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Np||i===Dp||i===Vu||i===Lp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Np)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Dp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var XL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WL=`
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

}`,pv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new vu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new zs({vertexShader:XL,fragmentShader:WL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ne(new _a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mv=class extends Ps{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,_=null,S=typeof XRWebGLBinding<"u",m=new pv,d={},g=n.getContextAttributes(),x=null,y=null,T=[],w=[],v=new mt,E=null,O=null,A=new Zn;A.viewport=new Ke;let C=new Zn;C.viewport=new Ke;let P=[A,C],V=new Yd,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let vt=T[Y];return vt===void 0&&(vt=new wl,T[Y]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Y){let vt=T[Y];return vt===void 0&&(vt=new wl,T[Y]=vt),vt.getGripSpace()},this.getHand=function(Y){let vt=T[Y];return vt===void 0&&(vt=new wl,T[Y]=vt),vt.getHandSpace()};function W(Y){let vt=w.indexOf(Y.inputSource);if(vt===-1)return;let Tt=T[vt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||r),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Y=0;Y<T.length;Y++){let vt=w[Y];vt!==null&&(w[Y]=null,T[Y].disconnect(vt))}L=null,z=null,m.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(x),f=null,h=null,p=null,s=null,y=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),O!==null){let Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,It=null,yt=null;g.depth&&(yt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Tt=g.stencil?ya:da,It=g.stencil?io:ls);let Pt={colorFormat:n.RGBA8,depthFormat:yt,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(Pt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Ti(h.textureWidth,h.textureHeight,{format:hs,type:ui,depthTexture:new ga(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,n,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ti(f.framebufferWidth,f.framebufferHeight,{format:hs,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Y){for(let vt=0;vt<Y.removed.length;vt++){let Tt=Y.removed[vt],It=w.indexOf(Tt);It>=0&&(w[It]=null,T[It].disconnect(Tt))}for(let vt=0;vt<Y.added.length;vt++){let Tt=Y.added[vt],It=w.indexOf(Tt);if(It===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=w.length){w.push(Tt),It=Pt;break}else if(w[Pt]===null){w[Pt]=Tt,It=Pt;break}if(It===-1)break}let yt=T[It];yt&&yt.connect(Tt)}}function X(Y,vt){vt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(vt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let vt=Y.near,Tt=Y.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),V.near=C.near=A.near=vt,V.far=C.far=A.far=Tt,(L!==V.near||z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,z=V.far),V.layers.mask=Y.layers.mask|6,A.layers.mask=V.layers.mask&-5,C.layers.mask=V.layers.mask&-3;let It=Y.parent,yt=V.cameras;X(V,It);for(let Pt=0;Pt<yt.length;Pt++)X(yt[Pt],It);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,V,It)};function tt(Y,vt,Tt){Tt===null?Y.matrix.copy(vt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(vt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(vt.projectionMatrix),Y.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=El*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return d[Y]};let $=null;function wt(Y,vt){if(u=vt.getViewerPose(c||r),_=vt,u!==null){let Tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let It=!1;Tt.length!==V.cameras.length&&(V.cameras.length=0,It=!0);for(let zt=0;zt<Tt.length;zt++){let jt=Tt[zt],oe=null;if(f!==null)oe=f.getViewport(jt);else{let lt=p.getViewSubImage(h,jt);oe=lt.viewport,zt===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let et=P[zt];et===void 0&&(et=new Zn,et.layers.enable(zt),et.viewport=new Ke,P[zt]=et),et.matrix.fromArray(jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(oe.x,oe.y,oe.width,oe.height),zt===0&&(V.matrix.copy(et.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),It===!0&&V.cameras.push(et)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let zt=p.getDepthInformation(Tt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(yt&&yt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let zt=0;zt<Tt.length;zt++){let jt=Tt[zt].camera;if(jt){let oe=d[jt];oe||(oe=new vu,d[jt]=oe);let et=p.getCameraImage(jt);oe.sourceTexture=et}}}}for(let Tt=0;Tt<T.length;Tt++){let It=w[Tt],yt=T[Tt];It!==null&&yt!==void 0&&yt.update(It,vt,c||r)}$&&$(Y,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),_=null}let Ot=new GE;Ot.setAnimationLoop(wt),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},qL=new Ve,QE=new Yt;QE.set(-1,0,0,0,1,0,0,0,1);function YL(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,nv(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,g,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(m,d):d.isMeshLambertMaterial?(a(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(m,d),p(m,d)):d.isMeshPhongMaterial?(a(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,y)):d.isMeshMatcapMaterial?(a(m,d),_(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),S(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,g,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===jn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===jn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let g=t.get(d),x=g.envMap,y=g.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(qL.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(QE),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,g,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=x*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,g){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let g=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZL(e,t,n,i){let s={},a={};function r(g,x){let y=x.program;i.uniformBlockBinding(g,y,s[g.id])}function o(g,x){let y=s[g.id];y===void 0&&(_(g),y=l(g),s[g.id]=y,g.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(g,T);let w=t.render.frame;a[g.id]!==w&&(c(g),a[g.id]=w)}function l(g){let x=e.createBuffer(),y=g.__size,T=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(g){let x=s[g.id],y=g.uniforms,T=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let w=0,v=y.length;w<v;w++){let E=y[w];if(Array.isArray(E))for(let O=0,A=E.length;O<A;O++)u(E[O],w,O,T);else u(E,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(g,x,y,T){if(h(g,x,y,T)===!0){let w=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let O=0;O<v.length;O++){let A=v[O],C=S(A,!0);p(A,g.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,g.__data)}}function p(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function h(g,x,y,T){let w=g.value,v=x+"_"+y;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let E=T[v],O=!1;for(let A=0;A<w.length;A++)f(w[A],E,A)===!0&&(O=!0);return O}return f(w,T,v)}function f(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{let T=x[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function _(g){let x=g.uniforms,y=0,T=16;for(let v=0,E=x.length;v<E;v++){let O=Array.isArray(x[v])?x[v]:[x[v]];for(let A=0,C=O.length;A<C;A++){let P=O[A],V=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(x[v])||Array.isArray(P.value),z=y;for(let G=0,it=V.length;G<it;G++){let X=V[G],tt=S(X,L),$=y%T,wt=$%tt.boundary,Ot=$+wt;y+=wt,Ot!==0&&T-Ot<tt.storage&&(y+=T-Ot),G===0&&(z=y),y+=tt.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((y-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let w=y%T;return w>0&&(y+=T-w),g.__size=y,g.__cache={},this}function S(g,x){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(g){let x=g.target;x.removeEventListener("dispose",m),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function d(){for(let g in s)e.deleteBuffer(s[g]);s={},a={}}return{bind:r,update:o,dispose:d}}var JL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;function KL(){return Hs===null&&(Hs=new Ad(JL,16,16,fr,us),Hs.name="DFG_LUT",Hs.minFilter=Rn,Hs.magFilter=Rn,Hs.wrapS=Os,Hs.wrapT=Os,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var Bp=class{constructor(t={}){let{canvas:n=rE(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;let S=f,m=new Set([np,ep,tp]),d=new Set([ui,ls,zl,io,jd,$d]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],E=[],O=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,P=null,V=null,L=null,z=null;this._outputColorSpace=vn;let W=0,G=0,it=null,X=-1,tt=null,$=new Ke,wt=new Ke,Ot=null,Y=new Kt(0),vt=0,Tt=n.width,It=n.height,yt=1,Pt=null,Ie=null,zt=new Ke(0,0,Tt,It),jt=new Ke(0,0,Tt,It),oe=!1,et=new or,lt=new wd,ct=!1,Mt=!1,_t=new Ve,qt=new I,Lt=new Ke,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function $t(){return it===null?yt:1}let U=i;function We(b,D){return n.getContext(b,D)}let ie,Re,gt,ke,Bt,Gt,R,M,F,nt,Q,ot,ft,Z,J,at,N,K,q,ut,rt,ht,Dt;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Ut,!1),n.addEventListener("webglcontextrestored",Zt,!1),n.addEventListener("webglcontextcreationerror",St,!1),U===null){let D="webgl2";if(U=We(D,b),U===null)throw We(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(b){throw n.removeEventListener("webglcontextlost",Ut,!1),n.removeEventListener("webglcontextrestored",Zt,!1),n.removeEventListener("webglcontextcreationerror",St,!1),Vt("WebGLRenderer: "+b.message),b}function Qt(){ie=new oD(U),ie.init(),rt=new kL(U,ie),Re=new KN(U,ie,t,rt),gt=new GL(U,ie),Re.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),V=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),ke=new uD(U),Bt=new wL,Gt=new VL(U,ie,gt,Bt,Re,rt,ke),R=new rD(A),M=new f2(U),ht=new ZN(U,M),F=new lD(U,M,ke,ht),nt=new fD(U,F,M,ht,ke),K=new hD(U,Re,Gt),J=new QN(Bt),Q=new AL(A,R,ie,Re,ht,J),ot=new YL(A,Bt),ft=new CL,Z=new IL(ie),N=new YN(A,R,gt,nt,_,l),at=new HL(A,nt,Re),Dt=new ZL(U,ke,Re,gt),q=new JN(U,ie,ke),ut=new cD(U,ie,ke),ke.programs=Q.programs,A.capabilities=Re,A.extensions=ie,A.properties=Bt,A.renderLists=ft,A.shadowMap=at,A.state=gt,A.info=ke}S!==ui&&(O=new pD(S,n.width,n.height,o,s,a));let st=new mv(A,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(b){b!==void 0&&(yt=b,this.setSize(Tt,It,!1))},this.getSize=function(b){return b.set(Tt,It)},this.setSize=function(b,D,k=!0){if(st.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,It=D,n.width=Math.floor(b*yt),n.height=Math.floor(D*yt),k===!0&&(n.style.width=b+"px",n.style.height=D+"px"),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Tt*yt,It*yt).floor()},this.setDrawingBufferSize=function(b,D,k){Tt=b,It=D,yt=k,n.width=Math.floor(b*k),n.height=Math.floor(D*k),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(S===ui){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy($)},this.getViewport=function(b){return b.copy(zt)},this.setViewport=function(b,D,k,B){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,D,k,B),gt.viewport($.copy(zt).multiplyScalar($t()).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,D,k,B){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,D,k,B),gt.scissor(wt.copy(jt).multiplyScalar($t()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){gt.setScissorTest(oe=b)},this.setOpaqueSort=function(b){Pt=b},this.setTransparentSort=function(b){Ie=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,k=!0){let B=0;if(b){let H=!1;if(it!==null){let pt=it.texture.format;H=m.has(pt)}if(H){let pt=it.texture.type,At=d.has(pt),dt=N.getClearColor(),xt=N.getClearAlpha(),Ct=dt.r,kt=dt.g,se=dt.b;At?(g[0]=Ct,g[1]=kt,g[2]=se,g[3]=xt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ct,x[1]=kt,x[2]=se,x[3]=xt,U.clearBufferiv(U.COLOR,0,x))}else B|=U.COLOR_BUFFER_BIT}D&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ut,!1),n.removeEventListener("webglcontextrestored",Zt,!1),n.removeEventListener("webglcontextcreationerror",St,!1),N.dispose(),ft.dispose(),Z.dispose(),Gt.dispose(),Bt.dispose(),R.dispose(),nt.dispose(),F.dispose(),ht.dispose(),Dt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",ro),st.removeEventListener("sessionend",ju),fs.stop()};function Ut(b){b.preventDefault(),Q_("WebGLRenderer: Context Lost."),C=!0}function Zt(){Q_("WebGLRenderer: Context Restored."),C=!1;let b=ke.autoReset,D=at.enabled,k=at.autoUpdate,B=at.needsUpdate,H=at.type;Qt(),ke.autoReset=b,at.enabled=D,at.autoUpdate=k,at.needsUpdate=B,at.type=H}function St(b){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xe(b){let D=b.target;D.removeEventListener("dispose",xe),_e(D)}function _e(b){Yi(b),Bt.remove(b)}function Yi(b){let D=Bt.get(b).programs;D!==void 0&&(D.forEach(function(k){Q.releaseProgram(k)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,k,B,H,pt){D===null&&(D=le);let At=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=th(b,D,k,B,H);gt.setMaterial(B,At);let xt=k.index,Ct=1;if(B.wireframe===!0){if(xt=F.getWireframeAttribute(k),xt===void 0)return;Ct=2}let kt=k.drawRange,se=k.attributes.position,Rt=kt.start*Ct,ae=(kt.start+kt.count)*Ct;pt!==null&&(Rt=Math.max(Rt,pt.start*Ct),ae=Math.min(ae,(pt.start+pt.count)*Ct)),xt!==null?(Rt=Math.max(Rt,0),ae=Math.min(ae,xt.count)):se!=null&&(Rt=Math.max(Rt,0),ae=Math.min(ae,se.count));let qe=ae-Rt;if(qe<0||qe===1/0)return;ht.setup(H,B,dt,k,xt);let Ee,Ce=q;if(xt!==null&&(Ee=M.get(xt),Ce=ut,Ce.setIndex(Ee)),H.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*$t()),Ce.setMode(U.LINES)):Ce.setMode(U.TRIANGLES);else if(H.isLine){let Sn=B.linewidth;Sn===void 0&&(Sn=1),gt.setLineWidth(Sn*$t()),H.isLineSegments?Ce.setMode(U.LINES):H.isLineLoop?Ce.setMode(U.LINE_LOOP):Ce.setMode(U.LINE_STRIP)}else H.isPoints?Ce.setMode(U.POINTS):H.isSprite&&Ce.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Sn=H._multiDrawStarts,Nt=H._multiDrawCounts,dn=H._multiDrawCount,ve=xt?M.get(xt).bytesPerElement:1,ps=Bt.get(B).currentProgram.getUniforms();for(let pn=0;pn<dn;pn++)ps.setValue(U,"_gl_DrawID",pn),Ce.render(Sn[pn]/ve,Nt[pn])}else if(H.isInstancedMesh)Ce.renderInstances(Rt,qe,H.count);else if(k.isInstancedBufferGeometry){let Sn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Nt=Math.min(k.instanceCount,Sn);Ce.renderInstances(Rt,qe,Nt)}else Ce.render(Rt,qe)};function kl(b,D,k,B){P!==null&&b.isNodeMaterial&&P.setObject(B,b),ct===!0&&J.setState(b,k,!1),b.transparent===!0&&b.side===ki&&b.forceSinglePass===!1?(b.side=jn,b.needsUpdate=!0,ds(b,D,B),b.side=hr,b.needsUpdate=!0,ds(b,D,B),b.side=ki):ds(b,D,B)}this.compile=function(b,D,k=null){k===null&&(k=b),P!==null&&P.renderStart(b,D,k),w=Z.get(k),w.init(D),E.push(w),k.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==k&&b.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Mt=this.localClippingEnabled,ct=J.init(this.clippingPlanes,Mt),ct===!0&&J.setGlobalState(this.clippingPlanes,D),P!==null&&at.render(w.state.shadowsArray,k,D);let B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pt=H.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let dt=pt[At];kl(dt,k,D,H),B.add(dt)}else kl(pt,k,D,H),B.add(pt)}),w=E.pop(),P!==null&&P.renderEnd(),B},this.compileAsync=function(b,D,k=null){let B=this.compile(b,D,k);return new Promise(H=>{function pt(){if(B.forEach(function(At){let xt=Bt.get(At).currentProgram;(xt===void 0||xt.isReady())&&B.delete(At)}),B.size===0){H(b);return}setTimeout(pt,10)}ie.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let dr=null;function Qu(b){dr&&dr(b)}function ro(){fs.stop()}function ju(){fs.start()}let fs=new GE;fs.setAnimationLoop(Qu),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(b){dr=b,st.setAnimationLoop(b),b===null?fs.stop():fs.start()},st.addEventListener("sessionstart",ro),st.addEventListener("sessionend",ju),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(b,D);let k=st.enabled===!0&&st.isPresenting===!0,B=O!==null&&(it===null||k)&&O.begin(A,it);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,D,it),w=Z.get(b,E.length),w.init(D),w.state.textureUnits=Gt.getTextureUnits(),E.push(w),_t.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?lt.setFromArrayCamera(D):et.setFromProjectionMatrix(_t,Hi,D.reversedDepth),Mt=this.localClippingEnabled,ct=J.init(this.clippingPlanes,Mt),T=ft.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&pr(At,D,-1/0,A.sortObjects)}pr(b,D,0,A.sortObjects),T.finish(),P!==null&&P.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Pt,Ie),ee=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ee&&N.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ct===!0&&J.beginShadows();let H=w.state.shadowsArray;if(at.render(H,b,D),ct===!0&&J.endShadows(),(B&&O.hasRenderPass())===!1){let At=T.opaque,dt=T.transmissive;if(w.setupLights(),D.isArrayCamera){let xt=D.cameras;if(dt.length>0)for(let Ct=0,kt=xt.length;Ct<kt;Ct++){let se=xt[Ct];Vs(At,dt,b,se)}ee&&N.render(b);for(let Ct=0,kt=xt.length;Ct<kt;Ct++){let se=xt[Ct];Xl(T,b,se,se.viewport)}}else dt.length>0&&Vs(At,dt,b,D),ee&&N.render(b),Xl(T,b,D)}it!==null&&G===0&&(Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it)),B&&O.end(A),b.isScene===!0&&b.onAfterRender(A,b,D),ht.resetDefaultState(),X=-1,tt=null,E.pop(),E.length>0?(w=E[E.length-1],Gt.setTextureUnits(w.state.textureUnits),ct===!0&&J.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function pr(b,D,k,B){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let At=D.isArrayCamera?lt:et;if(!b.frustumCulled||b.intersectsFrustum(At)){B&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let dt=nt.update(b),xt=b.material;xt.visible&&T.push(b,dt,xt,k,Lt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let At=D.isArrayCamera?lt:et;if(!b.frustumCulled||b.intersectsFrustum(At)){let dt=nt.update(b),xt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(xt)){let Ct=dt.groups;for(let kt=0,se=Ct.length;kt<se;kt++){let Rt=Ct[kt],ae=xt[Rt.materialIndex];ae&&ae.visible&&T.push(b,dt,ae,k,Lt.z,Rt,D)}}else xt.visible&&T.push(b,dt,xt,k,Lt.z,null,D)}}}let pt=b.children;for(let At=0,dt=pt.length;At<dt;At++)pr(pt[At],D,k,B)}function Xl(b,D,k,B){let{opaque:H,transmissive:pt,transparent:At}=b;w.setupLightsView(k),ct===!0&&J.setGlobalState(A.clippingPlanes,k),B&&gt.viewport($.copy(B)),H.length>0&&mr(H,D,k),pt.length>0&&mr(pt,D,k),At.length>0&&mr(At,D,k),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Vs(b,D,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Rt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Ti(1,1,{generateMipmaps:!0,type:Rt?us:ui,minFilter:va,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let pt=w.state.transmissionRenderTarget[B.id],At=B.viewport||$;pt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),xt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(Y),vt=A.getClearAlpha(),vt<1&&A.setClearColor(16777215,.5),A.clear(),ee&&N.render(k);let kt=A.toneMapping;A.toneMapping=Fs;let se=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ct===!0&&J.setGlobalState(A.clippingPlanes,B),mr(b,k,B),Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ae=0,qe=D.length;ae<qe;ae++){let Ee=D[ae],{object:Ce,geometry:Sn,material:Nt,group:dn}=Ee;if(Nt.side===ki&&Ce.layers.test(B.layers)){let ve=Nt.side;Nt.side=jn,Nt.needsUpdate=!0,Wl(Ce,k,B,Sn,Nt,dn),Nt.side=ve,Nt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Gt.updateMultisampleRenderTarget(pt),Gt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,xt,Ct),A.setClearColor(Y,vt),se!==void 0&&(B.viewport=se),A.toneMapping=kt}function mr(b,D,k){let B=D.isScene===!0?D.overrideMaterial:null;for(let H=0,pt=b.length;H<pt;H++){let At=b[H],{object:dt,geometry:xt,group:Ct}=At,kt=At.material;kt.allowOverride===!0&&B!==null&&(kt=B),dt.layers.test(k.layers)&&Wl(dt,D,k,xt,kt,Ct)}}function Wl(b,D,k,B,H,pt){P!==null&&H.isNodeMaterial&&P.setObject(b,H),b.onBeforeRender(A,D,k,B,H,pt),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(A,D,k,B,b,pt),H.transparent===!0&&H.side===ki&&H.forceSinglePass===!1?(H.side=jn,H.needsUpdate=!0,A.renderBufferDirect(k,D,B,H,b,pt),H.side=hr,H.needsUpdate=!0,A.renderBufferDirect(k,D,B,H,b,pt),H.side=ki):A.renderBufferDirect(k,D,B,H,b,pt),b.onAfterRender(A,D,k,B,H,pt)}function oo(b){let D=0;for(let k of b)k.texture!==null&&D++;return D}function ds(b,D,k){D.isScene!==!0&&(D=le);let B=Bt.get(b),H=w.state.lights,pt=w.state.shadowsArray,At=H.state.version,dt=Q.getParameters(b,H.state,pt,D,k,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(dt),Ct=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let kt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=R.get(b.envMap||B.environment,kt),B.envMapRotation=B.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",xe),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let se=Ct.get(xt);if(se!==void 0){if(B.currentProgram===se&&B.lightsStateVersion===At)return ql(b,dt),se}else dt.uniforms=Q.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,k,dt),b.onBeforeCompile(dt,A),se=Q.acquireProgram(dt,xt),Ct.set(xt,se),B.uniforms=dt.uniforms;let Rt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=J.uniform),ql(b,dt),B.needsLights=nh(b),B.lightsStateVersion=At,B.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.lightProbe.value=H.state.probe,Rt.sunLights.value=H.state.sun,Rt.sunLightShadows.value=H.state.sunShadow,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.sunShadowMatrix.value=H.state.sunShadowMatrix,Rt.sunShadowCascade.value=H.state.sunShadowCascade,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=oo(w.state.lightProbeGridArray),B.currentProgram=se,B.uniformsList=null,se}function $u(b,D,k,B,H){let pt=Bt.get(b),At=pt.currentProgram.id+","+B+","+H,dt=pt.programVariants.get(At);return dt===void 0?(dt=ds(b,D,k),pt.programVariants.set(At,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=B,pt.toneMapping=H),dt}function gr(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Fl.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function ql(b,D){let k=Bt.get(b);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function th(b,D,k,B,H){D.isScene!==!0&&(D=le),Gt.resetTextureUnits();let pt=D.fog,At=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,dt=it===null?A.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ge.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=R.get(B.envMap||At,xt),kt=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,se=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Rt=!!k.morphAttributes.position,ae=!!k.morphAttributes.normal,qe=!!k.morphAttributes.color,Ee=Fs;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let Ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Sn=Ce!==void 0?Ce.length:0,Nt=Bt.get(B),dn=w.state.lights;if(ct===!0&&(Mt===!0||b!==tt)){let ye=b===tt&&B.id===X;J.setState(B,b,ye)}let ve=!1,ps=!1;B.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==dn.state.version||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==Ct||B.fog===!0&&Nt.fog!==pt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==J.numPlanes||Nt.numIntersection!==J.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==se||Nt.morphTargets!==Rt||Nt.morphNormals!==ae||Nt.morphColors!==qe||Nt.morphTargetsCount!==Sn||Nt.numLightProbeGrids!==oo(w.state.lightProbeGridArray)?ve=!0:(Nt.outputColorSpace!==dt||Nt.toneMapping!==Ee)&&(ps=!0):(ve=!0,Nt.__version=B.version);let pn=Nt.currentProgram;(ve===!0||ps===!0)&&(pn=ps===!0?$u(B,D,H,dt,Ee):ds(B,D,H),P&&B.isNodeMaterial&&P.onUpdateProgram(B,pn,Nt));let Sa=!1,Zi=!1,ms=!1,pe=pn.getUniforms(),on=Nt.uniforms;if(gt.useProgram(pn.program)&&(Sa=!0,Zi=!0,ms=!0),B.id!==X&&(X=B.id,Zi=!0),Sa||tt!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",b.projectionMatrix),pe.setValue(U,"viewMatrix",b.matrixWorldInverse);let Qe=pe.map.cameraPosition;Qe!==void 0&&Qe.setValue(U,qt.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Zi=!0,ms=!0)}if(Nt.needsLights&&(dn.state.sunShadowMap.length>0&&pe.setValue(U,"sunShadowMap",dn.state.sunShadowMap,Gt),dn.state.directionalShadowMap.length>0&&pe.setValue(U,"directionalShadowMap",dn.state.directionalShadowMap,Gt),dn.state.spotShadowMap.length>0&&pe.setValue(U,"spotShadowMap",dn.state.spotShadowMap,Gt),dn.state.pointShadowMap.length>0&&pe.setValue(U,"pointShadowMap",dn.state.pointShadowMap,Gt)),H.isSkinnedMesh){pe.setOptional(U,H,"bindMatrix"),pe.setOptional(U,H,"bindMatrixInverse");let ye=H.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),pe.setValue(U,"boneTexture",ye.boneTexture,Gt))}H.isBatchedMesh&&(pe.setOptional(U,H,"batchingTexture"),pe.setValue(U,"batchingTexture",H._matricesTexture,Gt),pe.setOptional(U,H,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",H._indirectTexture,Gt),pe.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",H._colorsTexture,Gt));let $n=k.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&K.update(H,k,pn),(Zi||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,pe.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(on.envMapIntensity.value=D.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=KL()),Zi){if(pe.setValue(U,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&eh(on,ms),pt&&B.fog===!0&&ot.refreshFogUniforms(on,pt),ot.refreshMaterialUniforms(on,B,yt,It,w.state.transmissionRenderTarget[b.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ye=y,Qe=0;for(let Ji of w.state.lightProbeGridArray)Ji.texture!==null&&(ye.textures[Qe]=Ji.texture,ye.min[Qe]=Ji.boundingBox.min,ye.max[Qe]=Ji.boundingBox.max,ye.resolution[Qe]=Ji.resolution,Qe++);for(let Ji in ye)ye[Ji].length=Qe;on.probesSH.value=ye.textures,on.probesMin.value=ye.min,on.probesMax.value=ye.max,on.probesResolution.value=ye.resolution}Fl.upload(U,gr(Nt),on,Gt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fl.upload(U,gr(Nt),on,Gt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(U,"center",H.center),pe.setValue(U,"modelViewMatrix",H.modelViewMatrix),pe.setValue(U,"normalMatrix",H.normalMatrix),pe.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let ye=B.uniformsGroups;for(let Qe=0,Ji=ye.length;Qe<Ji;Qe++){let Yl=ye[Qe];Dt.update(Yl,pn),Dt.bind(Yl,pn)}}return pn}function eh(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function nh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(b,D,k){let B=Bt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=D,Bt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:k,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let k=Bt.get(b);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,k=0){it=b,W=D,G=k;let B=null,H=!1,pt=!1;if(b){let dt=Bt.get(b);if(dt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),$.copy(b.viewport),wt.copy(b.scissor),Ot=b.scissorTest,gt.viewport($),gt.scissor(wt),gt.setScissorTest(Ot),X=-1;return}else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Gt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let kt=b.depthTexture;if(dt.__boundDepthTexture!==kt){if(kt!==null&&Bt.has(kt)&&(b.width!==kt.image.width||b.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(b)}}let xt=b.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(pt=!0);let Ct=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ct[D])?B=Ct[D][k]:B=Ct[D],H=!0):b.samples>0&&Gt.useMultisampledRTT(b)===!1?B=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[k]:B=Ct,$.copy(b.viewport),wt.copy(b.scissor),Ot=b.scissorTest}else $.copy(zt).multiplyScalar(yt).floor(),wt.copy(jt).multiplyScalar(yt).floor(),Ot=oe;if(k!==0&&(B=V),gt.bindFramebuffer(U.FRAMEBUFFER,B)&&gt.drawBuffers(b,B),gt.viewport($),gt.scissor(wt),gt.setScissorTest(Ot),H){let dt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,k)}else if(pt){let dt=D;for(let xt=0;xt<b.textures.length;xt++){let Ct=Bt.get(b.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,k,dt)}}else if(b!==null&&k!==0){let dt=Bt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,k)}X=-1};function ks(b){let D=Bt.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Re.textureFormatReadable(b.format),D.__typeReadable=Re.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,k,B,H,pt,At,dt=0){if(!(b&&b.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At],Array.isArray(xt)&&(xt=xt[0])),xt){gt.bindFramebuffer(U.FRAMEBUFFER,xt);try{let Ct=b.textures[dt],kt=Ct.format,se=Ct.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Rt=ks(Ct);if(Rt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-B&&k>=0&&k<=b.height-H&&U.readPixels(D,k,B,H,rt.convert(kt),rt.convert(se),pt)}finally{let Ct=it!==null?Bt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,D,k,B,H,pt,At,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At],Array.isArray(xt)&&(xt=xt[0])),xt)if(D>=0&&D<=b.width-B&&k>=0&&k<=b.height-H){gt.bindFramebuffer(U.FRAMEBUFFER,xt);let Ct=b.textures[dt],kt=Ct.format,se=Ct.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Rt=ks(Ct);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(D,k,B,H,rt.convert(kt),rt.convert(se),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let qe=it!==null?Bt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,qe);let Ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lE(U,Ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ae),U.deleteSync(Ee),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,k=0){let B=Math.pow(2,-k),H=Math.floor(b.image.width*B),pt=Math.floor(b.image.height*B),At=D!==null?D.x:0,dt=D!==null?D.y:0;Gt.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,At,dt,H,pt),gt.unbindTexture()},this.copyTextureToTexture=function(b,D,k=null,B=null,H=0,pt=0){let At,dt,xt,Ct,kt,se,Rt,ae,qe,Ee=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(k!==null)At=k.max.x-k.min.x,dt=k.max.y-k.min.y,xt=k.isBox3?k.max.z-k.min.z:1,Ct=k.min.x,kt=k.min.y,se=k.isBox3?k.min.z:0;else{let pe=Math.pow(2,-H);At=Math.floor(Ee.width*pe),dt=Math.floor(Ee.height*pe),b.isDataArrayTexture?xt=Ee.depth:b.isData3DTexture?xt=Math.floor(Ee.depth*pe):xt=1,Ct=0,kt=0,se=0}B!==null?(Rt=B.x,ae=B.y,qe=B.z):(Rt=0,ae=0,qe=0);let Ce=rt.convert(D.format),Sn=rt.convert(D.type),Nt;D.isData3DTexture?(Gt.setTexture3D(D,0),Nt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Gt.setTexture2DArray(D,0),Nt=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(D,0),Nt=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let dn=gt.getParameter(U.UNPACK_ROW_LENGTH),ve=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=gt.getParameter(U.UNPACK_SKIP_PIXELS),pn=gt.getParameter(U.UNPACK_SKIP_ROWS),Sa=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),gt.pixelStorei(U.UNPACK_SKIP_ROWS,kt),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,se);let Zi=b.isDataArrayTexture||b.isData3DTexture,ms=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let pe=Bt.get(b),on=Bt.get(D),$n=Bt.get(pe.__renderTarget),ye=Bt.get(on.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,$n.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Qe=0;Qe<xt;Qe++)Zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,H,se+Qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(D).__webglTexture,pt,qe+Qe)),U.blitFramebuffer(Ct,kt,Ct+At,kt+dt,Rt,ae,Rt+At,ae+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Bt.has(b)){let pe=Bt.get(b),on=Bt.get(D);gt.bindFramebuffer(U.READ_FRAMEBUFFER,L),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let $n=0;$n<xt;$n++)Zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.__webglTexture,H,se+$n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,H),ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,pt,qe+$n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,pt),H!==0?U.blitFramebuffer(Ct,kt,Ct+At,kt+dt,Rt,ae,Rt+At,ae+dt,U.COLOR_BUFFER_BIT,U.NEAREST):ms?U.copyTexSubImage3D(Nt,pt,Rt,ae,qe+$n,Ct,kt,At,dt):U.copyTexSubImage2D(Nt,pt,Rt,ae,Ct,kt,At,dt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ms?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Nt,pt,Rt,ae,qe,At,dt,xt,Ce,Sn,Ee.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,pt,Rt,ae,qe,At,dt,xt,Ce,Ee.data):U.texSubImage3D(Nt,pt,Rt,ae,qe,At,dt,xt,Ce,Sn,Ee):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,Rt,ae,At,dt,Ce,Sn,Ee.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,Rt,ae,Ee.width,Ee.height,Ce,Ee.data):U.texSubImage2D(U.TEXTURE_2D,pt,Rt,ae,At,dt,Ce,Sn,Ee);gt.pixelStorei(U.UNPACK_ROW_LENGTH,dn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),gt.pixelStorei(U.UNPACK_SKIP_ROWS,pn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Sa),pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Nt),gt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Gt.setTextureCube(b,0):b.isData3DTexture?Gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Gt.setTexture2DArray(b,0):Gt.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){W=0,G=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),n.unpackColorSpace=ge._getUnpackColorSpace()}};var hi={name:"Anjan Prajapati",phone:"+919372275064",phoneDisplay:"+91 9372275064",email:"anjanp93722@gmail.com",emailSubject:"Portfolio Inquiry \u2014 Let's Connect",emailBody:"Hi Anjan, I explored your portfolio and would love to connect.",socials:{instagram:"https://x.com/AnjanXPrajapati",linkedin:"https://linkedin.com/in/anjanprajapati",github:"https://github.com/Anjan007-git"}};var fn=880,Ri=600,Zu=2,jE=[{x:48,y:56,w:40,h:32,bg:"#67e8f9",rot:-.24},{x:122,y:118,w:34,h:44,bg:"#bef264",rot:.36},{x:214,y:42,w:48,h:30,bg:"#fde047",rot:-.14},{x:304,y:138,w:38,h:38,bg:"#fb923c",rot:.54},{x:424,y:60,w:50,h:30,bg:"#f472b6",rot:-.32},{x:536,y:122,w:34,h:48,bg:"#60a5fa",rot:.2},{x:652,y:48,w:42,h:34,bg:"#a7f3d0",rot:-.45},{x:748,y:148,w:44,h:32,bg:"#f9a8d4",rot:.28},{x:146,y:278,w:38,h:32,bg:"#93c5fd",rot:.34},{x:356,y:302,w:44,h:34,bg:"#fcd34d",rot:-.26},{x:572,y:266,w:42,h:38,bg:"#c4b5fd",rot:.48},{x:710,y:336,w:36,h:42,bg:"#fdba74",rot:-.38}];function Yu(e,t,n,i,s,a){e.beginPath(),e.roundRect(t,n,i,s,a)}function $E(e,t){let{phase:n,timeSec:i,phaseAgeSec:s,cableConnected:a,brightness:r}=t;e.save(),e.setTransform(Zu,0,0,Zu,0,0),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high";let o=e.createRadialGradient(fn*.5,Ri*.42,40,fn*.5,Ri*.5,fn*.72);if(o.addColorStop(0,"#191e29"),o.addColorStop(1,"#090b10"),e.fillStyle=o,e.fillRect(0,0,fn,Ri),n==="particles")for(let c=0;c<jE.length;c++){let u=jE[c],p=c*.045,h=Math.max(0,Math.min(1,(s-p)/.45)),f=1-Math.pow(1-h,3);f<=0||(e.save(),e.globalAlpha=.92*f,e.translate(u.x+u.w*.5,u.y+u.h*.5+(1-f)*32+Math.sin(i*3+c)*5),e.rotate(u.rot+Math.sin(i*2+c)*.08),e.scale(.35+.65*f,.35+.65*f),e.fillStyle=u.bg,Yu(e,-u.w*.5,-u.h*.5,u.w,u.h,7),e.fill(),e.restore())}else if(n==="scanline"){e.fillStyle="rgba(255, 255, 255, 0.04)";for(let u=0;u<Ri;u+=8)e.fillRect(0,u,fn,2);[.22,.5,.78].forEach((u,p)=>{let h=Ri*u+Math.sin(i*8+p*1.6)*26,f=e.createLinearGradient(0,0,fn,0);f.addColorStop(0,"#22d3ee"),f.addColorStop(.33,"#a855f7"),f.addColorStop(.67,"#facc15"),f.addColorStop(1,"#fb7185"),e.fillStyle=f,e.fillRect(0,h-6,fn,p===1?14:9)})}else if(n==="orb"){let c=1+Math.sin(i*9)*.14;e.save(),e.translate(fn*.5,Ri*.45),e.save(),e.rotate(i*1.5),e.strokeStyle="rgba(255, 255, 255, 0.46)",e.lineWidth=4,e.setLineDash([12,12]),e.beginPath(),e.arc(0,0,74,0,Math.PI*2),e.stroke(),e.restore(),e.scale(c,c),e.rotate(Math.sin(i*4.5)*.22);let u=e.createLinearGradient(-34,-34,34,34);u.addColorStop(0,"#67e8f9"),u.addColorStop(.5,"#fde047"),u.addColorStop(1,"#ff4a1c"),e.fillStyle=u,e.shadowColor="rgba(103, 232, 249, 0.65)",e.shadowBlur=28,Yu(e,-34,-34,68,68,12),e.fill(),e.restore(),e.fillStyle="rgba(248, 250, 252, 0.85)",e.font="700 26px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.fillText("LINK SYNC...",fn*.5,Ri*.72)}else if(n==="logo"){let c=i*180%440,u=e.createLinearGradient(fn*.25+c*.4,0,fn*.75+c*.4,0);u.addColorStop(0,"#67e8f9"),u.addColorStop(.33,"#fde047"),u.addColorStop(.66,"#fb7185"),u.addColorStop(1,"#67e8f9"),e.fillStyle=u,e.font="400 132px Zeyada, cursive",e.textAlign="center",e.textBaseline="middle",e.fillText("Play More",fn*.5,Ri*.46),e.fillStyle="#a7f3d0",e.font="700 22px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillText("USB-C LINKED \xB7 LOADING CONTACTS",fn*.5,Ri*.68)}else if(n==="contact"){let c=Math.min(1,s/.35);e.save(),e.globalAlpha=c*Math.max(.55,Math.min(1,r)),e.fillStyle="rgba(52, 211, 153, 0.16)",Yu(e,42,36,206,44,22),e.fill(),e.fillStyle="#34d399",e.beginPath(),e.arc(68,58,7,0,Math.PI*2),e.fill(),e.fillStyle="#6ee7b7",e.font="700 20px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="left",e.textBaseline="middle",e.fillText(a?"ONLINE":"READY",88,59),e.fillStyle="rgba(248, 250, 252, 0.55)",e.textAlign="right",e.font="600 20px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillText("CONTACT CARD",fn-44,59),e.textAlign="left",e.fillStyle="#ffffff",e.font="400 76px Zeyada, cursive",e.fillText(hi.name,46,152),e.fillStyle="rgba(255, 255, 255, 0.08)",e.strokeStyle="rgba(255, 74, 28, 0.72)",e.lineWidth=2.5,Yu(e,44,210,fn-88,136,20),e.fill(),e.stroke(),e.fillStyle="#ff9166",e.font="700 19px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",e.fillText("MAIL ID \xB7 TAP TO EMAIL",70,248),e.fillStyle="#ffffff",e.font="700 34px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",e.fillText(hi.email,70,300),hi.phoneDisplay&&(e.fillStyle="rgba(255, 255, 255, 0.08)",e.strokeStyle="rgba(255, 74, 28, 0.72)",e.lineWidth=2.5,Yu(e,44,364,fn-88,136,20),e.fill(),e.stroke(),e.fillStyle="#ff9166",e.font="700 19px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",e.fillText("PHONE \xB7 TAP TO CALL",70,402),e.fillStyle="#ffffff",e.font="700 36px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",e.fillText(hi.phoneDisplay,70,454)),e.restore()}let l=e.createLinearGradient(0,0,fn*.72,Ri*.78);l.addColorStop(0,"rgba(255, 255, 255, 0.06)"),l.addColorStop(.45,"rgba(255, 255, 255, 0.015)"),l.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=l,e.fillRect(0,0,fn,Ri),e.restore()}var Gp=vr(Ju()),gv=e=>e<0?0:e>1?1:e,tU=e=>1-Math.pow(1-e,3),iT=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function eU(){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");if(n){let s=n.createImageData(256,256),a=1337,r=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let o=0;o<s.data.length;o+=4){let l=Math.floor(110+r()*55+(r()>.88?28:0));s.data[o]=l,s.data[o+1]=l,s.data[o+2]=l,s.data[o+3]=255}n.putImageData(s,0,0)}let i=new ma(t);return i.wrapS=Jr,i.wrapT=Jr,i.repeat.set(4.5,4.5),i}function nU(e){let t=new Hl(e),n=new Rl;n.background=new Kt(2625544);let i=(a,r,o,l)=>{let c=new _a(1,1),u=new Kr({color:new Kt(a).multiplyScalar(r),side:ki}),p=new ne(c,u);p.position.set(...o),p.scale.set(...l),p.lookAt(0,0,0),n.add(p)};i(16775408,2.2,[-6,7,5],[7,7,1]),i(16777215,2.6,[8,2,4],[5,9,1]),i(16752244,1.4,[0,-7,4],[10,5,1]),i(16777215,1.8,[0,4,-8],[10,8,1]);let s=t.fromScene(n,.04);return t.dispose(),s.texture}function Xi(e,t,n){let i=new Qr,s=e/2,a=t/2,r=Math.min(n,s,a);return i.moveTo(-s+r,-a),i.lineTo(s-r,-a),i.quadraticCurveTo(s,-a,s,-a+r),i.lineTo(s,a-r),i.quadraticCurveTo(s,a,s-r,a),i.lineTo(-s+r,a),i.quadraticCurveTo(-s,a,-s,a-r),i.lineTo(-s,-a+r),i.quadraticCurveTo(-s,-a,-s+r,-a),i}function iU(e,t,n){let i=e.attributes.position,s=e.attributes.uv;for(let a=0;a<i.count;a++){let r=i.getX(a),o=i.getY(a);s.setXY(a,(r+t*.5)/t,(o+n*.5)/n)}s.needsUpdate=!0}function sU(){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");if(t){t.clearRect(0,0,256,128),t.fillStyle="#1c1310";let i=6.2,s=46,a=24;["....#####....","..##.....##..",".#.........#.",".#.........#.","#...#...#...#","#...#...#...#","#...........#","#..#.....#..#","#...#####...#",".#.........#.",".#.........#.","..##.....##..","....#####...."].forEach((u,p)=>{for(let h=0;h<u.length;h++)u[h]==="#"&&t.fillRect(s+h*i,a+p*i,i+.4,i+.4)});let o=178,l=50,c=18;t.fillStyle="#ff5a1f",t.beginPath(),t.moveTo(o,l-c),t.quadraticCurveTo(o+2,l-2,o+c,l),t.quadraticCurveTo(o+2,l+2,o,l+c),t.quadraticCurveTo(o-2,l+2,o-c,l),t.quadraticCurveTo(o-2,l-2,o,l-c),t.fill()}let n=new ma(e);return n.colorSpace=vn,n}function aU(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");t&&(t.fillStyle="#1f2126",t.fillRect(0,0,256,256),t.strokeStyle="#0e1013",t.lineCap="round",t.lineWidth=11,t.beginPath(),t.moveTo(104,82),t.lineTo(104,114),t.moveTo(152,82),t.lineTo(152,114),t.stroke(),t.beginPath(),t.arc(128,128,48,.24*Math.PI,.76*Math.PI),t.stroke());let n=new ma(e);return n.colorSpace=vn,n}var rU="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",oU="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";function lU(e){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");if(n){let s=n.createRadialGradient(108,96,16,128,128,128);s.addColorStop(0,"#2b2d34"),s.addColorStop(1,"#1e2025"),n.fillStyle=s,n.fillRect(0,0,256,256),n.strokeStyle="rgba(255, 255, 255, 0.08)",n.lineWidth=4,n.beginPath(),n.arc(128,128,122,0,Math.PI*2),n.stroke(),n.save(),n.translate(128,128);let a=136/24;n.scale(a,a),n.translate(-12,-12),n.fillStyle="#f8f5ee",n.strokeStyle="#f8f5ee",e==="instagram"?(n.lineWidth=2.15,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.roundRect(2.5,2.5,19,19,5.2),n.stroke(),n.beginPath(),n.arc(12,12,4.35,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(17.35,6.65,1.3,0,Math.PI*2),n.fill()):e==="linkedin"?n.fill(new Path2D(rU),"evenodd"):n.fill(new Path2D(oU)),n.restore()}let i=new ma(t);return i.colorSpace=vn,i}function cU(e,t=28,n=14,i=.118){let s=(t+1)*(n+1),a=new Float32Array(s*3),r=new Float32Array(s*3),o=new Float32Array(s*2),l=[];for(let A=0;A<=t;A++)for(let C=0;C<=n;C++){let P=A*(n+1)+C;o[P*2]=A/t,o[P*2+1]=C/n}for(let A=0;A<t;A++)for(let C=0;C<n;C++){let P=A*(n+1)+C,V=(A+1)*(n+1)+C,L=(A+1)*(n+1)+(C+1),z=A*(n+1)+(C+1);l.push(P,V,z,V,L,z)}let c=new ci,u=new li(a,3),p=new li(r,3);c.setAttribute("position",u),c.setAttribute("normal",p),c.setAttribute("uv",new li(o,2)),c.setIndex(l);let h=new ne(c,e);h.frustumCulled=!1;let f=new I,_=new I,S=new I,m=new I,d=new I,g=new I,x=new I,y=new I,T=new I,w=new I,v=new I,E=new Ll(f,_,S,m);return{mesh:h,geo:c,update:(A,C,P)=>{f.copy(A),_.copy(A).addScaledVector(C,1.05),m.copy(P),S.set(P.x-.55,P.y+1.55,P.z+.15),E.getTangent(0,x).normalize(),y.set(1,0,0),Math.abs(x.dot(y))>.92&&y.set(0,0,1),T.crossVectors(x,y).normalize(),y.crossVectors(T,x).normalize();for(let V=0;V<=t;V++){let L=V/t;if(E.getPoint(L,d),V>0){E.getTangent(L,g).normalize(),w.crossVectors(x,g);let z=w.length();if(z>1e-5){w.divideScalar(z);let W=Math.atan2(z,x.dot(g));y.applyAxisAngle(w,W).normalize(),T.crossVectors(g,y).normalize()}x.copy(g)}for(let z=0;z<=n;z++){let W=z/n*Math.PI*2,G=Math.cos(W),it=Math.sin(W);v.set(0,0,0).addScaledVector(y,G).addScaledVector(T,it);let X=(V*(n+1)+z)*3;a[X]=d.x+v.x*i,a[X+1]=d.y+v.y*i,a[X+2]=d.z+v.z*i,r[X]=v.x,r[X+1]=v.y,r[X+2]=v.z}}u.needsUpdate=!0,p.needsUpdate=!0}}}function sT({screenPhase:e,cablePhase:t,reducedMotion:n,inViewport:i,onHardwareAction:s,onFloatSample:a}){let r=(0,Wi.useRef)(null),[o,l]=(0,Wi.useState)(!1),c=(0,Wi.useRef)({screenPhase:e,cablePhase:t,reducedMotion:n,inViewport:i,onHardwareAction:s,onFloatSample:a});c.current={screenPhase:e,cablePhase:t,reducedMotion:n,inViewport:i,onHardwareAction:s,onFloatSample:a};let u=(0,Wi.useRef)(performance.now()),p=(0,Wi.useRef)(e);p.current!==e&&(p.current=e,u.current=performance.now());let h=(0,Wi.useRef)(performance.now()),f=(0,Wi.useRef)(-1),_=(0,Wi.useRef)(t);return _.current!==t&&(_.current=t,h.current=performance.now(),t==="seated"&&(f.current=performance.now())),(0,Wi.useEffect)(()=>{let S=r.current;if(!S)return;let m;try{m=new Bp({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{l(!0);return}let d=Math.min(window.devicePixelRatio||1,2);m.setPixelRatio(d),m.setClearColor(0,0),m.outputColorSpace=vn,m.toneMapping=Iu,m.toneMappingExposure=1.08,m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.display="block",m.domElement.style.cursor="grab",S.appendChild(m.domElement);let g=new Rl;g.background=null;let x=nU(m);g.environment=x;let y=new Zn(32,1,.1,40);y.position.set(0,-.62,15.74);let T=new Nu(16774636,7020040,.85);g.add(T);let w=new $r(16775149,2.25);w.position.set(-4.2,5.4,6.2),g.add(w);let v=new $r(16777215,1.55);v.position.set(6.5,1.5,3.2),g.add(v);let E=new $r(16757898,.72);E.position.set(1.5,-5,5),g.add(E);let O=[x],A=bt=>(O.push(bt),bt),C=new Jn;g.add(C);let P=2.94,V=3.16,L=.28,z=A(eU()),W=A(new os({color:16184818,roughness:.34,metalness:.03,clearcoat:.24,clearcoatRoughness:.3,bumpMap:z,bumpScale:.011,envMapIntensity:.95})),G=A(new os({color:15263458,roughness:.46,metalness:.04,clearcoat:.16,clearcoatRoughness:.4,bumpMap:z,bumpScale:.012,envMapIntensity:.85})),it=A(new Qn(Xi(P,V,L),{depth:.44,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:8,curveSegments:16}));it.center();let X=new ne(it,W);C.add(X);let tt=A(new Qn(Xi(P+.244,V+.244,L+.12),{depth:.016,bevelEnabled:!1,curveSegments:16}));tt.center();let $=A(new rs({color:1447965,roughness:.65,metalness:.08})),wt=A(new rs({color:3817030,roughness:.68,metalness:.12})),Ot=new ne(tt,wt);Ot.position.z=-.1,C.add(Ot);let Y=.34,vt=A(new rs({color:6185576,roughness:.32,metalness:.85})),Tt=A(new os({color:2237739,roughness:.48,metalness:.05,clearcoat:.08})),It=A(new Bs(.068,.068,.025,24)),yt=A(new Vi(.082,.018,.014)),Pt=[[-1.28,1.38],[1.28,1.38],[-1.28,-1.38],[1.28,-1.38]];for(let[bt,Xt]of Pt){let Ft=new Jn;Ft.position.set(bt,Xt,Y-.002);let Te=new ne(It,vt);Te.rotation.x=Math.PI/2,Ft.add(Te);let Ne=new ne(yt,$);Ne.position.z=.012;let he=new ne(yt,$);he.position.z=.012,he.rotation.z=Math.PI/2,Ft.add(Ne,he),C.add(Ft)}let Ie=2.66,zt=1.66,jt=A(new Qn(Xi(Ie,zt,.2),{depth:.03,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:4,curveSegments:14}));jt.center();let oe=A(new os({color:1053207,roughness:.16,metalness:.08,clearcoat:.85,clearcoatRoughness:.12})),et=new ne(jt,oe);et.position.set(0,.59,Y+.002),C.add(et);let lt=document.createElement("canvas");lt.width=fn*Zu,lt.height=Ri*Zu;let ct=lt.getContext("2d"),Mt=A(new ma(lt));Mt.colorSpace=vn,Mt.generateMipmaps=!1,Mt.minFilter=Rn,Mt.magFilter=Rn,Mt.anisotropy=Math.min(8,m.capabilities.getMaxAnisotropy());let _t=2.48,qt=1.5,Lt=A(new wu(Xi(_t,qt,.14),16));iU(Lt,_t,qt);let le=A(new os({color:0,emissiveMap:Mt,emissive:new Kt(16777215),emissiveIntensity:1,toneMapped:!1,roughness:.14,metalness:0,clearcoat:.42,clearcoatRoughness:.14})),ee=new ne(Lt,le);ee.position.set(0,.59,Y+.042),ee.userData.kind="screen",C.add(ee);let $t=[ee],U=[{x:-1.04,action:"btn1-instagram",icon:"instagram"},{x:-.64,action:"btn2-linkedin",icon:"linkedin"},{x:-.24,action:"btn3-github",icon:"github"}],We=[],ie=A(new Bs(.135,.148,.12,28)),Re=A(new Nl(.128,32)),gt=Math.min(8,m.capabilities.getMaxAnisotropy());U.forEach(({x:bt,action:Xt,icon:Ft},Te)=>{let Ne=new Jn,he=Y+.036;Ne.position.set(bt,-.58,he);let je=new ne(ie,Tt);je.rotation.x=Math.PI/2,je.userData.kind="button",je.userData.action=Xt,je.userData.idx=Te;let Xs=A(lU(Ft));Xs.anisotropy=gt;let ti=A(new os({map:Xs,roughness:.42,metalness:.06,clearcoat:.16})),gs=new ne(Re,ti);gs.position.z=.0615,gs.userData.kind="button",gs.userData.action=Xt,gs.userData.idx=Te,Ne.add(je,gs),C.add(Ne),$t.push(je,gs),We.push({mesh:Ne,baseZ:he,press:0})});let ke=A(new Qn(Xi(.56,.044,.02),{depth:.02,bevelEnabled:!1,curveSegments:8}));ke.center(),[-.96,-1.06,-1.16].forEach(bt=>{let Xt=new ne(ke,$);Xt.position.set(-.92,bt,Y-.002),C.add(Xt)});let Bt=A(sU()),Gt=A(new Kr({map:Bt,transparent:!0,depthWrite:!1})),R=new ne(A(new _a(.68,.34)),Gt);R.position.set(-.18,-1.06,Y+.004),C.add(R);let M=A(aU()),F=A(new os({map:M,roughness:.42,metalness:.06,clearcoat:.14})),nt=new Jn,Q=Y+.045;nt.position.set(.78,-.82,Q);let ot=new ne(A(new Bs(.39,.415,.16,40)),Tt);ot.rotation.x=Math.PI/2,ot.userData.kind="dial";let ft=new ne(A(new Nl(.375,40)),F);ft.position.z=.082,ft.userData.kind="dial",nt.add(ot,ft),C.add(nt),$t.push(ot,ft);let Z=P*.5+.12,J=A(new Vi(.03,.052,.36));[.82,.94,1.06,1.18].forEach(bt=>{let Xt=new ne(J,$);Xt.position.set(Z-.005,bt,-.02),Xt.rotation.x=.25,C.add(Xt)});let at=new Jn;at.position.set(Z+.04,.14,-.02);let N=new ne(A(new Bs(.28,.28,.18,32)),Tt);N.rotation.z=Math.PI/2,N.userData.kind="jog",at.add(N),$t.push(N);let K=A(new Vi(.165,.032,.032));for(let bt=0;bt<24;bt++){let Xt=bt/24*Math.PI*2,Ft=new ne(K,$);Ft.position.set(0,Math.cos(Xt)*.275,Math.sin(Xt)*.275),Ft.rotation.x=Xt,Ft.userData.kind="jog",at.add(Ft),$t.push(Ft)}C.add(at);let q=A(new Qn(Xi(.16,.24,.075),{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:3}));q.center();let ut=[],rt=["side1-plug","side2-replay"];[-.48,-.86].forEach((bt,Xt)=>{let Ft=new ne(q,Tt);Ft.rotation.y=Math.PI/2;let Te=Z+.012;Ft.position.set(Te,bt,-.02),Ft.userData.kind="side-btn",Ft.userData.idx=Xt,Ft.userData.action=rt[Xt],C.add(Ft),$t.push(Ft),ut.push({mesh:Ft,baseX:Te,press:0})});let ht=-(V*.5+.12),Dt=new Jn;Dt.position.set(0,ht+.002,.02),Dt.rotation.x=Math.PI/2;let Qt=A(new rs({color:12239048,roughness:.24,metalness:.92})),st=A(new rs({color:14923863,roughness:.3,metalness:.9})),Ut=new ne(A(new Qn(Xi(.64,.22,.1),{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:3})),Qt);Ut.geometry.center(),Dt.add(Ut);let Zt=new ne(A(new Qn(Xi(.55,.15,.072),{depth:.04,bevelEnabled:!1})),$);Zt.geometry.center(),Zt.position.z=.004,Dt.add(Zt);let St=A(new rs({color:3882822,roughness:.5,metalness:.3})),xe=new ne(A(new Vi(.42,.032,.032)),St);xe.position.z=.01,Dt.add(xe),C.add(Dt);let _e=new Jn,Yi=ht-.13;_e.position.set(0,Yi,.02),C.add(_e);let kl=A(new Qn(Xi(.49,.132,.062),{depth:.34,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:2}));kl.center();let dr=new ne(kl,Qt);dr.rotation.x=Math.PI/2,dr.position.y=.25,_e.add(dr);let Qu=A(new Qn(Xi(.42,.088,.04),{depth:.04,bevelEnabled:!1}));Qu.center();let ro=new ne(Qu,$);ro.rotation.x=Math.PI/2,ro.position.y=.415,_e.add(ro);let ju=A(new Vi(.038,.04,.018));[-.12,-.04,.04,.12].forEach(bt=>{let Xt=new ne(ju,st);Xt.position.set(bt,.415,0),_e.add(Xt)});let fs=A(new Qn(Xi(.56,.19,.085),{depth:.06,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2}));fs.center();let pr=new ne(fs,$);pr.rotation.x=Math.PI/2,pr.position.y=.08,_e.add(pr);let Xl=A(new Qn(Xi(.76,.34,.14),{depth:.56,bevelEnabled:!0,bevelThickness:.045,bevelSize:.045,bevelSegments:5}));Xl.center();let Vs=new ne(Xl,W);Vs.rotation.x=Math.PI/2,Vs.position.y=-.23,Vs.userData.kind="plug",_e.add(Vs);let mr=new ne(A(new _a(.56,.28)),Gt);mr.position.set(.02,-.23,.22),_e.add(mr);let Wl=[.21,.185,.165,.145,.128];Wl.forEach((bt,Xt)=>{let Ft=A(new Bs(bt,bt*.96,.042,24)),Te=new ne(Ft,W);if(Te.position.y=-.57-Xt*.068,_e.add(Te),Xt<Wl.length-1){let Ne=A(new Bs(bt*.72,bt*.72,.032,20)),he=new ne(Ne,$);he.position.y=-.604-Xt*.068,_e.add(he)}});let oo=new Cn;oo.position.set(0,-.845,0),_e.add(oo),Vs.userData.action="side1-plug",$t.push(Vs);let ds=cU(G,28,14,.122);A(ds.geo),g.add(ds.mesh);let $u=.15,gr=0,ql=-.25,th=-5.25,eh=()=>{let bt=S.clientWidth||600,Xt=S.clientHeight||520;m.setSize(bt,Xt,!1),y.aspect=bt/Xt;let Ft=bt/Xt,Te=Math.max(1,1.7/Ft),Ne=13.12*Math.min(Te,2);y.position.z=Ne;let he=Math.tan(Op.degToRad(32)/2)*Ne,je=he*Ft;$u=-y.position.y-.4*he+.7,bt>=1024?gr=.08*je:bt>=768?gr=.05*je:gr=0,th=y.position.y-Math.tan(Op.degToRad(32)/2)*(Ne-ql),y.updateProjectionMatrix()};eh();let nh=new ResizeObserver(eh);nh.observe(S);let ks=new Uu,b=new mt,D={kind:"none"},k={x:0,y:0},B={x:0,y:0},H=!1,pt=-1e4,At=0,dt=0,xt=0,Ct=0,kt=-.32,se=-.22,Rt=0,ae=0,qe=0,Ee=1,Ce=-.26,Sn=-.052,Nt=.125,dn=new I,ve=new I,ps=new I,pn=new Gi,Sa=(bt,Xt)=>{let Ft=m.domElement.getBoundingClientRect();b.x=(bt-Ft.left)/Ft.width*2-1,b.y=-((Xt-Ft.top)/Ft.height)*2+1},Zi=bt=>{let Xt=bt.clone().project(y),Ft=m.domElement.getBoundingClientRect();return{x:Ft.left+(Xt.x+1)*.5*Ft.width,y:Ft.top+(-Xt.y+1)*.5*Ft.height}},ms=bt=>{H=!1,k={x:bt.clientX,y:bt.clientY},B={x:bt.clientX,y:bt.clientY},Sa(bt.clientX,bt.clientY),ks.setFromCamera(b,y);let Xt=ks.intersectObjects($t,!1);if(Xt.length>0){let Ft=Xt[0].object.userData.kind;if(Ft==="dial"){let Te=new I;nt.getWorldPosition(Te);let Ne=Zi(Te);D={kind:"dial",lastAngle:Math.atan2(bt.clientY-Ne.y,bt.clientX-Ne.x),accum:0},m.domElement.setPointerCapture(bt.pointerId),m.domElement.style.cursor="grabbing";return}if(Ft==="jog"){D={kind:"jog",lastY:bt.clientY,accum:0},m.domElement.setPointerCapture(bt.pointerId),m.domElement.style.cursor="ns-resize";return}}D={kind:"orbit"},m.domElement.setPointerCapture(bt.pointerId),m.domElement.style.cursor="grabbing"},pe=bt=>{let Xt=m.domElement.getBoundingClientRect(),Ft=(bt.clientX-Xt.left)/Math.max(1,Xt.width)*2-1,Te=(bt.clientY-Xt.top)/Math.max(1,Xt.height)*2-1;if(At=Ft*.14,dt=Te*.11,D.kind!=="none"&&Math.hypot(bt.clientX-k.x,bt.clientY-k.y)>5&&(H=!0),D.kind==="dial"){let he=new I;nt.getWorldPosition(he);let je=Zi(he),Xs=Math.atan2(bt.clientY-je.y,bt.clientX-je.x),ti=Xs-D.lastAngle;for(;ti>Math.PI;)ti-=Math.PI*2;for(;ti<-Math.PI;)ti+=Math.PI*2;D.lastAngle=Xs,Rt-=ti,D.accum+=Math.abs(ti),Ee=Math.max(.55,Math.min(1,Ee-ti*.15)),D.accum>.35&&(D.accum=0,c.current.onHardwareAction("dial-spin"));return}if(D.kind==="jog"){let he=bt.clientY-D.lastY;D.lastY=bt.clientY,qe+=he*.028,D.accum+=Math.abs(he),D.accum>36&&(D.accum=0,c.current.onHardwareAction("jog-spin"));return}if(D.kind==="orbit"){let he=bt.clientX-B.x,je=bt.clientY-B.y;B={x:bt.clientX,y:bt.clientY},xt=Math.max(-1.25,Math.min(1.25,xt+he*.0085)),Ct=Math.max(-.95,Math.min(.95,Ct+je*.0085));return}Sa(bt.clientX,bt.clientY),ks.setFromCamera(b,y);let Ne=ks.intersectObjects($t,!1);if(Ne.length>0){let he=Ne[0].object.userData.kind;if(he==="screen"){let je=Ne[0].uv,Xs=c.current.screenPhase==="contact"&&!!je&&je.y>=.14&&je.y<=.65;m.domElement.style.cursor=Xs?"pointer":"grab"}else m.domElement.style.cursor=he==="jog"?"ns-resize":"pointer"}else m.domElement.style.cursor="grab"},on=bt=>{if(m.domElement.hasPointerCapture(bt.pointerId)&&m.domElement.releasePointerCapture(bt.pointerId),D.kind==="orbit"&&(pt=performance.now()),D={kind:"none"},m.domElement.style.cursor="grab",!H){Sa(bt.clientX,bt.clientY),ks.setFromCamera(b,y);let Xt=ks.intersectObjects($t,!1);if(Xt.length>0){let Ft=Xt[0].object,Te=Ft.userData.kind,Ne=Ft.userData.action;if(Te==="button"&&Ne){let he=Ft.userData.idx??0;We[he].press=1,c.current.onHardwareAction(Ne)}else if(Te==="side-btn"&&Ne){let he=Ft.userData.idx??0;ut[he].press=1,c.current.onHardwareAction(Ne)}else if(Te==="dial")ae=1,Rt+=Math.PI*.4,c.current.onHardwareAction("dial-click");else if(Te==="jog")qe+=Math.PI*.5,c.current.onHardwareAction("jog-spin");else if(Te==="plug"&&Ne)c.current.onHardwareAction(Ne);else if(Te==="screen"&&c.current.screenPhase==="contact"){let he=Xt[0].uv;he&&he.y>=.4&&he.y<=.66?c.current.onHardwareAction("screen-email"):he&&he.y>=.13&&he.y<.4&&c.current.onHardwareAction("screen-call")}}}},$n=()=>{At=0,dt=0},ye=m.domElement;ye.addEventListener("pointerdown",ms),ye.addEventListener("pointermove",pe),ye.addEventListener("pointerup",on),ye.addEventListener("pointerleave",$n);let Qe=null,Ji=performance.now(),Yl=0,bv=bt=>{let{screenPhase:Xt,cablePhase:Ft,reducedMotion:Te,inViewport:Ne,onFloatSample:he}=c.current;if(Ne){let je=(bt-Ji)/1e3,Xs=Math.max(0,(bt-u.current)/1e3),ti=Math.max(0,(bt-h.current)/1e3);ct&&bt-Yl>14&&(Yl=bt,$E(ct,{phase:Xt,timeSec:je,phaseAgeSec:Xs,cableConnected:Ft==="seated",brightness:Ee}),Mt.needsUpdate=!0),D.kind!=="orbit"&&bt-pt>1800&&(xt*=.94,Ct*=.94);let gs=Te?0:Math.sin(je*1.45)*.085,Ev=Te?0:Math.sin(je*1.05)*.018,uT=Te?0:Math.cos(je*1.15)*.018,Tv=f.current;if(!Te&&Tv>0){let Ye=(bt-Tv)/1e3;Ye<1.1&&(gs+=Math.exp(-Ye*6.5)*Math.cos(Ye*16)*.075,Ev+=Math.exp(-Ye*6.5)*Math.sin(Ye*14)*.016)}let hT=Ce+At+xt,fT=Sn+dt+Ct+uT;kt+=(hT-kt)*.14,se+=(fT-se)*.14,C.position.set(gr,gs+$u,0),C.rotation.set(se,kt,Nt+Ev);let _r=0,Zl=0,Av=0,Jl=!0;if(Ft==="hidden")_r=-2.9,Zl=.65,Jl=!1;else if(Ft==="approaching"){let Ye=tU(gv(ti/.72));Zl=.65*(1-Ye),_r=-2.4+1.88*Ye,Av=.18*(1-Ye)}else if(Ft==="paused")_r=-.52+Math.sin(ti*5)*.012;else if(Ft==="inserting")_r=-.52*(1-iT(gv(ti/.28)));else if(Ft==="detaching"){let Ye=iT(gv(ti/.42));_r=-2.8*Ye,Zl=.55*Ye,Ye>=.98&&(Jl=!1)}else _r=0,Zl=0;_e.visible=Jl,ds.mesh.visible=Jl,_e.position.set(Zl,Yi+_r,.02),_e.rotation.set(Av,0,0);for(let Ye of We)Ye.press*=.84,Ye.mesh.position.z=Ye.baseZ-Ye.press*.045;for(let Ye of ut)Ye.press*=.84,Ye.mesh.position.x=Ye.baseX-Ye.press*.04;ae*=.84,nt.position.z=Q-ae*.048,nt.rotation.z+=(Rt-nt.rotation.z)*.25,at.rotation.x+=(qe-at.rotation.x)*.25,C.updateMatrixWorld(!0),Jl&&(oo.getWorldPosition(dn),_e.getWorldQuaternion(pn),ve.set(0,-1,0).applyQuaternion(pn).normalize(),ps.set(dn.x,th-.15,ql),ds.update(dn,ve,ps)),he&&he((gs+.085)/.17),m.render(g,y)}Qe=requestAnimationFrame(bv)};return Qe=requestAnimationFrame(bv),()=>{Qe!==null&&cancelAnimationFrame(Qe),nh.disconnect(),ye.removeEventListener("pointerdown",ms),ye.removeEventListener("pointermove",pe),ye.removeEventListener("pointerup",on),ye.removeEventListener("pointerleave",$n),O.forEach(bt=>bt.dispose()),m.dispose(),ye.parentElement===S&&S.removeChild(ye)}},[]),o?(0,Gp.jsx)("div",{className:"pager-webgl-fallback",children:(0,Gp.jsx)("p",{className:"font-zeyada",children:"3D WebGL unavailable \u2014 reach me directly below"})}):(0,Gp.jsx)("div",{ref:r,className:"pager-3d-viewport","aria-label":"Interactive 3D off-white handheld pager model with USB-C cable \u2014 drag pager or knobs to rotate and click buttons"})}var Ku=vr(Ju()),uU=`
#retro-pocket-gadget-mount {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  overflow: hidden;
  pointer-events: none;
  z-index: 10;
  display: block;
}
#retro-pocket-gadget-mount .retro-pocket-gadget-stage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  pointer-events: none;
}
#retro-pocket-gadget-mount .retro-pocket-gadget-stage canvas,
#retro-pocket-gadget-mount .retro-pocket-gadget-stage .pager-3d-viewport {
  pointer-events: auto;
}
/* Constrain the 3D viewport to the footer mount so the renderer size (and
   thus the camera frustum / cable-bottom anchor) exactly match the footer
   bounds \u2014 "camera bottom == footer bottom". */
#retro-pocket-gadget-mount .retro-pocket-gadget-stage .pager-3d-viewport {
  position: absolute;
  inset: 0;
}
@media (max-width: 1023px) {
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    width: 100%;
    height: 100%;
  }
}
@media (max-width: 639px) {
  #retro-pocket-gadget-mount {
    padding: 0;
  }
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    width: 100%;
    height: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    height: 100%;
  }
}

/* Compact the footer: collapse the empty vertical void between the nav (top)
   and the "Anjan\xA9" wordmark / copyright (bottom). min-height is a floor, so
   this only removes unused whitespace \u2014 it never crops footer content. */
footer#contact .wrap {
  min-height: clamp(22rem, 36vw, 30rem) !important;
}
@media (max-width: 1023px) {
  footer#contact .wrap {
    min-height: 30rem !important;
  }
}
@media (max-width: 767px) {
  footer#contact .wrap {
    min-height: 26rem !important;
  }
}
`,Mv=class extends rn.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}},_v=["contact","logo"],hU={"btn1-instagram":hi.socials.instagram,"btn2-linkedin":hi.socials.linkedin,"btn3-github":hi.socials.github};function fU(){let e=(0,rn.useRef)(null),t=(0,rn.useRef)([]),n=(0,rn.useRef)(!1),i=(0,rn.useRef)(!1),[s,a]=(0,rn.useState)("blank"),[r,o]=(0,rn.useState)("seated"),[l,c]=(0,rn.useState)(!1),[u,p]=(0,rn.useState)(!1);(0,rn.useEffect)(()=>{let g=window.matchMedia("(prefers-reduced-motion: reduce)"),x=()=>{i.current=g.matches,c(g.matches)};return x(),g.addEventListener("change",x),()=>g.removeEventListener("change",x)},[]);let h=(0,rn.useCallback)(()=>{for(let g of t.current)window.clearTimeout(g);t.current=[]},[]),f=(0,rn.useCallback)((g,x)=>{let y=window.setTimeout(g,x);return t.current.push(y),y},[]),_=(0,rn.useCallback)(()=>{if(h(),i.current){o("seated"),a("contact");return}o("approaching"),a("blank"),f(()=>{o("paused")},720),f(()=>{o("inserting")},1040),f(()=>{o("seated")},1340),f(()=>{a("particles")},1420),f(()=>{a("scanline")},1980),f(()=>{a("orb")},2560),f(()=>{a("logo")},3160),f(()=>{a("contact")},4020)},[h,f]),S=(0,rn.useCallback)(()=>{r==="seated"||r==="inserting"||r==="approaching"||r==="paused"?(h(),o("detaching"),f(()=>{o("hidden"),a("blank")},440)):_()},[r,h,_,f]),m=`mailto:${hi.email}?subject=${encodeURIComponent(hi.emailSubject)}&body=${encodeURIComponent(hi.emailBody)}`,d=(0,rn.useCallback)(g=>{let x=hU[g];if(x){window.open(x,"_blank","noopener,noreferrer");return}if(g==="side1-plug"){S();return}if(g==="dial-click"||g==="side2-replay"){_();return}if(g==="screen-email"){window.location.href=m;return}if(g==="screen-call"){hi.phone&&(window.location.href=`tel:${hi.phone}`);return}r==="seated"&&g==="jog-spin"&&(h(),a(y=>{let T=_v.indexOf(y);return _v[(T+1)%_v.length]}))},[r,h,S,m,_]);return(0,rn.useEffect)(()=>{let g=e.current;if(!g)return;let x=new IntersectionObserver(y=>{for(let T of y)p(T.isIntersecting),T.isIntersecting&&!n.current&&(n.current=!0,_())},{threshold:[0,.2]});return x.observe(g),()=>{x.disconnect(),h()}},[h,_]),(0,Ku.jsx)("div",{ref:e,className:"retro-pocket-gadget-stage","aria-label":"Interactive 3D retro pocket gadget",children:(0,Ku.jsx)(sT,{screenPhase:s,cablePhase:r,reducedMotion:l,inViewport:u,onHardwareAction:d})})}var qi=null,vv=null,yv=!1;function cT(){let e=window.location.pathname;return e==="/"||e==="/index.html"}function dU(){if(!document.head||document.querySelector('style[data-gadget-css="1"]'))return;let e=document.createElement("style");e.setAttribute("data-gadget-css","1"),e.textContent=uU,document.head.appendChild(e)}function xv(){if(qi){try{qi.root.unmount()}catch{}qi.container.isConnected&&qi.container.remove(),qi=null}}function pU(){if(!cT()){xv();return}let e=document.querySelector("footer#contact");if(!e){xv();return}if(qi&&qi.footer===e&&qi.container.isConnected&&qi.container.nextElementSibling===null&&qi.container.parentElement===e)return;xv(),dU();let t=document.getElementById("retro-pocket-gadget-mount");t&&t.remove();let n=document.createElement("div");n.id="retro-pocket-gadget-mount",e.appendChild(n);try{let i=(0,lT.createRoot)(n);qi={footer:e,container:n,root:i},i.render((0,Ku.jsx)(Mv,{children:(0,Ku.jsx)(fU,{})}))}catch{n.remove(),qi=null}}function Sv(){if(yv)return;yv=!0;let e=()=>{yv=!1,pU()};typeof window.requestIdleCallback=="function"?window.requestIdleCallback(e,{timeout:350}):globalThis.setTimeout(e,120)}var Vl=null,aT=!1;function rT(){let e=document.getElementById("statement");return!!(e&&e.hasAttribute("data-portal"))}function mU(){Vl&&(Vl.disconnect(),Vl=null)}function oT(){let e=()=>{aT||(aT=!0,mU(),Sv(),!vv&&document.body&&(vv=new MutationObserver(()=>{Sv()}),vv.observe(document.body,{childList:!0,subtree:!0})),window.addEventListener("popstate",Sv,{passive:!0}))};if(cT()){if(rT()){window.requestAnimationFrame(e);return}if(window.MutationObserver&&!Vl){let t=document.getElementById("statement");Vl=new MutationObserver(()=>{rT()&&window.requestAnimationFrame(e)}),Vl.observe(t||document.documentElement,{attributes:!0,attributeFilter:["data-portal"],subtree:!t})}}}document.readyState==="complete"?oT():window.addEventListener("load",oT,{once:!0});})();
/*! Bundled license information:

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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

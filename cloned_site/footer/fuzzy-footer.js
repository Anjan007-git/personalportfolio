"use strict";(()=>{var AT=Object.create;var Xv=Object.defineProperty;var wT=Object.getOwnPropertyDescriptor;var RT=Object.getOwnPropertyNames;var CT=Object.getPrototypeOf,NT=Object.prototype.hasOwnProperty;var ns=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var DT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of RT(t))!NT.call(e,s)&&s!==n&&Xv(e,s,{get:()=>t[s],enumerable:!(i=wT(t,s))||i.enumerable});return e};var Su=(e,t,n)=>(n=e!=null?AT(CT(e)):{},DT(t||!e||!e.__esModule?Xv(n,"default",{value:e,enumerable:!0}):n,e));var t_=ns(ze=>{"use strict";function gp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Mu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function is(e){return e.length===0?null:e[0]}function Tu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Mu(o,n))l<s&&0>Mu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Mu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Mu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Wv=performance,ze.unstable_now=function(){return Wv.now()}):(dp=Date,qv=dp.now(),ze.unstable_now=function(){return dp.now()-qv});var Wv,dp,qv,Ns=[],oa=[],LT=1,xi=null,An=3,vp=!1,Sl=!1,Ml=!1,_p=!1,Jv=typeof setTimeout=="function"?setTimeout:null,Kv=typeof clearTimeout=="function"?clearTimeout:null,Yv=typeof setImmediate<"u"?setImmediate:null;function bu(e){for(var t=is(oa);t!==null;){if(t.callback===null)Tu(oa);else if(t.startTime<=e)Tu(oa),t.sortIndex=t.expirationTime,gp(Ns,t);else break;t=is(oa)}}function yp(e){if(Ml=!1,bu(e),!Sl)if(is(Ns)!==null)Sl=!0,Wr||(Wr=!0,Xr());else{var t=is(oa);t!==null&&xp(yp,t.startTime-e)}}var Wr=!1,bl=-1,Qv=5,jv=-1;function $v(){return _p?!0:!(ze.unstable_now()-jv<Qv)}function pp(){if(_p=!1,Wr){var e=ze.unstable_now();jv=e;var t=!0;try{t:{Sl=!1,Ml&&(Ml=!1,Kv(bl),bl=-1),vp=!0;var n=An;try{e:{for(bu(e),xi=is(Ns);xi!==null&&!(xi.expirationTime>e&&$v());){var i=xi.callback;if(typeof i=="function"){xi.callback=null,An=xi.priorityLevel;var s=i(xi.expirationTime<=e);if(e=ze.unstable_now(),typeof s=="function"){xi.callback=s,bu(e),t=!0;break e}xi===is(Ns)&&Tu(Ns),bu(e)}else Tu(Ns);xi=is(Ns)}if(xi!==null)t=!0;else{var a=is(oa);a!==null&&xp(yp,a.startTime-e),t=!1}}break t}finally{xi=null,An=n,vp=!1}t=void 0}}finally{t?Xr():Wr=!1}}}var Xr;typeof Yv=="function"?Xr=function(){Yv(pp)}:typeof MessageChannel<"u"?(mp=new MessageChannel,Zv=mp.port2,mp.port1.onmessage=pp,Xr=function(){Zv.postMessage(null)}):Xr=function(){Jv(pp,0)};var mp,Zv;function xp(e,t){bl=Jv(function(){e(ze.unstable_now())},t)}ze.unstable_IdlePriority=5;ze.unstable_ImmediatePriority=1;ze.unstable_LowPriority=4;ze.unstable_NormalPriority=3;ze.unstable_Profiling=null;ze.unstable_UserBlockingPriority=2;ze.unstable_cancelCallback=function(e){e.callback=null};ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qv=0<e?Math.floor(1e3/e):5};ze.unstable_getCurrentPriorityLevel=function(){return An};ze.unstable_next=function(e){switch(An){case 1:case 2:case 3:var t=3;break;default:t=An}var n=An;An=t;try{return e()}finally{An=n}};ze.unstable_requestPaint=function(){_p=!0};ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=An;An=e;try{return t()}finally{An=n}};ze.unstable_scheduleCallback=function(e,t,n){var i=ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:LT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,gp(oa,e),is(Ns)===null&&e===is(oa)&&(Ml?(Kv(bl),bl=-1):Ml=!0,xp(yp,n-i))):(e.sortIndex=s,gp(Ns,e),Sl||vp||(Sl=!0,Wr||(Wr=!0,Xr()))),e};ze.unstable_shouldYield=$v;ze.unstable_wrapCallback=function(e){var t=An;return function(){var n=An;An=t;try{return e.apply(this,arguments)}finally{An=n}}}});var n_=ns((PL,e_)=>{"use strict";e_.exports=t_()});var m_=ns(qt=>{"use strict";var bp=Symbol.for("react.transitional.element"),UT=Symbol.for("react.portal"),OT=Symbol.for("react.fragment"),IT=Symbol.for("react.strict_mode"),PT=Symbol.for("react.profiler"),BT=Symbol.for("react.consumer"),zT=Symbol.for("react.context"),FT=Symbol.for("react.forward_ref"),HT=Symbol.for("react.suspense"),GT=Symbol.for("react.memo"),o_=Symbol.for("react.lazy"),VT=Symbol.for("react.activity"),kT=Symbol.for("react.view_transition"),i_=Symbol.iterator;function XT(e){return e===null||typeof e!="object"?null:(e=i_&&e[i_]||e["@@iterator"],typeof e=="function"?e:null)}var l_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},c_=Object.assign,u_={};function Yr(e,t,n){this.props=e,this.context=t,this.refs=u_,this.updater=n||l_}Yr.prototype.isReactComponent={};Yr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Yr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function f_(){}f_.prototype=Yr.prototype;function Tp(e,t,n){this.props=e,this.context=t,this.refs=u_,this.updater=n||l_}var Ep=Tp.prototype=new f_;Ep.constructor=Tp;c_(Ep,Yr.prototype);Ep.isPureReactComponent=!0;var s_=Array.isArray;function Mp(){}var De={H:null,A:null,T:null,S:null},h_=Object.prototype.hasOwnProperty;function Ap(e,t,n){var i=n.ref;return{$$typeof:bp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function WT(e,t){return Ap(e.type,t,e.props)}function wp(e){return typeof e=="object"&&e!==null&&e.$$typeof===bp}function qT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var a_=/\/+/g;function Sp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?qT(""+e.key):t.toString(36)}function YT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Mp,Mp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function qr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case bp:case UT:r=!0;break;case o_:return r=e._init,qr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Sp(e,0):i,s_(s)?(n="",r!=null&&(n=r.replace(a_,"$&/")+"/"),qr(s,t,n,"",function(c){return c})):s!=null&&(wp(s)&&(s=WT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(a_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(s_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Sp(i,l),r+=qr(i,t,n,a,s);else if(l=XT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Sp(i,l++),r+=qr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return qr(YT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Eu(e,t,n){if(e==null)return e;var i=[],s=0;return qr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function ZT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var r_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function d_(e){var t=De.T,n={};n.types=t!==null?t.types:null,De.T=n;try{var i=e(),s=De.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Mp,r_)}catch(a){r_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),De.T=t}}function p_(e){var t=De.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else d_(p_.bind(null,e))}var JT={map:Eu,forEach:function(e,t,n){Eu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Eu(e,function(){t++}),t},toArray:function(e){return Eu(e,function(t){return t})||[]},only:function(e){if(!wp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};qt.Activity=VT;qt.Children=JT;qt.Component=Yr;qt.Fragment=OT;qt.Profiler=PT;qt.PureComponent=Tp;qt.StrictMode=IT;qt.Suspense=HT;qt.ViewTransition=kT;qt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=De;qt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return De.H.useMemoCache(e)}};qt.addTransitionType=p_;qt.cache=function(e){return function(){return e.apply(null,arguments)}};qt.cacheSignal=function(){return null};qt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=c_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!h_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return Ap(e.type,s,i)};qt.createContext=function(e){return e={$$typeof:zT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:BT,_context:e},e};qt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)h_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Ap(e,a,s)};qt.createRef=function(){return{current:null}};qt.forwardRef=function(e){return{$$typeof:FT,render:e}};qt.isValidElement=wp;qt.lazy=function(e){return{$$typeof:o_,_payload:{_status:-1,_result:e},_init:ZT}};qt.memo=function(e,t){return{$$typeof:GT,type:e,compare:t===void 0?null:t}};qt.startTransition=d_;qt.unstable_useCacheRefresh=function(){return De.H.useCacheRefresh()};qt.use=function(e){return De.H.use(e)};qt.useActionState=function(e,t,n){return De.H.useActionState(e,t,n)};qt.useCallback=function(e,t){return De.H.useCallback(e,t)};qt.useContext=function(e){return De.H.useContext(e)};qt.useDebugValue=function(){};qt.useDeferredValue=function(e,t){return De.H.useDeferredValue(e,t)};qt.useEffect=function(e,t){return De.H.useEffect(e,t)};qt.useEffectEvent=function(e){return De.H.useEffectEvent(e)};qt.useId=function(){return De.H.useId()};qt.useImperativeHandle=function(e,t,n){return De.H.useImperativeHandle(e,t,n)};qt.useInsertionEffect=function(e,t){return De.H.useInsertionEffect(e,t)};qt.useLayoutEffect=function(e,t){return De.H.useLayoutEffect(e,t)};qt.useMemo=function(e,t){return De.H.useMemo(e,t)};qt.useOptimistic=function(e,t){return De.H.useOptimistic(e,t)};qt.useReducer=function(e,t,n){return De.H.useReducer(e,t,n)};qt.useRef=function(e){return De.H.useRef(e)};qt.useState=function(e){return De.H.useState(e)};qt.useSyncExternalStore=function(e,t,n){return De.H.useSyncExternalStore(e,t,n)};qt.useTransition=function(){return De.H.useTransition()};qt.version="19.3.1"});var Au=ns((zL,g_)=>{"use strict";g_.exports=m_()});var y_=ns(wn=>{"use strict";var KT=Au();function __(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function la(){}var In={d:{f:la,r:function(){throw Error(__(522))},D:la,C:la,L:la,m:la,X:la,S:la,M:la},p:0,findDOMNode:null},QT=Symbol.for("react.portal"),jT=Symbol.for("react.recoverable"),v_=Symbol.for("react.optimistic_key");function $T(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:QT,key:i==null?null:i===v_?v_:""+i,children:e,containerInfo:t,implementation:n}}var Tl=KT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function wu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=In;wn.browser=function(e){return{$$typeof:jT,_reason:e}};wn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(__(299));return $T(e,t,null,n)};wn.flushSync=function(e){var t=Tl.T,n=In.p;try{if(Tl.T=null,In.p=2,e)return e()}finally{Tl.T=t,In.p=n,In.d.f()}};wn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,In.d.C(e,t))};wn.prefetchDNS=function(e){typeof e=="string"&&In.d.D(e)};wn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=wu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?In.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&In.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};wn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=wu(t.as,t.crossOrigin);In.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&In.d.M(e)};wn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=wu(n,t.crossOrigin);In.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};wn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=wu(t.as,t.crossOrigin);In.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else In.d.m(e)};wn.requestFormReset=function(e){In.d.r(e)};wn.unstable_batchedUpdates=function(e,t){return e(t)};wn.useFormState=function(e,t,n){return Tl.H.useFormState(e,t,n)};wn.useFormStatus=function(){return Tl.H.useHostTransitionStatus()};wn.version="19.3.1"});var M_=ns((HL,S_)=>{"use strict";function x_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x_)}catch(e){console.error(e)}}x_(),S_.exports=y_()});var lb=ns(ch=>{"use strict";var nn=n_(),ox=Au(),tE=M_();function et(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function cx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ux(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function b_(e){if(fc(e)!==e)throw Error(et(188))}function eE(e){var t=e.alternate;if(!t){if(t=fc(e),t===null)throw Error(et(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return b_(s),e;if(a===i)return b_(s),t;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?e:t}function fx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=fx(e),t!==null)return t;e=e.sibling}return null}function Jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Mr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T_(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function hx(e){var t=[null,null],n=Mr(e);return n===null||dx(t,e,n.child,{foundSelf:!1}),t}function dx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&dx(e,t,n.child,i))return!0;n=n.sibling}return!1}function en(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(et(559))}}var to=null,am=null;function nE(e,t,n){return e===n?!0:e===t?(to=e,!0):!1}function iE(e,t,n){return e===n?(am=e,!1):e===t?(am!==null&&(to=e),!0):!1}function E_(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function rm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ce=Object.assign,sE=Symbol.for("react.element"),Ru=Symbol.for("react.transitional.element"),Dl=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),px=Symbol.for("react.strict_mode"),om=Symbol.for("react.profiler"),mx=Symbol.for("react.consumer"),cs=Symbol.for("react.context"),gg=Symbol.for("react.forward_ref"),lm=Symbol.for("react.suspense"),cm=Symbol.for("react.suspense_list"),vg=Symbol.for("react.memo"),ha=Symbol.for("react.lazy"),um=Symbol.for("react.activity"),aE=Symbol.for("react.legacy_hidden"),rE=Symbol.for("react.memo_cache_sentinel"),fm=Symbol.for("react.view_transition"),oE=Symbol.for("react.recoverable"),A_=Symbol.iterator;function El(e){return e===null||typeof e!="object"?null:(e=A_&&e[A_]||e["@@iterator"],typeof e=="function"?e:null)}var lE=Symbol.for("react.client.reference");function hm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===lE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case eo:return"Fragment";case om:return"Profiler";case px:return"StrictMode";case lm:return"Suspense";case cm:return"SuspenseList";case um:return"Activity";case fm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Dl:return"Portal";case cs:return e.displayName||"Context";case mx:return(e._context.displayName||"Context")+".Consumer";case gg:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case vg:return t=e.displayName||null,t!==null?t:hm(e.type)||"Memo";case ha:t=e._payload,e=e._init;try{return hm(e(t))}catch{}}return null}var Ll=Array.isArray,Vt=ox.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=tE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cr={pending:!1,data:null,method:null,action:null},dm=[],no=-1;function gs(e){return{current:e}}function xn(e){0>no||(e.current=dm[no],dm[no]=null,no--)}function Oe(e,t){no++,dm[no]=e.current,e.current=t}var ds=gs(null),Jl=gs(null),Sa=gs(null),mf=gs(null);function gf(e,t){switch(Oe(Sa,t),Oe(Jl,e),Oe(ds,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Hy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Hy(t),e=BM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}xn(ds),Oe(ds,e)}function bo(){xn(ds),xn(Jl),xn(Sa)}function pm(e){var t=e.memoizedState;t!==null&&(Uo._currentValue=t.memoizedState,Oe(mf,e)),t=ds.current;var n=BM(t,e.type);t!==n&&(Oe(Jl,e),Oe(ds,n))}function vf(e){Jl.current===e&&(xn(ds),xn(Jl)),mf.current===e&&(xn(mf),Uo._currentValue=cr)}var Rp,w_;function ua(e){if(Rp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Rp=t&&t[1]||"",w_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Rp+e+w_}var Cp=!1;function Np(e,t){if(!e||Cp)return"";Cp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var f=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){f=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{Cp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ua(n):""}function cE(e,t){switch(e.tag){case 26:case 27:case 5:return ua(e.type);case 16:return ua("Lazy");case 13:return e.child!==t&&t!==null?ua("Suspense Fallback"):ua("Suspense");case 19:return ua("SuspenseList");case 0:case 15:return Np(e.type,!1);case 11:return Np(e.type.render,!1);case 1:return Np(e.type,!0);case 31:return ua("Activity");case 30:return ua("ViewTransition");default:return""}}function R_(e){try{var t="",n=null;do t+=cE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var mm=Object.prototype.hasOwnProperty,_g=nn.unstable_scheduleCallback,Dp=nn.unstable_cancelCallback,uE=nn.unstable_shouldYield,fE=nn.unstable_requestPaint,si=nn.unstable_now,hE=nn.unstable_getCurrentPriorityLevel,gx=nn.unstable_ImmediatePriority,vx=nn.unstable_UserBlockingPriority,_f=nn.unstable_NormalPriority,dE=nn.unstable_LowPriority,_x=nn.unstable_IdlePriority,pE=nn.log,mE=nn.unstable_setDisableYieldValue,hc=null,ai=null;function ma(e){if(typeof pE=="function"&&mE(e),ai&&typeof ai.setStrictMode=="function")try{ai.setStrictMode(hc,e)}catch{}}var ri=Math.clz32?Math.clz32:_E,gE=Math.log,vE=Math.LN2;function _E(e){return e>>>=0,e===0?32:31-(gE(e)/vE|0)|0}var Cu=256,Nu=262144,Du=4194304;function sr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Xf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=sr(i):(r&=o,r!==0?s=sr(r):n||(n=o&~e,n!==0&&(s=sr(n))))):(o=i&~a,o!==0?s=sr(o):r!==0?s=sr(r):n||(n=i&~e,n!==0&&(s=sr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function dc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ri(n),s=1<<i;t|=e[i],n&=~s}return t}function yE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xx(){var e=Du;return Du<<=1,(Du&62914560)===0&&(Du=4194304),e}function Lp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-ri(n),p=1<<u;o[u]=0,l[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var d=f[u];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&Sx(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Sx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ri(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Mx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ri(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function bx(e,t){var n=t&-t;return n=(n&42)!==0?1:yg(n),(n&(e.suspendedLanes|t))!==0?0:n}function yg(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function xg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Tx(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:ab(e.type))}function C_(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var ks=Math.random().toString(36).slice(2),_n="__reactFiber$"+ks,Kn="__reactProps$"+ks,Po="__reactContainer$"+ks,N_="__reactEvents$"+ks,SE="__reactListeners$"+ks,ME="__reactHandles$"+ks,D_="__reactResources$"+ks,mc="__reactMarker$"+ks,yf="__reactLoad$"+ks;function Wf(e){delete e[_n],delete e[Kn],delete e[SE],delete e[ME]}function or(e){var t;if(t=e[_n])return t;for(var n=e.parentNode;n;){if(t=n[Po]||n[_n]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Zy(e);e!==null;){if(n=e[_n])return n;e=Zy(e)}return t}e=n,n=e.parentNode}return null}function Bo(e){if(e=e[_n]||e[Po]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ul(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(et(33))}function ho(e){var t=e[D_];return t||(t=e[D_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[mc]=!0}function Ex(e){e[yf]=void 0}var Ax=new Set,wx={};function br(e,t){To(e,t),To(e+"Capture",t)}function To(e,t){for(wx[e]=t,e=0;e<t.length;e++)Ax.add(t[e])}var bE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),L_={},U_={};function TE(e){return mm.call(U_,e)?!0:mm.call(L_,e)?!1:bE.test(e)?U_[e]=!0:(L_[e]=!0,!1)}var pe=!1;function O_(){var e=pe;return pe=!1,e}function Ju(e,t,n){if(TE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Lu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ds(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function EE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gm(e){if(!e._valueTracker){var t=Rx(e)?"checked":"value";e._valueTracker=EE(e,t,""+e[t])}}function Cx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Rx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var AE=/[\n"\\]/g;function Ei(e){return e.replace(AE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Up(e,ti(e.value)):Up(e,ti(t)):n!=null?Up(e,ti(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function Nx(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){gm(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),gm(e)}function Up(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function po(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Dx(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function Lx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(et(92));if(Ll(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),gm(e)}function Eo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var wE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function I_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||wE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ux(e,t,n){if(t!=null&&typeof t!="object")throw Error(et(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",pe=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(I_(e,s,i),pe=!0)}else for(var a in t)t.hasOwnProperty(a)&&I_(e,a,t[a])}function Sg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var RE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),CE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ku(e){return CE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function us(){}var _m=null;function Mg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var io=null,mo=null;function P_(e){var t=Bo(e);if(t&&(e=t.stateNode)){var n=e[Kn]||null;t:switch(e=t.stateNode,t.type){case"input":if(vm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ei(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Kn]||null;if(!s)throw Error(et(90));vm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Cx(i)}break t;case"textarea":Dx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&po(e,!!n.multiple,t,!1)}}}var Op=!1;function Ox(e,t,n){if(Op)return e(t,n);Op=!0;try{var i=e(t);return i}finally{if(Op=!1,(io!==null||mo!==null)&&(ah(),io&&(t=io,e=mo,mo=io=null,P_(t),e)))for(t=0;t<e.length;t++)P_(e[t])}}function Kl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Kn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(et(231,t,typeof n));return n}var Bs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ym=!1;if(Bs)try{Zr={},Object.defineProperty(Zr,"passive",{get:function(){ym=!0}}),window.addEventListener("test",Zr,Zr),window.removeEventListener("test",Zr,Zr)}catch{ym=!1}var Zr,ga=null,bg=null,Qu=null;function Ix(){if(Qu)return Qu;var e,t=bg,n=t.length,i,s="value"in ga?ga.value:ga.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Qu=s.slice(e,1<i?1-i:void 0)}function ju(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Uu(){return!0}function B_(){return!1}function Fn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Uu:B_,this.isPropagationStopped=B_,this}return Ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),t}var Pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qf=Fn(Pa),gc=Ce({},Pa,{view:0,detail:0}),NE=Fn(gc),Ip,Pp,Al,Yf=Ce({},gc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Tg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Al&&(Al&&e.type==="mousemove"?(Ip=e.screenX-Al.screenX,Pp=e.screenY-Al.screenY):Pp=Ip=0,Al=e),Ip)},movementY:function(e){return"movementY"in e?e.movementY:Pp}}),z_=Fn(Yf),DE=Ce({},Yf,{dataTransfer:0}),LE=Fn(DE),UE=Ce({},gc,{relatedTarget:0}),Bp=Fn(UE),OE=Ce({},Pa,{animationName:0,elapsedTime:0,pseudoElement:0}),IE=Fn(OE),PE=Ce({},Pa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),BE=Fn(PE),zE=Ce({},Pa,{data:0}),F_=Fn(zE),FE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},GE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=GE[e])?!!t[e]:!1}function Tg(){return VE}var kE=Ce({},gc,{key:function(e){if(e.key){var t=FE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ju(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?HE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Tg,charCode:function(e){return e.type==="keypress"?ju(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ju(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),XE=Fn(kE),WE=Ce({},Yf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),H_=Fn(WE),qE=Ce({},Pa,{submitter:0}),YE=Fn(qE),ZE=Ce({},gc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Tg}),JE=Fn(ZE),KE=Ce({},Pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),QE=Fn(KE),jE=Ce({},Yf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$E=Fn(jE),tA=Ce({},Pa,{newState:0,oldState:0,source:0}),eA=Fn(tA),nA=[9,13,27,32],Eg=Bs&&"CompositionEvent"in window,Pl=null;Bs&&"documentMode"in document&&(Pl=document.documentMode);var iA=Bs&&"TextEvent"in window&&!Pl,Px=Bs&&(!Eg||Pl&&8<Pl&&11>=Pl),G_=" ",V_=!1;function Bx(e,t){switch(e){case"keyup":return nA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var so=!1;function sA(e,t){switch(e){case"compositionend":return zx(t);case"keypress":return t.which!==32?null:(V_=!0,G_);case"textInput":return e=t.data,e===G_&&V_?null:e;default:return null}}function aA(e,t){if(so)return e==="compositionend"||!Eg&&Bx(e,t)?(e=Ix(),Qu=bg=ga=null,so=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Px&&t.locale!=="ko"?null:t.data;default:return null}}var rA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function k_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rA[e.type]:t==="textarea"}function Fx(e,t,n,i){io?mo?mo.push(i):mo=[i]:io=i,t=Gf(t,"onChange"),0<t.length&&(n=new qf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Bl=null,Ql=null;function oA(e){OM(e,0)}function Zf(e){var t=Ul(e);if(Cx(t))return e}function X_(e,t){if(e==="change")return t}var Hx=!1;Bs&&(Bs?(Iu="oninput"in document,Iu||(zp=document.createElement("div"),zp.setAttribute("oninput","return;"),Iu=typeof zp.oninput=="function"),Ou=Iu):Ou=!1,Hx=Ou&&(!document.documentMode||9<document.documentMode));var Ou,Iu,zp;function W_(){Bl&&(Bl.detachEvent("onpropertychange",Gx),Ql=Bl=null)}function Gx(e){if(e.propertyName==="value"&&Zf(Ql)){var t=[];Fx(t,Ql,e,Mg(e)),Ox(oA,t)}}function lA(e,t,n){e==="focusin"?(W_(),Bl=t,Ql=n,Bl.attachEvent("onpropertychange",Gx)):e==="focusout"&&W_()}function cA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zf(Ql)}function uA(e,t){if(e==="click")return Zf(t)}function fA(e,t){if(e==="input"||e==="change")return Zf(t)}function hA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var li=typeof Object.is=="function"?Object.is:hA;function jl(e,t){if(li(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!mm.call(t,s)||!li(e[s],t[s]))return!1}return!0}function xm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function q_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Y_(e,t){var n=q_(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=q_(n)}}function Vx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function kx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=xm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=xm(e.document)}return t}function Ag(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var dA=Bs&&"documentMode"in document&&11>=document.documentMode,ao=null,Sm=null,zl=null,Mm=!1;function Z_(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Mm||ao==null||ao!==xm(i)||(i=ao,"selectionStart"in i&&Ag(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),zl&&jl(zl,i)||(zl=i,i=Gf(Sm,"onSelect"),0<i.length&&(t=new qf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=ao)))}function nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ro={animationend:nr("Animation","AnimationEnd"),animationiteration:nr("Animation","AnimationIteration"),animationstart:nr("Animation","AnimationStart"),transitionrun:nr("Transition","TransitionRun"),transitionstart:nr("Transition","TransitionStart"),transitioncancel:nr("Transition","TransitionCancel"),transitionend:nr("Transition","TransitionEnd")},Fp={},Xx={};Bs&&(Xx=document.createElement("div").style,"AnimationEvent"in window||(delete ro.animationend.animation,delete ro.animationiteration.animation,delete ro.animationstart.animation),"TransitionEvent"in window||delete ro.transitionend.transition);function Tr(e){if(Fp[e])return Fp[e];if(!ro[e])return e;var t=ro[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xx)return Fp[e]=t[n];return e}var Wx=Tr("animationend"),qx=Tr("animationiteration"),Yx=Tr("animationstart"),pA=Tr("transitionrun"),mA=Tr("transitionstart"),gA=Tr("transitioncancel"),Zx=Tr("transitionend"),Jx=new Map,bm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bm.push("scrollEnd");function ki(e,t){Jx.set(e,t),br(t,[e])}var vA=0;function zs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Vi.identifierPrefix;var n=vA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function J_(e){if(e==null||typeof e=="string")return e;var t=null,n=Mo;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Xs(e,t){return e=J_(e),t=J_(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var xf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mi=[],oo=0,wg=0;function Jf(){for(var e=oo,t=wg=oo=0;t<e;){var n=Mi[t];Mi[t++]=null;var i=Mi[t];Mi[t++]=null;var s=Mi[t];Mi[t++]=null;var a=Mi[t];if(Mi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Kx(n,s,a)}}function Kf(e,t,n,i){Mi[oo++]=e,Mi[oo++]=t,Mi[oo++]=n,Mi[oo++]=i,wg|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Rg(e,t,n,i){return Kf(e,t,n,i),Sf(e)}function Er(e,t){return Kf(e,null,null,t),Sf(e)}function Kx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ri(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Sf(e){if(50<Zl)throw Zl=0,cf=null,Error(et(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var lo={};function _A(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(e,t,n,i){return new _A(e,t,n,i)}function Cg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Is(e,t){var n=e.alternate;return n===null?(n=Yn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Qx(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function $u(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")Cg(i)&&(r=1);else if(typeof i=="string")r=Xw(e,n,ds.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case um:return e=Yn(31,n,t,s),e.elementType=um,e.lanes=a,e;case eo:return ur(n.children,s,a,t);case px:r=8,s|=24;break;case om:return e=Yn(12,n,t,s|2),e.elementType=om,e.lanes=a,e;case lm:return e=Yn(13,n,t,s),e.elementType=lm,e.lanes=a,e;case cm:return e=Yn(19,n,t,s),e.elementType=cm,e.lanes=a,e;case aE:case fm:return e=s|32,e=Yn(30,n,t,e),e.elementType=fm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case cs:r=10;break t;case mx:r=9;break t;case gg:r=11;break t;case vg:r=14;break t;case ha:r=16,i=null;break t}r=29,n=Error(et(130,e===null?"null":typeof e,"")),i=null}return t=Yn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function ur(e,t,n,i){return e=Yn(7,e,i,t),e.lanes=n,e}function Hp(e,t,n){return e=Yn(6,e,null,t),e.lanes=n,e}function jx(e){var t=Yn(18,null,null,0);return t.stateNode=e,t}function Gp(e,t,n){return t=Yn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var K_=new WeakMap;function Ai(e,t){if(typeof e=="object"&&e!==null){var n=K_.get(e);return n!==void 0?n:(t={value:e,source:t,stack:R_(t)},K_.set(e,t),t)}return{value:e,source:t,stack:R_(t)}}var co=[],uo=0,Mf=null,$l=0,bi=[],Ti=0,Da=null,fs=1,hs="";function Us(e,t){co[uo++]=$l,co[uo++]=Mf,Mf=e,$l=t}function $x(e,t,n){bi[Ti++]=fs,bi[Ti++]=hs,bi[Ti++]=Da,Da=e;var i=fs;e=hs;var s=32-ri(i)-1;i&=~(1<<s),n+=1;var a=32-ri(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,fs=1<<32-ri(t)+s|n<<s|i,hs=a+e}else fs=1<<a|n<<s|i,hs=e}function Qf(e){e.return!==null&&(Us(e,1),$x(e,1,0))}function Ng(e){for(;e===Mf;)Mf=co[--uo],co[uo]=null,$l=co[--uo],co[uo]=null;for(;e===Da;)Da=bi[--Ti],bi[Ti]=null,hs=bi[--Ti],bi[Ti]=null,fs=bi[--Ti],bi[Ti]=null}function tS(e,t){bi[Ti++]=fs,bi[Ti++]=hs,bi[Ti++]=Da,fs=t.id,hs=t.overflow,Da=e}var hn=null,Ue=null,ee=!1,Ma=null,wi=!1,Tm=Error(et(519));function La(e){var t=Error(et(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tc(Ai(t,e)),Tm}function Q_(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[_n]=e,t[Kn]=i,n){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(n=0;n<sc.length;n++)ae(sc[n],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),Nx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),Lx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||PM(t.textContent,n)?(i.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),i.onScroll!=null&&ae("scroll",t),i.onScrollEnd!=null&&ae("scrollend",t),i.onClick!=null&&(t.onclick=us),t=!0):t=!1,t||La(e,!0)}function bf(e){for(hn=e.return;hn;)switch(hn.tag){case 5:case 31:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:hn=hn.return}}function Jr(e){if(e!==hn)return!1;if(!ee)return bf(e),ee=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||lg(e.type,e.memoizedProps)),n=!n),n&&Ue&&La(e),bf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Ue=Yy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Ue=Yy(e)}else t===27?(t=Ue,Ba(e.type)?(e=hg,hg=null,Ue=e):Ue=t):Ue=hn?Ri(e.stateNode.nextSibling):null;return!0}function pr(){Ue=hn=null,ee=!1}function Vp(){var e=Ma;return e!==null&&(Wn===null?Wn=e:Wn.push.apply(Wn,e),Ma=null),e}function tc(e){Ma===null?Ma=[e]:Ma.push(e)}var Em=gs(null),Ar=null,Os=null;function va(e,t,n){Oe(Em,t._currentValue),t._currentValue=n}function Ps(e){e._currentValue=Em.current,xn(Em)}function tf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Am(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),tf(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),tf(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),tf(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function mr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;li(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===mf.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Uo):e=[Uo])}s=s.return}return e!==null&&Am(t,e,n,i),t.flags|=262144,e!==null}function Tf(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function gr(e){Ar=e,Os=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return eS(Ar,e)}function Pu(e,t){return Ar===null&&gr(e),eS(e,t)}function eS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Os===null){if(e===null)throw Error(et(308));Os=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Os=Os.next=t;return n}var yA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},xA=nn.unstable_scheduleCallback,SA=nn.unstable_NormalPriority,Qe={$$typeof:cs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Dg(){return{controller:new yA,data:new Map,refCount:0}}function vc(e){e.refCount--,e.refCount===0&&xA(SA,function(){e.controller.abort()})}function j_(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Ol=null;function MA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Fl=null,wm=0,vr=0,go=null;function bA(e,t){if(Fl===null){var n=Fl=[];wm=0,vr=a0(),go={status:"pending",value:void 0,then:function(i){n.push(i)}}}return wm++,t.then($_,$_),t}function $_(){if(--wm===0&&(Ol=null,Fl!==null)){go!==null&&(go.status="fulfilled");var e=Fl;Fl=null,vr=0,go=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function TA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ty=Vt.S;Vt.S=function(e,t){if(yM=si(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&bA(e,t),Ol!==null)for(var n=No;n!==null;)j_(n,Ol),n=n.next;if(n=e.types,n!==null){for(var i=No;i!==null;)j_(i,n),i=i.next;if(vr!==0){i=Ol,i===null&&(i=Ol=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}ty!==null&&ty(e,t)};var fr=gs(null);function Lg(){var e=fr.current;return e!==null?e:Re.pooledCache}function ef(e,t){t===null?Oe(fr,fr.current):Oe(fr,t.pool)}function nS(){var e=Lg();return e===null?null:{parent:Qe._currentValue,pool:e}}var zo=Error(et(460)),Ug=Error(et(474)),jf=Error(et(542)),Ef={then:function(){}};function ey(e){return e=e.status,e==="fulfilled"||e==="rejected"}function iS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(us,us),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iy(e),e===void 0&&!("reason"in t)?Error(et(600)):e;default:if(typeof t.status=="string")t.then(us,us);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error(et(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iy(e),e}throw hr=t,zo}}function ar(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(hr=n,zo):n}}var hr=null;function ny(){if(hr===null)throw Error(et(459));var e=hr;return hr=null,e}function iy(e){if(e===zo||e===jf)throw Error(et(483))}var vo=null,ec=0;function Bu(e){var t=ec;return ec+=1,vo===null&&(vo=[]),iS(vo,e,t)}function ca(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zu(e,t){throw t.$$typeof===sE?Error(et(525)):(e=Object.prototype.toString.call(t),Error(et(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function sS(e){function t(h,m){if(e){var y=h.deletions;y===null?(h.deletions=[m],h.flags|=16):y.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=Is(h,m),h.index=0,h.sibling=null,h}function a(h,m,y){return h.index=y,e?(y=h.alternate,y!==null?(y=y.index,y<m?(h.flags|=2,m):y):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,y,x){return m===null||m.tag!==6?(m=Hp(y,h.mode,x),m.return=h,m):(m=s(m,y),m.return=h,m)}function l(h,m,y,x){var E=y.type;return E===eo?(h=u(h,m,y.props.children,x,y.key),ca(h,y),h):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ha&&ar(E)===m.type)?(m=s(m,y.props),ca(m,y),m.return=h,m):(m=$u(y.type,y.key,y.props,null,h.mode,x),ca(m,y),m.return=h,m)}function c(h,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Gp(y,h.mode,x),m.return=h,m):(m=s(m,y.children||[]),m.return=h,m)}function u(h,m,y,x,E){return m===null||m.tag!==7?(m=ur(y,h.mode,x,E),m.return=h,m):(m=s(m,y),m.return=h,m)}function p(h,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Hp(""+m,h.mode,y),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ru:return y=$u(m.type,m.key,m.props,null,h.mode,y),ca(y,m),y.return=h,y;case Dl:return m=Gp(m,h.mode,y),m.return=h,m;case ha:return m=ar(m),p(h,m,y)}if(Ll(m)||El(m))return m=ur(m,h.mode,y,null),m.return=h,m;if(typeof m.then=="function")return p(h,Bu(m),y);if(m.$$typeof===cs)return p(h,Pu(h,m),y);zu(h,m)}return null}function f(h,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return E!==null?null:o(h,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ru:return y.key===E?l(h,m,y,x):null;case Dl:return y.key===E?c(h,m,y,x):null;case ha:return y=ar(y),f(h,m,y,x)}if(Ll(y)||El(y))return E!==null?null:u(h,m,y,x,null);if(typeof y.then=="function")return f(h,m,Bu(y),x);if(y.$$typeof===cs)return f(h,m,Pu(h,y),x);zu(h,y)}return null}function d(h,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(y)||null,o(m,h,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ru:return h=h.get(x.key===null?y:x.key)||null,l(m,h,x,E);case Dl:return h=h.get(x.key===null?y:x.key)||null,c(m,h,x,E);case ha:return x=ar(x),d(h,m,y,x,E)}if(Ll(x)||El(x))return h=h.get(y)||null,u(m,h,x,E,null);if(typeof x.then=="function")return d(h,m,y,Bu(x),E);if(x.$$typeof===cs)return d(h,m,y,Pu(m,x),E);zu(m,x)}return null}function v(h,m,y,x){for(var E=null,w=null,_=m,T=m=0,I=null;_!==null&&T<y.length;T++){_.index>T?(I=_,_=null):I=_.sibling;var C=f(h,_,y[T],x);if(C===null){_===null&&(_=I);break}e&&_&&C.alternate===null&&t(h,_),m=a(C,m,T),w===null?E=C:w.sibling=C,w=C,_=I}if(T===y.length)return n(h,_),ee&&Us(h,T),E;if(_===null){for(;T<y.length;T++)_=p(h,y[T],x),_!==null&&(m=a(_,m,T),w===null?E=_:w.sibling=_,w=_);return ee&&Us(h,T),E}for(_=i(_);T<y.length;T++)I=d(_,h,T,y[T],x),I!==null&&(e&&(C=I.alternate,C!==null&&_.delete(C.key===null?T:C.key)),m=a(I,m,T),w===null?E=I:w.sibling=I,w=I);return e&&_.forEach(function(N){return t(h,N)}),ee&&Us(h,T),E}function S(h,m,y,x){if(y==null)throw Error(et(151));for(var E=null,w=null,_=m,T=m=0,I=null,C=y.next();_!==null&&!C.done;T++,C=y.next()){_.index>T?(I=_,_=null):I=_.sibling;var N=f(h,_,C.value,x);if(N===null){_===null&&(_=I);break}e&&_&&N.alternate===null&&t(h,_),m=a(N,m,T),w===null?E=N:w.sibling=N,w=N,_=I}if(C.done)return n(h,_),ee&&Us(h,T),E;if(_===null){for(;!C.done;T++,C=y.next())C=p(h,C.value,x),C!==null&&(m=a(C,m,T),w===null?E=C:w.sibling=C,w=C);return ee&&Us(h,T),E}for(_=i(_);!C.done;T++,C=y.next())C=d(_,h,T,C.value,x),C!==null&&(e&&(I=C.alternate,I!==null&&_.delete(I.key===null?T:I.key)),m=a(C,m,T),w===null?E=C:w.sibling=C,w=C);return e&&_.forEach(function(F){return t(h,F)}),ee&&Us(h,T),E}function g(h,m,y,x){if(typeof y=="object"&&y!==null&&y.type===eo&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ru:t:{for(var E=y.key;m!==null;){if(m.key===E){if(E=y.type,E===eo){if(m.tag===7){n(h,m.sibling),x=s(m,y.props.children),ca(x,y),x.return=h,h=x;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ha&&ar(E)===m.type){n(h,m.sibling),x=s(m,y.props),ca(x,y),x.return=h,h=x;break t}n(h,m);break}else t(h,m);m=m.sibling}y.type===eo?(x=ur(y.props.children,h.mode,x,y.key),ca(x,y),x.return=h,h=x):(x=$u(y.type,y.key,y.props,null,h.mode,x),ca(x,y),x.return=h,h=x)}return r(h);case Dl:t:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(h,m.sibling),x=s(m,y.children||[]),x.return=h,h=x;break t}else{n(h,m);break}else t(h,m);m=m.sibling}x=Gp(y,h.mode,x),x.return=h,h=x}return r(h);case ha:return y=ar(y),g(h,m,y,x)}if(Ll(y))return v(h,m,y,x);if(El(y)){if(E=El(y),typeof E!="function")throw Error(et(150));return y=E.call(y),S(h,m,y,x)}if(typeof y.then=="function")return g(h,m,Bu(y),x);if(y.$$typeof===cs)return g(h,m,Pu(h,y),x);zu(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(n(h,m.sibling),x=s(m,y),x.return=h,h=x):(n(h,m),x=Hp(y,h.mode,x),x.return=h,h=x),r(h)):n(h,m)}return function(h,m,y,x){try{ec=0;var E=g(h,m,y,x);return vo=null,E}catch(_){if(_===zo||_===jf)throw _;var w=Yn(29,_,null,h.mode);return w.lanes=x,w.return=h,w}}}var _r=sS(!0),aS=sS(!1),da=!1;function Og(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ta(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ge&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Sf(e),Kx(e,null,n),t}return Kf(e,i,t,n),Sf(e)}function Hl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Mx(e,n)}}function kp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Cm=!1;function Gl(){if(Cm){var e=go;if(e!==null)throw e}}function Vl(e,t,n,i){Cm=!1;var s=e.updateQueue;da=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,u=c=l=null,o=a;do{var f=o.lane&-536870913,d=f!==o.lane;if(d?(ue&f)===f:(i&f)===f){f!==0&&f===vr&&(Cm=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,S=o;f=t;var g=n;switch(S.tag){case 1:if(v=S.payload,typeof v=="function"){p=v.call(g,p,f);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,f=typeof v=="function"?v.call(g,p,f):v,f==null)break t;p=Ce({},p,f);break t;case 2:da=!0}}f=o.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[f]:d.push(f))}else d={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=d,l=p):u=u.next=d,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);u===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Ia|=r,e.lanes=r,e.memoizedState=p}}function rS(e,t){if(typeof e!="function")throw Error(et(191,e));e.call(t)}function oS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)rS(n[e],t)}var Ua=gs(null),Af=gs(0);function sy(e,t){e=Vs,Oe(Af,e),Oe(Ua,t),Vs=e|t.baseLanes}function Nm(){Oe(Af,Vs),Oe(Ua,Ua.current)}function Ig(){Vs=Af.current,xn(Ua),xn(Af)}var bn=gs(null),Rn=null;function Ea(e){var t=e.alternate;Oe(Sn,Sn.current&1),Oe(bn,e),Rn===null&&(t===null||Ua.current!==null||t.memoizedState!==null)&&(Rn=e)}function Dm(e){Oe(Sn,Sn.current),Oe(bn,e),Rn===null&&(Rn=e)}function lS(e){e.tag===22?(Oe(Sn,Sn.current),Oe(bn,e),Rn===null&&(Rn=e)):Aa()}function Aa(){Oe(Sn,Sn.current),Oe(bn,bn.current)}function ei(e){xn(bn),Rn===e&&(Rn=null),xn(Sn)}var Sn=gs(0);function nc(e,t){Oe(bn,bn.current),Oe(Sn,t)}function Pg(e){xn(Sn),xn(bn),Rn===e&&(Rn=null)}function wf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||fg(n)||c0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Fs=0,$t=null,Te=null,Ke=null,Rf=!1,_o=!1,yr=!1,Cf=0,ic=0,yo=null,EA=0;function qe(){throw Error(et(321))}function Bg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!li(e[n],t[n]))return!1;return!0}function zg(e,t,n,i,s,a){return Fs=a,$t=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Vt.H=e===null||e.memoizedState===null?FS:HS,yr=!1,a=n(i,s),yr=!1,_o&&(a=uS(t,n,i,s)),cS(e),a}function cS(e){Vt.H=Nf;var t=Te!==null&&Te.next!==null;if(Fs=0,Ke=Te=$t=null,Rf=!1,ic=0,yo=null,t)throw Error(et(300));e===null||je||(e=e.dependencies,e!==null&&Tf(e)&&(je=!0))}function uS(e,t,n,i){$t=e;var s=0;do{if(_o&&(yo=null),ic=0,_o=!1,25<=s)throw Error(et(301));if(s+=1,Ke=Te=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Vt.H=UA,a=t(n,i)}while(_o);return a}function AA(){var e=Vt.H,t=e.useState()[0];return t=typeof t.then=="function"?_c(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&($t.flags|=1024),t}function Fg(){var e=Cf!==0;return Cf=0,e}function Hg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Gg(e){if(Rf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Rf=!1}Fs=0,Ke=Te=$t=null,_o=!1,ic=Cf=0,yo=null}function zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?$t.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Ze(){if(Te===null){var e=$t.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ke===null?$t.memoizedState:Ke.next;if(t!==null)Ke=t,Te=e;else{if(e===null)throw $t.alternate===null?Error(et(467)):Error(et(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ke===null?$t.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function $f(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function _c(e){var t=ic;return ic+=1,yo===null&&(yo=[]),e=iS(yo,e,t),t=$t,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,Vt.H=t===null||t.memoizedState===null?FS:HS),e}function th(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return _c(e);if(e.$$typeof===oE)return;if(e.$$typeof===cs)return yn(e)}throw Error(et(438,String(e)))}function Vg(e){var t=null,n=$t.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=$f(),$t.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=rE;return t.index++,n}function Hs(e,t){return typeof t=="function"?t(e):t}function nf(e){var t=Ze();return kg(t,Te,e)}function kg(e,t,n){var i=e.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ue&p)===p:(Fs&p)===p){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===vr&&(u=!0);else if((Fs&f)===f){c=c.next,f===vr&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,$t.lanes|=f,Ia|=f;p=c.action,yr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else f={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,$t.lanes|=p,Ia|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!li(a,e.memoizedState)&&(je=!0,u&&(n=go,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Xp(e){var t=Ze(),n=t.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);li(a,t.memoizedState)||(je=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function fS(e,t,n){var i=$t,s=Ze(),a=ee;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=t();var r=!li((Te||s).memoizedState,n);if(r&&(s.memoizedState=n,je=!0),s=s.queue,Xg(pS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Ke!==null&&(Ke.memoizedState.tag&1)!==0,Ao(e?9:8,{destroy:void 0},dS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Re===null)throw Error(et(349));a||(Fs&127)!==0||hS(i,t,n)}return n}function hS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$t.updateQueue,t===null?(t=$f(),$t.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dS(e,t,n,i){t.value=n,t.getSnapshot=i,mS(t)&&gS(e)}function pS(e,t,n){return n(function(){mS(t)&&gS(e)})}function mS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!li(e,n)}catch{return!0}}function gS(e){var t=Er(e,2);t!==null&&Zn(t,e,2)}function Lm(e){var t=zn();if(typeof e=="function"){var n=e;if(e=n(),yr){ma(!0);try{n()}finally{ma(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hs,lastRenderedState:e},t}function vS(e,t,n,i){return e.baseState=n,kg(e,Te,typeof i=="function"?i:Hs)}function wA(e,t,n,i,s){if(nh(e))throw Error(et(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Vt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,_S(t,a)):(a.next=n.next,t.pending=n.next=a)}}function _S(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Vt.T,r={};r.types=a!==null?a.types:null,Vt.T=r;try{var o=n(s,i),l=Vt.S;l!==null&&l(r,o),ay(e,t,o)}catch(c){Um(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Vt.T=a}}else try{a=n(s,i),ay(e,t,a)}catch(c){Um(e,t,c)}}function ay(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ry(e,t,i)},function(i){return Um(e,t,i)}):ry(e,t,n)}function ry(e,t,n){t.status="fulfilled",t.value=n,yS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,_S(e,n)))}function Um(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,yS(t),t=t.next;while(t!==i)}e.action=null}function yS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xS(e,t){return t}function oy(e,t){if(ee){var n=Re.formState;if(n!==null){t:{var i=$t;if(ee){if(Ue){e:{for(var s=Ue,a=wi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ri(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ue=Ri(s.nextSibling),i=s.data==="F!";break t}}La(i)}i=!1}i&&(t=n[0])}}return n=zn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xS,lastRenderedState:t},n.queue=i,n=PS.bind(null,$t,i),i.dispatch=n,i=Lm(!1),a=Zg.bind(null,$t,!1,i.queue),i=zn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=wA.bind(null,$t,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function ly(e){var t=Ze();return SS(t,Te,e)}function SS(e,t,n){if(t=kg(e,t,xS)[0],e=nf(Hs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=_c(t)}catch(r){throw r===zo?jf:r}else i=t;t=Ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&($t.flags|=2048,Ao(9,{destroy:void 0},RA.bind(null,s,n),null)),[i,a,e]}function RA(e,t){e.action=t}function cy(e){var t=Ze(),n=Te;if(n!==null)return SS(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ao(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=$t.updateQueue,t===null&&(t=$f(),$t.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function MS(){return Ze().memoizedState}function sf(e,t,n,i){var s=zn();$t.flags|=e,s.memoizedState=Ao(1|t,{destroy:void 0},n,i===void 0?null:i)}function eh(e,t,n,i){var s=Ze();i=i===void 0?null:i;var a=s.memoizedState.inst;Te!==null&&i!==null&&Bg(i,Te.memoizedState.deps)?s.memoizedState=Ao(t,a,n,i):($t.flags|=e,s.memoizedState=Ao(1|t,a,n,i))}function uy(e,t){sf(8390656,8,e,t)}function Xg(e,t){eh(2048,8,e,t)}function CA(e){$t.flags|=4;var t=$t.updateQueue;if(t===null)t=$f(),$t.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function bS(e){var t=Ze().memoizedState;return CA({ref:t,nextImpl:e}),function(){if((ge&2)!==0)throw Error(et(440));return t.impl.apply(void 0,arguments)}}function TS(e,t){return eh(4,2,e,t)}function ES(e,t){return eh(4,4,e,t)}function AS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wS(e,t,n){n=n!=null?n.concat([e]):null,eh(4,4,AS.bind(null,t,e),n)}function Wg(){}function RS(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Bg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function CS(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Bg(t,i[1]))return i[0];if(i=e(),yr){ma(!0);try{e()}finally{ma(!1)}}return n.memoizedState=[i,t],i}function qg(e,t,n){return n===void 0||(Fs&1073741824)!==0&&(ue&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=SM(),$t.lanes|=e,Ia|=e,n)}function NS(e,t,n,i){return li(n,t)?n:Ua.current!==null?(e=qg(e,n,i),li(e,t)||(je=!0),e):(Fs&106)===0||(Fs&1073741824)!==0&&(ue&261930)===0?(je=!0,e.memoizedState=n):(e=SM(),$t.lanes|=e,Ia|=e,t)}function DS(e,t,n,i,s){var a=ve.p;ve.p=a!==0&&8>a?a:8;var r=Vt.T,o={};o.types=r!==null?r.types:null,Vt.T=o,Zg(e,!1,t,n);try{var l=s(),c=Vt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=TA(l,i);kl(e,t,u,oi(e))}else kl(e,t,i,oi(e))}catch(p){kl(e,t,{then:function(){},status:"rejected",reason:p},oi())}finally{ve.p=a,r!==null&&o.types!==null&&(r.types=o.types),Vt.T=r}}function NA(){}function Om(e,t,n,i){if(e.tag!==5)throw Error(et(476));var s=LS(e).queue;DS(e,s,t,cr,n===null?NA:function(){return US(e),n(i)})}function LS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:cr,baseState:cr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hs,lastRenderedState:cr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function US(e){var t=LS(e);t.next===null&&(t=e.alternate.memoizedState),kl(e,t.next.queue,{},oi())}function Yg(){return yn(Uo)}function OS(){return Ze().memoizedState}function IS(){return Ze().memoizedState}function DA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=oi();e=ba(n);var i=Ta(t,e,n);i!==null&&(Zn(i,t,n),Hl(i,t,n)),t={cache:Dg()},e.payload=t;return}t=t.return}}function LA(e,t,n){var i=oi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},nh(e)?BS(t,n):(n=Rg(e,t,n,i),n!==null&&(Zn(n,e,i),zS(n,t,i)))}function PS(e,t,n){var i=oi();kl(e,t,n,i)}function kl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(nh(e))BS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,li(o,r))return Kf(e,t,s,0),Re===null&&Jf(),!1}catch{}if(n=Rg(e,t,s,i),n!==null)return Zn(n,e,i),zS(n,t,i),!0}return!1}function Zg(e,t,n,i){if(i={lane:2,revertLane:a0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},nh(e)){if(t)throw Error(et(479))}else t=Rg(e,n,i,2),t!==null&&Zn(t,e,2)}function nh(e){var t=e.alternate;return e===$t||t!==null&&t===$t}function BS(e,t){_o=Rf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Mx(e,n)}}var Nf={readContext:yn,use:th,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe,useEffectEvent:qe},FS={readContext:yn,use:th,useCallback:function(e,t){return zn().memoizedState=[e,t===void 0?null:t],e},useContext:yn,useEffect:uy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,sf(4194308,4,AS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return sf(4194308,4,e,t)},useInsertionEffect:function(e,t){sf(4,2,e,t)},useMemo:function(e,t){var n=zn();t=t===void 0?null:t;var i=e();if(yr){ma(!0);try{e()}finally{ma(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=zn();if(n!==void 0){var s=n(t);if(yr){ma(!0);try{n(t)}finally{ma(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=LA.bind(null,$t,e),[i.memoizedState,e]},useRef:function(e){var t=zn();return e={current:e},t.memoizedState=e},useState:function(e){e=Lm(e);var t=e.queue,n=PS.bind(null,$t,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Wg,useDeferredValue:function(e,t){var n=zn();return qg(n,e,t)},useTransition:function(){var e=Lm(!1);return e=DS.bind(null,$t,e.queue,!0,!1),zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=$t,s=zn();if(ee){if(n===void 0)throw Error(et(407));n=n()}else{if(n=t(),Re===null)throw Error(et(349));(ue&127)!==0||hS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,uy(pS.bind(null,i,a,e),[e]),i.flags|=2048,Ao(9,{destroy:void 0},dS.bind(null,i,a,n,t),null),n},useId:function(){var e=zn(),t=Re.identifierPrefix;if(ee){var n=hs,i=fs;n=(i&~(1<<32-ri(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Cf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=EA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Yg,useFormState:oy,useActionState:oy,useOptimistic:function(e){var t=zn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Zg.bind(null,$t,!0,n),n.dispatch=t,[e,t]},useMemoCache:Vg,useCacheRefresh:function(){return zn().memoizedState=DA.bind(null,$t)},useEffectEvent:function(e){var t=zn(),n={impl:e};return t.memoizedState=n,function(){if((ge&2)!==0)throw Error(et(440));return n.impl.apply(void 0,arguments)}}},HS={readContext:yn,use:th,useCallback:RS,useContext:yn,useEffect:Xg,useImperativeHandle:wS,useInsertionEffect:TS,useLayoutEffect:ES,useMemo:CS,useReducer:nf,useRef:MS,useState:function(){return nf(Hs)},useDebugValue:Wg,useDeferredValue:function(e,t){var n=Ze();return NS(n,Te.memoizedState,e,t)},useTransition:function(){var e=nf(Hs)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:_c(e),t]},useSyncExternalStore:fS,useId:OS,useHostTransitionStatus:Yg,useFormState:ly,useActionState:ly,useOptimistic:function(e,t){var n=Ze();return vS(n,Te,e,t)},useMemoCache:Vg,useCacheRefresh:IS,useEffectEvent:bS},UA={readContext:yn,use:th,useCallback:RS,useContext:yn,useEffect:Xg,useImperativeHandle:wS,useInsertionEffect:TS,useLayoutEffect:ES,useMemo:CS,useReducer:Xp,useRef:MS,useState:function(){return Xp(Hs)},useDebugValue:Wg,useDeferredValue:function(e,t){var n=Ze();return Te===null?qg(n,e,t):NS(n,Te.memoizedState,e,t)},useTransition:function(){var e=Xp(Hs)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:_c(e),t]},useSyncExternalStore:fS,useId:OS,useHostTransitionStatus:Yg,useFormState:cy,useActionState:cy,useOptimistic:function(e,t){var n=Ze();return Te!==null?vS(n,Te,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Vg,useCacheRefresh:IS,useEffectEvent:bS};function Wp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ce({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Im={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=oi(),s=ba(i);s.payload=t,n!=null&&(s.callback=n),t=Ta(e,s,i),t!==null&&(Zn(t,e,i),Hl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=oi(),s=ba(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ta(e,s,i),t!==null&&(Zn(t,e,i),Hl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=oi(),i=ba(n);i.tag=2,t!=null&&(i.callback=t),t=Ta(e,i,n),t!==null&&(Zn(t,e,n),Hl(t,e,n))}};function fy(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!jl(n,i)||!jl(s,a):!0}function hy(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Im.enqueueReplaceState(t,t.state,null)}function xr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ce({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function GS(e){xf(e)}function VS(e){console.error(e)}function kS(e){xf(e)}function Df(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function dy(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Pm(e,t,n){return n=ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Df(e,t)},n}function XS(e){return e=ba(e),e.tag=3,e}function WS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){dy(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){dy(t,n,i),typeof s!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function OA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&mr(t,n,s,!0),n=bn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Rn===null?Ff():n.alternate===null&&Ye===0&&(Ye=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),jp(e,i,s)),!1;case 22:return n.flags|=65536,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),jp(e,i,s)),!1}throw Error(et(435,n.tag))}return jp(e,i,s),Ff(),!1}if(ee)return t=bn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Tm&&(e=Error(et(422),{cause:i}),tc(Ai(e,n)))):(i!==Tm&&(t=Error(et(423),{cause:i}),tc(Ai(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ai(i,n),s=Pm(e.stateNode,i,s),kp(e,s),Ye!==4&&(Ye=2)),!1;var a=Error(et(520),{cause:i});if(a=Ai(a,n),Yl===null?Yl=[a]:Yl.push(a),Ye!==4&&(Ye=2),t===null)return!0;i=Ai(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Pm(n.stateNode,i,e),kp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(wa===null||!wa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=XS(s),WS(s,e,n,i),kp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Jg=Error(et(461)),je=!1;function tn(e,t,n,i){t.child=e===null?aS(t,null,n,i):_r(t,e.child,n,i)}function py(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return gr(t),i=zg(e,t,n,r,a,s),o=Fg(),e!==null&&!je?(Hg(e,t,s),Gs(e,t,s)):(ee&&o&&Qf(t),t.flags|=1,tn(e,t,i,s),t.child)}function my(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Cg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,qS(e,t,a,i,s)):(e=$u(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Qg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:jl,n(r,i)&&e.ref===t.ref)return Gs(e,t,s)}return t.flags|=1,e=Is(a,i),e.ref=t.ref,e.return=t,t.child=e}function qS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(jl(a,i)&&e.ref===t.ref)if(je=!1,t.pendingProps=i=a,Qg(e,s))(e.flags&131072)!==0&&(je=!0);else return t.lanes=e.lanes,Gs(e,t,s)}return Bm(e,t,n,i,s)}function YS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return gy(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ef(t,a!==null?a.cachePool:null),a!==null?sy(t,a):Nm(),lS(t);else return i=t.lanes=536870912,gy(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(ef(t,a.cachePool),sy(t,a),Aa(),t.memoizedState=null):(e!==null&&ef(t,null),Nm(),Aa());return tn(e,t,s,n),t.child}function Xl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gy(e,t,n,i,s){var a=Lg();return a=a===null?null:{parent:Qe._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ef(t,null),Nm(),lS(t),e!==null&&mr(e,t,i,!0),t.childLanes=s,null}function af(e,t){return t=ih({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function vy(e,t,n){return _r(t,e.child,null,n),e=af(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function IA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ee){if(i.mode==="hidden")return e=af(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xl(null,e);if(Dm(t),(e=Ue)?(e=YM(e,wi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:fs,overflow:hs}:null,retryLane:536870912,hydrationErrors:null},n=jx(e),n.return=t,t.child=n,hn=t,Ue=null)):e=null,e===null)throw La(t);return t.lanes=536870912,null}return af(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Dm(t),s)if(t.flags&256)t.flags&=-257,t=vy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(et(558));else if(je||mr(e,t,n,!1),s=(n&e.childLanes)!==0,je||s){if(Ua.current===null){if(i=Re,i!==null&&(r=bx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Er(e,r),Zn(i,e,r),Jg;Ff()}t=vy(e,t,n)}else e=a.treeContext,Ue=Ri(r.nextSibling),hn=t,ee=!0,Ma=null,wi=!1,e!==null&&tS(t,e),t=af(t,i),t.flags|=134221824;return t}return e=Is(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Qr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(et(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Bm(e,t,n,i,s){return gr(t),n=zg(e,t,n,i,void 0,s),i=Fg(),e!==null&&!je?(Hg(e,t,s),Gs(e,t,s)):(ee&&i&&Qf(t),t.flags|=1,tn(e,t,n,s),t.child)}function _y(e,t,n,i,s,a){return gr(t),t.updateQueue=null,n=uS(t,i,n,s),cS(e),i=Fg(),e!==null&&!je?(Hg(e,t,a),Gs(e,t,a)):(ee&&i&&Qf(t),t.flags|=1,tn(e,t,n,a),t.child)}function yy(e,t,n,i,s){if(gr(t),t.stateNode===null){var a=lo,r=n.contextType;typeof r=="object"&&r!==null&&(a=yn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Im,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Og(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?yn(r):lo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Wp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Im.enqueueReplaceState(a,a.state,null),Vl(t,i,a,s),Gl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=xr(n,o);a.props=l;var c=a.context,u=n.contextType;r=lo,typeof u=="object"&&u!==null&&(r=yn(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&hy(t,a,i,r),da=!1;var f=t.memoizedState;a.state=f,Vl(t,i,a,s),Gl(),c=t.memoizedState,o||f!==c||da?(typeof p=="function"&&(Wp(t,n,p,i),c=t.memoizedState),(l=da||fy(t,n,l,i,f,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Rm(e,t),r=t.memoizedProps,u=xr(n,r),a.props=u,p=t.pendingProps,f=a.context,c=n.contextType,l=lo,typeof c=="object"&&c!==null&&(l=yn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||f!==l)&&hy(t,a,i,l),da=!1,f=t.memoizedState,a.state=f,Vl(t,i,a,s),Gl();var d=t.memoizedState;r!==p||f!==d||da||e!==null&&e.dependencies!==null&&Tf(e.dependencies)?(typeof o=="function"&&(Wp(t,n,o,i),d=t.memoizedState),(u=da||fy(t,n,u,i,f,d,l)||e!==null&&e.dependencies!==null&&Tf(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Qr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=_r(t,e.child,null,s),t.child=_r(t,null,n,s)):tn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Gs(e,t,s),e}function xy(e,t,n,i){return pr(),t.flags|=256,tn(e,t,n,i),t.child}var zm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fm(e){return{baseLanes:e,cachePool:nS()}}function Hm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ii),e}function ZS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Sn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ee){if(s?Ea(t):Aa(),(e=Ue)?(e=YM(e,wi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:fs,overflow:hs}:null,retryLane:536870912,hydrationErrors:null},n=jx(e),n.return=t,t.child=n,hn=t,Ue=null)):e=null,e===null)throw La(t);return c0(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Aa(),s=t.mode,a=ih({mode:"hidden",children:a},s),i=ur(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Fm(n),i.childLanes=Hm(e,r,n),t.memoizedState=zm,Xl(null,i)):(Ea(t),Kg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return PA(e,t,a,r,i,l,o,n)}return s?(Aa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Is(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Is(l,s):(s=ur(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Xl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Fm(n):(a=s.cachePool,a!==null?(o=Qe._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=nS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Hm(e,r,n),t.memoizedState=zm,Xl(e.child,i)):(Ea(t),n=e.child,e=n.sibling,n=Is(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Kg(e,t){return t=ih({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ih(e,t){return e=Yn(22,e,null,t),e.lanes=0,e}function Fu(e,t,n){return _r(t,e.child,null,n),e=Kg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function PA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ea(t),t.flags&=-257,Fu(e,t,o)):t.memoizedState!==null?(Aa(),t.child=e.child,t.flags|=128,null):(Aa(),a=s.fallback,r=t.mode,s=ih({mode:"visible",children:s.children},r),a=ur(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,_r(t,e.child,null,o),s=t.child,s.memoizedState=Fm(o),s.childLanes=Hm(e,i,o),t.memoizedState=zm,Xl(null,s));if(Ea(t),c0(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(et(419)),s.stack="",s.digest=i,tc({value:s,source:null,stack:null})),Fu(e,t,o)}if(je||mr(e,t,o,!1),i=(o&e.childLanes)!==0,je||i){if(Ua.current!==null)return Fu(e,t,o);if(i=Re,i!==null&&(s=bx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Er(e,s),Zn(i,e,s),Jg;return fg(a)||Ff(),Fu(e,t,o)}return fg(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ue=Ri(a.nextSibling),hn=t,ee=!0,Ma=null,wi=!1,e!==null&&tS(t,e),t=Kg(t,s.children),t.flags|=134221824,t)}function Sy(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),tf(e.return,t,n)}function My(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&wf(n)===null&&(t=e),e=e.sibling}return t}function Hu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function qp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Gm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=Sn.current;if(t.flags&128)return nc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,nc(t,r),s==="backwards"&&e!==null?(qp(e),tn(e,t,i,n),qp(e)):tn(e,t,i,n),i=ee?$l:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sy(e,n,t);else if(e.tag===19)Sy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=My(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,qp(t)),Hu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&wf(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Hu(t,!0,n,null,a,i);break;case"together":Hu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=My(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Hu(t,!1,s,n,a,i)}return t.child}function by(e,t,n){var i=t.pendingProps;return va(t,t.type,i.value),tn(e,t,i.children,n),t.child}function Gs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ia|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(mr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(et(153));if(t.child!==null){for(e=t.child,n=Is(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Is(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Qg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Tf(e)))}function BA(e,t,n){switch(t.tag){case 3:gf(t,t.stateNode.containerInfo),va(t,Qe,e.memoizedState.cache),pr();break;case 27:case 5:pm(t);break;case 4:gf(t,t.stateNode.containerInfo);break;case 10:va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Dm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ea(t),t.flags|=128,null;i=mr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?ZS(e,t,n):(Ea(t),e=Gs(e,t,n),e!==null?e.sibling:null)}Ea(t);break;case 19:if(t.flags&128)return Gm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(mr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Gm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),nc(t,Sn.current),i)break;return null;case 22:return t.lanes=0,YS(e,t,n,t.pendingProps);case 24:va(t,Qe,e.memoizedState.cache)}return Gs(e,t,n)}function JS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)je=!0;else{if(!Qg(e,n)&&(t.flags&128)===0)return je=!1,BA(e,t,n);je=(e.flags&131072)!==0}else je=!1,ee&&(t.flags&1048576)!==0&&$x(t,$l,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ar(t.elementType),t.type=e,typeof e=="function")Cg(e)?(i=xr(e,i),t.tag=1,t=yy(null,t,e,i,n)):(t.tag=0,t=Bm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===gg){t.tag=11,t=py(null,t,e,i,n);break t}else if(s===vg){t.tag=14,t=my(null,t,e,i,n);break t}else if(s===cs){t.tag=10,t.type=e,t=by(null,t,n);break t}}throw t=hm(e)||e,Error(et(306,t,""))}}return t;case 0:return Bm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=xr(i,t.pendingProps),yy(e,t,i,s,n);case 3:t:{if(gf(t,t.stateNode.containerInfo),e===null)throw Error(et(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Rm(e,t),Vl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,va(t,Qe,i),i!==a.cache&&Am(t,[Qe],n,!0),Gl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=xy(e,t,i,n);break t}else if(i!==s){s=Ai(Error(et(424)),t),tc(s),t=xy(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=Ri(e.firstChild),hn=t,ee=!0,Ma=null,wi=!0,n=aS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(pr(),i===s){t=Gs(e,t,n);break t}tn(e,t,i,n)}t=t.child}return t;case 26:return Qr(e,t),e===null?(n=Ky(t.type,null,t.pendingProps,null))?t.memoizedState=n:ee||(t.stateNode=zM(t.type,t.pendingProps,Sa.current,t)):t.memoizedState=Ky(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return pm(t),e===null&&ee&&(i=t.stateNode=ZM(t.type,t.pendingProps,Sa.current),hn=t,wi=!0,s=Ue,Ba(t.type)?(hg=s,Ue=Ri(i.firstChild)):Ue=s),tn(e,t,t.pendingProps.children,n),Qr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ee&&((s=i=Ue)&&(i=Cw(i,t.type,t.pendingProps,wi),i!==null?(t.stateNode=i,hn=t,Ue=Ri(i.firstChild),wi=!1,s=!0):s=!1),s||La(t)),pm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,lg(s,a)?i=null:r!==null&&lg(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=zg(e,t,AA,null,null,n),Uo._currentValue=s),Qr(e,t),tn(e,t,i,n),t.child;case 6:return e===null&&ee&&((e=n=Ue)&&(n=Nw(n,t.pendingProps,wi),n!==null?(t.stateNode=n,hn=t,Ue=null,e=!0):e=!1),e||La(t)),null;case 13:return ZS(e,t,n);case 4:return gf(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=_r(t,null,i,n):tn(e,t,i,n),t.child;case 11:return py(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Qr(e,t),tn(e,t,i,n),t.child;case 8:return tn(e,t,t.pendingProps.children,n),t.child;case 12:return tn(e,t,t.pendingProps.children,n),t.child;case 10:return by(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,gr(t),s=yn(s),i=i(s),t.flags|=1,tn(e,t,i,n),t.child;case 14:return my(e,t,t.type,t.pendingProps,n);case 15:return qS(e,t,t.type,t.pendingProps,n);case 19:return Gm(e,t,n);case 31:return IA(e,t,n);case 22:return YS(e,t,n,t.pendingProps);case 24:return gr(t),i=yn(Qe),e===null?(s=Lg(),s===null&&(s=Re,a=Dg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Og(t),va(t,Qe,s)):((e.lanes&n)!==0&&(Rm(e,t),Vl(t,null,null,n),Gl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),va(t,Qe,i)):(i=a.cache,va(t,Qe,i),i!==s.cache&&Am(t,[Qe],n,!0))),tn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ee&&Qf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Qr(e,t),tn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(et(156,t.tag))}function Ls(e){e.flags|=4}function Yp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?$y(t,i):$y(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(TM())e.flags|=8192;else throw hr=Ef,Ug}else e.flags&=-16777217}function Ty(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!jM(t))if(TM())e.flags|=8192;else throw hr=Ef,Ug}function Gu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?xx():536870912,e.lanes|=t,wo|=t)}function wl(e,t){if(!ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Le(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function zA(e,t,n){var i=t.pendingProps;switch(Ng(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Le(t),null;case 1:return Le(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Ps(Qe),bo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Jr(t)?Ls(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Vp())),Le(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ls(t),a!==null?(Le(t),Ty(t,a)):(Le(t),Yp(t,s,null,i,n))):a?a!==e.memoizedState?(Ls(t),Le(t),Ty(t,a)):(Le(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ls(t),Le(t),Yp(t,s,e,i,n)),null;case 27:if(vf(t),n=Sa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ls(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Le(t),t.subtreeFlags&=-33554433,null}e=ds.current,Jr(t)?Q_(t,e):(e=ZM(s,i,n),t.stateNode=e,Ls(t))}return Le(t),t.subtreeFlags&=-33554433,null;case 5:if(vf(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ls(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Le(t),t.subtreeFlags&=-33554433,null}if(a=ds.current,Jr(t))Q_(t,a);else{var r=rc(Sa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[_n]=t,a[Kn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Mn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ls(t)}}return Le(t),t.subtreeFlags&=-33554433,Yp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ls(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(et(166));if(e=Sa.current,Jr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=hn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[_n]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||PM(e.nodeValue,n)),e||La(t,!0)}else e=rc(e).createTextNode(i),e[_n]=t,t.stateNode=e}return Le(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Jr(t),n!==null){if(e===null){if(!i)throw Error(et(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(557));e[_n]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),e=!1}else n=Vp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if((t.flags&128)!==0)throw Error(et(558))}return Le(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Jr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(et(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[_n]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Le(t),s=!1}else s=Vp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Gu(t,t.updateQueue),Le(t),null);case 4:return bo(),e===null&&r0(t.stateNode.containerInfo),t.flags|=67108864,Le(t),null;case 10:return Ps(t.type),Le(t),null;case 19:if(Pg(t),i=t.memoizedState,i===null)return Le(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)wl(i,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=wf(e),a!==null){for(t.flags|=128,wl(i,!1),e=a.updateQueue,t.updateQueue=e,Gu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Qx(n,e),n=n.sibling;return nc(t,Sn.current&1|2),ee&&Us(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&si()>Bf&&(t.flags|=128,s=!0,wl(i,!1),t.lanes=4194304)}else{if(!s)if(e=wf(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Gu(t,e),wl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ee)return Le(t),null}else 2*si()-i.renderingStartTime>Bf&&n!==536870912&&(t.flags|=128,s=!0,wl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=si(),e.sibling=null,a=Sn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ee?nc(t,a):(n=a,Oe(bn,t),Oe(Sn,n),Rn===null&&(Rn=t)),ee&&Us(t,i.treeForkCount),e}return Le(t),null;case 22:case 23:return ei(t),Ig(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Le(t),t.subtreeFlags&6&&(t.flags|=8192)):Le(t),n=t.updateQueue,n!==null&&Gu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&xn(fr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ps(Qe),Le(t),null;case 25:return null;case 30:return t.flags|=33554432,Le(t),null}throw Error(et(156,t.tag))}function FA(e,t){switch(Ng(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ps(Qe),bo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vf(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(et(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(et(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Pg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return bo(),null;case 10:return Ps(t.type),null;case 22:case 23:return ei(t),Ig(),e!==null&&xn(fr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ps(Qe),null;case 25:return null;default:return null}}function KS(e,t){switch(Ng(t),t.tag){case 3:Ps(Qe),bo();break;case 26:case 27:case 5:vf(t);break;case 4:bo();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:Pg(t);break;case 10:Ps(t.type);break;case 22:case 23:ei(t),Ig(),e!==null&&xn(fr);break;case 24:Ps(Qe)}}function yc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){be(t,t.return,o)}}function Oa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){be(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){be(t,t.return,u)}}function QS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{oS(t,n)}catch(i){be(e,e.return,i)}}}function jS(e,t,n){n.props=xr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){be(e,t,i)}}function os(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=zs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=VM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new ci(e);Jn(e.child,!1,ww,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){be(e,t,o)}}function vn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){be(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){be(e,t,s)}else n.current=null}function Lf(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)qM(e.stateNode,t[n])}function Ey(e){for(var t=e.return;t!==null&&($g(t)&&qM(e.stateNode,t.stateNode),!jg(t));)t=t.return}function Wl(e){for(var t=e.return;t!==null&&($g(t)&&Rw(e.stateNode,t.stateNode),!jg(t));)t=t.return}function jg(e){return e.tag===5||e.tag===3||e.tag===27}function $g(e){return e&&e.tag===7&&e.stateNode!==null}function Vm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){be(e,e.return,s)}}function Zp(e,t,n){try{var i=e.stateNode;cw(i,e.type,n,t),i[Kn]=t}catch(s){be(e,e.return,s)}}function $S(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ba(e.type)||e.tag===4}function Jp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||$S(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ba(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function km(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=us)),Lf(e,i),pe=!0;else if(s!==4&&(s===27&&(Lf(e,i),i=null,Ba(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(km(e,t,n,i),e=e.sibling;e!==null;)km(e,t,n,i),e=e.sibling}function Uf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Lf(e,i),pe=!0;else if(s!==4&&(s===27&&(Lf(e,i),i=null,Ba(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Uf(e,t,n,i),e=e.sibling;e!==null;)Uf(e,t,n,i),e=e.sibling}function tM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Mn(t,i,n),t[_n]=e,t[Kn]=n}catch(a){be(e,e.return,a)}}var Of=!1,ni=null;function Ay(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Of=!0)}var ls=null;function wy(){var e=ls;return ls=null,e}var qn=0;function Fo(e,t,n,i,s){return qn=0,eM(e.child,t,n,i,s)}function eM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=cg(r);i.push(o),o.view&&(a=!0)}else a||cg(r).view&&(a=!0);Of=!0,FM(r,qn===0?t:t+"_"+qn,n),qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||eM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function ms(e,t){for(;e!==null;)e.tag===5?HM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ms(e.child,t)),e=e.sibling}function rf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(rf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(et(544));var n=t.name;t=Xs(t.default,t.share),t!=="none"&&(Fo(e,n,t,null,!1)||ms(e.child,!1))}e=e.sibling}}function Xm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=zs(i,n),a=Xs(i.default,n.paired?i.share:i.enter);a!=="none"?Fo(e,s,a,null,!1)?(rf(e),n.paired||t||Ro(e,i.onEnter)):ms(e.child,!1):rf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xm(e,t),e=e.sibling;else rf(e)}function Wm(e){if(ni!==null&&ni.size!==0){var t=ni;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Xs(n.default,n.share);if(a!=="none"&&(Fo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Ro(e,n.onShare)):ms(e.child,!1)),t.delete(i),t.size===0)break}}}Wm(e)}e=e.sibling}}}function qm(e){if(e.tag===30){var t=e.memoizedProps,n=zs(t,e.stateNode),i=ni!==null?ni.get(n):void 0,s=Xs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Fo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ni.delete(n),Ro(e,t.onShare)):Ro(e,t.onExit):ms(e.child,!1)),ni!==null&&Wm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qm(e),e=e.sibling;else ni!==null&&Wm(e)}function nM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=zs(t,e.stateNode);t=Xs(t.default,t.update),e.flags&=-5,t!=="none"&&Fo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&nM(e);e=e.sibling}}function Ym(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ms(e.child,!1))}Ym(e)}e=e.sibling}}function of(e){if(e.tag===30)e.stateNode.paired=null,ms(e.child,!1),Ym(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)of(e),e=e.sibling;else Ym(e)}function iM(e){for(e=e.child;e!==null;)e.tag===30?ms(e.child,!1):(e.subtreeFlags&33554432)!==0&&iM(e),e=e.sibling}function t0(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&qn<a.length){var c=a[qn],u=cg(l);(c.view||u.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var f=u.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&FM(l,qn===0?n:n+"_"+qn,s),o&&(e.flags&4)!==0||(ls===null&&(ls=[]),ls.push(l,qn===0?i:i+"_"+qn,t.memoizedProps)),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:t0(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function sM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=zs(n,i),a=Xs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(mw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;qn=0,s=t0(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Ro(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&sM(e,t);e=e.sibling}}var cn=!1,ye=!1,ss=!1,Kp=!1,Ry=typeof WeakSet=="function"?WeakSet:Set,un=null,as=!1,Il=!1,If=!1,Zm=!1;function HA(e,t,n){if(e=e.containerInfo,rg=Oo,e=kx(e),Ag(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,p=0,f=e,d=null;e:for(;;){for(var v;f!==i||a!==0&&f.nodeType!==3||(l=o+a),f!==r||s!==0&&f.nodeType!==3||(c=o+s),f.nodeType===3&&(o+=f.nodeValue.length),(v=f.firstChild)!==null;)d=f,f=v;for(;;){if(f===e)break e;if(d===i&&++u===a&&(l=o),d===r&&++p===s&&(c=o),(v=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(og={focusedElem:e,selectionRange:i},Oo=!1,n=(n&335544064)===n,un=t,t=n?9270:1024;un!==null;){if(e=un,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&qm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ay(e),Vu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&qm(i),Vu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Ay(e),Vu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,un=i):(n&&nM(e),Vu(n))}}ni=null}function Vu(e){for(;un!==null;){var t=un,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=xr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){be(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)ug(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":ug(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=zs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Xs(s.default,s.update),s!=="none"&&Fo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(et(163))}if(i=t.sibling,i!==null){i.return=t.return,un=i;break}un=t.return}}function aM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:rs(e,n),i&4&&yc(5,n);break;case 1:if(rs(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){be(n,n.return,r)}else{var s=xr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){be(n,n.return,r)}}i&64&&QS(n),i&512&&os(n,n.return);break;case 3:if(rs(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{oS(e,t)}catch(r){be(n,n.return,r)}}break;case 27:t===null&&i&4&&tM(n);case 26:case 5:rs(e,n),t===null&&i&4&&Vm(n),i&512&&os(n,n.return);break;case 12:rs(e,n);break;case 31:rs(e,n),i&4&&cM(e,n);break;case 13:rs(e,n),i&4&&uM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=jA.bind(null,n),Dw(e,n))));break;case 22:if(i=n.memoizedState!==null||cn,!i){var a=t!==null&&t.memoizedState!==null||ye;t=cn,s=ye,cn=i,(ye=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Fi(e,n,i)):rs(e,n),cn=t,ye=s}break;case 30:rs(e,n),i&512&&os(n,n.return);break;case 7:i&512&&os(n,n.return);default:rs(e,n)}}function Jm(e,t){for(e=e.child;e!==null;)rM(e,t),e=e.sibling}function rM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){be(e,e.return,l)}Km(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(l){be(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Xy(o,!0):Xy(e.stateNode,!1)}catch(l){be(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Jm(e,t);break;default:Jm(e,t)}}function Km(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:rM(n,i);break t;case 22:n.memoizedState===null&&Km(n,i);break t;default:Km(n,i)}}e=e.sibling}}function oM(e){var t=e.alternate;t!==null&&(e.alternate=null,oM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Fe=null,Xn=!1;function zi(e,t,n){for(n=n.child;n!==null;)lM(e,t,n),n=n.sibling}function lM(e,t,n){if(ai&&typeof ai.onCommitFiberUnmount=="function")try{ai.onCommitFiberUnmount(hc,n)}catch{}switch(n.tag){case 26:ye||vn(n,t),zi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ye&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ye||vn(n,t),Wl(n);var i=Fe,s=Xn;Ba(n.type)&&(Fe=n.stateNode,Xn=!1),zi(e,t,n),JM(n.stateNode,n.type,n.memoizedProps),Fe=i,Xn=s;break;case 5:ye||vn(n,t),Wl(n);case 6:if(n.tag===6&&Wl(n),i=Fe,s=Xn,Fe=null,zi(e,t,n),Fe=i,Xn=s,Fe!==null)if(Xn)try{(Fe.nodeType===9?Fe.body:Fe.nodeName==="HTML"?Fe.ownerDocument.body:Fe).removeChild(n.stateNode),pe=!0}catch(a){be(n,t,a)}else try{Fe.removeChild(n.stateNode),pe=!0}catch(a){be(n,t,a)}break;case 18:Fe!==null&&(Xn?(e=Fe,ky(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Io(e)):ky(Fe,n.stateNode));break;case 4:i=Fe,s=Xn,Fe=n.stateNode.containerInfo,Xn=!0,zi(e,t,n),Fe=i,Xn=s;break;case 0:case 11:case 14:case 15:Oa(2,n,t),ye||Oa(4,n,t),zi(e,t,n);break;case 1:ye||(vn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&jS(n,t,i)),zi(e,t,n);break;case 21:zi(e,t,n);break;case 22:ye=(i=ye)||n.memoizedState!==null,zi(e,t,n),ye=i;break;case 30:vn(n,t),zi(e,t,n);break;case 7:ye||vn(n,t),zi(e,t,n);break;default:zi(e,t,n)}}function cM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Io(e)}catch(n){be(t,t.return,n)}}}function uM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Io(e)}catch(n){be(t,t.return,n)}}function GA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ry),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ry),t;default:throw Error(et(435,e.tag))}}function ku(e,t){var n=GA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=$A.bind(null,e,i);i.then(s,s)}})}function Pn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ba(l.type)){Fe=l.stateNode,Xn=!1;break t}break;case 5:Fe=l.stateNode,Xn=!1;break t;case 3:case 4:Fe=l.stateNode.containerInfo,Xn=!0;break t}l=l.return}if(Fe===null)throw Error(et(160));lM(r,o,a),Fe=null,Xn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)fM(t,e,n),t=t.sibling}var Hi=null;function fM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Pn(t,e,n),Bn(e),s&4&&(Oa(3,e,e.return),yc(3,e),Oa(5,e,e.return));break;case 1:Pn(t,e,n),Bn(e),s&512&&(ye||i===null||vn(i,i.return)),s&64&&cn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Hi,Pn(t,e,n),Bn(e),s&512&&(ye||i===null||vn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(cn)e.stateNode=zM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[mc]||i[_n]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Mn(i,t,n),i[_n]=e,fn(i),t=i;break t;case"link":if(a=jy("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Mn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=jy("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Mn(i,t,n),s.head.appendChild(i);break;default:throw Error(et(468,t))}i[_n]=e,fn(i),t=i}e.stateNode=t}else cn||dg(a,e.type,e.stateNode);else e.stateNode=Qy(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||ye||t.parentNode.removeChild(t)):s.count--,n===null?cn||dg(a,e.type,e.stateNode):Qy(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Zp(e,e.memoizedProps,i.memoizedProps);break;case 27:Pn(t,e,n),Bn(e),s&512&&(ye||i===null||vn(i,i.return)),i!==null&&s&4&&Zp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ss,ss=!1,Pn(t,e,n),ss=a,Bn(e),s&512&&(ye||i===null||vn(i,i.return)),e.flags&32){t=e.stateNode;try{Eo(t,""),pe=!0}catch(u){be(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Zp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Kp=!0);break;case 6:if(Pn(t,e,n),Bn(e),s&4){if(e.stateNode===null)throw Error(et(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,pe=!0}catch(u){be(e,e.return,u)}}break;case 3:if(pe=!1,ff=null,a=Hi,Hi=oc(t.containerInfo),Pn(t,e,n),Hi=a,Bn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Io(t.containerInfo)}catch(u){be(e,e.return,u)}Kp&&(Kp=!1,hM(e)),pe=!1;break;case 4:s=ss,ss=cn,i=O_(),a=Hi,Hi=oc(e.stateNode.containerInfo),Pn(t,e,n),Bn(e),Hi=a,pe&&Il&&(If=!0),pe=i,ss=s;break;case 12:Pn(t,e,n),Bn(e);break;case 31:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Pn(t,e,n),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(sh=si()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=cn,l=ye,c=ss;cn=o||a,ss=c||a,ye=l||r,Pn(t,e,n),ye=l,ss=c,cn=o,Bn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||cn||ye||(t=r||ye,n=cn,i=ye,cn=a||cn,ye=t,fa(e,2),cn=n,ye=i),!a&&ss||Jm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Pn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:s&512&&(ye||i===null||vn(i,i.return)),s=O_(),a=Il,r=(n&335544064)===n,o=e.memoizedProps,Il=r&&Xs(o.default,o.update)!=="none",Pn(t,e,n),Bn(e),r&&i!==null&&pe&&(e.flags|=4),Il=a,pe=s;break;case 21:break;case 7:s&512&&(ye||i===null||vn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Pn(t,e,n),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if($S(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if($g(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(jg(s))break;s=s.return}var r=i;if(n==null)throw Error(et(160));switch(n.tag){case 27:var o=n.stateNode,l=Jp(e);Uf(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Eo(c,""),n.flags&=-33);var u=Jp(e);Uf(e,u,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Jp(e);km(e,f,p,r);break;default:throw Error(et(161))}}catch(d){be(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;hM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Oo=!0,t.reset(),Oo=!1),e=e.sibling}}function Kr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)dM(t,e),t=t.sibling;else sM(t,!1)}function dM(e,t){var n=e.alternate;if(n===null)Xm(e,!1);else switch(e.tag){case 3:if(Zm=as=!1,wy(),Kr(t,e),!as&&!If){if(e=ls,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];HM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zm=!0}ls=null;break;case 5:Kr(t,e);break;case 4:i=as,as=!1,Kr(t,e),as&&(If=!0),as=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Xm(e,!1):Kr(t,e));break;case 30:i=as,s=wy(),as=!1,Kr(t,e),as&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=zs(a,r),r=zs(n.memoizedProps,r);var o=Xs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,qn=0,t=t0(e,n,t,r,o,a,!0),qn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ro(e,e.memoizedProps.onUpdate),ls=s):s!==null&&(s.push.apply(s,ls),ls=s),as=(e.flags&32)!==0?!0:i;break;default:Kr(t,e)}}function rs(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)aM(e,t.alternate,t),t=t.sibling}function fa(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Oa(4,n,n.return),fa(n,i);break;case 1:vn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&jS(n,n.return,s),fa(n,i);break;case 27:(i&2)!==0&&JM(n.stateNode,n.type,n.memoizedProps);case 5:vn(n,n.return),n.tag!==5&&n.tag!==27||Wl(n),fa(n,i);break;case 6:Wl(n);break;case 26:vn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||ye||s.parentNode.removeChild(s),fa(n,i);break;case 22:n.memoizedState===null&&fa(n,i);break;case 30:vn(n,n.return),fa(n,i);break;case 7:vn(n,n.return);default:fa(n,i)}e=e.sibling}}function Fi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Fi(s,a,n),yc(4,a);break;case 1:if(Fi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){be(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)rS(c[s],l)}catch(u){be(i,i.return,u)}}o&&r&64&&QS(a),os(a,a.return);break;case 27:(n&2)!==0&&tM(a);case 5:a.tag!==5&&a.tag!==27||Ey(a),Fi(s,a,n),o&&i===null&&r&4&&Vm(a),os(a,a.return);break;case 6:Ey(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||cn||dg(oc(l.ownerDocument),a.type,l),Fi(s,a,n),o&&i===null&&r&4&&Vm(a),os(a,a.return);break;case 12:Fi(s,a,n);break;case 31:Fi(s,a,n),o&&r&4&&cM(s,a);break;case 13:Fi(s,a,n),o&&r&4&&uM(s,a);break;case 22:a.memoizedState===null&&Fi(s,a,n),os(a,a.return);break;case 30:Fi(s,a,n),os(a,a.return);break;case 7:os(a,a.return);default:Fi(s,a,n)}t=t.sibling}}function e0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&vc(n))}function n0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vc(e))}function Si(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)pM(e,t,n,i),t=t.sibling;else s&&iM(t)}function pM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&of(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Si(e,t,n,i),a&2048&&yc(9,t);break;case 1:Si(e,t,n,i);break;case 3:Si(e,t,n,i),s&&Zm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&vc(a)));break;case 12:if(a&2048){Si(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){be(t,t.return,c)}}else Si(e,t,n,i);break;case 31:Si(e,t,n,i);break;case 13:Si(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&of(o),r._visibility&2?Si(e,t,n,i):ql(e,t)):(s&&o!==null&&o.memoizedState!==null&&of(t),r._visibility&2?Si(e,t,n,i):(r._visibility|=2,jr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&e0(o,t);break;case 24:Si(e,t,n,i),a&2048&&n0(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(ms(a.child,!0),ms(t.child,!0))),Si(e,t,n,i);break;default:Si(e,t,n,i)}}function jr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:jr(a,r,o,l,s),yc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?jr(a,r,o,l,s):ql(a,r):(u._visibility|=2,jr(a,r,o,l,s)),s&&c&2048&&e0(r.alternate,r);break;case 24:jr(a,r,o,l,s),s&&c&2048&&n0(r.alternate,r);break;default:jr(a,r,o,l,s)}t=t.sibling}}function ql(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ql(n,i),s&2048&&e0(i.alternate,i);break;case 24:ql(n,i),s&2048&&n0(i.alternate,i);break;default:ql(n,i)}t=t.sibling}}var rr=8192;function ir(e,t,n){if(e.subtreeFlags&rr)for(e=e.child;e!==null;)mM(e,t,n),e=e.sibling}function mM(e,t,n){switch(e.tag){case 26:ir(e,t,n),e.flags&rr&&(e.memoizedState!==null?Ww(n,Hi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&tx(n,e)));break;case 5:ir(e,t,n),e.flags&rr&&(e=e.stateNode,(t&335544128)===t&&tx(n,e));break;case 3:case 4:var i=Hi;Hi=oc(e.stateNode.containerInfo),ir(e,t,n),Hi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=rr,rr=16777216,ir(e,t,n),rr=i):ir(e,t,n));break;case 30:if((e.flags&rr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ni===null&&(ni=new Map),ni.set(i,s)}ir(e,t,n);break;default:ir(e,t,n)}}function gM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Rl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,_M(i,e)}gM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vM(e),e=e.sibling}function vM(e){switch(e.tag){case 0:case 11:case 15:Rl(e),e.flags&2048&&Oa(9,e,e.return);break;case 3:Rl(e);break;case 12:Rl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,lf(e)):Rl(e);break;default:Rl(e)}}function lf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,_M(i,e)}gM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Oa(8,t,t.return),lf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,lf(t));break;default:lf(t)}e=e.sibling}}function _M(e,t){for(;un!==null;){var n=un;switch(n.tag){case 0:case 11:case 15:Oa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:vc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,un=i;else t:for(n=e;un!==null;){i=un;var s=i.sibling,a=i.return;if(oM(i),i===n){un=null;break t}if(s!==null){s.return=a,un=s;break t}un=a}}}var VA={getCacheForType:function(e){var t=yn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return yn(Qe).controller.signal}},kA=typeof WeakMap=="function"?WeakMap:Map,ge=0,Re=null,re=null,ue=0,Se=0,$n=null,_a=!1,Ho=!1,i0=!1,Vs=0,Ye=0,Ia=0,dr=0,Pf=0,ii=0,wo=0,Yl=null,Wn=null,Qm=!1,sh=0,yM=0,Bf=1/0,zf=null,wa=null,Ge=0,Vi=null,Sr=null,ps=0,jm=0,$m=null,xM=null,xo=null,So=null,Mo=null,Zl=0,cf=null;function oi(){return(ge&2)!==0&&ue!==0?ue&-ue:Vt.T!==null?a0():Tx()}function SM(){if(ii===0)if((ue&536870912)===0||ee){var e=Nu;Nu<<=1,(Nu&3932160)===0&&(Nu=262144),ii=e}else ii=536870912;return e=bn.current,e!==null&&(e.flags|=32),ii}function Ro(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=VM(zs(e.memoizedProps,n))),So===null&&(So=[]),So.push(t.bind(null,i))}}function Zn(e,t,n){(e===Re&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Co(e,0),ya(e,ue,ii,!1)),pc(e,n),((ge&2)===0||e!==Re)&&(e===Re&&((ge&2)===0&&(dr|=n),Ye===4&&ya(e,ue,ii,!1)),vs(e))}function MM(e,t,n){if((ge&6)!==0)throw Error(et(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||dc(e,t),s=i?qA(e,t):Qp(e,t,!0),a=i;do{if(s===0){Ho&&!i&&ya(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!XA(n)){s=Qp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Yl;var l=o.current.memoizedState.isDehydrated;if(l&&(Co(o,r).flags|=256),r=Qp(o,r,!1),r!==2&&r!==6){if(i0&&!l){o.errorRecoveryDisabledLanes|=a,dr|=a,s=4;break t}a=Wn,Wn=s,a!==null&&(Wn===null?Wn=a:Wn.push.apply(Wn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Co(e,0),ya(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ya(i,t,ii,!_a);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(et(329))}if((t&62914560)===t&&(s=sh+300-si(),10<s)){if(ya(i,t,ii,!_a),Xf(i,0,!0)!==0)break t;ps=t,i.timeoutHandle=o0(Cy.bind(null,i,n,Wn,zf,Qm,t,ii,dr,wo,_a,a,"Throttled",-0,0),s);break t}Cy(i,n,Wn,zf,Qm,t,ii,dr,wo,_a,a,null,-0,0)}}break}while(!0);vs(e)}function Cy(e,t,n,i,s,a,r,o,l,c,u,p,f,d){e.timeoutHandle=-1;var v=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:us},ni=null,mM(t,a,p),S&&(v=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(v.count++,v.waitingForViewTransition=!0,v=lc.bind(v),S.finished.then(v,v))),v=(a&62914560)===a?sh-si():(a&4194048)===a?yM-si():0,v=qw(p,v),v!==null)){ps=a,e.cancelPendingCommit=v(Dy.bind(null,e,t,a,n,i,s,r,o,l,c,u,p,null,f,d)),ya(e,a,r,!c);return}Dy(e,t,a,n,i,s,r,o,l,c,u,p)}function XA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!li(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ya(e,t,n,i){t=yx(e,t),t&=~Pf,t&=~dr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ri(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Sx(e,n,t)}function ah(){return(ge&6)===0?(xc(0,!1),!1):!0}function s0(){if(re!==null){if(Se===0)var e=re.return;else e=re,Os=Ar=null,Gg(e),vo=null,ec=0,e=re;for(;e!==null;)KS(e.alternate,e),e=e.return;re=null}}function Co(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,hw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ps=0,s0(),Re=e,re=n=Is(e.current,null),ue=t,Se=0,$n=null,_a=!1,Ho=dc(e,t),i0=!1,wo=ii=Pf=dr=Ia=Ye=0,Wn=Yl=null,Qm=!1,Vs=yx(e,t),Jf(),n}function bM(e,t){$t=null,Vt.H=Nf,t===zo||t===jf?(t=ny(),Se=3):t===Ug?(t=ny(),Se=4):Se=t===Jg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,re===null&&(Ye=1,Df(e,Ai(t,e.current)))}function TM(){var e=bn.current;return e===null?!0:(ue&4194048)===ue?Rn===null:(ue&62914560)===ue||(ue&536870912)!==0?e===Rn:!1}function EM(){var e=Vt.H;return Vt.H=Nf,e===null?Nf:e}function AM(){var e=Vt.A;return Vt.A=VA,e}function Ff(){Ye=4,_a||(ue&4194048)!==ue&&bn.current!==null||(Ho=!0),(Ia&134217727)===0&&(dr&134217727)===0||Re===null||ya(Re,ue,ii,!1)}function Qp(e,t,n){var i=ge;ge|=2;var s=EM(),a=AM();(Re!==e||ue!==t)&&(zf=null,Co(e,t)),t=!1;var r=Ye;t:do try{if(Se!==0&&re!==null){var o=re,l=$n;switch(Se){case 8:s0(),r=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(t=!0);var c=Se;if(Se=0,$n=null,fo(e,o,l,c),n&&Ho){r=0;break t}break;default:c=Se,Se=0,$n=null,fo(e,o,l,c)}}WA(),r=Ye;break}catch(u){bM(e,u)}while(!0);return t&&e.shellSuspendCounter++,Os=Ar=null,ge=i,Vt.H=s,Vt.A=a,re===null&&(Re=null,ue=0,Jf()),r}function WA(){for(;re!==null;)wM(re)}function qA(e,t){var n=ge;ge|=2;var i=EM(),s=AM();Re!==e||ue!==t?(zf=null,Bf=si()+500,Co(e,t)):Ho=dc(e,t);t:do try{if(Se!==0&&re!==null){t=re;var a=$n;e:switch(Se){case 1:Se=0,$n=null,fo(e,t,a,1);break;case 2:case 9:if(ey(a)){Se=0,$n=null,Ny(t);break}t=function(){Se!==2&&Se!==9||Re!==e||(Se=7),vs(e)},a.then(t,t);break t;case 3:Se=7;break t;case 4:Se=5;break t;case 7:ey(a)?(Se=0,$n=null,Ny(t)):(Se=0,$n=null,fo(e,t,a,7));break;case 5:var r=null;switch(re.tag){case 26:r=re.memoizedState;case 5:case 27:var o=re;if(r?jM(r):o.stateNode.complete){Se=0,$n=null;var l=o.sibling;if(l!==null)re=l;else{var c=o.return;c!==null?(re=c,rh(c)):re=null}break e}}Se=0,$n=null,fo(e,t,a,5);break;case 6:Se=0,$n=null,fo(e,t,a,6);break;case 8:s0(),Ye=6;break t;default:throw Error(et(462))}}YA();break}catch(u){bM(e,u)}while(!0);return Os=Ar=null,Vt.H=i,Vt.A=s,ge=n,re!==null?0:(Re=null,ue=0,Jf(),Ye)}function YA(){for(;re!==null&&!uE();)wM(re)}function wM(e){var t=JS(e.alternate,e,Vs);e.memoizedProps=e.pendingProps,t===null?rh(e):re=t}function Ny(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_y(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=_y(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:Gg(t);var i=t;i===hn&&(ee?(bf(i),i.tag===5&&i.stateNode!=null&&(Ue=i.stateNode)):(bf(i),ee=!0));default:KS(n,t),t=re=Qx(t,Vs),t=JS(n,t,Vs)}e.memoizedProps=e.pendingProps,t===null?rh(e):re=t}function fo(e,t,n,i){Os=Ar=null,Gg(t),vo=null,ec=0;var s=t.return;try{if(OA(e,s,t,n,ue)){Ye=1,Df(e,Ai(n,e.current)),re=null;return}}catch(a){if(s!==null)throw re=s,a;Ye=1,Df(e,Ai(n,e.current)),re=null;return}t.flags&32768?(ee||i===1?e=!0:Ho||(ue&536870912)!==0?e=!1:(_a=e=!0,(i===2||i===9||i===3||i===6)&&(i=bn.current,i!==null&&i.tag===13&&(i.flags|=16384))),RM(t,e)):rh(t)}function rh(e){var t=e;do{if((t.flags&32768)!==0){RM(t,_a);return}e=t.return;var n=zA(t.alternate,t,Vs);if(n!==null){re=n;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);Ye===0&&(Ye=5)}function RM(e,t){do{var n=FA(e.alternate,e);if(n!==null){n.flags&=32767,re=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=n}while(e!==null);Ye=6,re=null}function Dy(e,t,n,i,s,a,r,o,l,c,u,p){e.cancelPendingCommit=null;do oh();while(Ge!==0);if((ge&6)!==0)throw Error(et(327));if(t!==null){if(t===e.current)throw Error(et(177));e===Re&&(re=Re=null,ue=0),Sr=t,Vi=e,ps=n,$m=s,xM=i,ZA(e,t,n,r,o,l,p)}}function ZA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(jm=o,o|=wg,xE(e,n,o,i,s,a),So=null,(n&335544064)===n?(Mo=MA(e),i=10262):(Mo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,tw(_f,function(){return ig(),null})):(e.callbackNode=null,e.callbackPriority=0),Of=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Vt.T,Vt.T=null,s=ve.p,ve.p=2,a=ge,ge|=4;try{HA(e,t,n)}finally{ge=a,ve.p=s,Vt.T=i}}Ge=1,Of?xo=_w(r,e.containerInfo,Mo,tg,eg,KA,ng,ig,JA,null,null):(tg(),eg(),ng())}function JA(e){if(Ge!==0){var t=Vi.onRecoverableError;t(e,{componentStack:null})}}function KA(){Ge===3&&(Ge=0,dM(Sr,Vi),Ge=4)}function tg(){if(Ge===1){Ge=0;var e=Vi,t=Sr,n=ps,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Vt.T,Vt.T=null;var s=ve.p;ve.p=2;var a=ge;ge|=4;try{Il=If=!1,fM(t,e,n),n=og;var r=kx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Vx(o.ownerDocument.documentElement,o)){if(l!==null&&Ag(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),g=l.end===void 0?S:Math.min(l.end,v);!d.extend&&S>g&&(r=g,g=S,S=r);var h=Y_(o,S),m=Y_(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var y=p.createRange();y.setStart(h.node,h.offset),d.removeAllRanges(),S>g?(d.addRange(y),d.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),d.addRange(y))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Oo=!!rg,og=rg=null}finally{ge=a,ve.p=s,Vt.T=i}}e.current=t,Ge=2}}function eg(){if(Ge===2){Ge=0;var e=Vi,t=Sr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Vt.T,Vt.T=null;var i=ve.p;ve.p=2;var s=ge;ge|=4;try{aM(e,t.alternate,t)}finally{ge=s,ve.p=i,Vt.T=n}}Ge=3}}function ng(){if(Ge===4||Ge===3){Ge=0;var e=xo;xo=null,fE();var t=Vi,n=Sr,i=ps,s=xM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ge=5:(Ge=0,Sr=Vi=null,CM(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(wa=null),xg(i),n=n.stateNode,ai&&typeof ai.onCommitFiberRoot=="function")try{ai.onCommitFiberRoot(hc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Vt.T,a=ve.p,ve.p=2,Vt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Vt.T=n,ve.p=a}}if(s=So,r=Mo,Mo=null,s!==null&&(So=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ps&3)!==0&&oh(),vs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===cf?Zl++:(Zl=0,cf=t):(Zl=0,cf=null),xc(0,!1)}}function CM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vc(t)))}function oh(){return xo!==null&&(xo.skipTransition(),xo=null),tg(),eg(),ng(),ig()}function ig(){if(Ge!==5)return!1;var e=Vi,t=jm;jm=0;var n=xg(ps),i=Vt.T,s=ve.p;try{ve.p=32>n?32:n,Vt.T=null,n=$m,$m=null;var a=Vi,r=ps;if(Ge=0,Sr=Vi=null,ps=0,(ge&6)!==0)throw Error(et(331));var o=ge;if(ge|=4,vM(a.current),pM(a,a.current,r,n),ge=o,xc(0,!1),ai&&typeof ai.onPostCommitFiberRoot=="function")try{ai.onPostCommitFiberRoot(hc,a)}catch{}return!0}finally{ve.p=s,Vt.T=i,CM(e,t)}}function Ly(e,t,n){t=Ai(n,t),t=Pm(e.stateNode,t,2),e=Ta(e,t,2),e!==null&&(pc(e,2),vs(e))}function be(e,t,n){if(e.tag===3)Ly(e,e,n);else for(;t!==null;){if(t.tag===3){Ly(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(wa===null||!wa.has(i))){e=Ai(n,e),n=XS(2),i=Ta(t,n,2),i!==null&&(WS(n,i,t,e),pc(i,2),vs(i));break}}t=t.return}}function jp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new kA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(i0=!0,s.add(n),e=QA.bind(null,e,t,n),t.then(e,e))}function QA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(ue&n)===n&&((Ye===4||Ye===3&&(ue&62914560)===ue&&300>si()-sh)&&(ge&2)===0?Co(e,0):Pf|=n,wo===ue&&(wo=0)),vs(e)}function NM(e,t){t===0&&(t=xx()),e=Er(e,t),e!==null&&(pc(e,t),vs(e))}function jA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),NM(e,n)}function $A(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(t),NM(e,n)}function tw(e,t){return _g(e,t)}var No=null,$r=null,sg=!1,Hf=!1,$p=!1,xa=0;function vs(e){e!==$r&&e.next===null&&($r===null?No=$r=e:$r=$r.next=e),Hf=!0,sg||(sg=!0,nw())}function xc(e,t){if(!$p&&Hf){$p=!0;do for(var n=!1,i=No;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ri(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Uy(i,a))}else a=ue,a=Xf(i,i===Re?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||dc(i,a)||(n=!0,Uy(i,a));i=i.next}while(n);$p=!1}}function ew(){DM()}function DM(){Hf=sg=!1;var e=0;xa!==0&&fw()&&(e=xa);for(var t=si(),n=null,i=No;i!==null;){var s=i.next,a=LM(i,t);a===0?(i.next=null,n===null?No=s:n.next=s,s===null&&($r=n)):(n=i,(e!==0||(a&3)!==0)&&(Hf=!0)),i=s}Ge!==0&&Ge!==5||xc(e,!1),xa!==0&&(xa=0)}function LM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ri(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=yE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Re,n=ue,n=Xf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Dp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||dc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Dp(i),xg(n)){case 2:case 8:n=vx;break;case 32:n=_f;break;case 268435456:n=_x;break;default:n=_f}return i=UM.bind(null,e),n=_g(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Dp(i),e.callbackPriority=2,e.callbackNode=null,2}function UM(e,t){if(Ge!==0&&Ge!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(oh()&&e.callbackNode!==n)return null;var i=ue;return i=Xf(e,e===Re?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(MM(e,i,t),LM(e,si()),e.callbackNode!=null&&e.callbackNode===n?UM.bind(null,e):null)}function Uy(e,t){if(oh())return null;MM(e,t,!0)}function nw(){dw(function(){(ge&6)!==0?_g(gx,ew):DM()})}function a0(){if(xa===0){var e=vr;e===0&&(e=Cu,Cu<<=1,(Cu&261888)===0&&(Cu=256)),xa=e}return xa}function Oy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ku(e)}function iw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Oy((s[Kn]||null).action),r=i.submitter;r&&(t=(t=r[Kn]||null)?Oy(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new qf("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(xa!==0){var l=new FormData(s,r);Om(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Om(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Xu=0;Xu<bm.length;Xu++)Wu=bm[Xu],Iy=Wu.toLowerCase(),Py=Wu[0].toUpperCase()+Wu.slice(1),ki(Iy,"on"+Py);var Wu,Iy,Py,Xu;ki(Wx,"onAnimationEnd");ki(qx,"onAnimationIteration");ki(Yx,"onAnimationStart");ki("dblclick","onDoubleClick");ki("focusin","onFocus");ki("focusout","onBlur");ki(pA,"onTransitionRun");ki(mA,"onTransitionStart");ki(gA,"onTransitionCancel");ki(Zx,"onTransitionEnd");To("onMouseEnter",["mouseout","mouseover"]);To("onMouseLeave",["mouseout","mouseover"]);To("onPointerEnter",["pointerout","pointerover"]);To("onPointerLeave",["pointerout","pointerover"]);br("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));br("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));br("onBeforeInput",["compositionend","keypress","textInput","paste"]);br("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));br("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));br("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sc));function OM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){xf(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){xf(u)}s.currentTarget=null,a=l}}}}function ae(e,t){var n=t[N_];n===void 0&&(n=t[N_]=new Set);var i=e+"__bubble";n.has(i)||(IM(t,e,2,!1),n.add(i))}function tm(e,t,n){var i=0;t&&(i|=4),IM(n,e,i,t)}var qu="_reactListening"+Math.random().toString(36).slice(2);function r0(e){if(!e[qu]){e[qu]=!0,Ax.forEach(function(n){n!=="selectionchange"&&(sw.has(n)||tm(n,!1,e),tm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qu]||(t[qu]=!0,tm("selectionchange",!1,t))}}function IM(e,t,n,i){switch(ab(t)){case 2:var s=Kw;break;case 8:s=Qw;break;default:s=d0}n=s.bind(null,t,n,e),s=void 0,!ym||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function em(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=or(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ox(function(){var c=a,u=Mg(n),p=[];t:{var f=Jx.get(e);if(f!==void 0){var d=qf,v=e;switch(e){case"keypress":if(ju(n)===0)break t;case"keydown":case"keyup":d=XE;break;case"focusin":v="focus",d=Bp;break;case"focusout":v="blur",d=Bp;break;case"beforeblur":case"afterblur":d=Bp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=z_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=LE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=JE;break;case Wx:case qx:case Yx:d=IE;break;case Zx:d=QE;break;case"scroll":case"scrollend":d=NE;break;case"wheel":d=$E;break;case"copy":case"cut":case"paste":d=BE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=H_;break;case"submit":d=YE;break;case"toggle":case"beforetoggle":d=eA}var S=(t&4)!==0,g=!S&&(e==="scroll"||e==="scrollend"),h=S?f!==null?f+"Capture":null:f;S=[];for(var m=c,y;m!==null;){var x=m;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||h===null||(x=Kl(m,h),x!=null&&S.push(ac(m,x,y))),g)break;m=m.return}0<S.length&&(f=new d(f,v,null,n,u),p.push({event:f,listeners:S}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==_m&&(v=n.relatedTarget||n.fromElement)&&(or(v)||v[Po]))break t;(f||d)&&(v=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=c,d=d?or(d):null,d!==null&&(g=fc(d),S=d.tag,d!==g||S!==5&&S!==27&&S!==6)&&(d=null)):(f=null,d=c),f!==d&&(S=z_,x="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=H_,x="onPointerLeave",h="onPointerEnter",m="pointer"),g=f==null?v:Ul(f),y=d==null?v:Ul(d),v=new S(x,m+"leave",f,n,u),v.target=g,v.relatedTarget=y,x=null,or(u)===c&&(S=new S(h,m+"enter",d,n,u),S.target=y,S.relatedTarget=g,x=S),g=x,S=f&&d?rm(f,d,aw):null,f!==null&&By(p,v,f,S,!1),d!==null&&g!==null&&By(p,g,d,S,!0)))}t:{if(f=c?Ul(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=X_;else if(k_(f))if(Hx)E=fA;else{E=cA;var w=lA}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Sg(c.elementType)&&(E=X_):E=uA;if(E&&(E=E(e,c))){Fx(p,E,n,u);break t}w&&w(e,f,c)}switch(w=c?Ul(c):window,e){case"focusin":(k_(w)||w.contentEditable==="true")&&(ao=w,Sm=c,zl=null);break;case"focusout":zl=Sm=ao=null;break;case"mousedown":Mm=!0;break;case"contextmenu":case"mouseup":case"dragend":Mm=!1,Z_(p,n,u);break;case"selectionchange":if(dA)break;case"keydown":case"keyup":Z_(p,n,u)}var _;if(Eg)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else so?Bx(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(Px&&n.locale!=="ko"&&(so||T!=="onCompositionStart"?T==="onCompositionEnd"&&so&&(_=Ix()):(ga=u,bg="value"in ga?ga.value:ga.textContent,so=!0)),w=Gf(c,T),0<w.length&&(T=new F_(T,e,null,n,u),p.push({event:T,listeners:w}),_?T.data=_:(_=zx(n),_!==null&&(T.data=_)))),(_=iA?sA(e,n):aA(e,n))&&(T=Gf(c,"onBeforeInput"),0<T.length&&(w=new F_("onBeforeInput","beforeinput",null,n,u),p.push({event:w,listeners:T}),w.data=_)),iw(p,e,c,n,u)}OM(p,t)})}function ac(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gf(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Kl(e,n),s!=null&&i.unshift(ac(e,s,a)),s=Kl(e,t),s!=null&&i.push(ac(e,s,a))),e.tag===3)return i;e=e.return}return[]}function aw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function By(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Kl(n,a),c!=null&&r.unshift(ac(n,c,l))):s||(c=Kl(n,a),c!=null&&r.push(ac(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var rw=/\r\n?/g,ow=/\u0000|\uFFFD/g;function zy(e){return(typeof e=="string"?e:""+e).replace(rw,`
`).replace(ow,"")}function PM(e,t){return t=zy(t),zy(e)===t}function Me(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Eo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Eo(e,""+i);else return;break;case"className":Lu(e,"class",i);break;case"tabIndex":Lu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Lu(e,n,i);break;case"style":Ux(e,i,a);return;case"data":if(t!=="object"){Lu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Me(e,t,"name",s.name,s,null),Me(e,t,"formEncType",s.formEncType,s,null),Me(e,t,"formMethod",s.formMethod,s,null),Me(e,t,"formTarget",s.formTarget,s,null)):(Me(e,t,"encType",s.encType,s,null),Me(e,t,"method",s.method,s,null),Me(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=us);return;case"onScroll":i!=null&&ae("scroll",e);return;case"onScrollEnd":i!=null&&ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Ku(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ae("beforetoggle",e),ae("toggle",e),Ju(e,"popover",i);break;case"xlinkActuate":Ds(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ds(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ds(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ds(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ds(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ds(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ju(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=RE.get(n)||n,Ju(e,n,i);else return}pe=!0}function ag(e,t,n,i,s,a){switch(n){case"style":Ux(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Eo(e,i);else if(typeof i=="number"||typeof i=="bigint")Eo(e,""+i);else return;break;case"onScroll":i!=null&&ae("scroll",e);return;case"onScrollEnd":i!=null&&ae("scrollend",e);return;case"onClick":i!=null&&(e.onclick=us);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[Kn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}pe=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ju(e,n,i)}return}pe=!0}function Mn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Me(e,t,a,r,n,null)}}s&&Me(e,t,"srcSet",n.srcSet,n,null),i&&Me(e,t,"src",n.src,n,null);return;case"input":ae("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(et(137,t));break;default:Me(e,t,i,u,n,null)}}Nx(e,a,o,l,c,r,s,!1);return;case"select":ae("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Me(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?po(e,!!i,t,!1):n!=null&&po(e,!!i,n,!0);return;case"textarea":ae("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:Me(e,t,r,o,n,null)}Lx(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Me(e,t,l,i,n,null));return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(i=0;i<sc.length;i++)ae(sc[i],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Me(e,t,c,i,n,null)}return;default:if(Sg(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&ag(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Me(e,t,o,i,n,null))}var lw={};function cw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||Me(e,t,d,null,i,p)}}for(var f in i){var d=i[f];if(p=n[f],i.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(pe=!0),a=d;break;case"name":d!==p&&(pe=!0),s=d;break;case"checked":d!==p&&(pe=!0),c=d;break;case"defaultChecked":d!==p&&(pe=!0),u=d;break;case"value":d!==p&&(pe=!0),r=d;break;case"defaultValue":d!==p&&(pe=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(et(137,t));break;default:d!==p&&Me(e,t,f,d,i,p)}}vm(e,r,o,l,c,u,a,s);return;case"select":d=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||Me(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(pe=!0),f=a;break;case"defaultValue":a!==l&&(pe=!0),o=a;break;case"multiple":a!==l&&(pe=!0),r=a;default:a!==l&&Me(e,t,s,a,i,l)}t=o,n=r,i=d,f!=null?po(e,!!n,f,!1):!!i!=!!n&&(t!=null?po(e,!!n,t,!0):po(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Me(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(pe=!0),f=s;break;case"defaultValue":s!==a&&(pe=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&Me(e,t,r,s,i,a)}Dx(e,f,d);return;case"option":for(var v in n)f=n[v],n.hasOwnProperty(v)&&f!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:Me(e,t,v,null,i,f));for(l in i)f=i[l],d=n[l],i.hasOwnProperty(l)&&f!==d&&(f!=null||d!=null)&&(l==="selected"?(f!==d&&(pe=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):Me(e,t,l,f,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!=null&&!i.hasOwnProperty(S)&&Me(e,t,S,null,i,f);for(c in i)if(f=i[c],d=n[c],i.hasOwnProperty(c)&&f!==d&&(f!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,t));break;default:Me(e,t,c,f,i,d)}return;default:if(Sg(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&ag(e,t,g,void 0,i,f);for(u in i)f=i[u],d=n[u],!i.hasOwnProperty(u)||f===d||f===void 0&&d===void 0||ag(e,t,u,f,i,d);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&Me(e,t,h,null,i,f);for(p in i)f=i[p],d=n[p],!i.hasOwnProperty(p)||f===d||f==null&&d==null||Me(e,t,p,f,i,d)}function Fy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Fy(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,p=l.initiatorType;u&&Fy(p)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var rg=null,og=null;function rc(e){return e.nodeType===9?e:e.ownerDocument}function Hy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function BM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function zM(e,t,n,i){return n=rc(n).createElement(e),n[_n]=i,n[Kn]=t,Mn(n,e,t),fn(n),n}function lg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var nm=null;function fw(){var e=window.event;return e&&e.type==="popstate"?e===nm?!1:(nm=e,!0):(nm=null,!1)}var o0=typeof setTimeout=="function"?setTimeout:void 0,hw=typeof clearTimeout=="function"?clearTimeout:void 0,Gy=typeof Promise=="function"?Promise:void 0,Vy=typeof requestAnimationFrame=="function"?requestAnimationFrame:o0,dw=typeof queueMicrotask=="function"?queueMicrotask:typeof Gy<"u"?function(e){return Gy.resolve(null).then(e).catch(pw)}:o0;function pw(e){setTimeout(function(){throw e})}function Ba(e){return e==="head"}function ky(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Io(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")sm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,sm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[mc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&sm(e.ownerDocument.body);n=s}while(n);Io(t)}function Xy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function FM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function HM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function GM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function cg(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return GM(t,n,e)}function mw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return GM(t,n,e)}function gw(e){return e.documentElement.clientHeight}function vw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function _w(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var f=c.defaultView,d=f.navigation&&f.navigation.transition,v=c.fonts.status;i();var S=[];if(v==="loaded"&&(gw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),v=S.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var y=g[m];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(h+=$M(y),h>hf){S.length=v;break}y=new Promise(vw.bind(y)),S.push(y)}}}if(0<S.length)return f=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,f]):f).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var v=f[d],S=v.effect,g=S.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(v),v=S.getKeyframes();for(var h=g=void 0,m=!0,y=0;y<v.length;y++){var x=v[y],E=x.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=x.height,h===void 0)h=E;else if(h!==E){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&h!==void 0&&(S.setKeyframes(v),m=getComputedStyle(S.target,S.pseudoElement),m.width!==g||m.height!==h)&&(m=v[0],m.width=g,m.height=h,m=v[v.length-1],m.width=g,m.height=h,S.setKeyframes(v))}}r()},function(f){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&l(f)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function lr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}lr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ce({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};lr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function VM(e){return{name:e,group:new lr("group",e),imagePair:new lr("image-pair",e),old:new lr("old",e),new:new lr("new",e)}}function ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(kM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Do(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Jn(this._fragmentFiber.child,!1,yw,e,o,i)}this._eventListeners=a}};function yw(e,t,n,i){return en(e).addEventListener(t,n,i),!1}ci.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=kM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Do(s.optionsOrUseCapture),Jn(this._fragmentFiber.child,!1,xw,e,n,s),i.splice(t,1),a!==null&&a()}};function xw(e,t,n,i){return en(e).removeEventListener(t,n,i),!1}function Do(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Wy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function kM(e,t,n,i){if(e.length===0)return-1;i=Wy(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Wy(a.optionsOrUseCapture)===i)return s}return-1}ci.prototype.dispatchEvent=function(e){var t=Mr(this._fragmentFiber);if(t===null)return!0;t=en(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Do(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Do(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ci.prototype.focus=function(e){Jn(this._fragmentFiber.child,!0,XM,e,void 0,void 0)};function XM(e,t){return e.tag===6?!1:(e=en(e),Lw(e,t))}ci.prototype.focusLast=function(e){var t=[];Jn(this._fragmentFiber.child,!0,l0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!XM(t[n],e);n--);};function l0(e,t){return t.push(e),!1}ci.prototype.blur=function(){var e=Mr(this._fragmentFiber);e!==null&&(e=en(e),e=rc(e).activeElement,e!==null&&Jn(this._fragmentFiber.child,!1,Sw,e,void 0,void 0))};function Sw(e,t){return e.tag===6?!1:(e=en(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Jn(this._fragmentFiber.child,!1,Mw,e,void 0,void 0)};function Mw(e,t){return e.tag===6||(e=en(e),t.observe(e)),!1}ci.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Jn(this._fragmentFiber.child,!1,bw,e,void 0,void 0);for(var n=t=0;n<Gi.length;n++){var i=Gi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Gi[t++]=i}Gi.length=t}};function bw(e,t){return e.tag===6||(e=en(e),t.unobserve(e)),!1}var Gi=[],im=!1;function Tw(e,t,n){Gi.push({fragmentInstance:e,observer:t,instance:n}),im||(im=!0,Uw(function(){im=!1;var i=Gi;Gi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}ci.prototype.getClientRects=function(){var e=[];return Jn(this._fragmentFiber.child,!1,Ew,e,void 0,void 0),e};function Ew(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=en(e),t.push.apply(t,e.getClientRects());return!1}ci.prototype.getRootNode=function(e){var t=Mr(this._fragmentFiber);return t===null?this:en(t).getRootNode(e)};ci.prototype.compareDocumentPosition=function(e){var t=Mr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Jn(this._fragmentFiber.child,!1,l0,n,void 0,void 0);var i=en(t);if(n.length===0){if(n=i,T_(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=hx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=en(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=en(n[0]),s=en(n[n.length-1]);var a=T_(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Aw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Aw(e,t,n,i,s){var a=or(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Mr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=rm(n,a,E_),t===null?t=!1:(Jn(t,!0,nE,a,n),a=to,to=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=rm(i,a,E_),t===null?t=!1:(Jn(t,!0,iE,a,i),a=to,am=to=null,t=a!==null)),t):!1}function qy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(et(566));var t=[];Jn(this._fragmentFiber.child,!1,l0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=hx(this._fragmentFiber);if(i=n?i[1]||i[0]||Mr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=en(i),qy(e,n);return}if(i=en(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=en(s),qy(s,n)):en(s).scrollIntoView(e),i+=n?-1:1}};function ww(e,t){return e=en(e),WM(e,t),!1}function WM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function qM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Do(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Gi.length;o++){var l=Gi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Gi[r++]=l)}Gi.length=r,a.observe(e)}),WM(e,t))}function Rw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Do(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Tw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ug(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ug(n),Wf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Cw(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[mc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function Nw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function YM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ri(e.nextSibling),e===null))return null;return e}function fg(e){return e.data==="$?"||e.data==="$~"}function c0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Dw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ri(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var hg=null;function Yy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ri(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Zy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Lw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Uw(e){Vy(function(){Vy(function(t){return e(t)})})}function ZM(e,t,n){switch(t=rc(n),e){case"html":if(e=t.documentElement,!e)throw Error(et(452));return e;case"head":if(e=t.head,!e)throw Error(et(453));return e;case"body":if(e=t.body,!e)throw Error(et(454));return e;default:throw Error(et(451))}}function JM(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Me(e,t,i,null,lw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===us&&(e.onclick=null),Wf(e)}function sm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wf(e)}var Ci=new Map,Jy=new Set;function oc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ws=ve.d;ve.d={f:Ow,r:Iw,D:Pw,C:Bw,L:zw,m:Fw,X:Gw,S:Hw,M:Vw};function Ow(){var e=Ws.f(),t=ah();return e||t}function Iw(e){var t=Bo(e);t!==null&&t.tag===5&&t.type==="form"?US(t):Ws.r(e)}var Go=typeof document>"u"?null:document;function KM(e,t,n){var i=Go;if(i&&typeof t=="string"&&t){var s=Ei(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Jy.has(s)||(Jy.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Mn(t,"link",e),fn(t),i.head.appendChild(t)))}}function Pw(e){Ws.D(e),KM("dns-prefetch",e,null)}function Bw(e,t){Ws.C(e,t),KM("preconnect",e,t)}function zw(e,t,n){Ws.L(e,t,n);var i=Go;if(i&&e&&t){var s='link[rel="preload"][as="'+Ei(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ei(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ei(n.imageSizes)+'"]')):s+='[href="'+Ei(e)+'"]';var a=s;switch(t){case"style":a=Lo(e);break;case"script":a=Vo(e)}if(!(Ci.has(a)||(e=Ce({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ci.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Sc(a))||t==="script"&&i.querySelector(Mc(a))))){var r=i.createElement("link");Mn(r,"link",e),t==="style"&&(r[yf]=!0,r.onload=r.onerror=function(){Ex(r)}),fn(r),i.head.appendChild(r)}}}function Fw(e,t){Ws.m(e,t);var n=Go;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ei(i)+'"][href="'+Ei(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Vo(e)}if(!Ci.has(a)&&(e=Ce({rel:"modulepreload",href:e},t),Ci.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Mc(a)))return}i=n.createElement("link"),Mn(i,"link",e),fn(i),n.head.appendChild(i)}}}function Hw(e,t,n){Ws.S(e,t,n);var i=Go;if(i&&e){var s=ho(i).hoistableStyles,a=Lo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Sc(a)))o.loading=5;else{e=Ce({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ci.get(a))&&u0(e,n);var l=r=i.createElement("link");fn(l),Mn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,uf(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function Gw(e,t){Ws.X(e,t);var n=Go;if(n&&e){var i=ho(n).hoistableScripts,s=Vo(e),a=i.get(s);a||(a=n.querySelector(Mc(s)),a||(e=Ce({src:e,async:!0},t),(t=Ci.get(s))&&f0(e,t),a=n.createElement("script"),fn(a),Mn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Vw(e,t){Ws.M(e,t);var n=Go;if(n&&e){var i=ho(n).hoistableScripts,s=Vo(e),a=i.get(s);a||(a=n.querySelector(Mc(s)),a||(e=Ce({src:e,async:!0,type:"module"},t),(t=Ci.get(s))&&f0(e,t),a=n.createElement("script"),fn(a),Mn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Ky(e,t,n,i){var s=(s=Sa.current)?oc(s):null;if(!s)throw Error(et(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Lo(n.href),t=ho(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Lo(n.href);var a=ho(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Sc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ci.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ci.set(e,a)),kw(s,e,a,r.state))),t&&i===null)throw Error(et(528,""));return r}if(t&&i!==null)throw Error(et(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Vo(n),t=ho(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,e))}}function Lo(e){return'href="'+Ei(e)+'"'}function Sc(e){return'link[rel="stylesheet"]['+e+"]"}function QM(e){return Ce({},e,{"data-precedence":e.precedence,precedence:null})}function kw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[yf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[yf]=!0,t.onload=t.onerror=Ex.bind(null,t),Mn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Vo(e){return'[src="'+Ei(e)+'"]'}function Mc(e){return"script[async]"+e}function Qy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ei(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var s=Ce({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Mn(i,"style",s),uf(i,n.precedence,e),t.instance=i;case"stylesheet":s=Lo(n.href);var a=e.querySelector(Sc(s));if(a)return t.state.loading|=4,t.instance=a,fn(a),a;i=QM(n),(s=Ci.get(s))&&u0(i,s),a=(e.ownerDocument||e).createElement("link"),fn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Mn(a,"link",i),t.state.loading|=4,uf(a,n.precedence,e),t.instance=a;case"script":return a=Vo(n.src),(s=e.querySelector(Mc(a)))?(t.instance=s,fn(s),s):(i=n,(s=Ci.get(a))&&(i=Ce({},n),f0(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),fn(s),Mn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(et(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,uf(i,n.precedence,e));return t.instance}function uf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function u0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function f0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ff=null;function jy(e,t,n){if(ff===null){var i=new Map,s=ff=new Map;s.set(n,i)}else s=ff,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[mc]||a[_n]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function dg(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Xw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function $y(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function jM(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function $M(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function tx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=$M(t),e.suspenseyImages.push(t)),e=Yw.bind(e),t.decode().then(e,e))}function Ww(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Lo(i.href),a=t.querySelector(Sc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=lc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,fn(a);return}a=t.ownerDocument||t,i=QM(i),(s=Ci.get(s))&&u0(i,s),a=a.createElement("link"),fn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Mn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=lc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hf=0;function qw(e,t){return e.stylesheets&&e.count===0&&df(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&df(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&hf===0&&(hf=62500*uw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&df(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>hf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function tb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)df(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function lc(){this.count--,tb(this)}function Yw(){this.imgCount--,tb(this)}var Vf=null;function df(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vf=new Map,t.forEach(Zw,e),Vf=null,lc.call(e))}function Zw(e,t){if(!(t.state.loading&4)){var n=Vf.get(e);if(n)var i=n.get(null);else{n=new Map,Vf.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=lc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Uo={$$typeof:cs,Provider:null,Consumer:null,_currentValue:cr,_currentValue2:cr,_threadCount:0};function Jw(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lp(0),this.hiddenUpdates=Lp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function eb(e,t,n,i,s,a,r,o,l,c,u,p){return e=new Jw(e,t,n,r,l,c,u,p,o),t=1,a===!0&&(t|=24),a=Yn(3,null,null,t),e.current=a,a.stateNode=e,t=Dg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Og(a),e}function nb(e){return e?(e=lo,e):lo}function ib(e,t,n,i,s,a){s=nb(s),i.context===null?i.context=s:i.pendingContext=s,i=ba(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ta(e,i,t),n!==null&&(Zn(n,e,t),Hl(n,e,t))}function ex(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function h0(e,t){ex(e,t),(e=e.alternate)&&ex(e,t)}function sb(e){if(e.tag===13||e.tag===31){var t=Er(e,67108864);t!==null&&Zn(t,e,67108864),h0(e,67108864)}}function nx(e){if(e.tag===13||e.tag===31){var t=oi();t=yg(t);var n=Er(e,t);n!==null&&Zn(n,e,t),h0(e,t)}}var Oo=!0;function Kw(e,t,n,i){var s=Vt.T;Vt.T=null;var a=ve.p;try{ve.p=2,d0(e,t,n,i)}finally{ve.p=a,Vt.T=s}}function Qw(e,t,n,i){var s=Vt.T;Vt.T=null;var a=ve.p;try{ve.p=8,d0(e,t,n,i)}finally{ve.p=a,Vt.T=s}}function d0(e,t,n,i){if(Oo){var s=pg(i);if(s===null)em(e,t,i,kf,n),ix(e,i);else if($w(s,e,t,n,i))i.stopPropagation();else if(ix(e,i),t&4&&-1<jw.indexOf(e)){for(;s!==null;){var a=Bo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=sr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ri(r);o.entanglements[1]|=l,r&=~l}vs(a),(ge&6)===0&&(Bf=si()+500,xc(0,!1))}}break;case 31:case 13:o=Er(a,2),o!==null&&Zn(o,a,2),ah(),h0(a,2)}if(a=pg(i),a===null&&em(e,t,i,kf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else em(e,t,i,null,n)}}function pg(e){return e=Mg(e),p0(e)}var kf=null;function p0(e){if(kf=null,e=or(e),e!==null){var t=fc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=cx(t),e!==null)return e;e=null}else if(n===31){if(e=ux(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return kf=e,null}function ab(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(hE()){case gx:return 2;case vx:return 8;case _f:case dE:return 32;case _x:return 268435456;default:return 32}default:return 32}}var mg=!1,Ra=null,Ca=null,Na=null,cc=new Map,uc=new Map,pa=[],jw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ix(e,t){switch(e){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":cc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":uc.delete(t.pointerId)}}function Cl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Bo(t),t!==null&&sb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function $w(e,t,n,i,s){switch(t){case"focusin":return Ra=Cl(Ra,e,t,n,i,s),!0;case"dragenter":return Ca=Cl(Ca,e,t,n,i,s),!0;case"mouseover":return Na=Cl(Na,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return cc.set(a,Cl(cc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,uc.set(a,Cl(uc.get(a)||null,e,t,n,i,s)),!0}return!1}function rb(e){var t=or(e.target);if(t!==null){var n=fc(t);if(n!==null){if(t=n.tag,t===13){if(t=cx(n),t!==null){e.blockedOn=t,C_(e.priority,function(){nx(n)});return}}else if(t===31){if(t=ux(n),t!==null){e.blockedOn=t,C_(e.priority,function(){nx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=pg(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);_m=i,n.target.dispatchEvent(i),_m=null}else return t=Bo(n),t!==null&&sb(t),e.blockedOn=n,!1;t.shift()}return!0}function sx(e,t,n){pf(e)&&n.delete(t)}function tR(){mg=!1,Ra!==null&&pf(Ra)&&(Ra=null),Ca!==null&&pf(Ca)&&(Ca=null),Na!==null&&pf(Na)&&(Na=null),cc.forEach(sx),uc.forEach(sx)}function Yu(e,t){e.blockedOn===t&&(e.blockedOn=null,mg||(mg=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,tR)))}var Zu=null;function ax(e){Zu!==e&&(Zu=e,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Zu===e&&(Zu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(p0(i||n)===null)continue;break}var a=Bo(n);a!==null&&(e.splice(t,3),t-=3,Om(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Io(e){function t(l){return Yu(l,e)}Ra!==null&&Yu(Ra,e),Ca!==null&&Yu(Ca,e),Na!==null&&Yu(Na,e),cc.forEach(t),uc.forEach(t);for(var n=0;n<pa.length;n++){var i=pa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<pa.length&&(n=pa[0],n.blockedOn===null);)rb(n),n.blockedOn===null&&pa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Kn]||null;if(typeof a=="function")r||ax(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Kn]||null)o=r.formAction;else if(p0(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ax(n)}}}function ob(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function m0(e){this._internalRoot=e}lh.prototype.render=m0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(et(409));var n=t.current,i=oi();ib(n,i,e,t,null,null)};lh.prototype.unmount=m0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ib(e.current,2,null,e,null,null),ah(),t[Po]=null}};function lh(e){this._internalRoot=e}lh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<pa.length&&t!==0&&t<pa[n].priority;n++);pa.splice(n,0,e),n===0&&rb(e)}};var rx=ox.version;if(rx!=="19.3.1")throw Error(et(527,rx,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(et(188)):(e=Object.keys(e).join(","),Error(et(268,e)));return e=eE(t),e=e!==null?fx(e):null,e=e===null?null:e.stateNode,e};var eR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Vt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Nl.isDisabled&&Nl.supportsFiber))try{hc=Nl.inject(eR),ai=Nl}catch{}var Nl;ch.createRoot=function(e,t){if(!lx(e))throw Error(et(299));var n=!1,i="",s=GS,a=VS,r=kS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=eb(e,1,!1,null,null,n,i,null,s,a,r,ob),e[Po]=t.current,r0(e),new m0(t)};ch.hydrateRoot=function(e,t,n){if(!lx(e))throw Error(et(299));var i=!1,s="",a=GS,r=VS,o=kS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=eb(e,1,!0,t,n??null,i,s,l,a,r,o,ob),t.context=nb(null),n=t.current,i=oi(),i=yg(i),s=ba(i),s.callback=null,Ta(n,s,i),n=i,t.current.lanes=n,pc(t,n),vs(t),e[Po]=t.current,r0(e),new lh(t)};ch.version="19.3.1"});var fb=ns((VL,ub)=>{"use strict";function cb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cb)}catch(e){console.error(e)}}cb(),ub.exports=lb()});var yT=ns(fp=>{"use strict";var vL=Symbol.for("react.transitional.element"),_L=Symbol.for("react.fragment");function _T(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:vL,type:e,key:i,ref:t!==void 0?t:null,props:n}}fp.Fragment=_L;fp.jsx=_T;fp.jsxs=_T});var Gv=ns((bP,xT)=>{"use strict";xT.exports=yT()});var bT=Su(fb());var ie=Su(Au());var Fb=0,K0=1,Hb=2;var su=1,Gb=2,hl=3,Ja=0,kn=1,Ii=2,Br=0,dl=1,Q0=2,j0=3,$0=4,Vb=5;var zr=100,kb=101,Xb=102,Wb=103,qb=104,Yb=200,Zb=201,Jb=202,Kb=203,tv=204,ev=205,Qb=206,jb=207,$b=208,t1=209,e1=210,n1=211,i1=212,s1=213,a1=214,Oh=0,Ih=1,Ph=2,il=3,Bh=4,zh=5,Fh=6,Hh=7,nv=0,r1=1,o1=2,Ts=0,iv=1,sv=2,av=3,rv=4,ov=5,lv=6,cv=7;var uv=300,Fr=301,pl=302,vd=303,_d=304,Gh=1e3,xs=1001,Vh=1002,pn=1003,l1=1004;var au=1005;var Hn=1006,yd=1007;var ea=1008;var gi=1009,fv=1010,hv=1011,ml=1012,xd=1013,Ki=1014,Qi=1015,ji=1016,Sd=1017,Md=1018,Hr=1020,dv=35902,pv=35899,mv=1021,gv=1022,$i=1023,js=1026,na=1027,vv=1028,bd=1029,Ka=1030,Td=1031;var Ed=1033,ru=33776,ou=33777,lu=33778,cu=33779,Ad=35840,wd=35841,Rd=35842,Cd=35843,Nd=36196,Dd=37492,Ld=37496,Ud=37488,Od=37489,uu=37490,Id=37491,Pd=37808,Bd=37809,zd=37810,Fd=37811,Hd=37812,Gd=37813,Vd=37814,kd=37815,Xd=37816,Wd=37817,qd=37818,Yd=37819,Zd=37820,Jd=37821,Kd=36492,Qd=36494,jd=36495,$d=36283,tp=36284,fu=36285,ep=36286;var Dc=2300,kh=2301,Lh=2302,H0=2303,G0=2400,V0=2401,k0=2402;var c1=3200;var _v=0,u1=1,ia="",Dn="srgb",Lc="srgb-linear",Uc="linear",xe="srgb";var Uh=7680;var f1=519,h1=512,d1=513,p1=514,yv=515,m1=516,g1=517,xv=518,Sv=519,v1=35044;var Mv="300 es",Di=2e3,Oc=2001;function nR(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function iR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ic(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _1(){let e=Ic("canvas");return e.style.display="block",e}var hb={},sl=null;function bv(...e){let t="THREE."+e.shift();sl?sl("log",t,...e):console.log(t,...e)}function y1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Gt(...e){e=y1(e);let t="THREE."+e.shift();if(sl)sl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function kt(...e){e=y1(e);let t="THREE."+e.shift();if(sl)sl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Rc(...e){let t=e.join(" ");t in hb||(hb[t]=!0,Gt(...e))}function x1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var S1={[Oh]:Oh,[Ph]:Fh,[Bh]:Bh,[il]:zh,[Ih]:Ih,[Fh]:Ph,[Hh]:Hh,[zh]:il},Ss=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g0=Math.PI/180,Xh=180/Math.PI;function gl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function sR(e,t){return(e%t+t)%t}function v0(e,t,n){return(1-n)*e+n*t}function M1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Tv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aR(e,t){if(t.constructor===Float32Array)return e;let n=Tv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function rR(e,t){if(t.constructor===Float32Array)return e;let n=Tv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var St=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ms=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],f=a[r+0],d=a[r+1],v=a[r+2],S=a[r+3];if(p!==S||l!==f||c!==d||u!==v){let g=l*f+c*d+u*v+p*S;g<0&&(f=-f,d=-d,v=-v,S=-S,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),y=Math.sin(m);h=Math.sin(h*m)/y,o=Math.sin(o*m)/y,l=l*h+f*o,c=c*h+d*o,u=u*h+v*o,p=p*h+S*o}else{l=l*h+f*o,c=c*h+d*o,u=u*h+v*o,p=p*h+S*o;let m=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=m,c*=m,u*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],f=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+u*p+l*d-c*f,t[n+1]=l*v+u*f+c*p-o*d,t[n+2]=c*v+u*d+o*f-l*p,t[n+3]=u*v-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),f=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=f*u*p+c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p-f*d*v;break;case"YXZ":this._x=f*u*p+c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p+f*d*v;break;case"ZXY":this._x=f*u*p-c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p-f*d*v;break;case"ZYX":this._x=f*u*p-c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p+f*d*v;break;case"YZX":this._x=f*u*p+c*d*v,this._y=c*d*p+f*u*v,this._z=c*u*v-f*d*p,this._w=c*u*p-f*d*v;break;case"XZY":this._x=f*u*p-c*d*v,this._y=c*d*p-f*u*v,this._z=c*u*v+f*d*p,this._w=c*u*p+f*d*v;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],f=i+o+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(db.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(db.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _0.copy(this).projectOnVector(t),this.sub(_0)}reflect(t){return this.sub(_0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_0=new P,db=new Ms,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],d=i[5],v=i[8],S=s[0],g=s[3],h=s[6],m=s[1],y=s[4],x=s[7],E=s[2],w=s[5],_=s[8];return a[0]=r*S+o*m+l*E,a[3]=r*g+o*y+l*w,a[6]=r*h+o*x+l*_,a[1]=c*S+u*m+p*E,a[4]=c*g+u*y+p*w,a[7]=c*h+u*x+p*_,a[2]=f*S+d*m+v*E,a[5]=f*g+d*y+v*w,a[8]=f*h+d*x+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*r-o*c,f=o*l-u*a,d=c*a-r*l,v=n*p+i*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=p*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*r)*S,t[3]=f*S,t[4]=(u*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=d*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(y0.makeScale(t,n)),this}rotate(t){return Rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(y0.makeRotation(-t)),this}translate(t,n){return Rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(y0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},y0=new Wt,pb=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mb=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oR(){let e={enabled:!0,workingColorSpace:Lc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===xe&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=nl(s.r),s.g=nl(s.g),s.b=nl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ia?Uc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Lc]:{primaries:t,whitePoint:i,transfer:Uc,toXYZ:pb,fromXYZ:mb,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:pb,fromXYZ:mb,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),e}var fe=oR();function Qs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function nl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ko,Wh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ko===void 0&&(ko=Ic("canvas")),ko.width=t.width,ko.height=t.height;let s=ko.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ko}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ic("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Qs(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qs(n[i]/255)*255):n[i]=Qs(n[i]);return{data:n,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lR=0,al=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lR++}),this.uuid=gl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(x0(s[r].image)):a.push(x0(s[r]))}else a=x0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function x0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var cR=0,S0=new P,Gn=class e extends Ss{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=xs,s=xs,a=Hn,r=ea,o=$i,l=gi,c=e.DEFAULT_ANISOTROPY,u=ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cR++}),this.uuid=gl(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(S0).x}get height(){return this.source.getSize(S0).y}get depth(){return this.source.getSize(S0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Gt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Gt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gh:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gh:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=uv;Gn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],v=l[9],S=l[2],g=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(h+1)/2,w=(u+f)/4,_=(p+S)/4,T=(v+g)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=w/i,a=_/i):x>E?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=w/s,a=T/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=_/a,s=T/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-S)*(p-S)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-S)/m,this.z=(f-u)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qh=class extends Ss{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Xe(0,0,t,n),this.scissorTest=!1,this.viewport=new Xe(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Gn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new al(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends qh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Pc=class extends Gn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yh=class extends Gn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g)}set(t,n,i,s,a,r,o,l,c,u,p,f,d,v,S,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=p,h[14]=f,h[3]=d,h[7]=v,h[11]=S,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Xo.setFromMatrixColumn(t,0).length(),a=1/Xo.setFromMatrixColumn(t,1).length(),r=1/Xo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=r*u,d=r*p,v=o*u,S=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=f-S*c,n[9]=-o*l,n[2]=S-f*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*u,d=l*p,v=c*u,S=c*p;n[0]=f+S*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*u,n[9]=-o,n[2]=d*o-v,n[6]=S+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*u,d=l*p,v=c*u,S=c*p;n[0]=f-S*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*u,n[9]=S-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*u,d=r*p,v=o*u,S=o*p;n[0]=l*u,n[4]=v*c-d,n[8]=f*c+S,n[1]=l*p,n[5]=S*c+f,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*u,n[4]=S-f*p,n[8]=v*p+d,n[1]=p,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=d*p+v,n[10]=f-S*p}else if(t.order==="XZY"){let f=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=f*p+S,n[5]=r*u,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*u,n[10]=S*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uR,t,fR)}lookAt(t,n,i){let s=this.elements;return ui.subVectors(t,n),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),za.crossVectors(i,ui),za.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),za.crossVectors(i,ui)),za.normalize(),uh.crossVectors(ui,za),s[0]=za.x,s[4]=uh.x,s[8]=ui.x,s[1]=za.y,s[5]=uh.y,s[9]=ui.y,s[2]=za.z,s[6]=uh.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],d=i[13],v=i[2],S=i[6],g=i[10],h=i[14],m=i[3],y=i[7],x=i[11],E=i[15],w=s[0],_=s[4],T=s[8],I=s[12],C=s[1],N=s[5],F=s[9],W=s[13],D=s[2],X=s[6],J=s[10],z=s[14],st=s[3],q=s[7],K=s[11],it=s[15];return a[0]=r*w+o*C+l*D+c*st,a[4]=r*_+o*N+l*X+c*q,a[8]=r*T+o*F+l*J+c*K,a[12]=r*I+o*W+l*z+c*it,a[1]=u*w+p*C+f*D+d*st,a[5]=u*_+p*N+f*X+d*q,a[9]=u*T+p*F+f*J+d*K,a[13]=u*I+p*W+f*z+d*it,a[2]=v*w+S*C+g*D+h*st,a[6]=v*_+S*N+g*X+h*q,a[10]=v*T+S*F+g*J+h*K,a[14]=v*I+S*W+g*z+h*it,a[3]=m*w+y*C+x*D+E*st,a[7]=m*_+y*N+x*X+E*q,a[11]=m*T+y*F+x*J+E*K,a[15]=m*I+y*W+x*z+E*it,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],d=t[14],v=t[3],S=t[7],g=t[11],h=t[15],m=l*d-c*f,y=o*d-c*p,x=o*f-l*p,E=r*d-c*u,w=r*f-l*u,_=r*p-o*u;return n*(S*m-g*y+h*x)-i*(v*m-g*E+h*w)+s*(v*y-S*E+h*_)-a*(v*x-S*w+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],d=t[11],v=t[12],S=t[13],g=t[14],h=t[15],m=n*o-i*r,y=n*l-s*r,x=n*c-a*r,E=i*l-s*o,w=i*c-a*o,_=s*c-a*l,T=u*S-p*v,I=u*g-f*v,C=u*h-d*v,N=p*g-f*S,F=p*h-d*S,W=f*h-d*g,D=m*W-y*F+x*N+E*C-w*I+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return t[0]=(o*W-l*F+c*N)*X,t[1]=(s*F-i*W-a*N)*X,t[2]=(S*_-g*w+h*E)*X,t[3]=(f*w-p*_-d*E)*X,t[4]=(l*C-r*W-c*I)*X,t[5]=(n*W-s*C+a*I)*X,t[6]=(g*x-v*_-h*y)*X,t[7]=(u*_-f*x+d*y)*X,t[8]=(r*F-o*C+c*T)*X,t[9]=(i*C-n*F-a*T)*X,t[10]=(v*w-S*x+h*m)*X,t[11]=(p*x-u*w-d*m)*X,t[12]=(o*I-r*N-l*T)*X,t[13]=(n*N-i*I+s*T)*X,t[14]=(S*y-v*E-g*m)*X,t[15]=(u*E-p*y+f*m)*X,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,p=o+o,f=a*c,d=a*u,v=a*p,S=r*u,g=r*p,h=o*p,m=l*c,y=l*u,x=l*p,E=i.x,w=i.y,_=i.z;return s[0]=(1-(S+h))*E,s[1]=(d+x)*E,s[2]=(v-y)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+h))*w,s[6]=(g+m)*w,s[7]=0,s[8]=(v+y)*_,s[9]=(g-m)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Xo.set(s[0],s[1],s[2]).length(),o=Xo.set(s[4],s[5],s[6]).length(),l=Xo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Xi.copy(this);let c=1/r,u=1/o,p=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,n.setFromRotationMatrix(Xi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Di,l=!1){let c=this.elements,u=2*a/(n-t),p=2*a/(i-s),f=(n+t)/(n-t),d=(i+s)/(i-s),v,S;if(l)v=a/(r-a),S=r*a/(r-a);else if(o===Di)v=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Oc)v=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Di,l=!1){let c=this.elements,u=2/(n-t),p=2/(i-s),f=-(n+t)/(n-t),d=-(i+s)/(i-s),v,S;if(l)v=1/(r-a),S=r/(r-a);else if(o===Di)v=-2/(r-a),S=-(r+a)/(r-a);else if(o===Oc)v=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Xo=new P,Xi=new ke,uR=new P(0,0,0),fR=new P(1,1,1),za=new P,uh=new P,ui=new P,gb=new ke,vb=new Ms,bs=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return gb.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gb,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return vb.setFromEuler(this),this.setFromQuaternion(vb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var Bc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hR=0,_b=new P,Wo=new Ms,qs=new ke,fh=new P,bc=new P,dR=new P,pR=new Ms,yb=new P(1,0,0),xb=new P(0,1,0),Sb=new P(0,0,1),Mb={type:"added"},mR={type:"removed"},qo={type:"childadded",child:null},M0={type:"childremoved",child:null},Ui=class e extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hR++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new P,n=new bs,i=new Ms,s=new P(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Wt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Wo.setFromAxisAngle(t,n),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(t,n){return Wo.setFromAxisAngle(t,n),this.quaternion.premultiply(Wo),this}rotateX(t){return this.rotateOnAxis(yb,t)}rotateY(t){return this.rotateOnAxis(xb,t)}rotateZ(t){return this.rotateOnAxis(Sb,t)}translateOnAxis(t,n){return _b.copy(t).applyQuaternion(this.quaternion),this.position.add(_b.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(yb,t)}translateY(t){return this.translateOnAxis(xb,t)}translateZ(t){return this.translateOnAxis(Sb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?fh.copy(t):fh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(bc,fh,this.up):qs.lookAt(fh,bc,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),Wo.setFromRotationMatrix(qs),this.quaternion.premultiply(Wo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mb),qo.child=t,this.dispatchEvent(qo),qo.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(mR),M0.child=t,this.dispatchEvent(M0),M0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mb),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bc,t,dR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bc,pR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),p=r(t.shapes),f=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ui.DEFAULT_UP=new P(0,1,0);Ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},gR={type:"move"},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let g=n.getJointPose(S,i),h=this._getHandJoint(c,S);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gR)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},b1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},hh={h:0,s:0,l:0};function b0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ne=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=fe.workingColorSpace){if(t=sR(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=b0(r,a,t+1/3),this.g=b0(r,a,t),this.b=b0(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,n=Dn){function i(a){a!==void 0&&parseFloat(a)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Dn){let i=b1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}copyLinearToSRGB(t){return this.r=nl(t.r),this.g=nl(t.g),this.b=nl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return fe.workingToColorSpace(Nn.copy(this),t),Math.round(oe(Nn.r*255,0,255))*65536+Math.round(oe(Nn.g*255,0,255))*256+Math.round(oe(Nn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(Nn.copy(this),n);let i=Nn.r,s=Nn.g,a=Nn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(Nn.copy(this),n),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Dn){fe.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,i=Nn.g,s=Nn.b;return t!==Dn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Fa),this.setHSL(Fa.h+t,Fa.s+n,Fa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Fa),t.getHSL(hh);let i=v0(Fa.h,hh.h,n),s=v0(Fa.s,hh.s,n),a=v0(Fa.l,hh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ne;ne.NAMES=b1;var zc=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Wi=new P,Ys=new P,T0=new P,Zs=new P,Yo=new P,Zo=new P,bb=new P,E0=new P,A0=new P,w0=new P,R0=new Xe,C0=new Xe,N0=new Xe,ys=class e{constructor(t=new P,n=new P,i=new P){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Wi.subVectors(t,n),s.cross(Wi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Wi.subVectors(s,n),Ys.subVectors(i,n),T0.subVectors(t,n);let r=Wi.dot(Wi),o=Wi.dot(Ys),l=Wi.dot(T0),c=Ys.dot(Ys),u=Ys.dot(T0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let f=1/p,d=(c*l-o*u)*f,v=(r*u-o*l)*f;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zs.x),l.addScaledVector(r,Zs.y),l.addScaledVector(o,Zs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return R0.setScalar(0),C0.setScalar(0),N0.setScalar(0),R0.fromBufferAttribute(t,n),C0.fromBufferAttribute(t,i),N0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(R0,a.x),r.addScaledVector(C0,a.y),r.addScaledVector(N0,a.z),r}static isFrontFacing(t,n,i,s){return Wi.subVectors(i,n),Ys.subVectors(t,n),Wi.cross(Ys).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),Wi.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Yo.subVectors(s,i),Zo.subVectors(a,i),E0.subVectors(t,i);let l=Yo.dot(E0),c=Zo.dot(E0);if(l<=0&&c<=0)return n.copy(i);A0.subVectors(t,s);let u=Yo.dot(A0),p=Zo.dot(A0);if(u>=0&&p<=u)return n.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector(Yo,r);w0.subVectors(t,a);let d=Yo.dot(w0),v=Zo.dot(w0);if(v>=0&&d<=v)return n.copy(a);let S=d*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Zo,o);let g=u*v-d*p;if(g<=0&&p-u>=0&&d-v>=0)return bb.subVectors(a,s),o=(p-u)/(p-u+(d-v)),n.copy(s).addScaledVector(bb,o);let h=1/(g+S+f);return r=S*h,o=f*h,n.copy(i).addScaledVector(Yo,r).addScaledVector(Zo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ka=class{constructor(t=new P(1/0,1/0,1/0),n=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(qi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(qi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=qi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qi):qi.fromBufferAttribute(a,r),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dh.copy(i.boundingBox)),dh.applyMatrix4(t.matrixWorld),this.union(dh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tc),ph.subVectors(this.max,Tc),Jo.subVectors(t.a,Tc),Ko.subVectors(t.b,Tc),Qo.subVectors(t.c,Tc),Ha.subVectors(Ko,Jo),Ga.subVectors(Qo,Ko),wr.subVectors(Jo,Qo);let n=[0,-Ha.z,Ha.y,0,-Ga.z,Ga.y,0,-wr.z,wr.y,Ha.z,0,-Ha.x,Ga.z,0,-Ga.x,wr.z,0,-wr.x,-Ha.y,Ha.x,0,-Ga.y,Ga.x,0,-wr.y,wr.x,0];return!D0(n,Jo,Ko,Qo,ph)||(n=[1,0,0,0,1,0,0,0,1],!D0(n,Jo,Ko,Qo,ph))?!1:(mh.crossVectors(Ha,Ga),n=[mh.x,mh.y,mh.z],D0(n,Jo,Ko,Qo,ph))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Js=[new P,new P,new P,new P,new P,new P,new P,new P],qi=new P,dh=new ka,Jo=new P,Ko=new P,Qo=new P,Ha=new P,Ga=new P,wr=new P,Tc=new P,ph=new P,mh=new P,Rr=new P;function D0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Rr.fromArray(e,a);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=n.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $e=new P,gh=new St,vR=0,Zi=class extends Ss{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=v1,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=t!==void 0?Tv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)gh.fromBufferAttribute(this,n),gh.applyMatrix3(t),this.setXY(n,gh.x,gh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):aR(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):rR(t,this.array)}};var Fc=class extends Zi{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Hc=class extends Zi{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var sn=class extends Zi{constructor(t,n,i){super(new Float32Array(t),n,i)}},_R=new ka,Ec=new P,L0=new P,ol=class{constructor(t=new P,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):_R.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ec.subVectors(t,this.center);let n=Ec.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ec,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(L0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ec.copy(t.center).add(L0)),this.expandByPoint(Ec.copy(t.center).sub(L0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yR=0,Ni=new ke,U0=new Ui,jo=new P,fi=new ka,Ac=new ka,dn=new P,Ji=class e extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yR++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nR(t)?Hc:Fc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Wt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,n,i){return Ni.makeTranslation(t,n,i),this.applyMatrix4(Ni),this}scale(t,n,i){return Ni.makeScale(t,n,i),this.applyMatrix4(Ni),this}lookAt(t){return U0.lookAt(t),U0.updateMatrix(),this.applyMatrix4(U0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new sn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ka);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];fi.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ol);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Ac.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(fi.min,Ac.min),fi.expandByPoint(dn),dn.addVectors(fi.max,Ac.max),fi.expandByPoint(dn)):(fi.expandByPoint(Ac.min),fi.expandByPoint(Ac.max))}fi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)dn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(dn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(jo.fromBufferAttribute(t,c),dn.add(jo)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new P,l[I]=new P;let u=new P,p=new P,f=new P,d=new St,v=new St,S=new St,g=new P,h=new P;function m(I,C,N){c[I]=c[C]=c[N]=1,u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,N),d.fromBufferAttribute(a,I),v.fromBufferAttribute(a,C),S.fromBufferAttribute(a,N),p.sub(u),f.sub(u),v.sub(d),S.sub(d);let F=1/(v.x*S.y-S.x*v.y);isFinite(F)&&(g.copy(p).multiplyScalar(S.y).addScaledVector(f,-v.y).multiplyScalar(F),h.copy(f).multiplyScalar(v.x).addScaledVector(p,-S.x).multiplyScalar(F),o[I].add(g),o[C].add(g),o[N].add(g),l[I].add(h),l[C].add(h),l[N].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,C=y.length;I<C;++I){let N=y[I],F=N.start,W=N.count;for(let D=F,X=F+W;D<X;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new P,E=new P,w=new P,_=new P;function T(I){w.fromBufferAttribute(s,I),_.copy(w);let C=o[I];x.copy(C),x.sub(w.multiplyScalar(w.dot(C))).normalize(),E.crossVectors(_,C);let F=E.dot(l[I])<0?-1:1;r.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,C=i.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Zi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,a=new P,r=new P,o=new P,l=new P,c=new P,u=new P,p=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,g),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)dn.fromBufferAttribute(t,n),dn.normalize(),t.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*u;for(let h=0;h<u;h++)f[v++]=c[d++]}return new Zi(f,u,p)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=t(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],p=a[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var O0=new P,xR=new P,SR=new Wt,Yi=class{constructor(t=new P(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=O0.subVectors(i,n).cross(xR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(O0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||SR.getNormalMatrix(t),s=this.coplanarPoint(O0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},MR=0,Lr=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:MR++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=dl,this.side=Ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tv,this.blendDst=ev,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=il,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uh,this.stencilZFail=Uh,this.stencilZPass=Uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Gt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Gt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ks=new P,I0=new P,vh=new P,_h=new P,Zh=class{constructor(t=new P,n=new P(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ks)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ks.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ks.copy(this.origin).addScaledVector(this.direction,n),Ks.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){I0.copy(t).add(n).multiplyScalar(.5),vh.copy(n).sub(t).normalize(),_h.copy(this.origin).sub(I0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(vh),o=_h.dot(this.direction),l=-_h.dot(vh),c=_h.lengthSq(),u=Math.abs(1-r*r),p,f,d,v;if(u>0)if(p=r*l-o,f=r*o-l,v=a*u,p>=0)if(f>=-v)if(f<=v){let S=1/u;p*=S,f*=S,d=p*(p+r*f+2*o)+f*(r*p+f+2*l)+c}else f=a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f=-a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-v?(p=Math.max(0,-(-r*a+o)),f=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+f*(f+2*l)+c):f<=v?(p=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(p=Math.max(0,-(r*a+o)),f=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+f*(f+2*l)+c);else f=r>0?-a:a,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(I0).addScaledVector(vh,f),d}intersectSphere(t,n){if(t.radius<0)return null;Ks.subVectors(t.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(a=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(a=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ks)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-r.x,f=t.y-r.y,d=t.z-r.z,v=n.x-r.x,S=n.y-r.y,g=n.z-r.z,h=i.x-r.x,m=i.y-r.y,y=i.z-r.z,x=Math.abs(l),E=Math.abs(c),w=Math.abs(u),_,T,I,C,N,F,W,D,X,J,z,st;if(x>=E&&x>=w?(I=l,F=p,X=v,st=h,l>=0?(_=c,T=u,C=f,N=d,W=S,D=g,J=m,z=y):(_=u,T=c,C=d,N=f,W=g,D=S,J=y,z=m)):E>=w?(I=c,F=f,X=S,st=m,c>=0?(_=u,T=l,C=d,N=p,W=g,D=v,J=y,z=h):(_=l,T=u,C=p,N=d,W=v,D=g,J=h,z=y)):(I=u,F=d,X=g,st=y,u>=0?(_=l,T=c,C=p,N=f,W=v,D=S,J=h,z=m):(_=c,T=l,C=f,N=p,W=S,D=v,J=m,z=h)),I===0)return null;let q=_/I,K=T/I,it=1/I,wt=C-q*F,It=N-K*F,Q=W-q*X,xt=D-K*X,Et=J-q*st,At=z-K*st,mt=Et*xt-At*Q,Ct=wt*At-It*Et,Ee=Q*It-xt*wt;if(s){if(mt<0||Ct<0||Ee<0)return null}else if((mt<0||Ct<0||Ee<0)&&(mt>0||Ct>0||Ee>0))return null;let Bt=mt+Ct+Ee;if(Bt===0)return null;let Yt=it*(mt*F+Ct*X+Ee*st);return(Bt>0?Yt<0:Yt>0)?null:this.at(Yt/Bt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xa=class extends Lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=nv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tb=new ke,Cr=new Zh,yh=new ol,Eb=new P,xh=new P,Sh=new P,Mh=new P,P0=new P,bh=new P,Ab=new P,Th=new P,Vn=class extends Ui{constructor(t=new Ji,n=new Xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){bh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(P0.fromBufferAttribute(p,t),r?bh.addScaledVector(P0,u):bh.addScaledVector(P0.sub(n),u))}n.add(bh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yh.copy(i.boundingSphere),yh.applyMatrix4(a),Cr.copy(t.ray).recast(t.near),!(yh.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(yh,Eb)===null||Cr.origin.distanceToSquared(Eb)>(t.far-t.near)**2))&&(Tb.copy(a).invert(),Cr.copy(t.ray).applyMatrix4(Tb),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Cr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=f.length;v<S;v++){let g=f[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let w=o.getX(x),_=o.getX(x+1),T=o.getX(x+2);s=Eh(this,h,t,i,c,u,p,w,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=Eh(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,S=f.length;v<S;v++){let g=f[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let w=x,_=x+1,T=x+2;s=Eh(this,h,t,i,c,u,p,w,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=v,h=S;g<h;g+=3){let m=g,y=g+1,x=g+2;s=Eh(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function bR(e,t,n,i,s,a,r,o){let l;if(t.side===kn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ja,o),l===null)return null;Th.copy(o),Th.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Th);return c<n.near||c>n.far?null:{distance:c,point:Th.clone(),object:e}}function Eh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,xh),e.getVertexPosition(l,Sh),e.getVertexPosition(c,Mh);let u=bR(e,t,n,i,xh,Sh,Mh,Ab);if(u){let p=new P;ys.getBarycoord(Ab,xh,Sh,Mh,p),s&&(u.uv=ys.getInterpolatedAttribute(s,o,l,c,p,new St)),a&&(u.uv1=ys.getInterpolatedAttribute(a,o,l,c,p,new St)),r&&(u.normal=ys.getInterpolatedAttribute(r,o,l,c,p,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};ys.getNormal(xh,Sh,Mh,f.normal),u.face=f,u.barycoord=p}return u}var Jh=class extends Gn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=pn,u=pn,p,f){super(null,r,o,l,c,u,s,a,p,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends Zi{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Nr=new ol,TR=new St(.5,.5),Ah=new P,Or=class{constructor(t=new Yi,n=new Yi,i=new Yi,s=new Yi,a=new Yi,r=new Yi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Di,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],f=a[6],d=a[7],v=a[8],S=a[9],g=a[10],h=a[11],m=a[12],y=a[13],x=a[14],E=a[15];if(s[0].setComponents(c-r,d-u,h-v,E-m).normalize(),s[1].setComponents(c+r,d+u,h+v,E+m).normalize(),s[2].setComponents(c+o,d+p,h+S,E+y).normalize(),s[3].setComponents(c-o,d-p,h-S,E-y).normalize(),i)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,d-f,h-g,E-x).normalize();else if(s[4].setComponents(c-l,d-f,h-g,E-x).normalize(),n===Di)s[5].setComponents(c+l,d+f,h+g,E+x).normalize();else if(n===Oc)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let n=TR.distanceTo(t.center);return Nr.radius=.7071067811865476+n,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ah.x=s.normal.x>0?t.max.x:t.min.x,Ah.y=s.normal.y>0?t.max.y:t.min.y,Ah.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ah)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wb=new ke,Kh=class e{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];wb.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Or),i[s].setFromProjectionMatrix(wb,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Or),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Gc=class extends Gn{constructor(t=[],n=Fr,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends Gn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends Gn{constructor(t,n,i=Ki,s,a,r,o=pn,l=pn,c,u=js,p=1){if(u!==js&&u!==na)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:p};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new al(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},kc=class extends $s{constructor(t,n=Ki,i=Fr,s,a,r=pn,o=pn,l,c=js){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xc=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wa=class e extends Ji{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],f=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(p,2));function v(S,g,h,m,y,x,E,w,_,T,I){let C=x/_,N=E/T,F=x/2,W=E/2,D=w/2,X=_+1,J=T+1,z=0,st=0,q=new P;for(let K=0;K<J;K++){let it=K*N-W;for(let wt=0;wt<X;wt++){let It=wt*C-F;q[S]=It*m,q[g]=it*y,q[h]=D,c.push(q.x,q.y,q.z),q[S]=0,q[g]=0,q[h]=w>0?1:-1,u.push(q.x,q.y,q.z),p.push(wt/_),p.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let it=0;it<_;it++){let wt=f+it+X*K,It=f+it+X*(K+1),Q=f+(it+1)+X*(K+1),xt=f+(it+1)+X*K;l.push(wt,It,xt),l.push(It,Q,xt),st+=6}o.addGroup(d,st,I),d+=st,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wc=class e extends Ji{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],u=n/2,p=Math.PI/2*t,f=n,d=2*p+f,v=i*2+a,S=s+1,g=new P,h=new P;for(let m=0;m<=v;m++){let y=0,x=0,E=0,w=0;if(m<=i){let I=m/i,C=I*Math.PI/2;x=-u-t*Math.cos(C),E=t*Math.sin(C),w=-t*Math.cos(C),y=I*p}else if(m<=i+a){let I=(m-i)/a;x=-u+I*n,E=t,w=0,y=p+I*f}else{let I=(m-i-a)/i,C=I*Math.PI/2;x=u+t*Math.sin(C),E=t*Math.cos(C),w=t*Math.sin(C),y=p+f+I*p}let _=Math.max(0,Math.min(1,y/d)),T=0;m===0?T=.5/s:m===v&&(T=-.5/s);for(let I=0;I<=s;I++){let C=I/s,N=C*Math.PI*2,F=Math.sin(N),W=Math.cos(N);h.x=-E*W,h.y=x,h.z=E*F,o.push(h.x,h.y,h.z),g.set(-E*W,w,E*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+T,_)}if(m>0){let I=(m-1)*S;for(let C=0;C<s;C++){let N=I+C,F=I+C+1,W=m*S+C,D=m*S+C+1;r.push(N,F,W),r.push(F,D,W)}}}this.setIndex(r),this.setAttribute("position",new sn(o,3)),this.setAttribute("normal",new sn(l,3)),this.setAttribute("uv",new sn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],f=i[s+1]-u,d=(r-u)/f;return(s+d)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new St:new P);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new P,s=[],a=[],r=[],o=new P,l=new ke;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new P)}a[0]=new P,r[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(oe(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,v))}r[d].crossVectors(s[d],a[d])}if(n===!0){let d=Math.acos(oe(a[0].dot(a[t]),-1,1));d/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ll=class extends pi{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new St){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*p+this.aX,c=f*p+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qh=class extends ll{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ev(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+p)+(l-o)/p;f*=u,d*=u,s(r,o,f,d)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var Rb=new P,Cb=new P,B0=new Ev,z0=new Ev,F0=new Ev,jh=class extends pi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new P){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Cb.subVectors(s[0],s[1]).add(s[0]),c=Cb);let p=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Rb.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Rb),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),d),S=Math.pow(p.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),B0.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,v,S,g),z0.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,v,S,g),F0.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&(B0.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),z0.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),F0.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return i.set(B0.calc(l),z0.calc(l),F0.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nb(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function ER(e,t){let n=1-e;return n*n*t}function AR(e,t){return 2*(1-e)*e*t}function wR(e,t){return e*e*t}function Cc(e,t,n,i){return ER(e,t)+AR(e,n)+wR(e,i)}function RR(e,t){let n=1-e;return n*n*n*t}function CR(e,t){let n=1-e;return 3*n*n*e*t}function NR(e,t){return 3*(1-e)*e*e*t}function DR(e,t){return e*e*e*t}function Nc(e,t,n,i,s){return RR(e,t)+CR(e,n)+NR(e,i)+DR(e,s)}var qc=class extends pi{constructor(t=new St,n=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new St){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Nc(t,s.x,a.x,r.x,o.x),Nc(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends pi{constructor(t=new P,n=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new P){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Nc(t,s.x,a.x,r.x,o.x),Nc(t,s.y,a.y,r.y,o.y),Nc(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends pi{constructor(t=new St,n=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new St){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new St){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},td=class extends pi{constructor(t=new P,n=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new P){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new P){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zc=class extends pi{constructor(t=new St,n=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new St){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Cc(t,s.x,a.x,r.x),Cc(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ed=class extends pi{constructor(t=new P,n=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new P){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Cc(t,s.x,a.x,r.x),Cc(t,s.y,a.y,r.y),Cc(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new St){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(Nb(o,l.x,c.x,u.x,p.x),Nb(o,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new St().fromArray(s))}return this}},X0=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:jh,CubicBezierCurve:qc,CubicBezierCurve3:$h,EllipseCurve:ll,LineCurve:Yc,LineCurve3:td,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:ed,SplineCurve:Jc}),nd=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new X0[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new X0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kc=class extends nd{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Yc(this.currentPoint.clone(),new St(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new Zc(this.currentPoint.clone(),new St(t,n),new St(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new qc(this.currentPoint.clone(),new St(t,n),new St(i,s),new St(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Jc(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new ll(t,n,i,s,a,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ta=class extends Kc{constructor(t){super(t),this.uuid=gl(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Kc().fromJSON(s))}return this}};function LR(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=T1(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=BR(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,p=l;for(let f=n;f<s;f+=n){let d=e[f],v=e[f+1];d<o&&(o=d),v<l&&(l=v),d>u&&(u=d),v>p&&(p=v)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return Qc(a,r,n,o,l,c,0),r}function T1(e,t,n,i,s){let a;if(s===ZR(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=Db(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=Db(r/i|0,e[r],e[r+1],a);return a&&cl(a,a.next)&&($c(a),a=a.next),a}function Ir(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(cl(n,n.next)||Ve(n.prev,n,n.next)===0)){if($c(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Qc(e,t,n,i,s,a,r){if(!e)return;!r&&a&&VR(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?OR(e,i,s,a):UR(e)){t.push(l.i,e.i,c.i),$c(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=IR(Ir(e),t),Qc(e,t,n,i,s,a,2)):r===2&&PR(e,t,n,i,s,a):Qc(Ir(e),t,n,i,s,a,1);break}}}function UR(e){let t=e.prev,n=e,i=e.next;if(Ve(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),p=Math.min(o,l,c),f=Math.max(s,a,r),d=Math.max(o,l,c),v=i.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=p&&v.y<=d&&wc(s,o,a,l,r,c,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function OR(e,t,n,i){let s=e.prev,a=e,r=e.next;if(Ve(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,p=a.y,f=r.y,d=Math.min(o,l,c),v=Math.min(u,p,f),S=Math.max(o,l,c),g=Math.max(u,p,f),h=W0(d,v,t,n,i),m=W0(S,g,t,n,i),y=e.prevZ,x=e.nextZ;for(;y&&y.z>=h&&x&&x.z<=m;){if(y.x>=d&&y.x<=S&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&wc(o,u,l,p,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=S&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&wc(o,u,l,p,c,f,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=h;){if(y.x>=d&&y.x<=S&&y.y>=v&&y.y<=g&&y!==s&&y!==r&&wc(o,u,l,p,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=d&&x.x<=S&&x.y>=v&&x.y<=g&&x!==s&&x!==r&&wc(o,u,l,p,c,f,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function IR(e,t){let n=e;do{let i=n.prev,s=n.next.next;!cl(i,s)&&A1(i,n,n.next,s)&&jc(i,s)&&jc(s,i)&&(t.push(i.i,n.i,s.i),$c(n),$c(n.next),n=e=s),n=n.next}while(n!==e);return Ir(n)}function PR(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&WR(r,o)){let l=w1(r,o);r=Ir(r,r.next),l=Ir(l,l.next),Qc(r,t,n,i,s,a,0),Qc(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function BR(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=T1(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(XR(c))}s.sort(zR);for(let a=0;a<s.length;a++)n=FR(s[a],n);return n}function zR(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function FR(e,t){let n=HR(e,t);if(!n)return t;let i=w1(n,e);return Ir(i,i.next),Ir(n,n.next)}function HR(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(cl(e,n))return n;do{if(cl(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>a&&(a=p,r=n.x<n.next.x?n:n.next,p===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&E1(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);jc(n,e)&&(p<u||p===u&&(n.x>r.x||n.x===r.x&&GR(r,n)))&&(r=n,u=p)}n=n.next}while(n!==o);return r}function GR(e,t){return Ve(e.prev,e,t.prev)<0&&Ve(t.next,e,e.next)<0}function VR(e,t,n,i){let s=e;do s.z===0&&(s.z=W0(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,kR(s)}function kR(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function W0(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function XR(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function E1(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function wc(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&E1(e,t,n,i,s,a,r,o)}function WR(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!qR(e,t)&&(jc(e,t)&&jc(t,e)&&YR(e,t)&&(Ve(e.prev,e,t.prev)||Ve(e,t.prev,t))||cl(e,t)&&Ve(e.prev,e,e.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cl(e,t){return e.x===t.x&&e.y===t.y}function A1(e,t,n,i){let s=Rh(Ve(e,t,n)),a=Rh(Ve(e,t,i)),r=Rh(Ve(n,i,e)),o=Rh(Ve(n,i,t));return!!(s!==a&&r!==o||s===0&&wh(e,n,t)||a===0&&wh(e,i,t)||r===0&&wh(n,e,i)||o===0&&wh(n,t,i))}function wh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Rh(e){return e>0?1:e<0?-1:0}function qR(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&A1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function jc(e,t){return Ve(e.prev,e,e.next)<0?Ve(e,t,e.next)>=0&&Ve(e,e.prev,t)>=0:Ve(e,t,e.prev)<0||Ve(e,e.next,t)<0}function YR(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function w1(e,t){let n=q0(e.i,e.x,e.y),i=q0(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Db(e,t,n,i){let s=q0(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $c(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function q0(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ZR(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var Y0=class{static triangulate(t,n,i=2){return LR(t,n,i)}},Dr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];Lb(t),Ub(i,t);let r=t.length;n.forEach(Lb);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,Ub(i,n[l]);let o=Y0.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Lb(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ub(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var tu=class e extends Ji{constructor(t=new ta([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new sn(s,3)),this.setAttribute("uv",new sn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:d-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,h=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:JR,y,x=!1,E,w,_,T;if(h){y=h.getSpacedPoints(u),x=!0,f=!1;let nt=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(u,nt),w=new P,_=new P,T=new P}f||(g=0,d=0,v=0,S=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;if(!Dr.isClockWise(C)){C=C.reverse();for(let nt=0,ut=N.length;nt<ut;nt++){let ct=N[nt];Dr.isClockWise(ct)&&(N[nt]=ct.reverse())}}function W(nt){let ct=10000000000000001e-36,Tt=nt[0];for(let ht=1;ht<=nt.length;ht++){let Ft=ht%nt.length,Rt=nt[Ft],Zt=Rt.x-Tt.x,Qt=Rt.y-Tt.y,he=Zt*Zt+Qt*Qt,L=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Be=ct*L*L;if(he<=Be){nt.splice(Ft,1),ht--;continue}Tt=Rt}}W(C),N.forEach(W);let D=N.length,X=C;for(let nt=0;nt<D;nt++){let ut=N[nt];C=C.concat(ut)}function J(nt,ut,ct){return ut||kt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,ct)}let z=C.length;function st(nt,ut,ct){let Tt,ht,Ft,Rt=nt.x-ut.x,Zt=nt.y-ut.y,Qt=ct.x-nt.x,he=ct.y-nt.y,L=Rt*Rt+Zt*Zt,Be=Rt*he-Zt*Qt;if(Math.abs(Be)>Number.EPSILON){let jt=Math.sqrt(L),_e=Math.sqrt(Qt*Qt+he*he),dt=ut.x-Zt/jt,Ie=ut.y+Rt/jt,Pt=ct.x-he/_e,zt=ct.y+Qt/_e,R=((Pt-dt)*he-(zt-Ie)*Qt)/(Rt*he-Zt*Qt);Tt=dt+Rt*R-nt.x,ht=Ie+Zt*R-nt.y;let M=Tt*Tt+ht*ht;if(M<=2)return new St(Tt,ht);Ft=Math.sqrt(M/2)}else{let jt=!1;Rt>Number.EPSILON?Qt>Number.EPSILON&&(jt=!0):Rt<-Number.EPSILON?Qt<-Number.EPSILON&&(jt=!0):Math.sign(Zt)===Math.sign(he)&&(jt=!0),jt?(Tt=-Zt,ht=Rt,Ft=Math.sqrt(L)):(Tt=Rt,ht=Zt,Ft=Math.sqrt(L/2))}return new St(Tt/Ft,ht/Ft)}let q=[];for(let nt=0,ut=X.length,ct=ut-1,Tt=nt+1;nt<ut;nt++,ct++,Tt++)ct===ut&&(ct=0),Tt===ut&&(Tt=0),q[nt]=st(X[nt],X[ct],X[Tt]);let K=[],it,wt=q.concat();for(let nt=0,ut=D;nt<ut;nt++){let ct=N[nt];it=[];for(let Tt=0,ht=ct.length,Ft=ht-1,Rt=Tt+1;Tt<ht;Tt++,Ft++,Rt++)Ft===ht&&(Ft=0),Rt===ht&&(Rt=0),it[Tt]=st(ct[Tt],ct[Ft],ct[Rt]);K.push(it),wt=wt.concat(it)}let It;if(g===0)It=Dr.triangulateShape(X,N);else{let nt=[],ut=[];for(let ct=0;ct<g;ct++){let Tt=ct/g,ht=d*Math.cos(Tt*Math.PI/2),Ft=v*Math.sin(Tt*Math.PI/2)+S;for(let Rt=0,Zt=X.length;Rt<Zt;Rt++){let Qt=J(X[Rt],q[Rt],Ft);Ct(Qt.x,Qt.y,-ht),Tt===0&&nt.push(Qt)}for(let Rt=0,Zt=D;Rt<Zt;Rt++){let Qt=N[Rt];it=K[Rt];let he=[];for(let L=0,Be=Qt.length;L<Be;L++){let jt=J(Qt[L],it[L],Ft);Ct(jt.x,jt.y,-ht),Tt===0&&he.push(jt)}Tt===0&&ut.push(he)}}It=Dr.triangulateShape(nt,ut)}let Q=It.length,xt=v+S;for(let nt=0;nt<z;nt++){let ut=f?J(C[nt],wt[nt],xt):C[nt];x?(_.copy(E.normals[0]).multiplyScalar(ut.x),w.copy(E.binormals[0]).multiplyScalar(ut.y),T.copy(y[0]).add(_).add(w),Ct(T.x,T.y,T.z)):Ct(ut.x,ut.y,0)}for(let nt=1;nt<=u;nt++)for(let ut=0;ut<z;ut++){let ct=f?J(C[ut],wt[ut],xt):C[ut];x?(_.copy(E.normals[nt]).multiplyScalar(ct.x),w.copy(E.binormals[nt]).multiplyScalar(ct.y),T.copy(y[nt]).add(_).add(w),Ct(T.x,T.y,T.z)):Ct(ct.x,ct.y,p/u*nt)}for(let nt=g-1;nt>=0;nt--){let ut=nt/g,ct=d*Math.cos(ut*Math.PI/2),Tt=v*Math.sin(ut*Math.PI/2)+S;for(let ht=0,Ft=X.length;ht<Ft;ht++){let Rt=J(X[ht],q[ht],Tt);Ct(Rt.x,Rt.y,p+ct)}for(let ht=0,Ft=N.length;ht<Ft;ht++){let Rt=N[ht];it=K[ht];for(let Zt=0,Qt=Rt.length;Zt<Qt;Zt++){let he=J(Rt[Zt],it[Zt],Tt);x?Ct(he.x,he.y+y[u-1].y,y[u-1].x+ct):Ct(he.x,he.y,p+ct)}}}Et(),At();function Et(){let nt=s.length/3;if(f){let ut=0,ct=z*ut;for(let Tt=0;Tt<Q;Tt++){let ht=It[Tt];Ee(ht[2]+ct,ht[1]+ct,ht[0]+ct)}ut=u+g*2,ct=z*ut;for(let Tt=0;Tt<Q;Tt++){let ht=It[Tt];Ee(ht[0]+ct,ht[1]+ct,ht[2]+ct)}}else{for(let ut=0;ut<Q;ut++){let ct=It[ut];Ee(ct[2],ct[1],ct[0])}for(let ut=0;ut<Q;ut++){let ct=It[ut];Ee(ct[0]+z*u,ct[1]+z*u,ct[2]+z*u)}}i.addGroup(nt,s.length/3-nt,0)}function At(){let nt=s.length/3,ut=0;mt(X,ut),ut+=X.length;for(let ct=0,Tt=N.length;ct<Tt;ct++){let ht=N[ct];mt(ht,ut),ut+=ht.length}i.addGroup(nt,s.length/3-nt,1)}function mt(nt,ut){let ct=nt.length;for(;--ct>=0;){let Tt=ct,ht=ct-1;ht<0&&(ht=nt.length-1);for(let Ft=0,Rt=u+g*2;Ft<Rt;Ft++){let Zt=z*Ft,Qt=z*(Ft+1),he=ut+Tt+Zt,L=ut+ht+Zt,Be=ut+ht+Qt,jt=ut+Tt+Qt;Bt(he,L,Be,jt)}}}function Ct(nt,ut,ct){l.push(nt),l.push(ut),l.push(ct)}function Ee(nt,ut,ct){Yt(nt),Yt(ut),Yt(ct);let Tt=s.length/3,ht=m.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);Kt(ht[0]),Kt(ht[1]),Kt(ht[2])}function Bt(nt,ut,ct,Tt){Yt(nt),Yt(ut),Yt(Tt),Yt(ut),Yt(ct),Yt(Tt);let ht=s.length/3,Ft=m.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);Kt(Ft[0]),Kt(Ft[1]),Kt(Ft[3]),Kt(Ft[1]),Kt(Ft[2]),Kt(Ft[3])}function Yt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Kt(nt){a.push(nt.x),a.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return KR(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new X0[s.type]().fromJSON(s)),new e(i,t.options)}},JR={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new St(a,r),new St(o,l),new St(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],f=t[s*3],d=t[s*3+1],v=t[s*3+2],S=t[a*3],g=t[a*3+1],h=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new St(r,1-l),new St(c,1-p),new St(f,1-v),new St(S,1-h)]:[new St(o,1-l),new St(u,1-p),new St(d,1-v),new St(g,1-h)]}};function KR(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Pr=class e extends Ji{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=t/o,f=n/l,d=[],v=[],S=[],g=[];for(let h=0;h<u;h++){let m=h*f-r;for(let y=0;y<c;y++){let x=y*p-a;v.push(x,-m,0),S.push(0,0,1),g.push(y/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let y=m+c*h,x=m+c*(h+1),E=m+1+c*(h+1),w=m+1+c*h;d.push(y,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(S,3)),this.setAttribute("uv",new sn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ob(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Ob(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Ln(e){let t={};for(let n=0;n<e.length;n++){let i=Gr(e[n]);for(let s in i)t[s]=i[s]}return t}function Ob(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function QR(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Av(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var R1={clone:Gr,merge:Ln},jR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$R=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jR,this.fragmentShader=$R,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=QR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},id=class extends Oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sd=class extends Lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ad=class extends Lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ch(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var qa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rd=class extends qa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:G0,endingEnd:G0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case V0:a=t,o=2*n-i;break;case k0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case V0:r=t,l=2*i-n;break;case k0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),S=v*v,g=S*v,h=-f*g+2*f*S-f*v,m=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*v+1,y=(-1-d)*g+(1.5+d)*S+.5*v,x=d*g-d*S;for(let E=0;E!==o;++E)a[E]=h*r[u+E]+m*r[c+E]+y*r[l+E]+x*r[p+E];return a}},od=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),p=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*p+r[l+f]*u;return a}},ld=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cd=class extends qa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(i-n)/(s-n),S=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*S+r[l+g]*v;return a}let f=o*2,d=t-1;for(let v=0;v!==o;++v){let S=r[c+v],g=r[l+v],h=d*f+v*2,m=p[h],y=p[h+1],x=t*f+v*2,E=u[x],w=u[x+1],_=eC(i,n,m,E,s);a[v]=C1(_,S,y,w,g)}return a}};function C1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function tC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function eC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=C1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=tC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var mi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(n,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ch(t.settings)&&(i.settings={inTangents:$o(t.settings.inTangents,Array),outTangents:$o(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new od(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new cd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Dc:n=this.InterpolantFactoryMethodDiscrete;break;case kh:n=this.InterpolantFactoryMethodLinear;break;case Lh:n=this.InterpolantFactoryMethodSmooth;break;case H0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dc;case this.InterpolantFactoryMethodLinear:return kh;case this.InterpolantFactoryMethodSmooth:return Lh;case this.InterpolantFactoryMethodBezier:return H0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Ch(this.settings)&&(Ib(this.settings.inTangents,t),Ib(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Ch(this.settings)&&(Pb(this.settings.inTangents,t),Pb(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){kt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&iR(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,f=p-i,d=p+i;for(let v=0;v!==i;++v){let S=n[p+v];if(S!==n[f+v]||S!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,f=r*i;for(let d=0;d!==i;++d)n[f+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Ch(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ib(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Pb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=kh;var Ya=class extends mi{constructor(t,n,i){super(t,n,i)}};Ya.prototype.ValueTypeName="bool";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=Dc;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};ud.prototype.ValueTypeName="color";var fd=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};fd.prototype.ValueTypeName="number";var hd=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Ms.slerpFlat(a,0,r,c-o,r,c,l);return a}},eu=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new hd(this.times,this.values,this.getValueSize(),t)}};eu.prototype.ValueTypeName="quaternion";eu.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends mi{constructor(t,n,i){super(t,n,i)}};Za.prototype.ValueTypeName="string";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=Dc;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends mi{constructor(t,n,i,s){super(t,n,i,s)}};dd.prototype.ValueTypeName="vector";var pd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N1=new pd,md=class{constructor(t){this.manager=t!==void 0?t:N1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};md.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nh=new P,Dh=new Ms,_s=new P,nu=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nh,Dh,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,_s.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Nh,Dh,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,Dh,_s.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Va=new P,Bb=new St,zb=new St,hi=class extends nu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Xh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(g0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xh*2*Math.atan(Math.tan(g0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Va.x,Va.y).multiplyScalar(-t/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Va.x,Va.y).multiplyScalar(-t/Va.z)}getViewSize(t,n){return this.getViewBounds(t,Bb,zb),n.subVectors(zb,Bb)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(g0*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var ul=class extends nu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var iu=class extends Ji{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tl=-90,el=1,fl=class extends Ui{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(tl,el,t,n);s.layers=this.layers,this.add(s);let a=new hi(tl,el,t,n);a.layers=this.layers,this.add(a);let r=new hi(tl,el,t,n);r.layers=this.layers,this.add(r);let o=new hi(tl,el,t,n);o.layers=this.layers,this.add(o);let l=new hi(tl,el,t,n);l.layers=this.layers,this.add(l);let c=new hi(tl,el,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(p,f,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},gd=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wv="\\[\\]\\.:\\/",nC=new RegExp("["+wv+"]","g"),Rv="[^"+wv+"]",iC="[^"+wv.replace("\\.","")+"]",sC=/((?:WC+[\/:])*)/.source.replace("WC",Rv),aC=/(WCOD+)?/.source.replace("WCOD",iC),rC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rv),oC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rv),lC=new RegExp("^"+sC+aC+rC+oC+"$"),cC=["material","materials","bones","map"],Z0=class{constructor(t,n,i){let s=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nC,"")}static parseTrackName(t){let n=lC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);cC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Z0;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kL=new Float32Array(1);var J0=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function Cv(e,t,n,i){let s=uC(i);switch(n){case mv:return e*t;case vv:return e*t/s.components*s.byteLength;case bd:return e*t/s.components*s.byteLength;case Ka:return e*t*2/s.components*s.byteLength;case Td:return e*t*2/s.components*s.byteLength;case gv:return e*t*3/s.components*s.byteLength;case $i:return e*t*4/s.components*s.byteLength;case Ed:return e*t*4/s.components*s.byteLength;case ru:case ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lu:case cu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wd:case Cd:return Math.max(e,16)*Math.max(t,8)/4;case Ad:case Rd:return Math.max(e,8)*Math.max(t,8)/2;case Nd:case Dd:case Ud:case Od:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ld:case uu:case Id:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case zd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Vd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case kd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Xd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Wd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case qd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Jd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kd:case Qd:case jd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case $d:case tp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fu:case ep:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function uC(e){switch(e){case gi:case fv:return{byteLength:1,components:1};case ml:case hv:case ji:return{byteLength:2,components:1};case Sd:case Md:return{byteLength:2,components:4};case Ki:case xd:case Qi:return{byteLength:4,components:1};case dv:case pv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function j1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function hC(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,u);else{p.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<p.length;d++){let v=p[f],S=p[d];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++f,p[f]=S)}p.length=f+1;for(let d=0,v=p.length;d<v;d++){let S=p[d];e.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var dC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pC=`#ifdef USE_ALPHAHASH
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
#endif`,mC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_C=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yC=`#ifdef USE_AOMAP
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
#endif`,xC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SC=`#ifdef USE_BATCHING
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
#endif`,MC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,EC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AC=`#ifdef USE_IRIDESCENCE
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
#endif`,wC=`#ifdef USE_BUMPMAP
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
#endif`,RC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,UC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,PC=`#define PI 3.141592653589793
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
} // validated`,BC=`vec3 transformedNormal = objectNormal;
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
#endif`,zC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VC="gl_FragColor = linearToOutputTexel( gl_FragColor );",kC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XC=`#ifdef USE_ENVMAP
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
#endif`,WC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qC=`#ifdef USE_ENVMAP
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
#endif`,YC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZC=`#ifdef USE_ENVMAP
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
#endif`,JC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$C=`#ifdef USE_GRADIENTMAP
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
}`,f3=`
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
#endif`,h3=`#if defined( RE_IndirectDiffuse )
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
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,T3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E3=`#ifdef USE_INSTANCING_MORPH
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
#endif`,t2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,n2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform float backgroundBlurriness;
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`#include <common>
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
}`,y2=`#if DEPTH_PACKING == 3200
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
}`,x2=`#define DISTANCE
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
}`,S2=`#define DISTANCE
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
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`uniform float scale;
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
}`,E2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,w2=`uniform vec3 diffuse;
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
}`,R2=`#define LAMBERT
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
}`,C2=`#define LAMBERT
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
}`,N2=`#define MATCAP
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
}`,D2=`#define MATCAP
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
}`,L2=`#define NORMAL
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
}`,U2=`#define NORMAL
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
}`,O2=`#define PHONG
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
}`,I2=`#define PHONG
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
}`,P2=`#define STANDARD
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
}`,B2=`#define STANDARD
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
}`,z2=`#define TOON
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
}`,F2=`#define TOON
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
}`,H2=`uniform float size;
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
}`,G2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,X2=`uniform float rotation;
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
}`,W2=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:dC,alphahash_pars_fragment:pC,alphamap_fragment:mC,alphamap_pars_fragment:gC,alphatest_fragment:vC,alphatest_pars_fragment:_C,aomap_fragment:yC,aomap_pars_fragment:xC,batching_pars_vertex:SC,batching_vertex:MC,begin_vertex:bC,beginnormal_vertex:TC,bsdfs:EC,iridescence_fragment:AC,bumpmap_pars_fragment:wC,clipping_planes_fragment:RC,clipping_planes_pars_fragment:CC,clipping_planes_pars_vertex:NC,clipping_planes_vertex:DC,color_fragment:LC,color_pars_fragment:UC,color_pars_vertex:OC,color_vertex:IC,common:PC,defaultnormal_vertex:BC,displacementmap_pars_vertex:zC,displacementmap_vertex:FC,emissivemap_fragment:HC,emissivemap_pars_fragment:GC,colorspace_fragment:VC,colorspace_pars_fragment:kC,envmap_fragment:XC,envmap_common_pars_fragment:WC,envmap_pars_fragment:qC,envmap_pars_vertex:YC,envmap_physical_pars_fragment:s3,envmap_vertex:ZC,fog_vertex:JC,fog_pars_vertex:KC,fog_fragment:QC,fog_pars_fragment:jC,gradientmap_pars_fragment:$C,lightmap_pars_fragment:t3,lights_lambert_fragment:e3,lights_lambert_pars_fragment:n3,lights_pars_begin:i3,lights_toon_fragment:a3,lights_toon_pars_fragment:r3,lights_phong_fragment:o3,lights_phong_pars_fragment:l3,lights_physical_fragment:c3,lights_physical_pars_fragment:u3,lights_fragment_begin:f3,lights_fragment_maps:h3,lights_fragment_end:d3,lightprobes_pars_fragment:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:_3,map_fragment:y3,map_pars_fragment:x3,map_particle_fragment:S3,map_particle_pars_fragment:M3,metalnessmap_fragment:b3,metalnessmap_pars_fragment:T3,morphinstance_vertex:E3,morphcolor_vertex:A3,morphnormal_vertex:w3,morphtarget_pars_vertex:R3,morphtarget_vertex:C3,normal_fragment_begin:N3,normal_fragment_maps:D3,normal_pars_fragment:L3,normal_pars_vertex:U3,normal_vertex:O3,normalmap_pars_fragment:I3,clearcoat_normal_fragment_begin:P3,clearcoat_normal_fragment_maps:B3,clearcoat_pars_fragment:z3,iridescence_pars_fragment:F3,opaque_fragment:H3,packing:G3,premultiplied_alpha_fragment:V3,project_vertex:k3,dithering_fragment:X3,dithering_pars_fragment:W3,roughnessmap_fragment:q3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:Z3,shadowmap_pars_vertex:J3,shadowmap_vertex:K3,shadowmask_pars_fragment:Q3,skinbase_vertex:j3,skinning_pars_vertex:$3,skinning_vertex:t2,skinnormal_vertex:e2,specularmap_fragment:n2,specularmap_pars_fragment:i2,tonemapping_fragment:s2,tonemapping_pars_fragment:a2,transmission_fragment:r2,transmission_pars_fragment:o2,uv_pars_fragment:l2,uv_pars_vertex:c2,uv_vertex:u2,worldpos_vertex:f2,background_vert:h2,background_frag:d2,backgroundCube_vert:p2,backgroundCube_frag:m2,cube_vert:g2,cube_frag:v2,depth_vert:_2,depth_frag:y2,distance_vert:x2,distance_frag:S2,equirect_vert:M2,equirect_frag:b2,linedashed_vert:T2,linedashed_frag:E2,meshbasic_vert:A2,meshbasic_frag:w2,meshlambert_vert:R2,meshlambert_frag:C2,meshmatcap_vert:N2,meshmatcap_frag:D2,meshnormal_vert:L2,meshnormal_frag:U2,meshphong_vert:O2,meshphong_frag:I2,meshphysical_vert:P2,meshphysical_frag:B2,meshtoon_vert:z2,meshtoon_frag:F2,points_vert:H2,points_frag:G2,shadow_vert:V2,shadow_frag:k2,sprite_vert:X2,sprite_frag:W2},Mt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},As={basic:{uniforms:Ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ln([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ln([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ln([Mt.points,Mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ln([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ln([Mt.common,Mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ln([Mt.sprite,Mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ln([Mt.common,Mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ln([Mt.lights,Mt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};As.physical={uniforms:Ln([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var np={r:0,b:0,g:0},q2=new ke,$1=new Wt;$1.set(-1,0,0,0,1,0,0,0,1);function Y2(e,t,n,i,s,a){let r=new ne(0),o=s===!0?0:1,l,c,u=null,p=0,f=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let x=m.backgroundBlurriness>0;y=t.get(y,x)}return y}function v(m){let y=!1,x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(m,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new Vn(new Wa(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Gr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($1),c.material.toneMapped=fe.getTransfer(x.colorSpace)!==xe,(u!==x||p!==x.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vn(new Pr(2,2),new Oi({name:"BackgroundMaterial",uniforms:Gr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:Ja,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,f=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(np,Av(e)),n.buffers.color.setClear(np.r,np.g,np.b,y,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,y=1){r.set(m),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:S,dispose:h}}function Z2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(N,F,W,D,X){let J=!1,z=p(N,D,W,F);a!==z&&(a=z,c(a.object)),J=d(N,D,W,X),J&&v(N,D,W,X),X!==null&&t.update(X,e.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,x(N,F,W,D),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function u(N){return e.deleteVertexArray(N)}function p(N,F,W,D){let X=D.wireframe===!0,J=i[F.id];J===void 0&&(J={},i[F.id]=J);let z=N.isInstancedMesh===!0?N.id:0,st=J[z];st===void 0&&(st={},J[z]=st);let q=st[W.id];q===void 0&&(q={},st[W.id]=q);let K=q[X];return K===void 0&&(K=f(l()),q[X]=K),K}function f(N){let F=[],W=[],D=[];for(let X=0;X<n;X++)F[X]=0,W[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,F,W,D){let X=a.attributes,J=F.attributes,z=0,st=W.getAttributes();for(let q in st)if(st[q].location>=0){let it=X[q],wt=J[q];if(wt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),it===void 0||it.attribute!==wt||wt&&it.data!==wt.data)return!0;z++}return a.attributesNum!==z||a.index!==D}function v(N,F,W,D){let X={},J=F.attributes,z=0,st=W.getAttributes();for(let q in st)if(st[q].location>=0){let it=J[q];it===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));let wt={};wt.attribute=it,it&&it.data&&(wt.data=it.data),X[q]=wt,z++}a.attributes=X,a.attributesNum=z,a.index=D}function S(){let N=a.newAttributes;for(let F=0,W=N.length;F<W;F++)N[F]=0}function g(N){h(N,0)}function h(N,F){let W=a.newAttributes,D=a.enabledAttributes,X=a.attributeDivisors;W[N]=1,D[N]===0&&(e.enableVertexAttribArray(N),D[N]=1),X[N]!==F&&(e.vertexAttribDivisor(N,F),X[N]=F)}function m(){let N=a.newAttributes,F=a.enabledAttributes;for(let W=0,D=F.length;W<D;W++)F[W]!==N[W]&&(e.disableVertexAttribArray(W),F[W]=0)}function y(N,F,W,D,X,J,z){z===!0?e.vertexAttribIPointer(N,F,W,X,J):e.vertexAttribPointer(N,F,W,D,X,J)}function x(N,F,W,D){S();let X=D.attributes,J=W.getAttributes(),z=F.defaultAttributeValues;for(let st in J){let q=J[st];if(q.location>=0){let K=X[st];if(K===void 0&&(st==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),st==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let it=K.normalized,wt=K.itemSize,It=t.get(K);if(It===void 0)continue;let Q=It.buffer,xt=It.type,Et=It.bytesPerElement,At=xt===e.INT||xt===e.UNSIGNED_INT||K.gpuType===xd;if(K.isInterleavedBufferAttribute){let mt=K.data,Ct=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ee=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)h(q.location+Bt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)g(q.location+Bt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let Bt=0;Bt<q.locationSize;Bt++)y(q.location+Bt,wt/q.locationSize,xt,it,Ct*Et,(Ee+wt/q.locationSize*Bt)*Et,At)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)h(q.location+mt,K.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<q.locationSize;mt++)g(q.location+mt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let mt=0;mt<q.locationSize;mt++)y(q.location+mt,wt/q.locationSize,xt,it,wt*Et,wt/q.locationSize*mt*Et,At)}}else if(z!==void 0){let it=z[st];if(it!==void 0)switch(it.length){case 2:e.vertexAttrib2fv(q.location,it);break;case 3:e.vertexAttrib3fv(q.location,it);break;case 4:e.vertexAttrib4fv(q.location,it);break;default:e.vertexAttrib1fv(q.location,it)}}}}m()}function E(){I();for(let N in i){let F=i[N];for(let W in F){let D=F[W];for(let X in D){let J=D[X];for(let z in J)u(J[z].object),delete J[z];delete D[X]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let W in F){let D=F[W];for(let X in D){let J=D[X];for(let z in J)u(J[z].object),delete J[z];delete D[X]}}delete i[N.id]}function _(N){for(let F in i){let W=i[F];for(let D in W){let X=W[D];if(X[N.id]===void 0)continue;let J=X[N.id];for(let z in J)u(J[z].object),delete J[z];delete X[N.id]}}}function T(N){for(let F in i){let W=i[F],D=N.isInstancedMesh===!0?N.id:0,X=W[D];if(X!==void 0){for(let J in X){let z=X[J];for(let st in z)u(z[st].object),delete z[st];delete X[J]}delete W[D],Object.keys(W).length===0&&delete i[F]}}}function I(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function J2(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];n.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function K2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==$i&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gi&&_!==Qi&&!T&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:w}}function Q2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Yi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,f){n=u(p,f,0)},this.setState=function(p,f,d){let v=p.clippingPlanes,S=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?u(null):c();else{let m=a?0:i,y=m*4,x=h.clippingState||null;l.value=x,x=u(v,f,y,d);for(let E=0;E!==y;++E)x[E]=n[E];h.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,f,d,v){let S=p!==null?p.length:0,g=null;if(S!==0){if(g=l.value,v!==!0||g===null){let h=d+S*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,x=d;y!==S;++y,x+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var pu=class extends di{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wa(5,5,5),a=new Oi({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Br});a.uniforms.tEquirect.value=n;let r=new Vn(s,a),o=n.minFilter;return n.minFilter===ea&&(n.minFilter=Hn),new fl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},D1=256,j2=3,$2=20,tT=256,eT=16,tN=3,eN=new P,nN=new ne,sp=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fl(1,10,null),this._boxMesh=new Vn(new Wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=eN}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(nN));let g=new fl(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,t.background=S,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(D1,M1(t))}_fromTexture(t,n){t.mapping===Fr||t.mapping===pl?this._setSize(t.image.length===0?D1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=L1(t,!1,!1),i=Math.log2(t)-j2;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=L1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Fr||t.mapping===pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=O1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iN(),this._integrationMaterial=sN());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eT);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-tN)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(tT*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=aN());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function L1(e,t,n){return new pu(e,{minFilter:ea,generateMipmaps:t,type:ji,colorSpace:Lc,depthBuffer:n})}function mu(e,t,n){return new Oi({name:e,uniforms:t,vertexShader:te.cube_vert,fragmentShader:n,side:kn,blending:Br,depthTest:!1,depthWrite:!1})}function iN(){return mu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tT}u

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
	`)}function sN(){return mu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eT}},`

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
	`)}function aN(){return mu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$2}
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
	`)}function U1(){return mu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O1(){return mu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rN(e){let t=new WeakMap,n=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){let d=f.mapping;if(d===vd||d===_d)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let S=new pu(v.height);return S.fromEquirectangularTexture(e,f),t.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===vd||d===_d,S=d===Fr||d===pl;if(v||S){let g=n.get(f),h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new sp(e)),g=v?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let m=f.image;return v&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new sp(e)),g=v?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===vd?f.mapping=Fr:d===_d&&(f.mapping=pl),f}function l(f){let d=0,v=6;for(let S=0;S<v;S++)f[S]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function oN(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Rc("WebGLRenderer: "+i+" extension not supported."),s}}}function lN(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);S&&(t.remove(S),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function u(v){let S=v.attributes;for(let g in S)t.update(S[g],e.ARRAY_BUFFER)}function p(v){let S=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=S!==null?S.array.length:g.array.length/3-1,y=g.count>=65535?Hc:Fc,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(S!==null){let _=S.array;h=S.version;for(let T=0,I=0;T<m;T+=3){let C=_[T+0],N=_[T+1],F=_[T+2];E[I++]=C,E[I++]=N,E[I++]=N,E[I++]=F,E[I++]=F,E[I++]=C}}else{h=g.version;for(let _=0,T=0;_<m;_+=3){let I=_+0,C=_+1,N=_+2;E[T++]=I,E[T++]=C,E[T++]=C,E[T++]=N,E[T++]=N,E[T++]=I}}x.version=h;let w=a.get(v);w&&t.remove(w),a.set(v,x)}function f(v){let S=a.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let S=s[v].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function cN(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,f){e.drawElements(i,f,a,p*r),n.update(f,i,1)}function c(p,f,d){d!==0&&(e.drawElementsInstanced(i,f,a,p*r,d),n.update(f,i,d))}function u(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,p,0,d);let S=0;for(let g=0;g<d;g++)S+=f[g];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uN(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:kt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function fN(e,t,n){let i=new WeakMap,s=new Xe;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==p){let I=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;d===!0&&(y=1),v===!0&&(y=2),S===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*p),_=new Pc(w,x,E,p);_.type=Qi,_.needsUpdate=!0;let T=y*4;for(let C=0;C<p;C++){let N=g[C],F=h[C],W=m[C],D=x*E*4*C;for(let X=0;X<N.count;X++){let J=X*T;d===!0&&(s.fromBufferAttribute(N,X),w[D+J+0]=s.x,w[D+J+1]=s.y,w[D+J+2]=s.z,w[D+J+3]=0),v===!0&&(s.fromBufferAttribute(F,X),w[D+J+4]=s.x,w[D+J+5]=s.y,w[D+J+6]=s.z,w[D+J+7]=0),S===!0&&(s.fromBufferAttribute(W,X),w[D+J+8]=s.x,w[D+J+9]=s.y,w[D+J+10]=s.z,w[D+J+11]=W.itemSize===4?s.w:1)}}f={count:p,texture:_,size:new St(x,E)},i.set(o,f),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function hN(e,t,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(a.get(f)!==u&&(t.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var dN={[iv]:"LINEAR_TONE_MAPPING",[sv]:"REINHARD_TONE_MAPPING",[av]:"CINEON_TONE_MAPPING",[rv]:"ACES_FILMIC_TONE_MAPPING",[lv]:"AGX_TONE_MAPPING",[cv]:"NEUTRAL_TONE_MAPPING",[ov]:"CUSTOM_TONE_MAPPING"};function pN(e,t,n,i,s,a){let r=new di(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ji;u.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new sn([0,2,0,0,2,0],2));let p=new id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vn(u,p),d=new ul(-1,1,1,-1,0,1),v=null,S=null,g=!1,h,m=null,y=[],x=!1;this.setSize=function(E,w){r.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<y.length;_++){let T=y[_];T.setSize&&T.setSize(E,w)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let w=r.width,_=r.height;y.length>0&&o===null&&(o=new di(w,_,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new di(w,_,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&y.some(I=>I.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new $s(w,_),a===!0&&(c.format=na,c.type=Hr)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let I=0;I<y.length;I++){let C=y[I];C.setSize&&C.setSize(w,_),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,w){if(g||E.toneMapping===Ts&&y.length===0)return!1;if(m=w,w!==null){let _=w.width,T=w.height;(r.width!==_||r.height!==T)&&this.setSize(_,T)}return x===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=Ts,!0},this.hasRenderPass=function(){return x},this.end=function(E,w){E.toneMapping=h,g=!0;let _=r,T=o;for(let I=0;I<y.length;I++){let C=y[I];C.enabled!==!1&&(C.render(E,T,_,w),C.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,p.defines={},fe.getTransfer(v)===xe&&(p.defines.SRGB_TRANSFER="");let I=dN[S];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(f,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var nT=new Gn,iT=new $s(1,1),sT=new kc(1),aT=new Pc,rT=new Yh,oT=new Gc,I1=[],P1=[],B1=new Float32Array(16),z1=new Float32Array(9),F1=new Float32Array(4);function _l(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=I1[s];if(a===void 0&&(a=new Float32Array(s),I1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function an(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function rp(e,t){let n=P1[t];n===void 0&&(n=new Int32Array(t),P1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function mN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function vN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(an(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function _N(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function yN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;F1.set(i),e.uniformMatrix2fv(this.addr,!1,F1),rn(n,i)}}function xN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;z1.set(i),e.uniformMatrix3fv(this.addr,!1,z1),rn(n,i)}}function SN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(an(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(an(n,i))return;B1.set(i),e.uniformMatrix4fv(this.addr,!1,B1),rn(n,i)}}function MN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function TN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(an(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function EN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function AN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(an(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function RN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(an(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function CN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(an(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function op(e){return e.version===0&&(e.compareFunction=Sv,e.needsUpdate=!0),e}function NN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=op(iT):a=nT,n.setTexture2D(t||a,s)}function DN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||rT,s)}function LN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=op(sT):a=oT,n.setTextureCube(t||a,s)}function UN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||aT,s)}function ON(e){switch(e){case 5126:return mN;case 35664:return gN;case 35665:return vN;case 35666:return _N;case 35674:return yN;case 35675:return xN;case 35676:return SN;case 5124:case 35670:return MN;case 35667:case 35671:return bN;case 35668:case 35672:return TN;case 35669:case 35673:return EN;case 5125:return AN;case 36294:return wN;case 36295:return RN;case 36296:return CN;case 35678:case 36198:case 36298:case 36306:case 35682:return NN;case 35679:case 36299:case 36307:return DN;case 35680:case 36300:case 36308:case 36293:return LN;case 36289:case 36303:case 36311:case 36292:return UN}}function IN(e,t){e.uniform1fv(this.addr,t)}function PN(e,t){let n=_l(t,this.size,2);e.uniform2fv(this.addr,n)}function BN(e,t){let n=_l(t,this.size,3);e.uniform3fv(this.addr,n)}function zN(e,t){let n=_l(t,this.size,4);e.uniform4fv(this.addr,n)}function FN(e,t){let n=_l(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function HN(e,t){let n=_l(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function GN(e,t){let n=_l(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function VN(e,t){e.uniform1iv(this.addr,t)}function kN(e,t){e.uniform2iv(this.addr,t)}function XN(e,t){e.uniform3iv(this.addr,t)}function WN(e,t){e.uniform4iv(this.addr,t)}function qN(e,t){e.uniform1uiv(this.addr,t)}function YN(e,t){e.uniform2uiv(this.addr,t)}function ZN(e,t){e.uniform3uiv(this.addr,t)}function JN(e,t){e.uniform4uiv(this.addr,t)}function KN(e,t,n){let i=this.cache,s=t.length,a=rp(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=op(iT):r=nT;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function QN(e,t,n){let i=this.cache,s=t.length,a=rp(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||rT,a[r])}function jN(e,t,n){let i=this.cache,s=t.length,a=rp(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=op(sT):r=oT;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function $N(e,t,n){let i=this.cache,s=t.length,a=rp(n,s);an(i,a)||(e.uniform1iv(this.addr,a),rn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||aT,a[r])}function tD(e){switch(e){case 5126:return IN;case 35664:return PN;case 35665:return BN;case 35666:return zN;case 35674:return FN;case 35675:return HN;case 35676:return GN;case 5124:case 35670:return VN;case 35667:case 35671:return kN;case 35668:case 35672:return XN;case 35669:case 35673:return WN;case 5125:return qN;case 36294:return YN;case 36295:return ZN;case 36296:return JN;case 35678:case 36198:case 36298:case 36306:case 35682:return KN;case 35679:case 36299:case 36307:return QN;case 35680:case 36300:case 36308:case 36293:return jN;case 36289:case 36303:case 36311:case 36292:return $N}}var Lv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ON(n.type)}},Uv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tD(n.type)}},Ov=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Nv=/(\w+)(\])?(\[|\.)?/g;function H1(e,t){e.seq.push(t),e.map[t.id]=t}function eD(e,t,n){let i=e.name,s=i.length;for(Nv.lastIndex=0;;){let a=Nv.exec(i),r=Nv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){H1(n,c===void 0?new Lv(o,e,t):new Uv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Ov(o),H1(n,p)),n=p}}}var vl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);eD(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function G1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var nD=37297,iD=0;function sD(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var V1=new Wt;function aD(e){fe._getMatrix(V1,fe.workingColorSpace,e);let t=`mat3( ${V1.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(e)){case Uc:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function k1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+sD(e.getShaderSource(t),o)}else return a}function rD(e,t){let n=aD(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oD={[iv]:"Linear",[sv]:"Reinhard",[av]:"Cineon",[rv]:"ACESFilmic",[lv]:"AgX",[cv]:"Neutral",[ov]:"Custom"};function lD(e,t){let n=oD[t];return n===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ip=new P;function cD(){fe.getLuminanceCoefficients(ip);let e=ip.x.toFixed(4),t=ip.y.toFixed(4),n=ip.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uD(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(du).join(`
`)}function fD(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function hD(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function du(e){return e!==""}function X1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iv(e){return e.replace(dD,pD)}function pD(e,t){let n=te[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Iv(n)}var mD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q1(e){return e.replace(mD,gD)}function gD(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Y1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var vD={[su]:"SHADOWMAP_TYPE_PCF",[hl]:"SHADOWMAP_TYPE_VSM"};function _D(e){return vD[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yD={[pl]:"ENVMAP_MODE_REFRACTION"};function xD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":yD[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SD={[nv]:"ENVMAP_BLENDING_MULTIPLY",[r1]:"ENVMAP_BLENDING_MIX",[o1]:"ENVMAP_BLENDING_ADD"};function MD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":SD[e.combine]||"ENVMAP_BLENDING_NONE"}function bD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=_D(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xD(n),p=MD(n),f=uD(n),d=fD(a),v=s.createProgram(),S,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(du).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(du).join(`
`),g.length>0&&(g+=`
`)):(S=[Y1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(du).join(`
`),g=[Y1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ts?"#define TONE_MAPPING":"",n.toneMapping!==Ts?te.tonemapping_pars_fragment:"",n.toneMapping!==Ts?lD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,rD("linearToOutputTexel",n.outputColorSpace),cD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(du).join(`
`)),r=Iv(r),r=X1(r,n),r=W1(r,n),o=Iv(o),o=X1(o,n),o=W1(o,n),r=q1(r),o=q1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===Mv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+S+r,y=h+g+o,x=G1(s,s.VERTEX_SHADER,m),E=G1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,x),s.attachShader(v,E),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(x)||"",W=s.getShaderInfoLog(E)||"",D=N.trim(),X=F.trim(),J=W.trim(),z=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,x,E);else{let q=k1(s,x,"vertex"),K=k1(s,E,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+q+`
`+K)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(X===""||J==="")&&(st=!1);st&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:X,prefix:S},fragmentShader:{log:J,prefix:g}})}s.deleteShader(x),s.deleteShader(E),_=new vl(s,v),T=hD(s,v)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,nD)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iD++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=E,this}var TD=0,Pv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Bv(t),n.set(t,i)),i}},Bv=class{constructor(t){this.id=TD++,this.code=t,this.usedTimes=0}};function ED(e){return e===Ka||e===uu||e===fu}function AD(e,t,n,i,s,a){let r=new Bc,o=new Pv,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,T,I,C,N,F){let W=C.fog,D=N.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||X,J),st=f[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=K!==void 0?K.length:0,wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let It,Q,xt,Et;if(st){let vt=As[st];It=vt.vertexShader,Q=vt.fragmentShader}else{It=_.vertexShader,Q=_.fragmentShader;let vt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,vt,se),xt=vt.id,Et=se.id}let At=e.getRenderTarget(),mt=e.state.buffers.depth.getReversed(),Ct=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,Bt=!!_.map,Yt=!!_.matcap,Kt=!!z,nt=Kt&&z.isPMREMTexture===!0,ut=!!_.aoMap,ct=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,Ft=!!_.displacementMap,Rt=!!_.emissiveMap,Zt=!!_.metalnessMap,Qt=!!_.roughnessMap,he=_.anisotropy>0,L=_.clearcoat>0,Be=_.diffuseRoughness>0,jt=_.dispersion>0,_e=_.retroreflectivity>0,dt=_.iridescence>0,Ie=_.sheen>0,Pt=_.transmission>0,zt=he&&!!_.anisotropyMap,R=L&&!!_.clearcoatMap,M=L&&!!_.clearcoatNormalMap,H=L&&!!_.clearcoatRoughnessMap,ot=Be&&!!_.diffuseRoughnessMap,tt=dt&&!!_.iridescenceMap,lt=dt&&!!_.iridescenceThicknessMap,gt=Ie&&!!_.sheenColorMap,j=Ie&&!!_.sheenRoughnessMap,$=!!_.specularMap,ft=!!_.specularColorMap,A=!!_.specularIntensityMap,O=Pt&&!!_.transmissionMap,B=Pt&&!!_.thicknessMap,Z=!!_.gradientMap,at=!!_.alphaMap,G=_.alphaTest>0,pt=!!_.alphaHash,Ht=!!_.extensions,rt=Ts;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(rt=e.toneMapping);let Dt=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:Q,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&N.instanceColor!==null,instancingMorph:Ct&&N.morphTexture!==null,outputColorSpace:At===null?e.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:Yt,envMap:Kt,envMapMode:Kt&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?Dt.length-1:null,envMapSize:nt?Dt[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Tt,normalMap:ht,displacementMap:Ft,emissiveMap:Rt,normalMapObjectSpace:ht&&_.normalMapType===u1,normalMapTangentSpace:ht&&_.normalMapType===_v,packedNormalMap:ht&&_.normalMapType===_v&&ED(_.normalMap.format),metalnessMap:Zt,roughnessMap:Qt,anisotropy:he,anisotropyMap:zt,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Be,diffuseRoughnessMap:ot,dispersion:jt,retroreflection:_e,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Ie,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:$,specularColorMap:ft,specularIntensityMap:A,transmission:Pt,transmissionMap:O,thicknessMap:B,gradientMap:Z,opaque:_.transparent===!1&&_.blending===dl&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:G,alphaHash:pt,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:ut&&d(_.aoMap.channel),lightMapUv:ct&&d(_.lightMap.channel),bumpMapUv:Tt&&d(_.bumpMap.channel),normalMapUv:ht&&d(_.normalMap.channel),displacementMapUv:Ft&&d(_.displacementMap.channel),emissiveMapUv:Rt&&d(_.emissiveMap.channel),metalnessMapUv:Zt&&d(_.metalnessMap.channel),roughnessMapUv:Qt&&d(_.roughnessMap.channel),anisotropyMapUv:zt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:A&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:B&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||he),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Bt||at),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Rt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ii,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function S(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(T,_),h(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function h(_,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function m(_){let T=f[_.type],I;if(T){let C=As[T];I=R1.clone(C.uniforms)}else I=_.uniforms;return I}function y(_,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new bD(e,T,_,s),c.push(I),u.set(T,I)),I}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:w}}function wD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function RD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Z1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function J1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,S,g,h){let m=e[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:v,materialVariant:r(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:h},e[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=v,m.materialVariant=r(f),m.groupOrder=S,m.renderOrder=f.renderOrder,m.z=g,m.group=h),t++,m}function l(f,d,v,S,g,h,m){m.reversedDepth===!0&&(g=-g);let y=o(f,d,v,S,g,h);v.transmission>0?i.push(y):v.transparent===!0?s.push(y):n.push(y)}function c(f,d,v,S,g,h){let m=o(f,d,v,S,g,h);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function u(f,d){n.length>1&&n.sort(f||RD),i.length>1&&i.sort(d||Z1),s.length>1&&s.sort(d||Z1)}function p(){for(let f=t,d=e.length;f<d;f++){let v=e[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function CD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new J1,e.set(i,[r])):s>=a.length?(r=new J1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function ND(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new ne};break;case"SpotLight":n={position:new P,direction:new P,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new ne,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":n={color:new ne,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function DD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var LD=0;function UD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function OD(e){let t=new ND,n=DD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,a=new ke,r=new ke;function o(c){let u=0,p=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,v=0,S=0,g=0,h=0,m=0,y=0,x=0,E=0,w=0,_=0,T=0,I=0,C=0;c.sort(UD);for(let F=0,W=c.length;F<W;F++){let D=c[F],X=D.color,J=D.intensity,z=D.distance,st=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ka?st=D.shadow.map.texture:st=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*J,p+=X.g*J,f+=X.b*J;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],J);C++}else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,it=n.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[v]=it,i.sunShadowMap[v]=st;let wt=K.getViewportCount();for(let It=0;It<wt;It++)i.sunShadowMatrix[S+It]=K.getMatrix(It),i.sunShadowCascade[S+It]=K._cascadeData[It];S+=wt,v++}i.sun[d]=q,d++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,it=n.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,i.directionalShadow[g]=it,i.directionalShadowMap[g]=st,i.directionalShadowMatrix[g]=D.shadow.matrix,E++}i.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(X).multiplyScalar(J),q.distance=z,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[m]=q;let K=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,K.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[m]=K.matrix,D.castShadow){let it=n.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,i.spotShadow[m]=it,i.spotShadowMap[m]=st,_++}m++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(X).multiplyScalar(J),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=q,y++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let K=D.shadow,it=n.get(D);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,i.pointShadow[h]=it,i.pointShadowMap[h]=st,i.pointShadowMatrix[h]=D.shadow.matrix,w++}i.point[h]=q,h++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(J),q.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[x]=q,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let N=i.hash;(N.sunLength!==d||N.directionalLength!==g||N.pointLength!==h||N.spotLength!==m||N.rectAreaLength!==y||N.hemiLength!==x||N.numSunShadows!==v||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==T||N.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=y,i.point.length=h,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,N.sunLength=d,N.directionalLength=g,N.pointLength=h,N.spotLength=m,N.rectAreaLength=y,N.hemiLength=x,N.numSunShadows=v,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=T,N.numLightProbes=C,i.version=LD++)}function l(c,u){let p=0,f=0,d=0,v=0,S=0,g=0,h=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let x=c[m];if(x.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),p++}else if(x.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),f++}else if(x.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(x.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(h),d++}else if(x.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function K1(e){let t=new OD(e),n=[],i=[],s=[];function a(p){u.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ID(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new K1(e),t.set(s,[o])):a>=r.length?(o=new K1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var PD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BD=`uniform sampler2D shadow_pass;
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
}`,zD=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],FD=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Q1=new ke,hu=new P,Dv=new P;function HD(e,t,n){let i=new Or,s=new St,a=new St,r=new Xe,o=new sd,l=new ad,c={},u=n.maxTextureSize,p={[Ja]:kn,[kn]:Ja,[Ii]:Ii},f=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:PD,fragmentShader:BD}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Ji;v.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Vn(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let h=this.type;this.render=function(w,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Gb&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=su);let I=e.getRenderTarget(),C=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Br),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=h!==this.type;W&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=w.length;D<X;D++){let J=w[D],z=J.shadow;if(z===void 0){Gt("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let st=z.getFrameExtents();s.multiply(st),a.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/st.x),s.x=a.x*st.x,z.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/st.y),s.y=a.y*st.y,z.mapSize.y=a.y));let q=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||W===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===hl){if(J.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new di(s.x,s.y,{format:Ka,type:ji,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new $s(s.x,s.y,Qi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=js,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=pn,z.map.depthTexture.magFilter=pn}else J.isPointLight?(z.map=new pu(s.x),z.map.depthTexture=new kc(s.x,Ki)):(z.map=new di(s.x,s.y),z.map.depthTexture=new $s(s.x,s.y,Ki)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=js,this.type===su?(z.map.depthTexture.compareFunction=q?xv:yv,z.map.depthTexture.minFilter=Hn,z.map.depthTexture.magFilter=Hn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=pn,z.map.depthTexture.magFilter=pn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,T);let it=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let wt=0;wt<K;wt++){let It=z.getCamera(wt);if(J.isPointLight){let Q=z.camera,xt=z.matrix,Et=J.distance||Q.far;Et!==Q.far&&(Q.far=Et,Q.updateProjectionMatrix()),hu.setFromMatrixPosition(J.matrixWorld),Q.position.copy(hu),Dv.copy(Q.position),Dv.add(zD[wt]),Q.up.copy(FD[wt]),Q.lookAt(Dv),Q.updateMatrixWorld(),xt.makeTranslation(-hu.x,-hu.y,-hu.z),Q1.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Q1,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,wt),e.clear();else{wt===0&&(e.setRenderTarget(z.map),e.clear());let Q=z.getViewport(wt);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),F.viewport(r)}i=z.getFrustum(wt),x(_,T,It,J,it,this.type)}z.isPointLightShadow!==!0&&this.type===hl&&m(z,T),z.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(I,C,N)};function m(w,_){let T=t.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new di(s.x,s.y,{format:Ka,type:ji}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(_,null,T,f,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(_,null,T,d,S,null)}function y(w,_,T,I){let C=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=T.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,W=_.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let X=D[W];X===void 0&&(X=C.clone(),D[W]=X,_.addEventListener("dispose",E)),C=X}if(C.visible=_.visible,C.wireframe=_.wireframe,I===hl?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=e.properties.get(C);F.light=T}return C}function x(w,_,T,I,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===hl)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let D=t.update(w),X=w.material;if(Array.isArray(X)){let J=D.groups;for(let z=0,st=J.length;z<st;z++){let q=J[z],K=X[q.materialIndex];if(K&&K.visible){let it=y(w,K,I,N);w.onBeforeShadow(e,w,_,T,D,it,q),e.renderBufferDirect(T,null,D,it,w,q),w.onAfterShadow(e,w,_,T,D,it,q)}}}else if(X.visible){let J=y(w,X,I,N);w.onBeforeShadow(e,w,_,T,D,J,null),e.renderBufferDirect(T,null,D,J,w,null),w.onAfterShadow(e,w,_,T,D,J,null)}}let W=w.children;for(let D=0,X=W.length;D<X;D++)x(W[D],_,T,I,C,N)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let I=c[T],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function GD(e,t){function n(){let A=!1,O=new Xe,B=null,Z=new Xe(0,0,0,0);return{setMask:function(at){B!==at&&!A&&(e.colorMask(at,at,at,at),B=at)},setLocked:function(at){A=at},setClear:function(at,G,pt,Ht,rt){rt===!0&&(at*=Ht,G*=Ht,pt*=Ht),O.set(at,G,pt,Ht),Z.equals(O)===!1&&(e.clearColor(at,G,pt,Ht),Z.copy(O))},reset:function(){A=!1,B=null,Z.set(-1,0,0,0)}}}function i(){let A=!1,O=!1,B=null,Z=null,at=null;return{setReversed:function(G){if(O!==G){let pt=t.get("EXT_clip_control");G?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),O=G;let Ht=at;at=null,this.setClear(Ht)}},getReversed:function(){return O},setTest:function(G){G?mt(e.DEPTH_TEST):Ct(e.DEPTH_TEST)},setMask:function(G){B!==G&&!A&&(e.depthMask(G),B=G)},setFunc:function(G){if(O&&(G=S1[G]),Z!==G){switch(G){case Oh:e.depthFunc(e.NEVER);break;case Ih:e.depthFunc(e.ALWAYS);break;case Ph:e.depthFunc(e.LESS);break;case il:e.depthFunc(e.LEQUAL);break;case Bh:e.depthFunc(e.EQUAL);break;case zh:e.depthFunc(e.GEQUAL);break;case Fh:e.depthFunc(e.GREATER);break;case Hh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Z=G}},setLocked:function(G){A=G},setClear:function(G){at!==G&&(at=G,O&&(G=1-G),e.clearDepth(G))},reset:function(){A=!1,B=null,Z=null,at=null,O=!1}}}function s(){let A=!1,O=null,B=null,Z=null,at=null,G=null,pt=null,Ht=null,rt=null;return{setTest:function(Dt){A||(Dt?mt(e.STENCIL_TEST):Ct(e.STENCIL_TEST))},setMask:function(Dt){O!==Dt&&!A&&(e.stencilMask(Dt),O=Dt)},setFunc:function(Dt,Xt,vt){(B!==Dt||Z!==Xt||at!==vt)&&(e.stencilFunc(Dt,Xt,vt),B=Dt,Z=Xt,at=vt)},setOp:function(Dt,Xt,vt){(G!==Dt||pt!==Xt||Ht!==vt)&&(e.stencilOp(Dt,Xt,vt),G=Dt,pt=Xt,Ht=vt)},setLocked:function(Dt){A=Dt},setClear:function(Dt){rt!==Dt&&(e.clearStencil(Dt),rt=Dt)},reset:function(){A=!1,O=null,B=null,Z=null,at=null,G=null,pt=null,Ht=null,rt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},p={},f={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,y=null,x=null,E=null,w=null,_=null,T=new ne(0,0,0),I=0,C=!1,N=null,F=null,W=null,D=null,X=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,st=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=st>=2);let K=null,it={},wt=e.getParameter(e.SCISSOR_BOX),It=e.getParameter(e.VIEWPORT),Q=new Xe().fromArray(wt),xt=new Xe().fromArray(It);function Et(A,O,B,Z){let at=new Uint8Array(4),G=e.createTexture();e.bindTexture(A,G),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pt=0;pt<B;pt++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(O,0,e.RGBA,1,1,Z,0,e.RGBA,e.UNSIGNED_BYTE,at):e.texImage2D(O+pt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,at);return G}let At={};At[e.TEXTURE_2D]=Et(e.TEXTURE_2D,e.TEXTURE_2D,1),At[e.TEXTURE_CUBE_MAP]=Et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[e.TEXTURE_2D_ARRAY]=Et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),At[e.TEXTURE_3D]=Et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),mt(e.DEPTH_TEST),r.setFunc(il),Tt(!1),ht(K0),mt(e.CULL_FACE),ut(Br);function mt(A){u[A]!==!0&&(e.enable(A),u[A]=!0)}function Ct(A){u[A]!==!1&&(e.disable(A),u[A]=!1)}function Ee(A,O){return f[A]!==O?(e.bindFramebuffer(A,O),f[A]=O,A===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=O),A===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=O),!0):!1}function Bt(A,O){let B=v,Z=!1;if(A){B=d.get(O),B===void 0&&(B=[],d.set(O,B));let at=A.textures;if(B.length!==at.length||B[0]!==e.COLOR_ATTACHMENT0){for(let G=0,pt=at.length;G<pt;G++)B[G]=e.COLOR_ATTACHMENT0+G;B.length=at.length,Z=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,Z=!0);Z&&e.drawBuffers(B)}function Yt(A){return S!==A?(e.useProgram(A),S=A,!0):!1}let Kt={[zr]:e.FUNC_ADD,[kb]:e.FUNC_SUBTRACT,[Xb]:e.FUNC_REVERSE_SUBTRACT};Kt[Wb]=e.MIN,Kt[qb]=e.MAX;let nt={[Yb]:e.ZERO,[Zb]:e.ONE,[Jb]:e.SRC_COLOR,[tv]:e.SRC_ALPHA,[e1]:e.SRC_ALPHA_SATURATE,[$b]:e.DST_COLOR,[Qb]:e.DST_ALPHA,[Kb]:e.ONE_MINUS_SRC_COLOR,[ev]:e.ONE_MINUS_SRC_ALPHA,[t1]:e.ONE_MINUS_DST_COLOR,[jb]:e.ONE_MINUS_DST_ALPHA,[n1]:e.CONSTANT_COLOR,[i1]:e.ONE_MINUS_CONSTANT_COLOR,[s1]:e.CONSTANT_ALPHA,[a1]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(A,O,B,Z,at,G,pt,Ht,rt,Dt){if(A===Br){g===!0&&(Ct(e.BLEND),g=!1);return}if(g===!1&&(mt(e.BLEND),g=!0),A!==Vb){if(A!==h||Dt!==C){if((m!==zr||E!==zr)&&(e.blendEquation(e.FUNC_ADD),m=zr,E=zr),Dt)switch(A){case dl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Q0:e.blendFunc(e.ONE,e.ONE);break;case j0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:kt("WebGLState: Invalid blending: ",A);break}else switch(A){case dl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Q0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case j0:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $0:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",A);break}y=null,x=null,w=null,_=null,T.set(0,0,0),I=0,h=A,C=Dt}return}at=at||O,G=G||B,pt=pt||Z,(O!==m||at!==E)&&(e.blendEquationSeparate(Kt[O],Kt[at]),m=O,E=at),(B!==y||Z!==x||G!==w||pt!==_)&&(e.blendFuncSeparate(nt[B],nt[Z],nt[G],nt[pt]),y=B,x=Z,w=G,_=pt),(Ht.equals(T)===!1||rt!==I)&&(e.blendColor(Ht.r,Ht.g,Ht.b,rt),T.copy(Ht),I=rt),h=A,C=!1}function ct(A,O){A.side===Ii?Ct(e.CULL_FACE):mt(e.CULL_FACE);let B=A.side===kn;O&&(B=!B),Tt(B),A.blending===dl&&A.transparent===!1?ut(Br):ut(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),a.setMask(A.colorWrite);let Z=A.stencilWrite;o.setTest(Z),Z&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Rt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?mt(e.SAMPLE_ALPHA_TO_COVERAGE):Ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(A){N!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),N=A)}function ht(A){A!==Fb?(mt(e.CULL_FACE),A!==F&&(A===K0?e.cullFace(e.BACK):A===Hb?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ct(e.CULL_FACE),F=A}function Ft(A){A!==W&&(z&&e.lineWidth(A),W=A)}function Rt(A,O,B){A?(mt(e.POLYGON_OFFSET_FILL),(D!==O||X!==B)&&(D=O,X=B,r.getReversed()&&(O=-O,B=-B),e.polygonOffset(O,B))):Ct(e.POLYGON_OFFSET_FILL)}function Zt(A){A?mt(e.SCISSOR_TEST):Ct(e.SCISSOR_TEST)}function Qt(A){A===void 0&&(A=e.TEXTURE0+J-1),K!==A&&(e.activeTexture(A),K=A)}function he(A,O,B){B===void 0&&(K===null?B=e.TEXTURE0+J-1:B=K);let Z=it[B];Z===void 0&&(Z={type:void 0,texture:void 0},it[B]=Z),(Z.type!==A||Z.texture!==O)&&(K!==B&&(e.activeTexture(B),K=B),e.bindTexture(A,O||At[A]),Z.type=A,Z.texture=O)}function L(){let A=it[K];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Be(){try{e.compressedTexImage2D(...arguments)}catch(A){kt("WebGLState:",A)}}function jt(){try{e.compressedTexImage3D(...arguments)}catch(A){kt("WebGLState:",A)}}function _e(){try{e.texSubImage2D(...arguments)}catch(A){kt("WebGLState:",A)}}function dt(){try{e.texSubImage3D(...arguments)}catch(A){kt("WebGLState:",A)}}function Ie(){try{e.compressedTexSubImage2D(...arguments)}catch(A){kt("WebGLState:",A)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(A){kt("WebGLState:",A)}}function zt(){try{e.texStorage2D(...arguments)}catch(A){kt("WebGLState:",A)}}function R(){try{e.texStorage3D(...arguments)}catch(A){kt("WebGLState:",A)}}function M(){try{e.texImage2D(...arguments)}catch(A){kt("WebGLState:",A)}}function H(){try{e.texImage3D(...arguments)}catch(A){kt("WebGLState:",A)}}function ot(A){return p[A]!==void 0?p[A]:e.getParameter(A)}function tt(A,O){p[A]!==O&&(e.pixelStorei(A,O),p[A]=O)}function lt(A){Q.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),Q.copy(A))}function gt(A){xt.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),xt.copy(A))}function j(A,O){let B=c.get(O);B===void 0&&(B=new WeakMap,c.set(O,B));let Z=B.get(A);Z===void 0&&(Z=e.getUniformBlockIndex(O,A.name),e.uniformBlockBinding(O,Z,Z),B.set(A,Z))}function $(A,O,B){let at=c.get(O).get(A);l[at]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,at,B),l[at]=B)}function ft(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},K=null,it={},f={},l={},d=new WeakMap,v=[],S=null,g=!1,h=null,m=null,y=null,x=null,E=null,w=null,_=null,T=new ne(0,0,0),I=0,C=!1,N=null,F=null,W=null,D=null,X=null,Q.set(0,0,e.canvas.width,e.canvas.height),xt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:mt,disable:Ct,bindFramebuffer:Ee,drawBuffers:Bt,useProgram:Yt,setBlending:ut,setMaterial:ct,setFlipSided:Tt,setCullFace:ht,setLineWidth:Ft,setPolygonOffset:Rt,setScissorTest:Zt,activeTexture:Qt,bindTexture:he,unbindTexture:L,compressedTexImage2D:Be,compressedTexImage3D:jt,texImage2D:M,texImage3D:H,pixelStorei:tt,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:zt,texStorage3D:R,texSubImage2D:_e,texSubImage3D:dt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Pt,scissor:lt,viewport:gt,reset:ft}}function VD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,u=new WeakMap,p=new Set,f,d=new WeakMap,v=new Set,S=new FinalizationRegistry(R=>v.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,M){return g?new OffscreenCanvas(R,M):Ic("canvas")}function m(R,M,H){let ot=1,tt=zt(R);if((tt.width>H||tt.height>H)&&(ot=H/Math.max(tt.width,tt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(ot*tt.width),gt=Math.floor(ot*tt.height);f===void 0&&(f=h(lt,gt));let j=M?h(lt,gt):f;return j.width=lt,j.height=gt,j.getContext("2d").drawImage(R,0,0,lt,gt),Gt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+gt+")."),j}else return"data"in R&&Gt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function y(R){return R.generateMipmaps}function x(R){e.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(R,M,H,ot,tt,lt=!1){if(R!==null){if(e[R]!==void 0)return e[R];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===e.RED&&(H===e.FLOAT&&(j=e.R32F),H===e.HALF_FLOAT&&(j=e.R16F),H===e.UNSIGNED_BYTE&&(j=e.R8),H===e.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),H===e.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),M===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(j=e.R8UI),H===e.UNSIGNED_SHORT&&(j=e.R16UI),H===e.UNSIGNED_INT&&(j=e.R32UI),H===e.BYTE&&(j=e.R8I),H===e.SHORT&&(j=e.R16I),H===e.INT&&(j=e.R32I)),M===e.RG&&(H===e.FLOAT&&(j=e.RG32F),H===e.HALF_FLOAT&&(j=e.RG16F),H===e.UNSIGNED_BYTE&&(j=e.RG8),H===e.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),H===e.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(j=e.RG8UI),H===e.UNSIGNED_SHORT&&(j=e.RG16UI),H===e.UNSIGNED_INT&&(j=e.RG32UI),H===e.BYTE&&(j=e.RG8I),H===e.SHORT&&(j=e.RG16I),H===e.INT&&(j=e.RG32I)),M===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(j=e.RGB8UI),H===e.UNSIGNED_SHORT&&(j=e.RGB16UI),H===e.UNSIGNED_INT&&(j=e.RGB32UI),H===e.BYTE&&(j=e.RGB8I),H===e.SHORT&&(j=e.RGB16I),H===e.INT&&(j=e.RGB32I)),M===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),H===e.UNSIGNED_INT&&(j=e.RGBA32UI),H===e.BYTE&&(j=e.RGBA8I),H===e.SHORT&&(j=e.RGBA16I),H===e.INT&&(j=e.RGBA32I)),M===e.RGB&&(H===e.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),H===e.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),M===e.RGBA){let $=lt?Uc:fe.getTransfer(tt);H===e.FLOAT&&(j=e.RGBA32F),H===e.HALF_FLOAT&&(j=e.RGBA16F),H===e.UNSIGNED_BYTE&&(j=$===xe?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),H===e.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,M){let H;return R?M===null||M===Ki||M===Hr?H=e.DEPTH24_STENCIL8:M===Qi?H=e.DEPTH32F_STENCIL8:M===ml&&(H=e.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Hr?H=e.DEPTH_COMPONENT24:M===Qi?H=e.DEPTH_COMPONENT32F:M===ml&&(H=e.DEPTH_COMPONENT16),H}function T(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);i.get(R).__ref=M,v.add(M),S.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(v.delete(M),S.unregister(M))}function N(R){W(R.target)}function F(R){D(R.target)}function W(R){R.removeEventListener("dispose",N),C(R),J(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function D(R){R.removeEventListener("dispose",F),C(R),st(R)}function X(){for(let R of v){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):W(M))}v.clear(),p.clear()}function J(R){let M=i.get(R);if(M.__webglInit===void 0)return;let H=R.source,ot=d.get(H);if(ot){let tt=ot[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(R),Object.keys(ot).length===0&&d.delete(H)}i.remove(R)}function z(R){let M=i.get(R);e.deleteTexture(M.__webglTexture);let H=R.source,ot=d.get(H);delete ot[M.__cacheKey],r.memory.textures--}function st(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&W(H),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let lt=0;lt<M.__webglFramebuffer[tt].length;lt++)e.deleteFramebuffer(M.__webglFramebuffer[tt][lt]);else e.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)e.deleteFramebuffer(M.__webglFramebuffer[tt]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=R.textures;for(let tt=0,lt=ot.length;tt<lt;tt++){let gt=i.get(ot[tt]);gt.__webglTexture&&(e.deleteTexture(gt.__webglTexture),r.memory.textures--),i.remove(ot[tt])}i.remove(R)}let q=0;function K(){q=0}function it(){return q}function wt(R){q=R}function It(){let R=q;return R>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function xt(R,M){let H=i.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let ot=R.image;if(ot===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+M)}function Et(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ct(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+M)}function At(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ct(H,R,M);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+M)}function mt(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Tt(H,R,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+M)}let Ct={[Gh]:e.REPEAT,[xs]:e.CLAMP_TO_EDGE,[Vh]:e.MIRRORED_REPEAT},Ee={[pn]:e.NEAREST,[l1]:e.NEAREST_MIPMAP_NEAREST,[au]:e.NEAREST_MIPMAP_LINEAR,[Hn]:e.LINEAR,[yd]:e.LINEAR_MIPMAP_NEAREST,[ea]:e.LINEAR_MIPMAP_LINEAR},Bt={[h1]:e.NEVER,[Sv]:e.ALWAYS,[d1]:e.LESS,[yv]:e.LEQUAL,[p1]:e.EQUAL,[xv]:e.GEQUAL,[m1]:e.GREATER,[g1]:e.NOTEQUAL};function Yt(R,M){if(M.type===Qi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===yd||M.magFilter===au||M.magFilter===ea||M.minFilter===Hn||M.minFilter===yd||M.minFilter===au||M.minFilter===ea)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,Ct[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Ct[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Ct[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ee[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ee[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==au&&M.minFilter!==ea||M.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Kt(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",N),I(M));let ot=M.source,tt=d.get(ot);tt===void 0&&(tt={},d.set(ot,tt));let lt=Q(M);if(lt!==R.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,H=!0),tt[lt].usedTimes++;let gt=tt[R.__cacheKey];gt!==void 0&&(tt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&z(M)),R.__cacheKey=lt,R.__webglTexture=tt[lt].texture}return H}function nt(R,M,H){return Math.floor(Math.floor(R/H)/M)}function ut(R,M,H,ot){let lt=R.updateRanges;if(lt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,H,ot,M.data);else{lt.sort((A,O)=>A.start-O.start);let gt=0;for(let A=1;A<lt.length;A++){let O=lt[gt],B=lt[A],Z=O.start+O.count,at=nt(B.start,M.width,4),G=nt(O.start,M.width,4);B.start<=Z+1&&at===G&&nt(B.start+B.count-1,M.width,4)===at?O.count=Math.max(O.count,B.start+B.count-O.start):(++gt,lt[gt]=B)}lt.length=gt+1;let j=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),ft=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let A=0,O=lt.length;A<O;A++){let B=lt[A],Z=Math.floor(B.start/4),at=Math.ceil(B.count/4),G=Z%M.width,pt=Math.floor(Z/M.width),Ht=at,rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,G),n.pixelStorei(e.UNPACK_SKIP_ROWS,pt),n.texSubImage2D(e.TEXTURE_2D,0,G,pt,Ht,rt,H,ot,M.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,ft)}}function ct(R,M,H){let ot=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=e.TEXTURE_3D);let tt=Kt(R,M),lt=M.source;n.bindTexture(ot,R.__webglTexture,e.TEXTURE0+H);let gt=i.get(lt);if(lt.version!==gt.__version||tt===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=fe.getPrimaries(fe.workingColorSpace),Dt=M.colorSpace===ia?null:fe.getPrimaries(M.colorSpace),Xt=M.colorSpace===ia||rt===Dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let $=m(M.image,!1,s.maxTextureSize);$=Pt(M,$);let ft=a.convert(M.format,M.colorSpace),A=a.convert(M.type),O=w(M.internalFormat,ft,A,M.normalized,M.colorSpace,M.isVideoTexture);Yt(ot,M);let B,Z=M.mipmaps,at=M.isVideoTexture!==!0,G=gt.__version===void 0||tt===!0,pt=lt.dataReady,Ht=T(M,$);if(M.isDepthTexture)O=_(M.format===na,M.type),G&&(at?n.texStorage2D(e.TEXTURE_2D,1,O,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,O,$.width,$.height,0,ft,A,null));else if(M.isDataTexture)if(Z.length>0){at&&G&&n.texStorage2D(e.TEXTURE_2D,Ht,O,Z[0].width,Z[0].height);for(let rt=0,Dt=Z.length;rt<Dt;rt++)B=Z[rt],at?pt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,B.width,B.height,ft,A,B.data):n.texImage2D(e.TEXTURE_2D,rt,O,B.width,B.height,0,ft,A,B.data);M.generateMipmaps=!1}else at?(G&&n.texStorage2D(e.TEXTURE_2D,Ht,O,$.width,$.height),pt&&ut(M,$,ft,A)):n.texImage2D(e.TEXTURE_2D,0,O,$.width,$.height,0,ft,A,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&G&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ht,O,Z[0].width,Z[0].height,$.depth);for(let rt=0,Dt=Z.length;rt<Dt;rt++)if(B=Z[rt],M.format!==$i)if(ft!==null)if(at){if(pt)if(M.layerUpdates.size>0){let Xt=Cv(B.width,B.height,M.format,M.type);for(let vt of M.layerUpdates){let se=B.data.subarray(vt*Xt/B.data.BYTES_PER_ELEMENT,(vt+1)*Xt/B.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,vt,B.width,B.height,1,ft,se)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,B.width,B.height,$.depth,ft,B.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,O,B.width,B.height,$.depth,0,B.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?pt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,B.width,B.height,$.depth,ft,A,B.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,O,B.width,B.height,$.depth,0,ft,A,B.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&G&&n.texStorage2D(e.TEXTURE_2D,Ht,O,Z[0].width,Z[0].height);for(let rt=0,Dt=Z.length;rt<Dt;rt++)B=Z[rt],M.format!==$i?ft!==null?at?pt&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,B.width,B.height,ft,B.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,O,B.width,B.height,0,B.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?pt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,B.width,B.height,ft,A,B.data):n.texImage2D(e.TEXTURE_2D,rt,O,B.width,B.height,0,ft,A,B.data)}else if(M.isDataArrayTexture)if(at){if(G&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ht,O,$.width,$.height,$.depth),pt)if(M.layerUpdates.size>0){let rt=Cv($.width,$.height,M.format,M.type);for(let Dt of M.layerUpdates){let Xt=$.data.subarray(Dt*rt/$.data.BYTES_PER_ELEMENT,(Dt+1)*rt/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Dt,$.width,$.height,1,ft,A,Xt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ft,A,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,O,$.width,$.height,$.depth,0,ft,A,$.data);else if(M.isData3DTexture)at?(G&&n.texStorage3D(e.TEXTURE_3D,Ht,O,$.width,$.height,$.depth),pt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ft,A,$.data)):n.texImage3D(e.TEXTURE_3D,0,O,$.width,$.height,$.depth,0,ft,A,$.data);else if(M.isFramebufferTexture){if(G)if(at)n.texStorage2D(e.TEXTURE_2D,Ht,O,$.width,$.height);else{let rt=$.width,Dt=$.height;for(let Xt=0;Xt<Ht;Xt++)n.texImage2D(e.TEXTURE_2D,Xt,O,rt,Dt,0,ft,A,null),rt>>=1,Dt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let rt=e.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),$.parentNode!==rt){rt.appendChild($),p.add(M),rt.onpaint=Dt=>{let Xt=Dt.changedElements;for(let vt of p)Xt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{let Xt=e.RGBA,vt=e.RGBA,se=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Xt,vt,se,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(at&&G){let rt=zt(Z[0]);n.texStorage2D(e.TEXTURE_2D,Ht,O,rt.width,rt.height)}for(let rt=0,Dt=Z.length;rt<Dt;rt++)B=Z[rt],at?pt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,ft,A,B):n.texImage2D(e.TEXTURE_2D,rt,O,ft,A,B);M.generateMipmaps=!1}else if(at){if(G){let rt=zt($);n.texStorage2D(e.TEXTURE_2D,Ht,O,rt.width,rt.height)}pt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ft,A,$)}else n.texImage2D(e.TEXTURE_2D,0,O,ft,A,$);y(M)&&M.mipmapsAutoUpdate===!0&&x(ot),gt.__version=lt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Tt(R,M,H){if(M.image.length!==6)return;let ot=Kt(R,M),tt=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+H);let lt=i.get(tt);if(tt.version!==lt.__version||ot===!0){n.activeTexture(e.TEXTURE0+H);let gt=fe.getPrimaries(fe.workingColorSpace),j=M.colorSpace===ia?null:fe.getPrimaries(M.colorSpace),$=M.colorSpace===ia||gt===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,A=M.image[0]&&M.image[0].isDataTexture,O=[];for(let vt=0;vt<6;vt++)!ft&&!A?O[vt]=m(M.image[vt],!0,s.maxCubemapSize):O[vt]=A?M.image[vt].image:M.image[vt],O[vt]=Pt(M,O[vt]);let B=O[0],Z=a.convert(M.format,M.colorSpace),at=a.convert(M.type),G=w(M.internalFormat,Z,at,M.normalized,M.colorSpace),pt=M.isVideoTexture!==!0,Ht=lt.__version===void 0||ot===!0,rt=tt.dataReady,Dt=T(M,B);Yt(e.TEXTURE_CUBE_MAP,M);let Xt;if(M.isDepthTexture){if(G=_(M.format===na,M.type),Ht)if(pt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,G,B.width,B.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,G,B.width,B.height,0,Z,at,null)}else if(ft){pt&&Ht&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Dt,G,B.width,B.height);for(let vt=0;vt<6;vt++){Xt=O[vt].mipmaps;for(let se=0;se<Xt.length;se++){let Ae=Xt[se];M.format!==$i?Z!==null?pt?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Ae.width,Ae.height,Z,Ae.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,G,Ae.width,Ae.height,0,Ae.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Ae.width,Ae.height,Z,at,Ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,G,Ae.width,Ae.height,0,Z,at,Ae.data)}}}else{if(Xt=M.mipmaps,pt&&Ht){Xt.length>0&&Dt++;let vt=zt(O[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Dt,G,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(A){pt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,O[vt].width,O[vt].height,Z,at,O[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,G,O[vt].width,O[vt].height,0,Z,at,O[vt].data);for(let se=0;se<Xt.length;se++){let Qn=Xt[se].image[vt].image;pt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,Qn.width,Qn.height,Z,at,Qn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,G,Qn.width,Qn.height,0,Z,at,Qn.data)}}else{pt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Z,at,O[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,G,Z,at,O[vt]);for(let se=0;se<Xt.length;se++){let Ae=Xt[se];pt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,Z,at,Ae.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,G,Z,at,Ae.image[vt])}}}y(M)&&M.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),lt.__version=tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ht(R,M,H,ot,tt,lt){let gt=a.convert(H.format,H.colorSpace),j=a.convert(H.type),$=w(H.internalFormat,gt,j,H.normalized,H.colorSpace),ft=i.get(M),A=i.get(H);if(A.__renderTarget=M,!ft.__hasExternalTextures){let O=Math.max(1,M.width>>lt),B=Math.max(1,M.height>>lt);tt===e.TEXTURE_3D||tt===e.TEXTURE_2D_ARRAY?n.texImage3D(tt,lt,$,O,B,M.depth,0,gt,j,null):n.texImage2D(tt,lt,$,O,B,0,gt,j,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),dt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,tt,A.__webglTexture,0,_e(M)):(tt===e.TEXTURE_2D||tt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ot,tt,A.__webglTexture,lt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ft(R,M,H){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let ot=M.depthTexture,tt=ot&&ot.isDepthTexture?ot.type:null,lt=_(M.stencilBuffer,tt),gt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;dt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(M),lt,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(M),lt,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,lt,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,R)}else{let ot=M.textures;for(let tt=0;tt<ot.length;tt++){let lt=ot[tt],gt=a.convert(lt.format,lt.colorSpace),j=a.convert(lt.type),$=w(lt.internalFormat,gt,j,lt.normalized,lt.colorSpace);dt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(M),$,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(M),$,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,$,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Rt(R,M,H){let ot=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(M.depthTexture);tt.__renderTarget=M;let lt=ot?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||lt.width!==M.width||lt.height!==M.height)&&(lt.width=M.width,lt.height=M.height,M.depthTexture.needsUpdate=!0),ot?mt(M.depthTexture,0):xt(M.depthTexture,0);let gt=tt.__webglTexture,j=_e(M),$=ot?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ft=M.depthTexture.format===na?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===js)dt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ft,$,gt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ft,$,gt,0);else if(M.depthTexture.format===na)dt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ft,$,gt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ft,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(R){let M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",tt)};ot.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=ot}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)Rt(M.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Rt(M.__webglFramebuffer[0],R,0):Rt(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=e.createRenderbuffer(),Ft(M.__webglDepthbuffer[ot],R,!1);else{let tt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[ot];e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ft(M.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,lt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Qt(R,M,H){let ot=i.get(R);M!==void 0&&ht(ot.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&Zt(R)}function he(R){let M=R.texture,H=i.get(R),ot=i.get(M);R.addEventListener("dispose",F),I(R);let tt=R.textures,lt=R.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=e.createTexture()),ot.__version=M.version,r.memory.textures++),lt){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let $=0;$<M.mipmaps.length;$++)H.__webglFramebuffer[j][$]=e.createFramebuffer()}else H.__webglFramebuffer[j]=e.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[j]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(gt)for(let j=0,$=tt.length;j<$;j++){let ft=i.get(tt[j]);ft.__webglTexture===void 0&&(ft.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&dt(R)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let $=tt[j];H.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ft=a.convert($.format,$.colorSpace),A=a.convert($.type),O=w($.internalFormat,ft,A,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),B=_e(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,O,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,H.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Ft(H.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(lt){n.bindTexture(e.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(e.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ht(H.__webglFramebuffer[j][$],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else ht(H.__webglFramebuffer[j],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(M)?x(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(gt){for(let j=0,$=tt.length;j<$;j++){let ft=tt[j],A=i.get(ft),O=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(O,A.__webglTexture),Yt(O,ft),ht(H.__webglFramebuffer,R,ft,e.COLOR_ATTACHMENT0+j,O,0),y(ft)&&x(O)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,ot.__webglTexture),Yt(j,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)ht(H.__webglFramebuffer[$],R,M,e.COLOR_ATTACHMENT0,j,$);else ht(H.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,j,0);y(M)?x(j):M.mipmaps.length>0&&e.texParameteri(j,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Zt(R)}function L(R){let M=R.textures;for(let H=0,ot=M.length;H<ot;H++){let tt=M[H];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let lt=E(R),gt=i.get(tt).__webglTexture;n.bindTexture(lt,gt),x(lt),n.unbindTexture()}}}let Be=[];function jt(R){if(R.samples>0){if(dt(R)===!1){let M=R.textures,H=R.width,ot=R.height,tt=e.COLOR_BUFFER_BIT,lt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(R),j=M.length>1;if(j)for(let ft=0;ft<M.length;ft++)n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let A=i.get(M[ft]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0)}e.blitFramebuffer(0,0,H,ot,0,0,H,ot,tt,e.NEAREST),l===!0&&(Be.length=0,Be.push(e.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Be.push(lt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let ft=0;ft<M.length;ft++){n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let A=i.get(M[ft]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,A,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function dt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(R){let M=r.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Pt(R,M){let H=R.colorSpace,ot=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Lc&&H!==ia&&(fe.getTransfer(H)===xe?(ot!==$i||tt!==gi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",H)),M}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=wt,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=Qt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=dt,this.dispose=X}function kD(e,t){function n(i,s=ia){let a,r=fe.getTransfer(s);if(i===gi)return e.UNSIGNED_BYTE;if(i===Sd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Md)return e.UNSIGNED_SHORT_5_5_5_1;if(i===dv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===pv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===fv)return e.BYTE;if(i===hv)return e.SHORT;if(i===ml)return e.UNSIGNED_SHORT;if(i===xd)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===Qi)return e.FLOAT;if(i===ji)return e.HALF_FLOAT;if(i===mv)return e.ALPHA;if(i===gv)return e.RGB;if(i===$i)return e.RGBA;if(i===js)return e.DEPTH_COMPONENT;if(i===na)return e.DEPTH_STENCIL;if(i===vv)return e.RED;if(i===bd)return e.RED_INTEGER;if(i===Ka)return e.RG;if(i===Td)return e.RG_INTEGER;if(i===Ed)return e.RGBA_INTEGER;if(i===ru||i===ou||i===lu||i===cu)if(r===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ru)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ou)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ru)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ou)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ad||i===wd||i===Rd||i===Cd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ad)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nd||i===Dd||i===Ld||i===Ud||i===Od||i===uu||i===Id)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Nd||i===Dd)return r===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ld)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ud)return a.COMPRESSED_R11_EAC;if(i===Od)return a.COMPRESSED_SIGNED_R11_EAC;if(i===uu)return a.COMPRESSED_RG11_EAC;if(i===Id)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Bd||i===zd||i===Fd||i===Hd||i===Gd||i===Vd||i===kd||i===Xd||i===Wd||i===qd||i===Yd||i===Zd||i===Jd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Pd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jd)return r===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kd||i===Qd||i===jd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Kd)return r===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$d||i===tp||i===fu||i===ep)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===$d)return a.COMPRESSED_RED_RGTC1_EXT;if(i===tp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ep)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var XD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WD=`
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

}`,zv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Xc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Oi({vertexShader:XD,fragmentShader:WD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Vn(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fv=class extends Ss{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,v=null,S=typeof XRWebGLBinding<"u",g=new zv,h={},m=n.getContextAttributes(),y=null,x=null,E=[],w=[],_=new St,T=null,I=null,C=new hi;C.viewport=new Xe;let N=new hi;N.viewport=new Xe;let F=[C,N],W=new gd,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let xt=E[Q];return xt===void 0&&(xt=new rl,E[Q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Q){let xt=E[Q];return xt===void 0&&(xt=new rl,E[Q]=xt),xt.getGripSpace()},this.getHand=function(Q){let xt=E[Q];return xt===void 0&&(xt=new rl,E[Q]=xt),xt.getHandSpace()};function J(Q){let xt=w.indexOf(Q.inputSource);if(xt===-1)return;let Et=E[xt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||r),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<E.length;Q++){let xt=w[Q];xt!==null&&(w[Q]=null,E[Q].disconnect(xt))}D=null,X=null,g.reset();for(let Q in h)delete h[Q];if(t.setRenderTarget(y),d=null,f=null,p=null,s=null,x=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,At=null,mt=null;m.depth&&(mt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=m.stencil?na:js,At=m.stencil?Hr:Ki);let Ct={colorFormat:n.RGBA8,depthFormat:mt,scaleFactor:a};p=this.getBinding(),f=p.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new di(f.textureWidth,f.textureHeight,{format:$i,type:gi,depthTexture:new $s(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new di(d.framebufferWidth,d.framebufferHeight,{format:$i,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(Q){for(let xt=0;xt<Q.removed.length;xt++){let Et=Q.removed[xt],At=w.indexOf(Et);At>=0&&(w[At]=null,E[At].disconnect(Et))}for(let xt=0;xt<Q.added.length;xt++){let Et=Q.added[xt],At=w.indexOf(Et);if(At===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=w.length){w.push(Et),At=Ct;break}else if(w[Ct]===null){w[Ct]=Et,At=Ct;break}if(At===-1)break}let mt=E[At];mt&&mt.connect(Et)}}function q(Q,xt){xt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(xt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let xt=Q.near,Et=Q.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),W.near=N.near=C.near=xt,W.far=N.far=C.far=Et,(D!==W.near||X!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,X=W.far),W.layers.mask=Q.layers.mask|6,C.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let At=Q.parent,mt=W.cameras;q(W,At);for(let Ct=0;Ct<mt.length;Ct++)q(mt[Ct],At);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,W,At)};function K(Q,xt,Et){Et===null?Q.matrix.copy(xt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(xt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(xt.projectionMatrix),Q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Xh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Q){return h[Q]};let it=null;function wt(Q,xt){if(u=xt.getViewerPose(c||r),v=xt,u!==null){let Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let At=!1;Et.length!==W.cameras.length&&(W.cameras.length=0,At=!0);for(let Bt=0;Bt<Et.length;Bt++){let Yt=Et[Bt],Kt=null;if(d!==null)Kt=d.getViewport(Yt);else{let ut=p.getViewSubImage(f,Yt);Kt=ut.viewport,Bt===0&&(t.setRenderTargetTextures(x,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(x))}let nt=F[Bt];nt===void 0&&(nt=new hi,nt.layers.enable(Bt),nt.viewport=new Xe,F[Bt]=nt),nt.matrix.fromArray(Yt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Yt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Bt===0&&(W.matrix.copy(nt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),At===!0&&W.cameras.push(nt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Bt=p.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(mt&&mt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let Yt=Et[Bt].camera;if(Yt){let Kt=h[Yt];Kt||(Kt=new Xc,h[Yt]=Kt);let nt=p.getCameraImage(Yt);Kt.sourceTexture=nt}}}}for(let Et=0;Et<E.length;Et++){let At=w[Et],mt=E[Et];At!==null&&mt!==void 0&&mt.update(At,xt,c||r)}it&&it(Q,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),v=null}let It=new j1;It.setAnimationLoop(wt),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}},qD=new ke,lT=new Wt;lT.set(-1,0,0,0,1,0,0,0,1);function YD(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Av(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,y,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),f(g,h),h.isMeshPhysicalMaterial&&d(g,h,x)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),S(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,y):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===kn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===kn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),y=m.envMap,x=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(qD.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lT),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=y*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===kn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function S(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZD(e,t,n,i){let s={},a={};function r(m,y){let x=y.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,y){let x=s[m.id];x===void 0&&(v(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(m,E);let w=t.render.frame;a[m.id]!==w&&(c(m),a[m.id]=w)}function l(m){let y=e.createBuffer(),x=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(m){let y=s[m.id],x=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let w=0,_=x.length;w<_;w++){let T=x[w];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)u(T[I],w,I,E);else u(T,w,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(m,y,x,E){if(f(m,y,x,E)===!0){let w=m.__offset,_=m.value;if(Array.isArray(_)){let T=0;for(let I=0;I<_.length;I++){let C=_[I],N=S(C,!0);p(C,m.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function f(m,y,x,E){let w=m.value,_=y+"_"+x;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let T=E[_],I=!1;for(let C=0;C<w.length;C++)d(w[C],T,C)===!0&&(I=!0);return I}return d(w,E,_)}function d(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{let E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){let y=m.uniforms,x=0,E=16;for(let _=0,T=y.length;_<T;_++){let I=Array.isArray(y[_])?y[_]:[y[_]];for(let C=0,N=I.length;C<N;C++){let F=I[C],W=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(y[_])||Array.isArray(F.value),X=x;for(let z=0,st=W.length;z<st;z++){let q=W[z],K=S(q,D),it=x%E,wt=it%K.boundary,It=it+wt;x+=wt,It!==0&&E-It<K.storage&&(x+=E-It),z===0&&(X=x),x+=K.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((x-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let w=x%E;return w>0&&(x+=E-w),m.__size=x,m.__cache={},this}function S(m,y){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){let y=m.target;y.removeEventListener("dispose",g),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var JD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Es=null;function KD(){return Es===null&&(Es=new Jh(JD,16,16,Ka,ji),Es.name="DFG_LUT",Es.minFilter=Hn,Es.magFilter=Hn,Es.wrapS=xs,Es.wrapT=xs,Es.generateMipmaps=!1,Es.needsUpdate=!0),Es}var ap=class{constructor(t={}){let{canvas:n=_1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=d,g=new Set([Ed,Td,bd]),h=new Set([gi,Ki,ml,Hr,Sd,Md]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,w=null,_=[],T=[],I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,W=null,D=null,X=null;this._outputColorSpace=Dn;let J=0,z=0,st=null,q=-1,K=null,it=new Xe,wt=new Xe,It=null,Q=new ne(0),xt=0,Et=n.width,At=n.height,mt=1,Ct=null,Ee=null,Bt=new Xe(0,0,Et,At),Yt=new Xe(0,0,Et,At),Kt=!1,nt=new Or,ut=new Kh,ct=!1,Tt=!1,ht=new ke,Ft=new P,Rt=new Xe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function he(){return st===null?mt:1}let L=i;function Be(b,U){return n.getContext(b,U)}let jt,_e,dt,Ie,Pt,zt,R,M,H,ot,tt,lt,gt,j,$,ft,A,O,B,Z,at,G,pt;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Dt,!1),n.addEventListener("webglcontextrestored",Xt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),L===null){let U="webgl2";if(L=Be(U,b),L===null)throw Be(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(b){throw n.removeEventListener("webglcontextlost",Dt,!1),n.removeEventListener("webglcontextrestored",Xt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),kt("WebGLRenderer: "+b.message),b}function Ht(){jt=new oN(L),jt.init(),at=new kD(L,jt),_e=new K2(L,jt,t,at),dt=new GD(L,jt),_e.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),W=L.createFramebuffer(),D=L.createFramebuffer(),X=L.createFramebuffer(),Ie=new uN(L),Pt=new wD,zt=new VD(L,jt,dt,Pt,_e,at,Ie),R=new rN(C),M=new hC(L),G=new Z2(L,M),H=new lN(L,M,Ie,G),ot=new hN(L,H,M,G,Ie),O=new fN(L,_e,zt),$=new Q2(Pt),tt=new AD(C,R,jt,_e,G,$),lt=new YD(C,Pt),gt=new CD,j=new ID(jt),A=new Y2(C,R,dt,ot,v,l),ft=new HD(C,ot,_e),pt=new ZD(L,Ie,_e,dt),B=new J2(L,jt,Ie),Z=new cN(L,jt,Ie),Ie.programs=tt.programs,C.capabilities=_e,C.extensions=jt,C.properties=Pt,C.renderLists=gt,C.shadowMap=ft,C.state=dt,C.info=Ie}S!==gi&&(I=new pN(S,n.width,n.height,o,s,a));let rt=new Fv(C,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b!==void 0&&(mt=b,this.setSize(Et,At,!1))},this.getSize=function(b){return b.set(Et,At)},this.setSize=function(b,U,Y=!0){if(rt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=b,At=U,n.width=Math.floor(b*mt),n.height=Math.floor(U*mt),Y===!0&&(n.style.width=b+"px",n.style.height=U+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Et*mt,At*mt).floor()},this.setDrawingBufferSize=function(b,U,Y){Et=b,At=U,mt=Y,n.width=Math.floor(b*Y),n.height=Math.floor(U*Y),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(S===gi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(it)},this.getViewport=function(b){return b.copy(Bt)},this.setViewport=function(b,U,Y,V){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,U,Y,V),dt.viewport(it.copy(Bt).multiplyScalar(he()).round())},this.getScissor=function(b){return b.copy(Yt)},this.setScissor=function(b,U,Y,V){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,U,Y,V),dt.scissor(wt.copy(Yt).multiplyScalar(he()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){dt.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){Ct=b},this.setTransparentSort=function(b){Ee=b},this.getClearColor=function(b){return b.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let V=0;if(b){let k=!1;if(st!==null){let yt=st.texture.format;k=g.has(yt)}if(k){let yt=st.texture.type,Nt=h.has(yt),_t=A.getClearColor(),bt=A.getClearAlpha(),Ot=_t.r,Jt=_t.g,le=_t.b;Nt?(m[0]=Ot,m[1]=Jt,m[2]=le,m[3]=bt,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=Ot,y[1]=Jt,y[2]=le,y[3]=bt,L.clearBufferiv(L.COLOR,0,y))}else V|=L.COLOR_BUFFER_BIT}U&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Dt,!1),n.removeEventListener("webglcontextrestored",Xt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),A.dispose(),gt.dispose(),j.dispose(),zt.dispose(),Pt.dispose(),R.dispose(),ot.dispose(),H.dispose(),G.dispose(),pt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Un),rt.removeEventListener("sessionend",on),mn.stop()};function Dt(b){b.preventDefault(),bv("WebGLRenderer: Context Lost."),N=!0}function Xt(){bv("WebGLRenderer: Context Restored."),N=!1;let b=Ie.autoReset,U=ft.enabled,Y=ft.autoUpdate,V=ft.needsUpdate,k=ft.type;Ht(),Ie.autoReset=b,ft.enabled=U,ft.autoUpdate=Y,ft.needsUpdate=V,ft.type=k}function vt(b){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let U=b.target;U.removeEventListener("dispose",se),Ae(U)}function Ae(b){Qn(b),Pt.remove(b)}function Qn(b){let U=Pt.get(b).programs;U!==void 0&&(U.forEach(function(Y){tt.releaseProgram(Y)}),b.isShaderMaterial&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,V,k,yt){U===null&&(U=Zt);let Nt=k.isMesh&&k.matrixWorld.determinantAffine()<0,_t=_i(b,U,Y,V,k);dt.setMaterial(V,Nt);let bt=Y.index,Ot=1;if(V.wireframe===!0){if(bt=H.getWireframeAttribute(Y),bt===void 0)return;Ot=2}let Jt=Y.drawRange,le=Y.attributes.position,Lt=Jt.start*Ot,ce=(Jt.start+Jt.count)*Ot;yt!==null&&(Lt=Math.max(Lt,yt.start*Ot),ce=Math.min(ce,(yt.start+yt.count)*Ot)),bt!==null?(Lt=Math.max(Lt,0),ce=Math.min(ce,bt.count)):le!=null&&(Lt=Math.max(Lt,0),ce=Math.min(ce,le.count));let Je=ce-Lt;if(Je<0||Je===1/0)return;G.setup(k,V,_t,Y,bt);let Ne,we=B;if(bt!==null&&(Ne=M.get(bt),we=Z,we.setIndex(Ne)),k.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*he()),we.setMode(L.LINES)):we.setMode(L.TRIANGLES);else if(k.isLine){let Tn=V.linewidth;Tn===void 0&&(Tn=1),dt.setLineWidth(Tn*he()),k.isLineSegments?we.setMode(L.LINES):k.isLineLoop?we.setMode(L.LINE_LOOP):we.setMode(L.LINE_STRIP)}else k.isPoints?we.setMode(L.POINTS):k.isSprite&&we.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))we.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Tn=k._multiDrawStarts,Ut=k._multiDrawCounts,On=k._multiDrawCount,me=bt?M.get(bt).bytesPerElement:1,tr=Pt.get(V).currentProgram.getUniforms();for(let En=0;En<On;En++)tr.setValue(L,"_gl_DrawID",En),we.render(Tn[En]/me,Ut[En])}else if(k.isInstancedMesh)we.renderInstances(Lt,Je,k.count);else if(Y.isInstancedBufferGeometry){let Tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,Tn);we.renderInstances(Lt,Je,Ut)}else we.render(Lt,Je)};function sa(b,U,Y,V){F!==null&&b.isNodeMaterial&&F.setObject(V,b),ct===!0&&$.setState(b,Y,!1),b.transparent===!0&&b.side===Ii&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,aa(b,U,V),b.side=Ja,b.needsUpdate=!0,aa(b,U,V),b.side=Ii):aa(b,U,V)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),F!==null&&F.renderStart(b,U,Y),w=j.get(Y),w.init(U),T.push(w),Y.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),b!==Y&&b.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,ct=$.init(this.clippingPlanes,Tt),ct===!0&&$.setGlobalState(this.clippingPlanes,U),F!==null&&ft.render(w.state.shadowsArray,Y,U);let V=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let yt=k.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let _t=yt[Nt];sa(_t,Y,U,k),V.add(_t)}else sa(yt,Y,U,k),V.add(yt)}),w=T.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(b,U,Y=null){let V=this.compile(b,U,Y);return new Promise(k=>{function yt(){if(V.forEach(function(Nt){let bt=Pt.get(Nt).currentProgram;(bt===void 0||bt.isReady())&&V.delete(Nt)}),V.size===0){k(b);return}setTimeout(yt,10)}jt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ws=null;function Qa(b){ws&&ws(b)}function Un(){mn.stop()}function on(){mn.start()}let mn=new j1;mn.setAnimationLoop(Qa),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(b){ws=b,rt.setAnimationLoop(b),b===null?mn.stop():mn.start()},rt.addEventListener("sessionstart",Un),rt.addEventListener("sessionend",on),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(b,U);let Y=rt.enabled===!0&&rt.isPresenting===!0,V=I!==null&&(st===null||Y)&&I.begin(C,st);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,U,st),w=j.get(b,T.length),w.init(U),w.state.textureUnits=zt.getTextureUnits(),T.push(w),ht.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):nt.setFromProjectionMatrix(ht,Di,U.reversedDepth),Tt=this.localClippingEnabled,ct=$.init(this.clippingPlanes,Tt),E=gt.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&jn(Nt,U,-1/0,C.sortObjects)}jn(b,U,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(Ct,Ee),Qt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Qt&&A.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ct===!0&&$.beginShadows();let k=w.state.shadowsArray;if(ft.render(k,b,U),ct===!0&&$.endShadows(),(V&&I.hasRenderPass())===!1){let Nt=E.opaque,_t=E.transmissive;if(w.setupLights(),U.isArrayCamera){let bt=U.cameras;if(_t.length>0)for(let Ot=0,Jt=bt.length;Ot<Jt;Ot++){let le=bt[Ot];Rs(Nt,_t,b,le)}Qt&&A.render(b);for(let Ot=0,Jt=bt.length;Ot<Jt;Ot++){let le=bt[Ot];ts(E,b,le,le.viewport)}}else _t.length>0&&Rs(Nt,_t,b,U),Qt&&A.render(b),ts(E,b,U)}st!==null&&z===0&&(zt.updateMultisampleRenderTarget(st),zt.updateRenderTargetMipmap(st)),V&&I.end(C),b.isScene===!0&&b.onAfterRender(C,b,U),G.resetDefaultState(),q=-1,K=null,T.pop(),T.length>0?(w=T[T.length-1],zt.setTextureUnits(w.state.textureUnits),ct===!0&&$.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function jn(b,U,Y,V){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Nt=U.isArrayCamera?ut:nt;if(!b.frustumCulled||b.intersectsFrustum(Nt)){V&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ht);let _t=ot.update(b),bt=b.material;bt.visible&&E.push(b,_t,bt,Y,Rt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Nt=U.isArrayCamera?ut:nt;if(!b.frustumCulled||b.intersectsFrustum(Nt)){let _t=ot.update(b),bt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Rt.copy(_t.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(ht)),Array.isArray(bt)){let Ot=_t.groups;for(let Jt=0,le=Ot.length;Jt<le;Jt++){let Lt=Ot[Jt],ce=bt[Lt.materialIndex];ce&&ce.visible&&E.push(b,_t,ce,Y,Rt.z,Lt,U)}}else bt.visible&&E.push(b,_t,bt,Y,Rt.z,null,U)}}}let yt=b.children;for(let Nt=0,_t=yt.length;Nt<_t;Nt++)jn(yt[Nt],U,Y,V)}function ts(b,U,Y,V){let{opaque:k,transmissive:yt,transparent:Nt}=b;w.setupLightsView(Y),ct===!0&&$.setGlobalState(C.clippingPlanes,Y),V&&dt.viewport(it.copy(V)),k.length>0&&vi(k,U,Y),yt.length>0&&vi(yt,U,Y),Nt.length>0&&vi(Nt,U,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Rs(b,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Lt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new di(1,1,{generateMipmaps:!0,type:Lt?ji:gi,minFilter:ea,samples:Math.max(4,_e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let yt=w.state.transmissionRenderTarget[V.id],Nt=V.viewport||it;yt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),bt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(Q),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Qt&&A.render(Y);let Jt=C.toneMapping;C.toneMapping=Ts;let le=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ct===!0&&$.setGlobalState(C.clippingPlanes,V),vi(b,Y,V),zt.updateMultisampleRenderTarget(yt),zt.updateRenderTargetMipmap(yt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ce=0,Je=U.length;ce<Je;ce++){let Ne=U[ce],{object:we,geometry:Tn,material:Ut,group:On}=Ne;if(Ut.side===Ii&&we.layers.test(V.layers)){let me=Ut.side;Ut.side=kn,Ut.needsUpdate=!0,_u(we,Y,V,Tn,Ut,On),Ut.side=me,Ut.needsUpdate=!0,Lt=!0}}Lt===!0&&(zt.updateMultisampleRenderTarget(yt),zt.updateRenderTargetMipmap(yt))}C.setRenderTarget(_t,bt,Ot),C.setClearColor(Q,xt),le!==void 0&&(V.viewport=le),C.toneMapping=Jt}function vi(b,U,Y){let V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,yt=b.length;k<yt;k++){let Nt=b[k],{object:_t,geometry:bt,group:Ot}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&V!==null&&(Jt=V),_t.layers.test(Y.layers)&&_u(_t,U,Y,bt,Jt,Ot)}}function _u(b,U,Y,V,k,yt){F!==null&&k.isNodeMaterial&&F.setObject(b,k),b.onBeforeRender(C,U,Y,V,k,yt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(C,U,Y,V,b,yt),k.transparent===!0&&k.side===Ii&&k.forceSinglePass===!1?(k.side=kn,k.needsUpdate=!0,C.renderBufferDirect(Y,U,V,k,b,yt),k.side=Ja,k.needsUpdate=!0,C.renderBufferDirect(Y,U,V,k,b,yt),k.side=Ii):C.renderBufferDirect(Y,U,V,k,b,yt),b.onAfterRender(C,U,Y,V,k,yt)}function xl(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function aa(b,U,Y){U.isScene!==!0&&(U=Zt);let V=Pt.get(b),k=w.state.lights,yt=w.state.shadowsArray,Nt=k.state.version,_t=tt.getParameters(b,k.state,yt,U,Y,w.state.lightProbeGridArray),bt=tt.getProgramCacheKey(_t),Ot=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=R.get(b.envMap||V.environment,Jt),V.envMapRotation=V.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",se),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let le=Ot.get(bt);if(le!==void 0){if(V.currentProgram===le&&V.lightsStateVersion===Nt)return $a(b,_t),le}else _t.uniforms=tt.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Y,_t),b.onBeforeCompile(_t,C),le=tt.acquireProgram(_t,bt),Ot.set(bt,le),V.uniforms=_t.uniforms;let Lt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=$.uniform),$a(b,_t),V.needsLights=es(b),V.lightsStateVersion=Nt,V.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.sunLights.value=k.state.sun,Lt.sunLightShadows.value=k.state.sunShadow,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.sunShadowMatrix.value=k.state.sunShadowMatrix,Lt.sunShadowCascade.value=k.state.sunShadowCascade,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.numLightProbeGrids=xl(w.state.lightProbeGridArray),V.currentProgram=le,V.uniformsList=null,le}function kr(b,U,Y,V,k){let yt=Pt.get(b),Nt=yt.currentProgram.id+","+V+","+k,_t=yt.programVariants.get(Nt);return _t===void 0?(_t=aa(b,U,Y),yt.programVariants.set(Nt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=V,yt.toneMapping=k),_t}function ja(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=vl.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function $a(b,U){let Y=Pt.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function _i(b,U,Y,V,k){U.isScene!==!0&&(U=Zt),zt.resetTextureUnits();let yt=U.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,_t=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fe.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=R.get(V.envMap||Nt,bt),Jt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,le=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Y.morphAttributes.position,ce=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color,Ne=Ts;V.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ne=C.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tn=we!==void 0?we.length:0,Ut=Pt.get(V),On=w.state.lights;if(ct===!0&&(Tt===!0||b!==K)){let He=b===K&&V.id===q;$.setState(V,b,He)}let me=!1,tr=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==On.state.version||k.isBatchedMesh&&Ut.batching===!1||!k.isBatchedMesh&&Ut.batching===!0||k.isBatchedMesh&&Ut.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ut.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ut.instancing===!1||!k.isInstancedMesh&&Ut.instancing===!0||k.isSkinnedMesh&&Ut.skinning===!1||!k.isSkinnedMesh&&Ut.skinning===!0||k.isInstancedMesh&&Ut.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ut.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ut.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ut.instancingMorph===!1&&k.morphTexture!==null||Ut.envMap!==Ot||V.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==$.numPlanes||Ut.numIntersection!==$.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==le||Ut.morphTargets!==Lt||Ut.morphNormals!==ce||Ut.morphColors!==Je||Ut.morphTargetsCount!==Tn||Ut.numLightProbeGrids!==xl(w.state.lightProbeGridArray)?me=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Ne)&&(tr=!0):(me=!0,Ut.__version=V.version);let En=Ut.currentProgram;(me===!0||tr===!0)&&(En=tr===!0?kr(V,U,k,_t,Ne):aa(V,U,k),F&&V.isNodeMaterial&&F.onUpdateProgram(V,En,Ut));let xu=!1,ra=!1,er=!1,de=En.getUniforms(),gn=Ut.uniforms;if(dt.useProgram(En.program)&&(xu=!0,ra=!0,er=!0),V.id!==q&&(q=V.id,ra=!0),xu||K!==b){dt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),de.setValue(L,"projectionMatrix",b.projectionMatrix),de.setValue(L,"viewMatrix",b.matrixWorldInverse);let ln=de.map.cameraPosition;ln!==void 0&&ln.setValue(L,Ft.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,ra=!0,er=!0)}if(Ut.needsLights&&(On.state.sunShadowMap.length>0&&de.setValue(L,"sunShadowMap",On.state.sunShadowMap,zt),On.state.directionalShadowMap.length>0&&de.setValue(L,"directionalShadowMap",On.state.directionalShadowMap,zt),On.state.spotShadowMap.length>0&&de.setValue(L,"spotShadowMap",On.state.spotShadowMap,zt),On.state.pointShadowMap.length>0&&de.setValue(L,"pointShadowMap",On.state.pointShadowMap,zt)),k.isSkinnedMesh){de.setOptional(L,k,"bindMatrix"),de.setOptional(L,k,"bindMatrixInverse");let He=k.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),de.setValue(L,"boneTexture",He.boneTexture,zt))}k.isBatchedMesh&&(de.setOptional(L,k,"batchingTexture"),de.setValue(L,"batchingTexture",k._matricesTexture,zt),de.setOptional(L,k,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",k._indirectTexture,zt),de.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",k._colorsTexture,zt));let Bi=Y.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&O.update(k,Y,En),(ra||Ut.receiveShadow!==k.receiveShadow)&&(Ut.receiveShadow=k.receiveShadow,de.setValue(L,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=KD()),ra){if(de.setValue(L,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&yi(gn,er),yt&&V.fog===!0&&lt.refreshFogUniforms(gn,yt),lt.refreshMaterialUniforms(gn,V,mt,At,w.state.transmissionRenderTarget[b.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let He=x,ln=0;for(let Cs of w.state.lightProbeGridArray)Cs.texture!==null&&(He.textures[ln]=Cs.texture,He.min[ln]=Cs.boundingBox.min,He.max[ln]=Cs.boundingBox.max,He.resolution[ln]=Cs.resolution,ln++);for(let Cs in He)He[Cs].length=ln;gn.probesSH.value=He.textures,gn.probesMin.value=He.min,gn.probesMax.value=He.max,gn.probesResolution.value=He.resolution}vl.upload(L,ja(Ut),gn,zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vl.upload(L,ja(Ut),gn,zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(L,"center",k.center),de.setValue(L,"modelViewMatrix",k.modelViewMatrix),de.setValue(L,"normalMatrix",k.normalMatrix),de.setValue(L,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){let He=V.uniformsGroups;for(let ln=0,Cs=He.length;ln<Cs;ln++){let kv=He[ln];pt.update(kv,En),pt.bind(kv,En)}}return En}function yi(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function es(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(b,U,Y){let V=Pt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pt.get(b.texture).__webglTexture=U,Pt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=Pt.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){st=b,J=U,z=Y;let V=null,k=!1,yt=!1;if(b){let _t=Pt.get(b);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(L.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(b.viewport),wt.copy(b.scissor),It=b.scissorTest,dt.viewport(it),dt.scissor(wt),dt.setScissorTest(It),q=-1;return}else if(_t.__webglFramebuffer===void 0)zt.setupRenderTarget(b);else if(_t.__hasExternalTextures)zt.rebindTextures(b,Pt.get(b.texture).__webglTexture,Pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(_t.__boundDepthTexture!==Jt){if(Jt!==null&&Pt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(yt=!0);let Ot=Pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?V=Ot[U][Y]:V=Ot[U],k=!0):b.samples>0&&zt.useMultisampledRTT(b)===!1?V=Pt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[Y]:V=Ot,it.copy(b.viewport),wt.copy(b.scissor),It=b.scissorTest}else it.copy(Bt).multiplyScalar(mt).floor(),wt.copy(Yt).multiplyScalar(mt).floor(),It=Kt;if(Y!==0&&(V=W),dt.bindFramebuffer(L.FRAMEBUFFER,V)&&dt.drawBuffers(b,V),dt.viewport(it),dt.scissor(wt),dt.setScissorTest(It),k){let _t=Pt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,Y)}else if(yt){let _t=U;for(let bt=0;bt<b.textures.length;bt++){let Ot=Pt.get(b.textures[bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+bt,Ot.__webglTexture,Y,_t)}}else if(b!==null&&Y!==0){let _t=Pt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_t.__webglTexture,Y)}q=-1};function yu(b){let U=Pt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=_e.textureFormatReadable(b.format),U.__typeReadable=_e.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,V,k,yt,Nt,_t=0){if(!(b&&b.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt],Array.isArray(bt)&&(bt=bt[0])),bt){dt.bindFramebuffer(L.FRAMEBUFFER,bt);try{let Ot=b.textures[_t],Jt=Ot.format,le=Ot.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let Lt=yu(Ot);if(Lt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-V&&Y>=0&&Y<=b.height-k&&L.readPixels(U,Y,V,k,at.convert(Jt),at.convert(le),yt)}finally{let Ot=st!==null?Pt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,V,k,yt,Nt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Nt!==void 0&&(bt=bt[Nt],Array.isArray(bt)&&(bt=bt[0])),bt)if(U>=0&&U<=b.width-V&&Y>=0&&Y<=b.height-k){dt.bindFramebuffer(L.FRAMEBUFFER,bt);let Ot=b.textures[_t],Jt=Ot.format,le=Ot.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t);let Lt=yu(Ot);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(U,Y,V,k,at.convert(Jt),at.convert(le),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Je=st!==null?Pt.get(st).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,Je);let Ne=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await x1(L,Ne,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ce),L.deleteSync(Ne),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let V=Math.pow(2,-Y),k=Math.floor(b.image.width*V),yt=Math.floor(b.image.height*V),Nt=U!==null?U.x:0,_t=U!==null?U.y:0;zt.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Nt,_t,k,yt),dt.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,V=null,k=0,yt=0){let Nt,_t,bt,Ot,Jt,le,Lt,ce,Je,Ne=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Jt=Y.min.y,le=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-k);Nt=Math.floor(Ne.width*de),_t=Math.floor(Ne.height*de),b.isDataArrayTexture?bt=Ne.depth:b.isData3DTexture?bt=Math.floor(Ne.depth*de):bt=1,Ot=0,Jt=0,le=0}V!==null?(Lt=V.x,ce=V.y,Je=V.z):(Lt=0,ce=0,Je=0);let we=at.convert(U.format),Tn=at.convert(U.type),Ut;U.isData3DTexture?(zt.setTexture3D(U,0),Ut=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Ut=L.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Ut=L.TEXTURE_2D),dt.activeTexture(L.TEXTURE0),dt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let On=dt.getParameter(L.UNPACK_ROW_LENGTH),me=dt.getParameter(L.UNPACK_IMAGE_HEIGHT),tr=dt.getParameter(L.UNPACK_SKIP_PIXELS),En=dt.getParameter(L.UNPACK_SKIP_ROWS),xu=dt.getParameter(L.UNPACK_SKIP_IMAGES);dt.pixelStorei(L.UNPACK_ROW_LENGTH,Ne.width),dt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne.height),dt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),dt.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),dt.pixelStorei(L.UNPACK_SKIP_IMAGES,le);let ra=b.isDataArrayTexture||b.isData3DTexture,er=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let de=Pt.get(b),gn=Pt.get(U),Bi=Pt.get(de.__renderTarget),He=Pt.get(gn.__renderTarget);dt.bindFramebuffer(L.READ_FRAMEBUFFER,Bi.__webglFramebuffer),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ln=0;ln<bt;ln++)ra&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(b).__webglTexture,k,le+ln),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,yt,Je+ln)),L.blitFramebuffer(Ot,Jt,Ot+Nt,Jt+_t,Lt,ce,Lt+Nt,ce+_t,L.DEPTH_BUFFER_BIT,L.NEAREST);dt.bindFramebuffer(L.READ_FRAMEBUFFER,null),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Pt.has(b)){let de=Pt.get(b),gn=Pt.get(U);dt.bindFramebuffer(L.READ_FRAMEBUFFER,D),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let Bi=0;Bi<bt;Bi++)ra?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,de.__webglTexture,k,le+Bi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,de.__webglTexture,k),er?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,yt,Je+Bi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,yt),k!==0?L.blitFramebuffer(Ot,Jt,Ot+Nt,Jt+_t,Lt,ce,Lt+Nt,ce+_t,L.COLOR_BUFFER_BIT,L.NEAREST):er?L.copyTexSubImage3D(Ut,yt,Lt,ce,Je+Bi,Ot,Jt,Nt,_t):L.copyTexSubImage2D(Ut,yt,Lt,ce,Ot,Jt,Nt,_t);dt.bindFramebuffer(L.READ_FRAMEBUFFER,null),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else er?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Ut,yt,Lt,ce,Je,Nt,_t,bt,we,Tn,Ne.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,yt,Lt,ce,Je,Nt,_t,bt,we,Ne.data):L.texSubImage3D(Ut,yt,Lt,ce,Je,Nt,_t,bt,we,Tn,Ne):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,yt,Lt,ce,Nt,_t,we,Tn,Ne.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,yt,Lt,ce,Ne.width,Ne.height,we,Ne.data):L.texSubImage2D(L.TEXTURE_2D,yt,Lt,ce,Nt,_t,we,Tn,Ne);dt.pixelStorei(L.UNPACK_ROW_LENGTH,On),dt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me),dt.pixelStorei(L.UNPACK_SKIP_PIXELS,tr),dt.pixelStorei(L.UNPACK_SKIP_ROWS,En),dt.pixelStorei(L.UNPACK_SKIP_IMAGES,xu),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&L.generateMipmap(Ut),dt.unbindTexture()},this.initRenderTarget=function(b){Pt.get(b).__webglFramebuffer===void 0&&zt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?zt.setTextureCube(b,0):b.isData3DTexture?zt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?zt.setTexture2DArray(b,0):zt.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){J=0,z=0,st=null,dt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var gu=new P;function Pi(e,t,n,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;gu.copy(t),gu[i]=0,gu.normalize();let c=.5*r/(r+o),u=1-gu.angleTo(e)/l;return Math.sign(gu[n])===1?u*c:o/(r+o)+c+c*(1-u)}var lp=class e extends Wa{constructor(t=1,n=1,i=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(t/2,n/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:a},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(t,n,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,v=p.length/6,S=new P,g=.5/r;for(let h=0,m=0;h<p.length;h+=3,m+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),p[h+0]=u.x*Math.sign(l.x)+c.x*a,p[h+1]=u.y*Math.sign(l.y)+c.y*a,p[h+2]=u.z*Math.sign(l.z)+c.z*a,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/v)){case 0:S.set(1,0,0),d[m+0]=Pi(S,c,"z","y",a,i),d[m+1]=1-Pi(S,c,"y","z",a,n);break;case 1:S.set(-1,0,0),d[m+0]=1-Pi(S,c,"z","y",a,i),d[m+1]=1-Pi(S,c,"y","z",a,n);break;case 2:S.set(0,1,0),d[m+0]=1-Pi(S,c,"x","z",a,t),d[m+1]=Pi(S,c,"z","x",a,i);break;case 3:S.set(0,-1,0),d[m+0]=1-Pi(S,c,"x","z",a,t),d[m+1]=1-Pi(S,c,"z","x",a,i);break;case 4:S.set(0,0,1),d[m+0]=1-Pi(S,c,"x","y",a,t),d[m+1]=1-Pi(S,c,"y","x",a,n);break;case 5:S.set(0,0,-1),d[m+0]=Pi(S,c,"x","y",a,t),d[m+1]=1-Pi(S,c,"y","x",a,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};var We=new ys,cp=new P,cT=new St,uT=new St,fT=new St,up=class{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){let t=this.indexAttribute,n=this.positionAttribute,i=this.weightAttribute,s=t?t.count/3:n.count/3,a=new Float32Array(s);for(let l=0;l<s;l++){let c=1,u=3*l,p=3*l+1,f=3*l+2;t&&(u=t.getX(u),p=t.getX(p),f=t.getX(f)),i&&(c=i.getX(u)+i.getX(p)+i.getX(f)),We.a.fromBufferAttribute(n,u),We.b.fromBufferAttribute(n,p),We.c.fromBufferAttribute(n,f),c*=We.getArea(),a[l]=c}let r=new Float32Array(s),o=0;for(let l=0;l<s;l++)o+=a[l],r[l]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,n,i,s){let a=this._sampleFaceIndex();return this._sampleFace(a,t,n,i,s)}_sampleFaceIndex(){let t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){let n=this.distribution,i=0,s=n.length-1,a=-1;for(;i<=s;){let r=Math.ceil((i+s)/2);if(r===0||n[r-1]<=t&&n[r]>t){a=r;break}else t<n[r]?s=r-1:i=r+1}return a}_sampleFace(t,n,i,s,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);let l=this.indexAttribute,c=t*3,u=t*3+1,p=t*3+2;return l&&(c=l.getX(c),u=l.getX(u),p=l.getX(p)),We.a.fromBufferAttribute(this.positionAttribute,c),We.b.fromBufferAttribute(this.positionAttribute,u),We.c.fromBufferAttribute(this.positionAttribute,p),n.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(We.a.fromBufferAttribute(this.normalAttribute,c),We.b.fromBufferAttribute(this.normalAttribute,u),We.c.fromBufferAttribute(this.normalAttribute,p),i.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)).normalize()):We.getNormal(i)),s!==void 0&&this.colorAttribute!==void 0&&(We.a.fromBufferAttribute(this.colorAttribute,c),We.b.fromBufferAttribute(this.colorAttribute,u),We.c.fromBufferAttribute(this.colorAttribute,p),cp.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),s.r=cp.x,s.g=cp.y,s.b=cp.z),a!==void 0&&this.uvAttribute!==void 0&&(cT.fromBufferAttribute(this.uvAttribute,c),uT.fromBufferAttribute(this.uvAttribute,u),fT.fromBufferAttribute(this.uvAttribute,p),a.set(0,0).addScaledVector(cT,r).addScaledVector(uT,o).addScaledVector(fT,1-(r+o))),this}};function dT(e,t=1e-4){t=Math.max(t,Number.EPSILON);let n={},i=e.getIndex(),s=e.getAttribute("position"),a=i?i.count:s.count,r=0,o=Object.keys(e.attributes),l=[],c=new Map,u=[],p=["getX","getY","getZ","getW"],f=t*.5,d=Math.log10(1/t),v=Math.pow(10,d),S=f*v;for(let h=0;h<a;h++){let m=i?i.getX(h):h,y="";for(let x=0,E=o.length;x<E;x++){let w=o[x],_=e.getAttribute(w),T=_.itemSize;for(let I=0;I<T;I++)y+=`${Math.trunc(_[p[I]](m)*v+S)},`}y in n?u.push(n[y]):(l.push(m),n[y]=r,u.push(r),r++)}let g=e.clone();for(let h in e.attributes)g.setAttribute(h,hT(e.attributes[h],l,c));for(let h in e.morphAttributes)g.morphAttributes[h]=e.morphAttributes[h].map(m=>hT(m,l,c));return g.setIndex(u),g}function hT(e,t,n=new Map){let i=e.isInterleavedBufferAttribute,s=i?e.data:e,a=i?s.stride:e.itemSize,r=i?n.get(s):void 0;if(r===void 0){let l=new s.array.constructor(t.length*a);for(let c=0;c<t.length;c++)for(let u=0;u<a;u++)l[c*a+u]=s.array[t[c]*a+u];r=i?new s.constructor(l,a,s.meshPerAttribute):new e.constructor(l,e.itemSize,e.normalized,e.meshPerAttribute),r.setUsage(s.usage),i&&n.set(s,r)}let o=i?new e.constructor(r,e.itemSize,e.offset,e.normalized):r;return o.name=e.name,i||(o.gpuType=e.gpuType),o}var jD=".fcf-root{position:relative;overflow:hidden;width:100%;box-sizing:border-box;padding:72px clamp(20px,5vw,64px) 0;border-top:1px solid var(--color-border);background:var(--color-background);color:var(--color-foreground);font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}.fcf-root *,.fcf-root *::before,.fcf-root *::after{box-sizing:border-box}.fcf-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,2fr);gap:48px}.fcf-name{margin:0;font-size:22px;line-height:1.2;font-weight:500;letter-spacing:-.02em}.fcf-tag{margin:8px 0 0;max-width:26ch;font-size:15px;line-height:1.5;color:var(--color-muted-foreground)}.fcf-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.fcf-ct{margin:0 0 14px;font-size:13px;line-height:1.2;color:var(--color-muted-foreground)}.fcf-list{margin:0;padding:0;list-style:none}.fcf-list li{margin:0;line-height:1.3}.fcf-list li+li{margin-top:10px}.fcf-link{position:relative;z-index:3;color:var(--color-foreground);text-decoration:none;font-size:15px;transition:color .2s ease}.fcf-link:hover{color:var(--color-muted-foreground)}.fcf-link:focus-visible,.fcf-again:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px;border-radius:2px}.fcf-bottom{position:relative;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px 24px;margin-top:64px;padding-top:20px;border-top:1px solid var(--color-border);font-size:13px;line-height:1.3;color:var(--color-muted-foreground)}.fcf-legal{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:20px}.fcf-legal .fcf-link{font-size:13px;color:var(--color-muted-foreground)}.fcf-legal .fcf-link:hover{color:var(--color-foreground)}.fcf-again{margin:0;padding:0;border:0;background:none;font:inherit;line-height:inherit;color:var(--color-foreground);cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--color-border);transition:text-decoration-color .2s ease}.fcf-again:hover{text-decoration-color:currentColor}.fcf-word{position:relative;z-index:1;display:block;left:50%;width:max-content;margin:clamp(48px,7vw,110px) 0 0;padding:0 .065em .05em 0;transform:translateX(-50%);font-size:22vw;font-weight:400;letter-spacing:-.065em;line-height:.82;white-space:nowrap;color:var(--color-foreground);user-select:none;-webkit-user-select:none}.fcf-ch{display:inline-block;white-space:pre;transform-origin:50% 0}.fcf-stage{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .4s ease}.fcf-stage.fcf-ready{opacity:1}.fcf-canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}.fcf-haze{position:absolute;left:0;right:0;top:0;height:150px;z-index:2;pointer-events:none}.fcf-haze i{position:absolute;inset:0}.fcf-haze i:nth-child(1){-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);-webkit-mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%);mask-image:linear-gradient(#000 0%,#000 55%,transparent 100%)}.fcf-haze i:nth-child(2){-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%);mask-image:linear-gradient(#000 0%,#000 30%,transparent 70%)}.fcf-haze i:nth-child(3){-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);-webkit-mask-image:linear-gradient(#000 0%,transparent 45%);mask-image:linear-gradient(#000 0%,transparent 45%)}.fcf-haze::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--color-background),transparent 38%)}.fcf-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media (hover:hover) and (pointer:fine){.fcf-root.fcf-over{cursor:grab}}.fcf-root.fcf-grab,.fcf-root.fcf-grab *{cursor:grabbing !important;user-select:none;-webkit-user-select:none}@media (max-width:760px){.fcf-top{grid-template-columns:minmax(0,1fr);gap:36px}.fcf-cols{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:32px}}@media (prefers-reduced-motion:reduce){.fcf-stage,.fcf-link,.fcf-again{transition:none}}",$D=[{title:"Product",links:[{label:"Overview",href:"#"},{label:"Pricing",href:"#"},{label:"Changelog",href:"#"},{label:"Roadmap",href:"#"}]},{title:"Company",links:[{label:"About",href:"#"},{label:"Careers",href:"#"},{label:"Press",href:"#"},{label:"Contact",href:"#"}]},{title:"Elsewhere",links:[{label:"Journal",href:"#"},{label:"Newsletter",href:"#"},{label:"Community",href:"#"},{label:"Press kit",href:"#"}]}],tL=[{label:"Privacy",href:"#"},{label:"Terms",href:"#"}],eL=[{shape:"cloud",colors:["#f0bc14","#ffdc64"],eyes:"dashes",size:1.08},{shape:"flower",colors:["#e26a9d","#ffbdd9"],eyes:"short",size:.86},{shape:"cube",colors:["#2e7ed6","#b3e0ff"],eyes:"pills",size:1.22},{shape:"triangle",colors:["#fc3b2f","#ffa89c"],eyes:"short",size:1.05},{shape:"bean",colors:["#32b763","#baf3ca"],eyes:"big",size:.96},{shape:"puff",colors:["#a88cf0","#e6dcff"],eyes:"pills",size:.95}];function nL(e){return Math.max(40,Math.min(150,e<640?e/8.8:e/9.4))}function iL(e){return 10+e*.16}function sL(e,t=e){return{x:0,y:-9999,vx:0,vy:0,a:0,va:0,r:e,wall:t,live:!1,held:!1,onFloor:!1}}function aL(e,t,n,i,s){let a=(t+.5+(s()-.5)*.6)/n;e.live=!0,e.held=!1,e.onFloor=!1,e.x=Math.min(i.w-e.wall,Math.max(e.wall,a*i.w)),e.y=i.h+e.r+40+s()*160,e.vx=(s()-.5)*140,e.vy=-60-s()*120,e.a=(s()-.5)*1.2,e.va=(s()-.5)*3}function pT(e,t){let n=t.w/(e.length+1);e.forEach((i,s)=>{i.live=!0,i.x=n*(s+1),i.y=t.floor+i.r,i.vx=i.vy=i.a=i.va=0,i.onFloor=!0})}function rL(e,t,n,i){let s=[],a=Math.max(0,Math.min(.9,t.bounce));for(let r=0;r<e.length;r++){let o=e[r];if(s[r]=0,!!o.live){if(o.held&&i){let l=Math.min(t.w-o.wall,Math.max(o.wall,i.x)),c=Math.min(t.h-o.r*.6,Math.max(t.floor+o.r,i.y));o.vx=(l-o.x)*18,o.vy=(c-o.y)*18,o.va+=(-o.vx*25e-5-o.va)*4*n}else o.vy-=t.gravity*n;if(o.x+=o.vx*n,o.y+=o.vy*n,o.a+=o.va*n,o.onFloor=!1,o.y-o.r<t.floor&&(o.y=t.floor+o.r,o.vy<-80&&(s[r]=Math.min(1,-o.vy/1400)),o.vy=-o.vy*a,Math.abs(o.vy)<60&&(o.vy=0),o.onFloor=!0,o.vx*=1-3*n,o.va+=(-o.vx/o.r-o.va)*Math.min(1,3*n)),o.x-o.wall<0&&(o.x=o.wall,o.vx=Math.abs(o.vx)*a),o.x+o.wall>t.w&&(o.x=t.w-o.wall,o.vx=-Math.abs(o.vx)*a),o.va*=1-.6*n,o.onFloor){let l=Math.atan2(Math.sin(o.a),Math.cos(o.a));o.va+=-l*38*n,o.va*=1-4*n}}}for(let r=0;r<e.length;r++)for(let o=r+1;o<e.length;o++){let l=e[r],c=e[o];if(!l.live||!c.live)continue;let u=c.x-l.x,p=c.y-l.y,f=Math.hypot(u,p),d=(l.r+c.r)*.92;if(f<=0||f>=d)continue;let v=u/f,S=p/f,g=(d-f)/2;l.x-=v*g,l.y-=S*g,c.x+=v*g,c.y+=S*g;let h=(c.vx-l.vx)*v+(c.vy-l.vy)*S;if(h<0){let m=-(1+a)*h/2;l.vx-=m*v,l.vy-=m*S,c.vx+=m*v,c.vy+=m*S;let y=(c.vx-l.vx)*-S+(c.vy-l.vy)*v;l.va+=y*.002,c.va-=y*.002}}for(let r of e)r.live&&(r.x-r.wall<0&&(r.x=r.wall),r.x+r.wall>t.w&&(r.x=t.w-r.wall),r.y-r.r<t.floor&&(r.y=t.floor+r.r,r.vy<0&&(r.vy=0)),r.held&&i&&r.y>t.h-r.r*.6&&(r.y=t.h-r.r*.6));return s}function mT(e,t,n){for(let i=e.length-1;i>=0;i--){let s=e[i];if(s.live&&Math.hypot(s.x-t,s.y-n)<s.r*.95)return i}return-1}function oL(e,t,n){let i=t>1?e/(t-1)*2-1:0;return{x:n*.14*i,y:n*.2*i*i,deg:n*13*i}}function gT(e,t,n){let i=(n-e)/Math.max(1,t);return 1-Math.min(1,Math.max(0,i))}var lL="attribute vec3 aRoot;attribute vec3 aNrm;attribute vec4 aHair;uniform float uTime,uWind,uJolt,uStroke;uniform vec3 uHand;varying float vS;varying float vTint;varying vec3 vN;void main(){float s=position.y;float s2=s*s;vec3 n=normalize(aNrm);vec3 ref=abs(n.y)<0.9?vec3(0.,1.,0.):vec3(1.,0.,0.);vec3 u=normalize(cross(n,ref));vec3 v=cross(n,u);float cs=cos(aHair.x),sn=sin(aHair.x);vec3 side=u*cs+v*sn;vec3 lean=v*cs-u*sn;float len=aHair.y;vec3 p=aRoot+side*position.x+n*s*len+lean*aHair.z*s2*len;float sway=0.7*sin(uTime*1.1+dot(aRoot,vec3(1.6,1.2,1.4)))+0.3*sin(uTime*1.7+dot(aRoot,vec3(-2.,2.5,.6)));vec3 wd=normalize(vec3(1.,0.,.45));wd-=n*dot(wd,n);p+=wd*(sway*uWind*s2*len*.55);p+=side*(sin(uTime*32.+aHair.w*40.)*uJolt*s2*len*.45);vec3 off=aRoot-uHand;float f=uStroke*smoothstep(.42,0.,length(off));vec3 tang=off-n*dot(off,n);tang=length(tang)>1e-4?normalize(tang):side;p+=tang*(f*s2*len*1.5)-n*(f*s*len*.35);vS=s;vTint=aHair.w;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",cL="uniform vec3 uRoot,uMid,uTip,uSun;varying float vS;varying float vTint;varying vec3 vN;void main(){vec3 c=mix(uRoot,uMid,smoothstep(0.,.45,vS));c=mix(c,uTip,smoothstep(.5,1.,vS));c*=.94+vTint*.12;float lit=max(dot(normalize(vN),normalize(uSun)),0.)*.32+.8;c*=lit*mix(.86,1.,smoothstep(0.,.5,vS));gl_FragColor=vec4(c,1.);}",uL={pills:[.055,.11,0,.13],short:[.04,.06,0,.1],dashes:[.038,.13,1.2,.15],big:[.068,.11,0,.115]},fL={cloud:.05,flower:.05,cube:.05,triangle:-.16,bean:.02,puff:-.03},Vr=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function hL(e,t){let n={r:0,g:0,b:0};return new ne(e).getRGB(n,Dn),new ne().setRGB(n.r*(1-t),n.g*(1-t),n.b*(1-t),Dn)}function vu(e){let t=new tu(e,{depth:.3,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:6,curveSegments:24});return t.center(),dL(t)}function dL(e){e.deleteAttribute("normal"),e.deleteAttribute("uv");let t=dT(e,.001);return t.computeVertexNormals(),e.dispose(),t}function vT(e,t=1,n=1,i=180){let s=new ta;for(let a=0;a<=i;a++){let r=a/i*Math.PI*2,o=e(r),l=Math.cos(r+Math.PI/2)*o*t,c=Math.sin(r+Math.PI/2)*o*n;a?s.lineTo(l,c):s.moveTo(l,c)}return s}function pL(e){if(e==="cube")return new lp(1,1,1,8,.24);if(e==="cloud")return vu(vT(s=>.5+.055*Math.cos(5*s+.6)+.03*Math.cos(3*s+1.4)));if(e==="flower")return vu(vT(s=>.47+.15*Math.cos(5*s)));if(e==="puff"){let s=new ta;for(let a=0;a<=200;a++){let r=a/200*Math.PI*2,o=Math.min(1,Math.max(0,Math.sin(r)*1.6)),l=.46+.08*Math.cos(6*r+Math.PI)*o,c=Math.cos(r)*l*1.32,u=Math.sin(r)*l*.82;a?s.lineTo(c,u):s.moveTo(c,u)}return vu(s)}if(e==="bean"){let s=new ta,a=.64,r=.36;return s.moveTo(-a+r,-r),s.lineTo(a-r,-r*.92),s.absarc(a-r,0,r*.97,-Math.PI/2,Math.PI/2,!1),s.lineTo(-a+r,r),s.absarc(-a+r,0,r,Math.PI/2,Math.PI*3/2,!1),vu(s)}let t=[[0,.6],[-.66,-.46],[.66,-.46]],n=.16,i=new ta;return t.forEach((s,a)=>{let r=t[(a+2)%3],o=t[(a+1)%3],l=Math.hypot(r[0]-s[0],r[1]-s[1]),c=Math.hypot(o[0]-s[0],o[1]-s[1]),u=[s[0]+(r[0]-s[0])*n/l,s[1]+(r[1]-s[1])*n/l],p=[s[0]+(o[0]-s[0])*n/c,s[1]+(o[1]-s[1])*n/c];a?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1]),i.quadraticCurveTo(s[0],s[1],p[0],p[1])}),i.closePath(),vu(i)}function mL(e,t,n){let i=e.getAttribute("position"),s=new P,a=new bs(t,n,0),r=0;for(let o=0;o<i.count;o++)r=Math.max(r,Math.abs(s.fromBufferAttribute(i,o).applyEuler(a).x));return r}function gL(){let t=[],n=[];for(let i=0;i<=5;i++){let s=i/5,a=.019*Math.pow(1-s,.85)+8e-4;t.push(-a,s,0,a,s,0)}for(let i=0;i<5;i++){let s=i*2;n.push(s,s+1,s+2,s+1,s+3,s+2)}return{pos:t,idx:n}}function Hv({wordmark:e="Tuftworks",name:t="Tuftworks",tagline:n="Soft little things that sit on your desk.",columns:i=$D,legal:s=tL,copyright:a="\xA9 2026 Tuftworks",critters:r=eL,gravity:o=2600,bounce:l=.32,wind:c=1,density:u=1,sound:p=!0,volume:f=.4,curve:d=!0,idleHops:v=!0,dropLabel:S="Drop them again",onDrop:g,onCritterClick:h,className:m}){let y=ie.useRef(null),x=ie.useRef(null),E=ie.useRef(null),w=ie.useRef(null),_=ie.useRef(()=>{}),T=ie.useRef({onDrop:g,onCritterClick:h,sound:p,volume:f});T.current={onDrop:g,onCritterClick:h,sound:p,volume:f};let[I,C]=ie.useState(!1);return ie.useEffect(()=>{let N=y.current,F=E.current;if(!N||!F)return;let W=window.matchMedia("(prefers-reduced-motion: reduce)").matches,D;try{D=new ap({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}D.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),D.setClearColor(0,0),D.domElement.className="fcf-canvas",F.appendChild(D.domElement);let X=new zc,J=new ul(0,1,1,0,-2e3,2e3);J.position.z=1e3;let z={w:1,h:1,floor:10,gravity:o,bounce:l},st=100,q=()=>{let A=N.querySelector(".fcf-bottom"),O=x.current,B=w.current;if(A){let Z=A.offsetTop+A.offsetHeight+6;F.style.top=Z+"px",B&&(B.style.top=Z+"px",B.style.height=Math.max(36,(O?O.offsetTop:Z+150)-Z-4)+"px")}z.w=Math.max(1,F.clientWidth),z.h=Math.max(1,F.clientHeight),D.setSize(z.w,z.h,!1),J.right=z.w,J.top=z.h,J.updateProjectionMatrix(),st=nL(z.w),z.floor=iL(st)};q();let K={value:0},it={value:W?0:c},wt={value:new P(.4,1,.8)},It=(()=>{let A=document.createElement("canvas");A.width=A.height=64;let O=A.getContext("2d");if(O){let B=O.createRadialGradient(32,32,2,32,32,32);B.addColorStop(0,"rgba(20,20,30,0.34)"),B.addColorStop(.5,"rgba(20,20,30,0.14)"),B.addColorStop(1,"rgba(20,20,30,0)"),O.fillStyle=B,O.fillRect(0,0,64,64)}return new Vc(A)})(),Q=gL(),xt=new Xa({color:16777215}),Et=Math.round(1e4*Math.max(.2,u)*(z.w<640?.6:1)),At=[],mt=r.map((A,O)=>{let B=Math.max(.5,Math.min(1.8,A.size??1)),Z=pL(A.shape);Z.computeBoundingBox();let at=Z.boundingBox?Z.boundingBox.max.z:.3,G=-.22+Vr(O*3.3)*.3,pt=mL(Z,.16,G)+.24,Ht=new Vn(Z,new Xa({color:new ne(A.colors[0])})),[rt,Dt,Xt,vt]=uL[A.eyes],se=fL[A.shape],Ae=rt+Dt/2+.09,Qn=new up(Ht).build(),sa=new Float32Array(Et*3),ws=new Float32Array(Et*3),Qa=new Float32Array(Et*4),Un=new P,on=new P;for(let _i=0;_i<Et;_i++){let yi=_i*7.13+O*97;Qn.sample(Un,on),on.normalize();let es=.15*(.86+Vr(yi+3.1)*.28);if(on.z>.4&&Un.z>at-.2){let b=Math.min(Math.hypot(Un.x-vt,Un.y-se),Math.hypot(Un.x+vt,Un.y-se));b<Ae&&(es*=.08+.92*(b/Ae)**2)}let yu=on.z>.55?(.42+Vr(yi+7.9)*.36)*Math.min(1,es/.12):(Vr(yi+7.9)-.5)*.38;sa.set([Un.x,Un.y,Un.z],_i*3),ws.set([on.x,on.y,on.z],_i*3),Qa.set([Vr(yi+5.3)*Math.PI*2,es,yu,Vr(yi+9.2)],_i*4)}let mn=new iu;mn.setAttribute("position",new sn(Q.pos,3)),mn.setIndex(Q.idx),mn.setAttribute("aRoot",new Ur(sa,3)),mn.setAttribute("aNrm",new Ur(ws,3)),mn.setAttribute("aHair",new Ur(Qa,4)),mn.instanceCount=Et;let jn={uJolt:{value:0},uStroke:{value:0},uHand:{value:new P(9,9,9)}},ts=_i=>_i.clone().convertLinearToSRGB(),Rs=new Vn(mn,new Oi({vertexShader:lL,fragmentShader:cL,side:Ii,uniforms:{uTime:K,uWind:it,uSun:wt,uRoot:{value:ts(hL(A.colors[0],.2))},uMid:{value:ts(new ne(A.colors[0]))},uTip:{value:ts(new ne(A.colors[1]))},...jn}}));Rs.frustumCulled=!1;let vi=new Li;vi.position.set(0,se,at+.13);let _u=new Wc(rt,Dt,6,16),xl=[],aa=[];for(let _i of[-1,1]){let yi=new Li;yi.position.x=_i*vt;let es=new Vn(_u,xt);es.rotation.z=-Xt,es.scale.z=.45,yi.add(es),vi.add(yi),xl.push(yi),aa.push(es)}let kr=new Li;kr.add(Ht,Rs,vi),kr.rotation.set(.16,G,0);let ja=new Li;ja.add(kr),ja.scale.setScalar(st*B),X.add(ja);let $a=new Vn(new Pr(1,1),new Xa({map:It,transparent:!0,depthWrite:!1}));return $a.position.z=-900,$a.visible=!1,X.add($a),At.push(sL(st*.68*B,st*pt*B)),{shape:A.shape,reach:pt,outer:ja,inner:kr,eyes:xl,pupils:aa,shadow:$a,u:jn,k:B,yaw:G,spin:0,spinV:0,sq:0,sqV:0,jx:0,jy:0,jvx:0,jvy:0,blinkAt:1+Vr(O*5.5)*4,blink:-1,lastThud:0}}),Ct=null,Ee=()=>{if(T.current.sound)try{Ct||(Ct=new AudioContext),Ct.state==="suspended"&&Ct.resume()}catch{Ct=null}},Bt=(A,O,B,Z,at="sine")=>{if(!Ct||Ct.state!=="running"||!T.current.sound)return;let G=Ct.currentTime,pt=Ct.createOscillator(),Ht=Ct.createGain(),rt=Math.max(0,Math.min(1,T.current.volume))*Z;pt.type=at,pt.frequency.setValueAtTime(A,G),pt.frequency.exponentialRampToValueAtTime(Math.max(30,O),G+B),Ht.gain.setValueAtTime(0,G),Ht.gain.linearRampToValueAtTime(rt,G+.008),Ht.gain.exponentialRampToValueAtTime(1e-4,G+B),pt.connect(Ht).connect(Ct.destination),pt.start(G),pt.stop(G+B+.02)},Yt=[],Kt=(A,O)=>{Yt.push(window.setTimeout(O,A))},nt=()=>{if(Yt.forEach(clearTimeout),Yt.length=0,W){pT(At,z),T.current.onDrop?.();return}let A=performance.now();At.forEach((O,B)=>{let Z=B*260+Math.random()*120;if(!O.live){O.y=-9999,Kt(Z,()=>ut(B));return}Kt(B*70,()=>{L===B&&zt(),O.onFloor=!1,O.vy=1.25*Math.sqrt(2*z.gravity*Math.max(0,z.h-O.y+O.r*1.5+60)),O.vx+=(Math.random()-.5)*120,O.va+=(Math.random()-.5)*6,ct[B]=A+520+Z})}),T.current.onDrop?.()},ut=A=>{ct[A]=0,aL(At[A],A,At.length,z,Math.random);let O=mt[A];O.spin=(Math.random()-.5)*2,O.spinV=(Math.random()<.5?-1:1)*(3+Math.random()*4),O.sq=O.sqV=0},ct=At.map(()=>0);_.current=nt;let Tt=!1,ht=()=>{if(Tt)return;let A=N.getBoundingClientRect();(gT(A.top,A.height,window.innerHeight)<=.015||A.bottom<=window.innerHeight+2)&&(Tt=!0,Kt(d&&!W?260:0,nt))};window.addEventListener("scroll",ht,{passive:!0}),window.addEventListener("resize",ht);let Ft=-1e4,Rt=-1e4,Zt=0,Qt=0,he=0,L=-1,Be={x:0,y:0},jt=!1,_e=A=>{let O=F.getBoundingClientRect();return{x:A.clientX-O.left,y:O.bottom-A.clientY}},dt=A=>{let O=_e(A),B=performance.now(),Z=Math.max(8,B-he)/1e3;Zt=(O.x-Ft)/Z,Qt=(O.y-Rt)/Z,Ft=O.x,Rt=O.y,he=B,(Math.abs(Zt)>4e3||Math.abs(Qt)>4e3)&&(Zt=Qt=0),L<0&&N.classList.toggle("fcf-over",mT(At,O.x,O.y)>=0)},Ie=()=>{Ft=Rt=-1e4,N.classList.remove("fcf-over")},Pt=A=>{dt(A),Math.hypot(Ft-Be.x,Rt-Be.y)>6&&(jt=!0)},zt=()=>{window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerup",zt),window.removeEventListener("pointercancel",zt),N.classList.remove("fcf-grab");let A=L;if(L=-1,A<0)return;let O=At[A];if(O.held=!1,!jt)O.vy=950+Math.random()*250,O.vx+=(Math.random()-.5)*300,O.va+=(Math.random()-.5)*9,O.onFloor=!1,Bt(220,520,.12,.35),Kt(90,()=>Bt(520,240,.18,.25)),T.current.onCritterClick?.(mt[A].shape);else{let B=Math.hypot(O.vx,O.vy),Z=2600;B>Z&&(O.vx*=Z/B,O.vy*=Z/B)}},R=A=>{if(W||A.target.closest("a,button,input"))return;let O=_e(A),B=mT(At,O.x,O.y);B<0||(A.preventDefault(),Ee(),Bt(520,980,.07,.35),L=B,At[B].held=!0,Be=O,jt=!1,Ft=O.x,Rt=O.y,N.classList.add("fcf-grab"),window.addEventListener("pointermove",Pt),window.addEventListener("pointerup",zt),window.addEventListener("pointercancel",zt))};N.addEventListener("pointermove",dt),N.addEventListener("pointerleave",Ie),N.addEventListener("pointerdown",R);let M=new ResizeObserver(()=>{q(),At.forEach((A,O)=>{A.r=st*.68*mt[O].k,A.wall=st*mt[O].reach*mt[O].k,A.x=Math.min(z.w-A.wall,Math.max(A.wall,A.x)),A.live&&A.y-A.r<z.floor&&(A.y=z.floor+A.r)}),W&&Tt&&pT(At,z)});M.observe(F),M.observe(N);let H=!1,ot=0,tt=performance.now(),lt=0,gt=4,j=new P,$=A=>{if(ot=0,!H)return;let O=Math.min(.033,(A-tt)/1e3);if(tt=A,lt+=O,K.value=lt,!W){let Z=L>=0?{x:Ft,y:Rt}:null;for(let at=0;at<3;at++)rL(At,z,O/3,Z).forEach((pt,Ht)=>{if(pt<=0)return;let rt=mt[Ht];rt.u.uJolt.value=pt,rt.sqV-=pt*9,rt.jvy-=pt*2.4;let Dt=performance.now();pt>=.12&&Dt-rt.lastThud>140&&(rt.lastThud=Dt,Bt(150-rt.k*30,60,.16,.5*pt,"triangle"))});ct.forEach((at,G)=>{let pt=At[G];at<=0||!pt.live||(pt.y-pt.r*1.5>z.h||A>at+400)&&(pt.live=!1,pt.y=-9999,pt.vx=pt.vy=0,ct[G]=-1,Kt(Math.max(0,at-A),()=>ut(G)))})}let B=Ft>-1e3;if(At.forEach((Z,at)=>{let G=mt[at];if(G.shadow.visible=Z.live,G.outer.visible=Z.live,!Z.live)return;if(!W){L<0&&B&&Math.hypot(Z.x-Ft,Z.y-Rt)<Z.r*1.05&&(Z.vx+=Zt*.06,Qt>0&&(Z.vy+=Qt*.05),Z.va-=Zt*6e-4,G.inner.worldToLocal(j.set(Ft,Rt,st*.5)),G.u.uHand.value.copy(j),G.u.uStroke.value=Math.min(1,G.u.uStroke.value+.2)),G.u.uStroke.value*=Math.pow(.05,O),G.u.uJolt.value*=Math.pow(.03,O),G.blink<0&&lt>G.blinkAt&&(G.blink=0);let Xt=1;G.blink>=0&&(G.blink+=O/.15,Xt=1-Math.sin(Math.min(1,G.blink)*Math.PI)*.9,G.blink>=1&&(G.blink=-1,G.blinkAt=lt+2+Math.random()*4)),G.eyes.forEach(jn=>jn.scale.y=Xt);let vt=B?Ft-Z.x:0,se=B?Rt-Z.y:0,Ae=Math.hypot(vt,se)||1,Qn=B?Math.min(1,Ae/220):0,sa=Math.cos(-Z.a),ws=Math.sin(-Z.a),Qa=(vt/Ae*sa-se/Ae*ws)*Qn,Un=(vt/Ae*ws+se/Ae*sa)*Qn;G.jvx+=(-G.jx*140-G.jvx*7-Z.vx*9e-4)*O,G.jvy+=(-G.jy*140-G.jvy*7-Z.vy*9e-4)*O,G.jx+=G.jvx*O,G.jy+=G.jvy*O;let on=.035;G.pupils.forEach(jn=>{let ts=Qa*on+G.jx*on*3,Rs=Un*on+G.jy*on*3,vi=Math.hypot(ts,Rs);vi>on&&(ts*=on/vi,Rs*=on/vi),jn.position.x+=(ts-jn.position.x)*Math.min(1,O*14),jn.position.y+=(Rs-jn.position.y)*Math.min(1,O*14)}),G.inner.rotation.x=.16-Un*.12,G.inner.rotation.y=G.yaw+G.spin+Qa*.18,Z.onFloor||Z.y-Z.r<z.floor+3?G.spinV+=(-G.spin*60-G.spinV*9)*O:G.spinV*=1-.3*O,G.spin+=G.spinV*O;let mn=Z.onFloor?0:Math.min(.14,Math.abs(Z.vy)/6e3);G.sqV+=((mn-G.sq)*220-G.sqV*11)*O,G.sq+=G.sqV*O}let pt=W?1:1+Math.sin(lt*2+Z.r)*.015,Ht=pt*(1+G.sq),rt=(2-pt)*(1-G.sq*.55);G.outer.position.set(Z.x,Z.y-(1-Ht)*Z.r*.55,0),G.outer.rotation.z=Z.a,G.outer.scale.set(st*G.k*rt,st*G.k*Ht,st*G.k);let Dt=Math.max(0,Z.y-Z.r-z.floor);G.shadow.position.set(Z.x,z.floor-1,-900),G.shadow.scale.set(Z.r*2.1*(1-Math.min(.55,Dt/500)),Z.r*.42,1),G.shadow.material.opacity=.9-Math.min(.75,Dt/420)}),Zt*=.6,Qt*=.6,v&&!W&&lt>gt){gt=lt+3.5+Math.random()*3;let Z=At.filter(G=>G.live&&G.onFloor&&!G.held),at=Z[Math.floor(Math.random()*Z.length)];at&&(at.vy=650+Math.random()*300,at.va+=(Math.random()-.5)*5)}D.render(X,J),ot=requestAnimationFrame($)},ft=new IntersectionObserver(([A])=>{H=A.isIntersecting,H&&ht(),H&&!ot&&(tt=performance.now(),ot=requestAnimationFrame($))},{threshold:[0,.2,.4]});return ft.observe(N),C(!0),()=>{Yt.forEach(clearTimeout),cancelAnimationFrame(ot),ft.disconnect(),M.disconnect(),window.removeEventListener("scroll",ht),window.removeEventListener("resize",ht),N.removeEventListener("pointermove",dt),N.removeEventListener("pointerleave",Ie),N.removeEventListener("pointerdown",R),window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerup",zt),window.removeEventListener("pointercancel",zt),N.classList.remove("fcf-over","fcf-grab"),X.traverse(A=>{let O=A;O.geometry?.dispose();let B=O.material;Array.isArray(B)?B.forEach(Z=>Z.dispose()):B?.dispose()}),It.dispose(),D.dispose(),D.forceContextLoss(),D.domElement.remove(),Ct&&Ct.close(),C(!1)}},[r,o,l,c,u,v,d]),ie.useEffect(()=>{let N=x.current,F=y.current;if(!N||!F)return;let W=()=>{N.style.fontSize="100px";let J=N.scrollWidth;J>0&&(N.style.fontSize=Math.max(40,100*F.clientWidth*.965/J)+"px")};W();let D=new ResizeObserver(W);D.observe(F);let X=!0;return document.fonts?.ready.then(()=>{X&&W()}).catch(()=>{}),()=>{X=!1,D.disconnect()}},[e]),ie.useEffect(()=>{let N=x.current,F=y.current;if(!N||!F||!d||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let W=Array.from(N.querySelectorAll(".fcf-ch")),D=1,X=0,J=()=>{let K=F.getBoundingClientRect();return gT(K.top,K.height,window.innerHeight)},z=K=>{W.forEach((it,wt)=>{let It=oL(wt,W.length,K);it.style.transform=K<.001?"":"translate("+It.x.toFixed(4)+"em,"+It.y.toFixed(4)+"em) rotate("+It.deg.toFixed(2)+"deg)"})},st=()=>{X=0;let K=J();D+=(K-D)*.14,Math.abs(K-D)<.001&&(D=K),z(D),D!==K&&(X=requestAnimationFrame(st))},q=()=>{X||(X=requestAnimationFrame(st))};return D=J(),z(D),window.addEventListener("scroll",q,{passive:!0}),window.addEventListener("resize",q),()=>{cancelAnimationFrame(X),window.removeEventListener("scroll",q),window.removeEventListener("resize",q),W.forEach(K=>K.style.transform="")}},[e,d]),ie.createElement("div",{ref:y,className:"fcf-root"+(m?" "+m:"")},ie.createElement("style",null,jD),ie.createElement("div",{className:"fcf-top"},ie.createElement("div",null,ie.createElement("p",{className:"fcf-name"},t),ie.createElement("p",{className:"fcf-tag"},n)),ie.createElement("nav",{className:"fcf-cols","aria-label":"Footer"},i.map(N=>ie.createElement("div",{key:N.title},ie.createElement("p",{className:"fcf-ct"},N.title),ie.createElement("ul",{className:"fcf-list"},N.links.map(F=>ie.createElement("li",{key:F.label},ie.createElement("a",{className:"fcf-link",href:F.href},F.label)))))))),ie.createElement("div",{className:"fcf-bottom"},ie.createElement("span",null,a),ie.createElement("span",{className:"fcf-legal"},s.map(N=>ie.createElement("a",{key:N.label,className:"fcf-link",href:N.href},N.label)),S?ie.createElement("button",{type:"button",className:"fcf-again",onClick:()=>_.current()},S):null)),ie.createElement("div",{ref:x,className:"fcf-word","aria-label":e,role:"img"},Array.from(e).map((N,F)=>ie.createElement("span",{key:F,className:"fcf-ch","aria-hidden":"true"},N))),ie.createElement("div",{ref:E,className:"fcf-stage"+(I?" fcf-ready":""),"aria-hidden":"true"}),ie.createElement("div",{ref:w,className:"fcf-haze","aria-hidden":"true"},ie.createElement("i",null),ie.createElement("i",null),ie.createElement("i",null)),ie.createElement("p",{className:"fcf-sr"},"Six fuzzy creatures sit along the bottom of the footer. Drag them around, or click one to make it hop."))}var ET=Su(Gv()),yL=`
footer#contact {
  --color-background: var(--color-paper);
  --color-foreground: var(--color-ink);
  --color-border: color-mix(in srgb, var(--color-ink) 14%, transparent);
  --color-muted-foreground: color-mix(in srgb, var(--color-ink) 62%, transparent);
  --color-primary: var(--color-ember);
}
footer#contact .fcf-host {
  position: relative;
  z-index: 2;
  width: 100%;
}
`,xL=[{shape:"cloud",colors:["#f0bc14","#ffdc64"],eyes:"dashes",size:1.08},{shape:"flower",colors:["#e26a9d","#ffbdd9"],eyes:"short",size:.86},{shape:"cube",colors:["#2e7ed6","#b3e0ff"],eyes:"pills",size:1.22},{shape:"triangle",colors:["#fc3b2f","#ffa89c"],eyes:"short",size:1.05},{shape:"bean",colors:["#32b763","#baf3ca"],eyes:"big",size:.96},{shape:"puff",colors:["#a88cf0","#e6dcff"],eyes:"pills",size:.95}],SL=[{title:"Explore",links:[{label:"About",href:"/about"},{label:"Experience",href:"/about#experience"},{label:"Projects",href:"/work"},{label:"Skills",href:"/about#capabilities"}]},{title:"Connect",links:[{label:"Contact",href:"/contact"},{label:"LinkedIn",href:"https://linkedin.com/in/anjanprajapati"},{label:"GitHub",href:"https://github.com/Anjan007-git"},{label:"X",href:"https://x.com/AnjanXPrajapati"}]},{title:"More",links:[{label:"Resume",href:"/anjan_prajapatiCV.pdf"},{label:"Portfolio",href:"/work"}]}],ML=[{label:"Code by Anjan",href:"/"}],bL="Anjan Prajapati \xA9",TL="AI engineer & builder crafting thoughtful products with a craft-first mindset.",EL="Anjan Prajapati",AL="Anjan Prajapati",wL=null,RL=null;function CL(){if(document.getElementById("fcf-theme")||document.head.querySelector("#fcf-theme"))return;let e=document.createElement("style");e.id="fcf-theme",e.textContent=yL,document.head.appendChild(e)}function NL(){let e=document.querySelector("footer#contact");return!e||e.dataset.fuzzy==="true"?null:e}function DL(){let e=NL();if(!e)return;CL();let t=[];Array.from(e.childNodes).forEach(s=>{if(s.nodeType===Node.ELEMENT_NODE){let a=s;if(a.id==="footer-robot-layer"||a.id==="retro-pocket-gadget-mount"){t.push(s);return}if(a.classList.contains("footer-wave")||a.classList.contains("footer-shade")){t.push(s);return}}s.remove()}),e.dataset.fuzzy="true",e.classList.add("tone-paper");let n=document.createElement("div");n.className="fcf-host",e.appendChild(n);let i=(0,bT.createRoot)(n);wL=i,RL=e,i.render((0,ET.jsx)(Hv,{wordmark:AL,name:EL,tagline:TL,columns:SL,legal:ML,copyright:bL,critters:xL,gravity:1800,bounce:.46,wind:.9,density:1,sound:!1,curve:!0,idleHops:!0,dropLabel:"",className:"fcf-embedded"})),t.forEach(s=>e.appendChild(s))}var yl=null,hp=!1;function LL(){let e=window.location.pathname;return e==="/"||e==="/index.html"}function ST(){let e=document.getElementById("statement");return!!(e&&e.hasAttribute("data-portal"))}function UL(){yl&&(yl.disconnect(),yl=null)}function Vv(){hp||(hp=!0,UL(),DL())}function TT(){let e=document.querySelector("footer#contact");if(e&&!e.dataset.fuzzy){Vv();return}hp||setTimeout(TT,120)}function MT(){if(!hp){if(LL()){if(ST()){window.setTimeout(Vv,0);return}if(window.MutationObserver&&!yl){let e=document.getElementById("statement");yl=new MutationObserver(()=>{ST()&&window.setTimeout(Vv,0)}),yl.observe(e||document.documentElement,{attributes:!0,attributeFilter:["data-portal"],subtree:!e})}return}setTimeout(TT,350)}}typeof window<"u"&&(document.readyState==="complete"?MT():window.addEventListener("load",MT,{once:!0}));})();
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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

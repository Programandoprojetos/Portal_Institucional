var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var w=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(w,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(w,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function me(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,ie());else{var t=n(l);t!==null&&w(ee,t.startTime-e)}}}var x=!1,te=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,x){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&w(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():x=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function w(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,w(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,x=null;function te(e,t,n){return e===n||e===t&&(ee=e,!0)}function ne(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(ee=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),w=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case w:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function D(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function O(e,t){Oe++,De[Oe]=e.current,e.current=t}var Ae=ke(null),je=ke(null),Me=ke(null),Ne=ke(null);function Pe(e,t){switch(O(Me,t),O(je,e),O(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}D(Ae),O(Ae,e)}function Fe(){D(Ae),D(je),D(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(O(je,e),O(Ae,n))}function Le(e){je.current===e&&(D(Ae),D(je)),Ne.current===e&&(D(Ne),sh._currentValue=Ee)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,k=null;function ot(e){if(typeof rt==`function`&&it(e),k&&typeof k.setStrictMode==`function`)try{k.setStrictMode(at,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return Ge.call($t,e)?!0:Ge.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xn(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&xn(e,o,t[o])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Mt]||null;if(!a)throw Error(i(90));pn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break;case`textarea`:_n(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jn=Kn(qn),Yn=C({},qn,{view:0,detail:0}),Xn=Kn(Yn),Zn,Qn,$n,er=C({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==$n&&($n&&e.type===`mousemove`?(Zn=e.screenX-$n.screenX,Qn=e.screenY-$n.screenY):Qn=Zn=0,$n=e),Zn)},movementY:function(e){return`movementY`in e?e.movementY:Qn}}),tr=Kn(er),nr=Kn(C({},er,{dataTransfer:0})),rr=Kn(C({},Yn,{relatedTarget:0})),ir=Kn(C({},qn,{animationName:0,elapsedTime:0,pseudoElement:0})),ar=Kn(C({},qn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),or=Kn(C({},qn,{data:0})),sr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},cr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},lr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ur(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lr[e])?!!t[e]:!1}function dr(){return ur}var fr=Kn(C({},Yn,{key:function(e){if(e.key){var t=sr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?cr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dr,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),pr=Kn(C({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mr=Kn(C({},qn,{submitter:0})),hr=Kn(C({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dr})),gr=Kn(C({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0})),_r=Kn(C({},er,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vr=Kn(C({},qn,{newState:0,oldState:0,source:0})),yr=[9,13,27,32],br=In&&`CompositionEvent`in window,xr=null;In&&`documentMode`in document&&(xr=document.documentMode);var Sr=In&&`TextEvent`in window&&!xr,Cr=In&&(!br||xr&&8<xr&&11>=xr),wr=` `,Tr=!1;function Er(e,t){switch(e){case`keyup`:return yr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Dr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Or=!1;function kr(e,t){switch(e){case`compositionend`:return Dr(t);case`keypress`:return t.which===32?(Tr=!0,wr):null;case`textInput`:return e=t.data,e===wr&&Tr?null:e;default:return null}}function Ar(e,t){if(Or)return e===`compositionend`||!br&&Er(e,t)?(e=Hn(),Vn=Bn=zn=null,Or=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Cr&&t.locale!==`ko`?null:t.data;default:return null}}var jr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!jr[e.type]:t===`textarea`}function Nr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new Jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Pr=null,Fr=null;function Ir(e){Vf(e,0)}function Lr(e){if(un(Ut(e)))return e}function Rr(e,t){if(e===`change`)return t}var zr=!1;if(In){var Br;if(In){var Vr=`oninput`in document;if(!Vr){var Hr=document.createElement(`div`);Hr.setAttribute(`oninput`,`return;`),Vr=typeof Hr.oninput==`function`}Br=Vr}else Br=!1;zr=Br&&(!document.documentMode||9<document.documentMode)}function Ur(){Pr&&(Pr.detachEvent(`onpropertychange`,Wr),Fr=Pr=null)}function Wr(e){if(e.propertyName===`value`&&Lr(Fr)){var t=[];Nr(t,Fr,e,kn(e)),Pn(Ir,t)}}function Gr(e,t,n){e===`focusin`?(Ur(),Pr=t,Fr=n,Pr.attachEvent(`onpropertychange`,Wr)):e===`focusout`&&Ur()}function Kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Lr(Fr)}function qr(e,t){if(e===`click`)return Lr(t)}function Jr(e,t){if(e===`input`||e===`change`)return Lr(t)}function Yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Xr=typeof Object.is==`function`?Object.is:Yr;function Zr(e,t){if(Xr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Xr(e[i],t[i]))return!1}return!0}function Qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function $r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ei(e,t){var n=$r(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$r(n)}}function ti(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ti(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ni(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Qr(e.document)}return t}function ri(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ii=In&&`documentMode`in document&&11>=document.documentMode,ai=null,oi=null,si=null,ci=!1;function li(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ci||ai==null||ai!==Qr(r)||(r=ai,`selectionStart`in r&&ri(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),si&&Zr(si,r)||(si=r,r=Jf(oi,`onSelect`),0<r.length&&(t=new Jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ai)))}function ui(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var di={animationend:ui(`Animation`,`AnimationEnd`),animationiteration:ui(`Animation`,`AnimationIteration`),animationstart:ui(`Animation`,`AnimationStart`),transitionrun:ui(`Transition`,`TransitionRun`),transitionstart:ui(`Transition`,`TransitionStart`),transitioncancel:ui(`Transition`,`TransitionCancel`),transitionend:ui(`Transition`,`TransitionEnd`)},fi={},pi={};In&&(pi=document.createElement(`div`).style,`AnimationEvent`in window||(delete di.animationend.animation,delete di.animationiteration.animation,delete di.animationstart.animation),`TransitionEvent`in window||delete di.transitionend.transition);function mi(e){if(fi[e])return fi[e];if(!di[e])return e;var t=di[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in pi)return fi[e]=t[n];return e}var hi=mi(`animationend`),gi=mi(`animationiteration`),_i=mi(`animationstart`),vi=mi(`transitionrun`),yi=mi(`transitionstart`),bi=mi(`transitioncancel`),xi=mi(`transitionend`),Si=new Map,Ci=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ci.push(`scrollEnd`);function wi(e,t){Si.set(e,t),Yt(t,[e])}var Ti=0;function Ei(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ti++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Di(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Oi(e,t){return e=Di(e),t=Di(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var ki=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ai=[],ji=0,Mi=0;function Ni(){for(var e=ji,t=Mi=ji=0;t<e;){var n=Ai[t];Ai[t++]=null;var r=Ai[t];Ai[t++]=null;var i=Ai[t];Ai[t++]=null;var a=Ai[t];if(Ai[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Li(n,i,a)}}function Pi(e,t,n,r){Ai[ji++]=e,Ai[ji++]=t,Ai[ji++]=n,Ai[ji++]=r,Mi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Fi(e,t,n,r){return Pi(e,t,n,r),Ri(e)}function Ii(e,t){return Pi(e,null,null,t),Ri(e)}function Li(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ri(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function Bi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vi(e,t,n,r){return new Bi(e,t,n,r)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ui(e,t){var n=e.alternate;return n===null?(n=Vi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Wi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Hi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Vi(31,n,t,a),e.elementType=ge,e.lanes=o,e;case w:return Ki(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Vi(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=Vi(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=Vi(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Vi(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Vi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ki(e,t,n,r){return e=Vi(7,e,r,t),e.lanes=n,e}function qi(e,t,n){return e=Vi(6,e,null,t),e.lanes=n,e}function Ji(e){var t=Vi(18,null,null,0);return t.stateNode=e,t}function Yi(e,t,n){return t=Vi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xi=new WeakMap;function Zi(e,t){if(typeof e==`object`&&e){var n=Xi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Xi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Qi=[],$i=0,ea=null,ta=0,na=[],ra=0,ia=null,aa=1,oa=``;function sa(e,t){Qi[$i++]=ta,Qi[$i++]=ea,ea=e,ta=t}function ca(e,t,n){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,ia=e;var r=aa;e=oa;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,aa=1<<32-st(t)+i|n<<i|r,oa=a+e}else aa=1<<a|n<<i|r,oa=e}function la(e){e.return!==null&&(sa(e,1),ca(e,1,0))}function ua(e){for(;e===ea;)ea=Qi[--$i],Qi[$i]=null,ta=Qi[--$i],Qi[$i]=null;for(;e===ia;)ia=na[--ra],na[ra]=null,oa=na[--ra],na[ra]=null,aa=na[--ra],na[ra]=null}function da(e,t){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,aa=t.id,oa=t.overflow,ia=e}var j=null,M=null,N=!1,fa=null,pa=!1,ma=Error(i(519));function ha(e){throw xa(Zi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(j=e.return;j;)switch(j.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:j=j.return}}function va(e){if(e!==j)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=j?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=j=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=ke(null),Ca=null,wa=null;function Ta(e,t,n){O(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,D(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Xr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Xr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=T.S;T.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=ke(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?O(Za,Za.current):O(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(i(460)),no=Error(i(474)),ro=Error(i(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(i(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(i(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ui(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=qi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===w?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&so(i)===t.type)?(t=a(t,n.props),ho(t,n),t.return=e,t):(t=Gi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Yi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ki(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=qi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=Gi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case oe:return t=Yi(t,e.mode,n),t.return=e,t;case he:return t=so(t),f(e,t,n)}if(Te(t)||Se(t))return t=Ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===ue)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case he:return n=so(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===ue)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=so(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===ue)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&sa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&sa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&sa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&sa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&sa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&sa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===w&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===w){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ho(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&so(l)===r.type){n(e,r.sibling),c=a(r,o.props),ho(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===w?(c=Ki(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=Gi(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case oe:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Yi(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=so(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(l=Se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===ue)return _(e,r,Na(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=qi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Vi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ri(e),Li(e,null,n),t}return Pi(e,r,t,n),Ri(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=ke(null),No=ke(0);function Po(e,t){e=od,O(No,e),O(Mo,t),od=e|t.baseLanes}function Fo(){O(No,od),O(Mo,Mo.current)}function Io(){od=No.current,D(Mo),D(No)}var Lo=ke(null),Ro=null;function zo(e){var t=e.alternate;O(Wo,Wo.current&1),O(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){O(Wo,Wo.current),O(Lo,Lo.current)}function Uo(e){D(Lo),Ro===e&&(Ro=null),D(Wo)}var Wo=ke(0);function Go(e,t){O(Lo,Lo.current),O(Wo,t)}function Ko(e){D(Wo),D(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(i(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){T.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,L=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=xc,o=t(n,r)}while(Xo);return o}function os(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Ma(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Xr(o,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Xr(o,t.memoizedState)||(B=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=F,a=z(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Xr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,B=!0),a=a.queue,Ws(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xr(e,n)}catch{return!0}}function ws(e){var t=Ii(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(hc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break e}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Xr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Xr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,mc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(i(476));nc(e,ac(e).queue,t,Ee,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Fi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Xr(s,o))return Pi(e,t,i,0),G===null&&Ni(),!1}catch{}if(n=Fi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(i(479))}else t=Fi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=us();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=oa,r=aa;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Zr(n,r)||!Zr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){ki(e)}function Oc(e){console.error(e)}function kc(e){ki(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(i(423),{cause:r}),xa(Zi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Zi(r,n),a=Mc(e.stateNode,r,a),Eo(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ma&&(e=Error(i(422),{cause:r}),xa(Zi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Zi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Zi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Nc(a),Pc(a,e,n,r),Eo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(i(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&la(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Gi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Zr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ui(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Zr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,j=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(B||ka(e,t,n,!1),a=(n&e.childLanes)!==0,B||a){if(Mo.current===null){if(r=G,r!==null&&(s=Tt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ii(e,s),Pd(r,e,s),Ic;Kd()}t=Gc(e,t,n)}else e=o.treeContext,M=lm(s.nextSibling),j=t,N=!0,fa=null,pa=!1,e!==null&&da(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Ui(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&la(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&la(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=zi,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):zi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=zi,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=zi,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,j=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ui(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ki(i,a,n,null),i.flags|=2):i=Ui(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Ui(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Vi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Ki(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,vo(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,xa({value:a,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=Tt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ii(e,a),Pd(r,e,a),Ic;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,M=lm(o.nextSibling),j=t,N=!0,fa=null,pa=!1,e!==null&&da(t,e),t=nl(t,a.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ta:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ui(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ui(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&ca(t,ta,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Hi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=Rc(null,t,e,r,n);break e}if(a===me){t.tag=14,t=zc(null,t,e,r,n);break e}if(a===ue){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ec(r,t.pendingProps),Xc(e,t,r,a,n);case 3:e:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,P,r),r!==o.cache&&Oa(t,[P],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==a){a=Zi(Error(i(424)),t),xa(a),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=lm(e.firstChild),j=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ya(),r===a){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),j=t,pa=!0,a=M,Sp(t.type)?(um=a,M=lm(r.firstChild)):M=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?a=!1:(t.stateNode=r,j=t,M=lm(r.firstChild),pa=!1,a=!0)),a||ha(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=rs(e,t,os,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,j=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ja(t),a=Ma(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(a=Qa(),a===null&&(a=G,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},xo(t),Ta(t,P,a)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,P,r),r!==a.cache&&Oa(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&la(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(ua(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ae.current,va(t)?ga(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,va(t))ga(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[jt]=t,o[Mt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=j,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Wi(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&sa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!N)return V(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=Wo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,o):(n=o,O(Lo,t),O(Wo,n),Ro===null&&(Ro=t)),N&&sa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&D(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(ua(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&D(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;default:return null}}function Cl(e,t){switch(ua(t),t.tag){case 3:Ea(P),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&D(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ei(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Oi(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ei(r,n),a=Oi(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Oi(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Oi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode);t=Oi(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ei(n,r),a=Oi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ni(e),ri(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Ec(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ei(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Oi(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(k&&typeof k.onCommitFiberUnmount==`function`)try{k.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[jt]=e,Gt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[jt]=e,Gt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),A=!1;break;case 4:a=cu,cu=su,r=tn(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,A&&pu&&(mu=!0),A=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=tn(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Oi(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&A&&(e.flags|=4),pu=o,A=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ei(a,o),o=Ei(n.memoizedProps,o);var s=Oi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:T.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ei(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),xt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Xe(),10<a)){if(Rd(r,t,ud,!rd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Xr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ui(e.current,null),q=t,J=0,nd=null,rd=!1,id=gt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=_t(e,t),Ni(),n}function Hd(e,t){F=null,T.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Zi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=T.H;return T.H=vc,e===null?vc:e}function Gd(){var e=T.A;return T.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Ni()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Xe()+500,Vd(e,t)):id=gt(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ao(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,T.H=r,T.A=a,W=n,K===null?(G=null,q=0,Ni(),Y):0}function Xd(){for(;K!==null&&!Je();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===j&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Wi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Zi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Zi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Mi,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ni(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ti(s.ownerDocument.documentElement,s)){if(c!==null&&ri(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ei(s,h),v=ei(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,k&&typeof k.onCommitFiberRoot==`function`)try{k.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),k&&typeof k.onPostCommitFiberRoot==`function`)try{k.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{E.p=a,T.T=r,uf(e,t)}}function pf(e,t,n){t=Zi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Zi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Xe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Ii(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ht(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Dt(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ht(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ci.length;Lf++){var Rf=Ci[Lf];wi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}wi(hi,`onAnimationEnd`),wi(gi,`onAnimationIteration`),wi(_i,`onAnimationStart`),wi(`dblclick`,`onDoubleClick`),wi(`focusin`,`onFocus`),wi(`focusout`,`onBlur`),wi(vi,`onTransitionRun`),wi(yi,`onTransitionStart`),wi(bi,`onTransitionCancel`),wi(xi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Vt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),s=[];e:{var c=Si.get(e);if(c!==void 0){var l=Jn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:l=fr;break;case`focusin`:u=`focus`,l=rr;break;case`focusout`:u=`blur`,l=rr;break;case`beforeblur`:case`afterblur`:l=rr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=tr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=nr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=hr;break;case hi:case gi:case _i:l=ir;break;case xi:l=gr;break;case`scroll`:case`scrollend`:l=Xn;break;case`wheel`:l=_r;break;case`copy`:case`cut`:case`paste`:l=ar;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=pr;break;case`submit`:l=mr;break;case`toggle`:case`beforetoggle`:l=vr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Vt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=tr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=pr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ut(c),h=l==null?u:Ut(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ut(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Rr;else if(Mr(c)){if(zr)_=Jr;else{_=Kr;var v=Gr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Cn(r.elementType)&&(_=Rr):_=qr;if(_&&=_(e,r)){Nr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ut(r):window,e){case`focusin`:(Mr(v)||v.contentEditable===`true`)&&(ai=v,oi=r,si=null);break;case`focusout`:si=oi=ai=null;break;case`mousedown`:ci=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ci=!1,li(s,n,i);break;case`selectionchange`:if(ii)break;case`keydown`:case`keyup`:li(s,n,i)}var y;if(br)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Or?Er(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Cr&&n.locale!==`ko`&&(Or||b!==`onCompositionStart`?b===`onCompositionEnd`&&Or&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Or=!0)),v=Jf(r,b),0<v.length&&(b=new or(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Dr(n),y!==null&&(b.data=y)))),(y=Sr?kr(e,n):Ar(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new or(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:Sn(e,r,o);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:an(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:an(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:an(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:an(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Sn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_n(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,te,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=ee,x=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Gt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Gt(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Gt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Vi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?(e=zi,e):zi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ii(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Ii(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Ii(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),k=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Dc,s=Oc,c=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function v(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:_(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var y=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},b=e=>{let t=y(e);return t.charAt(0).toUpperCase()+t.slice(1)},ee=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},x={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function te(e){return e!=null}function ne(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??x.width,a=e.size??e.height??x.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?ee(...c):ee(`lucide`,...s,...c),u=t.strokeWidth??x[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??x.width)/Number(t.size??t.width??x.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(x).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&te(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&te(t.width)&&{[r(`width`)]:t.width},...`height`in t&&te(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function S(e,t={}){return ne(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var re=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},C=c(u(),1),ie=(0,C.createContext)({}),ae=()=>(0,C.useContext)(ie),oe=(0,C.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=ae()??{},y=re(d),[b,x,te=[]]=S(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:ee(v,s),hasA11yProp:y,attributes:d});return(0,C.createElement)(b,{ref:f,...x},[...te.map(([e,t])=>(0,C.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function w(e,t=[],n=[]){let r=typeof e==`string`?v(e,t,n):e,i=(0,C.forwardRef)(({className:e,...t},n)=>(0,C.createElement)(oe,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=b(r.name)),i}var se={name:`arrow-down`,size:24,node:[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]};se.node;var ce=w(se),le={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};le.node;var ue=w(le),de={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};de.node;var fe=w(de),pe={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};pe.node;var me=w(pe),he={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};he.node;var ge=w(he),_e={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};_e.node;var ve=w(_e),ye={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};ye.node;var be=w(ye),xe={name:`command`,size:24,node:[[`path`,{d:`M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3`,key:`11bfej`}]]};xe.node;var Se=w(xe),Ce={name:`crosshair`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`22`,x2:`18`,y1:`12`,y2:`12`,key:`l9bcsi`}],[`line`,{x1:`6`,x2:`2`,y1:`12`,y2:`12`,key:`13hhkx`}],[`line`,{x1:`12`,x2:`12`,y1:`6`,y2:`2`,key:`10w3f3`}],[`line`,{x1:`12`,x2:`12`,y1:`22`,y2:`18`,key:`15g9kq`}]]};Ce.node;var we=w(Ce),Te={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};Te.node;var T=w(Te),E={name:`fingerprint-pattern`,size:24,node:[[`path`,{d:`M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4`,key:`1nerag`}],[`path`,{d:`M14 13.12c0 2.38 0 6.38-1 8.88`,key:`o46ks0`}],[`path`,{d:`M17.29 21.02c.12-.6.43-2.3.5-3.02`,key:`ptglia`}],[`path`,{d:`M2 12a10 10 0 0 1 18-6`,key:`ydlgp0`}],[`path`,{d:`M2 16h.01`,key:`1gqxmh`}],[`path`,{d:`M21.8 16c.2-2 .131-5.354 0-6`,key:`drycrb`}],[`path`,{d:`M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2`,key:`1tidbn`}],[`path`,{d:`M8.65 22c.21-.66.45-1.32.57-2`,key:`13wd9y`}],[`path`,{d:`M9 6.8a6 6 0 0 1 9 5.2v2`,key:`1fr1j5`}]],aliases:[`fingerprint`]};E.node;var Ee=w(E),De={name:`graduation-cap`,size:24,node:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]};De.node;var Oe=w(De),ke={name:`landmark`,size:24,node:[[`path`,{d:`M10 18v-7`,key:`wt116b`}],[`path`,{d:`M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,key:`yxxwt6`}],[`path`,{d:`M14 18v-7`,key:`vav6t3`}],[`path`,{d:`M18 18v-7`,key:`aexdmj`}],[`path`,{d:`M3 22h18`,key:`8prr45`}],[`path`,{d:`M6 18v-7`,key:`1ivflk`}]]};ke.node;var D=w(ke),O={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};O.node;var Ae=w(O),je={name:`radio`,size:24,node:[[`path`,{d:`M16.247 7.761a6 6 0 0 1 0 8.478`,key:`1fwjs5`}],[`path`,{d:`M19.075 4.933a10 10 0 0 1 0 14.134`,key:`ehdyv1`}],[`path`,{d:`M4.925 19.067a10 10 0 0 1 0-14.134`,key:`1q22gi`}],[`path`,{d:`M7.753 16.239a6 6 0 0 1 0-8.478`,key:`r2q7qm`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]};je.node;var Me=w(je),Ne={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};Ne.node;var Pe=w(Ne),Fe={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};Fe.node;var Ie=w(Fe),Le={name:`shield-plus`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M9 12h6`,key:`1c52cq`}],[`path`,{d:`M12 9v6`,key:`199k2o`}]]};Le.node;var Re=w(Le),ze={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};ze.node;var Be=w(ze),Ve={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Ve.node;var He=w(Ve),Ue=g(),We=`# Manual de Conduta Geral\r
\r
\r
## Comando Geral da Polícia BPM\r
\r
O manual de conduta, as regras e os procedimentos internos da corporação são elaborados pelo Comandante Geral, representado pelo nome acima, em alinhamento com a prefeitura. A partir da publicação deste documento, todos os oficiais **DEVEM** seguir rigorosamente as regras descritas abaixo. Qualquer cidadão que julgar necessário registrar uma denúncia contra um oficial pode utilizar este manual como base, contribuindo assim para uma corporação cada vez melhor.\r
\r
## Manual de Conduta Geral\r
\r
O manual de conduta desempenha o papel de orientar, instruir e preservar a integridade da B.P.M. A violação de qualquer regulamento pode resultar em medidas que variam desde orientações e afastamento até advertências e exonerações, dependendo das circunstâncias individuais. Qualquer tentativa de contornar, violar ou explorar uma brecha é uma conduta completamente inaceitável e pode resultar na exoneração imediata.\r
\r
Os cursos básicos e os avisos do e-mail também fazem parte do manual de conduta, logo, todas as apostilas devem ser valorizadas igualmente este manual.\r
\r
## Direito de Miranda\r
\r
Conforme a Legislação vigente em nossa cidade, no ato da prisão, é obrigatório a leitura do Direito de Miranda, assim, informando o preso(a) seus direitos. Abaixo, segue exemplo de como deve ser recitado:\r
\r
"Você está preso. Você tem o direito de permanecer em silêncio; tudo o que você disser poderá e deverá ser usado contra você no tribunal. Você tem o direito de ter um advogado e efetuar uma ligação ao chegar no departamento de polícia. Você entende seus direitos?"\r
## Importância da Rádio\r
\r
Utilize o rádio para dizer somente o necessário. Ao iniciar patrulha é obrigatório estar no rádio. Sempre que for iniciar uma abordagem informe o QTH. Caso seja pego falando besteiras ou poluindo o rádio será advertido na corporação. O rádio não é um acessório opcional, sendo assim obrigatório cada oficial portar em sua mochila, e todos os oficiais devem saber a forma correta de modulação, assim, fazendo os cursos fornecidos pela Corporação.\r
\r
## Regulamentos do canal central de comunicação\r
\r
Mantenha a Central sempre limpa.\r
Passe informações o mais rápido possível, algum colega de farda pode estar precisando de um QRR URGENTE.\r
Sempre utilize o Código Q para se comunicar no rádio.\r
Não coloque áudios no rádio.\r
## Guia Básico de Patrulhamento\r
\r
## Códigos de Ocorrência\r
\r
Código — Situação\r
Código 0 — Em patrulha ou retorno à patrulha.\r
Código 1\r
Baixo risco (limite de 3 QSVs)\r
\r
Este código é ativado quando o indivíduo infringe alguma lei de trânsito (semáforo, falta de sinalização etc..).\r
Código 2\r
Médio risco (limite de 3 QSVs)\r
\r
Este código é ativado quando há tráfico de drogas presente na QRU;\r
Este código é ativado quando o indivíduo iniciou uma ação a partir de um roubo de caixa eletrônico;\r
Este código é ativado quando há corrida ilegal, denúncia de veículo furtado/roubado e etc..;\r
Código 3\r
Grande risco (limite de 3 QSVs)\r
\r
Este código é ativado quando um meliante se evade de uma QRU de disparo;\r
Este código é ativado quando um meliante é abordado por colete, máscara ou ocultação facial;\r
Este código é ativado quando um indivíduo é abordado por porte de arma branca ou visual de armamento externo (blusa de AK, katana).\r
Código 4\r
Sob controle (área limpa)\r
\r
Este código é ativado quando uma ação é finalizada (seja marcada ou de rua);\r
Este código é ativado quando um acompanhamento é finalizado;\r
Este código é ativado quando um indivíduo está sob custódia.\r
Código 5 — Fogo aberto (sem limite de QSVs).\r
Código 6\r
Equipe no local (área em investigação)\r
\r
Este código é ativado durante uma contagem de um QRR MÁXIMO;\r
Este código é ativado quando o visual de um acompanhamento é perdido;\r
Outras situações de investigação (roubo, furto, denúncia etc...).\r
## Níveis de Acompanhamento\r
\r
Nível — Descrição\r
Baixo Risco · Código 1 — O baixo risco é um acompanhamento onde o suspeito não oferece risco às viaturas ou à população. Máximo de 3 QSVs.\r
Médio Risco · Código 2 — O médio risco é ativado quando as viaturas sofrem algum tipo de ameaça e o suspeito realiza manobras arriscadas (passando por cima de calçadas, quase atropelando pedestres, destruindo patrimônio público como poste, hidrante etc.). Máximo de 3 QSVs.\r
Alto Risco · Código 3 — O alto risco é ativado quando os suspeitos começam a disparar contra os oficiais, batem propositalmente com seu veículo nas viaturas, atropelam pedestres ou oficiais, ou trafegam no mesmo local mais de 5 vezes (ex.: circular a quadra do BC cinco vezes), ou quando há certeza absoluta de que o indivíduo está armado e pedindo apoio pela rádio inimiga (nesse último caso é necessário prova em vídeo/GO-PRO). Sem limite máximo de QSVs.\r
## Códigos "Q"\r
\r
O código Q, deve ser utilizado para melhor comunicação em nosso rádio, assim, ficando mais fácil de entender as situações ocorridas, seja ela o início de uma abordagem ou um final de patrulhamento. Abaixo, os códigos que nós mais utilizamos no dia-a-dia:\r
\r
Código — Descrição\r
QAP — Na escuta\r
QRR — Apoio terrestre\r
QRL — Ocupado\r
QRU — Ocorrência\r
QRV — Às suas ordens\r
QSJ — Dinheiro\r
QSL — Compreendido\r
QSM — Repetir mensagem\r
QTA — Cancelar\r
QTC — Mensagem\r
Código — Descrição\r
PTR — Patrulhamento\r
VTR/QSV — Viatura\r
TKS — Obrigado\r
QTX — Saindo de serviço\r
QRX — Aguardar/cessar\r
QRA — Identificação\r
QTO — Sanitário\r
QTI — A caminho\r
QTH — Localização\r
QSO — Aviso\r
## Uso Progressivo da Força\r
\r
SUSPEITO\r
AGENTE\r
NORMALIDADE\r
PRESENÇA POLICIAL\r
COOPERATIVO\r
VERBALIZAÇÃO\r
RESISTÊNCIA PASSIVA\r
CONTROLE DE CONTATO\r
RESISTÊNCIA ATIVA\r
CONTROLE FÍSICO\r
AGRESSÃO NÃO LETAL\r
TÉCNICAS DEFENSIVASNÃO LETAIS\r
AGRESSÃO LETAL\r
FORÇA LETAL\r
HABILIDADE\r
OPORTUNIDADE\r
RISCO\r
Nível 1 · Presença Policial\r
\r
No primeiro nível, apenas a presença de um policial uniformizado já pode ser o suficiente para prevenir um crime ou evitar ações de pessoas mal intencionadas.\r
\r
Nível 2 · Verbalização\r
\r
É a habilidade do policial em se comunicar para resolver determinado conflito. Este nível de força deve ser utilizado em conjunto com todos os outros níveis. O objetivo da verbalização é a redução do uso da força e o controle do suspeito e da situação. Procure sempre manter a calma, não use palavrões ou palavras de baixo calão e jamais entre em discussão.\r
\r
Nível 3 · Controle de Contato\r
\r
Quando as possibilidades de verbalização se esgotam, o policial pode vir a usar a suas habilidades de contato físico para controlar a situação. Neste nível, utiliza-se apenas técnicas de imobilização e condução, por isso também é chamado de controle de mãos livres.\r
\r
Nível 4 · Controle Físico\r
\r
Neste nível, podem ser utilizadas as técnicas de mãos livres adequadas e agentes químicos, suficientes para superar a resistência do suspeito. O policial deve ficar atento a comportamentos mais agressivos para sim empregar mais níveis de força se necessário.\r
\r
Nível 5 · Técnicas Defensivas Não Letais\r
\r
Para ganhar e manter o controle do indivíduo, após esgotadas todas as tentativas dos níveis anteriores, o policial pode fazer o uso de métodos não letais. Gases fortes, forçamento de articulações, equipamentos de impacto (Taser), e até mesmo armas de fogo desde que sem disparo com intenção letal, podem ser utilizadas.\r
\r
Nível 6 · Força Letal\r
\r
Para utilizar o último nível, deve-se respeitar o Triângulo da Força Letal, modelo de tomada de decisão para quem se permaneça dentro da legalidade.\r
\r
Triângulo da Força: trata-se de um modelo de tomada de decisão para desenvolver a habilidade para responder a encontros de força. Este triângulo possui três lados, a saber, habilidade, oportunidade e risco.\r
## Alfabeto e Numeração Fonética\r
\r
O alfabeto fonético é extremamente necessário para a clareza de informações via central, seja na pesquisa via central de alguma documentação ou até mesmo na informação da placa de algum veículo. Abaixo, o alfabeto fonético e suas definições:\r
\r
Letra — Código — Pronúncia\r
A — alfa — al fa\r
B — bravo — bra vo\r
C — charlie — tchar li\r
D — delta — del ta\r
E — echo — é cô\r
F — foxtrot — fox trot\r
G — golf — golf\r
H — hotel — ho tel\r
I — india — in di a\r
J — juliett — dju li et\r
K — kilo — qui lô\r
L — lima — li ma\r
M — mike — maic\r
Letra — Código — Pronúncia\r
N — november — no vem ber\r
O — oscar — oss car\r
P — papa — pa pa\r
Q — quebec — qué bec\r
R — romeo — ro me ô\r
S — sierra — si e rra\r
T — tango — tan go\r
U — uniform — iu ni form\r
V — victor — vic tor\r
W — whiskey — uî qui\r
X — x-ray — ecs rei\r
Y — yankee — ian qui\r
Z — zulu — zu lu\r
## Numeração fonética\r
\r
0 · Nulo/negativo\r
1 · Primo\r
2 · Segundo\r
3 · Terceiro\r
4 · Quarto\r
5 · Quinto\r
6 · Sexto\r
7 · Sétimo\r
8 · Oitavo\r
9 · Nono\r
## Regulamentos Básicos\r
\r
Respeito com civis acima de qualquer coisa.\r
Não dê informações de dentro da B.P.M. para pessoas que não são da Corporação (sujeito a exoneração).\r
Utilize armamentos letais apenas se estiver em risco de morte, nunca dispare sem necessidade ou brinque com seu armamento.\r
Não aponte armas de fogo para outros oficiais.\r
Não aponte sua arma de fogo para civis a menos que ele apresente ameaça ou após mais de 3 ordens.\r
Sempre informe o motivo da detenção para o indivíduo.\r
Não dê voz de prisão para um civil sem ler o Direito de Miranda para o mesmo.\r
A detenção de um veículo deve ocorrer somente em caso de crimes envolvendo o veículo e no pátio da DP.\r
Antes de pedir para cancelar uma ação ou RR, consulte o responsável da ação para evitar problemas.\r
Em nenhum caso oficiais do sexo masculino podem revistar mulher. Caso não tenha nenhuma FOX, chame um oficial da MD com curso de revista pessoal; caso não tenha, leve a mesma para o EMS e qualquer paramédico de plantão tem a permissão para fazer revista. Caso não haja nenhum EMS de plantão, pegue uma caixa dentro da VTR e peça a mesma para colocar todos os itens dentro da caixa (/apreender).\r
O mau uso do Taser ou qualquer tipo de arma na DP ou em qualquer outro lugar poderá acarretar em exoneração.\r
Utilizar armas não letais apenas quando o indivíduo apresentar algum tipo de resistência extrema.\r
## Regulamentos Gerais\r
\r
A chave mestra (lockpick) somente pode ser usada pelos 3°SGT+ pertencentes a um batalhão. Essa regra não se aplica aos batalhões táticosCongelada\r
Independente da patente, sempre que receber uma abordagem pela polícia você deve se identificar com seu QRA (patente + nome).\r
Toda e qualquer ação deve ter o registro de relatório no discord interno. O responsável pela ação é passível de sofrer as consequências decorrentes de quaisquer problemas que possam surgir.\r
O fardamento completo deve ser utilizado SEMPRE em quaisquer atividades feitas na corporação. Não é mais necessário solicitar autorização prévia para o uso de acessórios/adornos, desde que o fardamento não fique zaralhado (bugado).\r
O oficial que possuir uma ausência justificada em seu perfil, obrigatoriamente, não pode entrar em serviço.\r
No caso de ser constatada a aceitação de propina por parte de qualquer servidor, fica sujeito à exoneração do cargo.\r
As práticas de agressões e maus-tratos são permitidas pela cidade. No entanto, quando ocorrem, tais condutas são objeto de punição pela corregedoria competente.\r
A prática de qualquer atividade ilegal é passível de resultar na exoneração do oficial envolvido.\r
É estritamente proibido o uso do taser contra veículos em movimento.\r
É vedado o acesso a qualquer área demarcada como "vermelha" (comunidades, QG etc.) sem a autorização prévia de um Alto Comando (3SGT+ pode autorizar caso uma ação tenha sido puxada para dentro de um QG).\r
O uso do comando "/re" está restrito aos oficiais que possuem formação em medicina militar, bem como aos membros do Alto Comando.\r
A realização de blitz está autorizada somente mediante a devida autorização do Alto Comando.\r
Toda e qualquer adição de fardamento ou viatura deve passar por aprovação prévia do Alto Comando e, posteriormente, ser submetida à análise e autorização da prefeitura.\r
O abuso do "toogle" (entrar em serviço apenas para obter vantagens no jogo) é estritamente proibido e pode resultar na exoneração do oficial envolvido.\r
Fica vedada a realização de convites para batalhões por parte de oficiais que já estejam vinculados a outras unidades.\r
Os alunos que fazem parte de batalhões não estão autorizados a utilizar viaturas e/ou armamentos pertencentes ao batalhão. Caso deseje utilizar uma QSV, é necessário estar acompanhado por um oficial efetivado da mesma unidade. — **REVOGADA**\r
Os alunos não se efetivam em batalhões, sendo necessário possuir pelo menos o cargo de Soldado e ter cumprido um período mínimo de 10 dias na respectiva unidade para serem considerados efetivos. — **REVOGADA**\r
O oficial que se desligar de um batalhão deve aguardar um período de 5 dias antes de ingressar em outra unidade, exceto durante a fase de estágio, em que essa regra não se aplica.\r
É obrigatório que o nome utilizado na cidade mantenha um padrão adequado e civilizado. É proibido o uso de qualquer apelido exagerado, gírias relacionadas à ilegalidade, apologias ao crime, entre outras condutas similares.\r
Como oficial, é de extrema importância respeitar hierarquicamente qualquer outro oficial superior e cumprir as ordens recebidas. Caso um superior esteja equivocado, é seu direito reportar a situação à corregedoria. Aqueles que agem com deboche, sarcasmo, ironia, falta de respeito, entre outras atitudes inadequadas, estão sujeitos a notificação direta.\r
Qualquer divulgação não autorizada de informações internas resultará na exoneração do responsável. Os dados internos devem ser tratados com o devido zelo e respeito, garantindo sua confidencialidade e segurança.\r
A troca de farpas ou mensagens ofensivas dirigidas a outros oficiais ou usuários, tanto dentro da polícia como na cidade em geral, pode acarretar em punições disciplinares.\r
O aluno possui um prazo máximo de 20 dias para concluir todos os cursos e ser elegível para promoção, com exceção de atrasos decorrentes de advertências recebidas. Caso o prazo seja excedido, resultará em exoneração direta do aluno.\r
Todo oficial é obrigado a ter um cadastro no sistema de ponto interno da B.P.M.. O não cumprimento dessa obrigação pode levar ao desligamento por abandono de posto.\r
Para ingressar nos batalhões táticos (GOT e GAT), é obrigatório possuir o CDDA. Em situações excepcionais, quando houver necessidade, o aluno só poderá ser efetivado se tiver concluído o curso.\r
O CÓDIGO 5 em viaturas roubadas de EMPREGOS LEGAIS é autorizado sem a necessidade de autorização.\r
Não é permitido retirar itens do baú sem autorização prévia. Essa regra é enfatizada claramente na integração, e qualquer violação dessa norma é considerada corrupção, resultando em punição da cidade. É importante ressaltar que existem casos específicos em que a retirada de determinados itens é permitida. Todas as informações pertinentes podem ser encontradas no discord interno.\r
Os oficiais de patentes superiores devem manter a civilidade e a ordem na DP. Qualquer forma de má conduta é estritamente intolerável, especialmente quando envolve oficiais de patentes mais altas. As patentes superiores devem ser exemplos de comportamento profissional e ético, mantendo altos padrões de conduta na DP.\r
Os civis que comparecerem ao departamento de polícia devem ser tratados com total educação. Qualquer oficial que for flagrado terceirizando informações por má vontade será devidamente advertido.\r
É obrigatório instruir um civil sobre como realizar um B.O (Boletim de Ocorrência), caso ele venha até a DP para denunciar alguém. O B.O é feito através do site oficial da polícia.\r
É permitido realizar um procedimento de prisão normal em um indivíduo que aparenta estar "dormindo" (AFK).\r
Na primeira advertência recebida por um oficial, suas funções serão congeladas pelo período de 3 dias. Na segunda advertência, o oficial será desativado do batalhão até o próximo wipe. Caso ocorra uma terceira advertência, resultará na exoneração do oficial. — **REVOGADA**\r
É obrigatório seguir a carga horária mínima de 7 horas semanais estabelecida. O não cumprimento dessa carga horária resultará em um alerta registrado na corregedoria.\r
A partir do momento em que o oficial veste a farda, ele está em serviço e deve agir de acordo com as responsabilidades e deveres atribuídos. Qualquer comportamento em que o oficial fique conversando ou parado de forma proposital, com o objetivo de receber salário sem cumprir suas obrigações, será punido sem aviso prévio.\r
A partir do momento em que um indivíduo veste a farda e se torna parte da corporação policial, ele deixa de ser apenas um cidadão comum e passa a ser um policial, tanto quando está em serviço quanto quando está fora dele. É fundamental entender que ser um policial traz consigo responsabilidades e obrigações, e não há espaço para brincadeiras ou atitudes que possam comprometer a reputação da corporação. É necessário agir com seriedade e profissionalismo em todos os momentos, a fim de preservar a integridade e a imagem da instituição policial.\r
Não é tolerado nenhum tipo de interação com os conscritos, com exceção da FTO. É permitido acompanhar o recrutamento, mas fora de serviço e sem interagir com os conscritos apitando ou tirando os mesmos do sério. A FTO é permitida a realizar essa avaliação com palavras, socos e taser com limitações, e esse tipo de interação não é permitido para quem não é da FTO. Também salientando que apenas a FTO é permitida permanecer em serviço no recrutamento; quem for acompanhar deve acompanhar fora de serviço.\r
Durante os mandados de busca e apreensão organizados pela NFP, apenas o responsável do mandado pode autorizar outros oficiais a acompanharem. Do contrário, nenhum oficial tem permissão para observar ou acompanhar o procedimento.\r
Em casos de zaralho na rádio, todos os cursos básicos são paralisados por 1 semana. Sendo disponibilizado apenas aos alunos que necessitarem de promoção via TICKET. — **REVOGADA**\r
Alunos podem fazer patrulhamento com outros alunos desde que pelo menos um dos envolvidos tenha os 3 CURSOS BÁSICOS.\r
O oficial que perde qualquer curso fica o período de uma promoção sem a progressão de patente. — **REVOGADA**\r
O prazo máximo para denunciar algum oficial na corregedoria é de 3 dias.\r
Denúncias na corregedoria são aceitas em qualquer formato, sem restrição quanto à forma de obtenção das provas.\r
Cada oficial possui um registro individual exclusivo dentro da corporação, sendo estritamente proibido emprestar ou ceder seu passaporte a outra pessoa para desempenhar suas funções policiais.\r
Proibido liberar CÓDIGO 5 em indivíduos com armamento na mão. É liberado apenas caso esteja em uma QRU de disparo ou caso o meliante dispare contra a guarnição.\r
Toda e qualquer informação presente nos cursos básicos e/ou postada nos canais de comunicação oficial da Secretaria de Segurança é válida e faz parte do manual de conduta, não sendo necessário ter a regra escrita por aqui.\r
## Regulamentos de Fardamentos\r
\r
Alunos não são permitidos utilizar nenhum adorno ou acessório, exceto boné para frente, boina e óculos de grau. No entanto, há duas exceções a essa regra: o uso do cachecol (modelo 112 para masculino e 83 para feminino) e da luva da marca Nike na cor preta (modelo 141 para masculino e 151 para feminino). Esses são os únicos adornos/acessórios permitidos para os alunos.\r
É proibido para alunos(as) o uso de tatuagens com apologia ao crime. Tatuagens comuns, barba e bigode são permitidos, desde que mantenham uma aparência adequada e condizente com as normas da instituição.\r
Oficiais fardados de patente não estão autorizados a cobrir sua face com máscaras ou pinturas faciais. No caso dos alunos, também não é permitido o uso de máscaras, mesmo quando participando de algum batalhão. Isso visa manter a visibilidade e identificação dos oficiais durante suas atividades. — **REVOGADA**\r
É proibido o uso de brincos, pulseiras, mochilas e qualquer acessório que não esteja devidamente registrado como adorno autorizado. Os oficiais devem aderir apenas aos acessórios permitidos e registrados. — **REVOGADA**\r
Os alunos devem manter seus cabelos e barbas raspadas. No caso das alunas, seus cabelos devem ser presos e na cor natural, sendo permitido o uso da cor branca. As alunas também não podem ter bigode. Alunos não podem ter micropigmentação na cabeça. — **REVOGADA**\r
Os crachás e/ou distintivos são de uso exclusivo da Corregedoria, Comandos de Batalhões e do Alto Comando da B.P.M.. Somente essas autoridades estão autorizadas a portar e utilizar esses itens de identificação.\r
Os oficiais fardados de batalhão têm permissão para utilizar o coturno correspondente à sua patente. Essa autorização visa proporcionar uma identificação clara da patente dos oficiais e manter a padronização adequada do uniforme dentro do batalhão.\r
Permitido utilizar qualquer tipo de coldre que possua a identificação de uma arma/polícia.\r
Não é permitido o uso de qualquer tipo de mochila no fardamento, exceto a mochila oficial da polícia que possui registro de adorno, conforme explicitado no e-mail interno.\r
Coldre Lateral\r
\r
M: /acessorios 14\r
\r
F: /acessorios 7\r
\r
Coldre Tático\r
\r
M: /acessorios 38\r
\r
F: /acessorios 26\r
\r
Coldre no Ombro\r
\r
M: /blusa 16\r
\r
F: /blusa 9\r
\r
Os estagiários de batalhões estão autorizados a utilizar apenas máscaras pretas. — **REVOGADA**\r
Todos os alunos devem utilizar o fardamento CINZA informado no discord.\r
## Regulamentos de Ocorrências\r
\r
O alvejante é considerado um item exclusivo de facção. Porém, dentro do RP, não podemos identificá-lo como um item ilegal, visando que alvejante é comum — na vida real podemos comprar em mercados, usamos para limpeza etc. Dinheiro sujo não é motivo de prisão, mas qualquer outro item juntamente com o dinheiro sujo é ilegal e pode entrar no cálculo da pena do indivíduo.\r
Conforme mencionado no manual de apreensão, existem itens específicos que devem ser levados para a perícia, mesmo contendo o nome do item, como por exemplo "Nitrato de Amônia". Isso para gerar um RP entre o ilegal e a Polícia; confira todos no manual de apreensão.\r
> **REVOGADA TEMPORARIAMENTE**\r
\r
A SPEED e pilotos da SAS podem realizar patrulhamento sozinho, sem efetuar abordagens. Sendo priorizado o patrulhamento normal com outros oficiais. — **REVOGADA**\r
Não é permitido realizar qualquer tipo de abordagem sem um motivo válido, incluindo caminhões parados em garagem. São considerados motivos válidos, por exemplo: denúncia prévia, veículo correspondente a um B.O. de furto/roubo, movimentação suspeita de carga, ou visual de atividade ilícita. A NFP possui autorização para realizar abordagens deste tipo em todo o mapa.\r
Durante QRU de roubo a caixa eletrônico, não é permitido liberar o código 5 em nenhuma situação, com exceção de quando o indivíduo pula na água.\r
O código 5 só pode ser liberado em determinadas situações específicas, tais como: acompanhamento em áreas montanhosas, atropelamentos, trafegar mais de 5 vezes em locais com alta concentração de pessoas (praças, hospitais etc.) e outras circunstâncias similares. É necessário obter autorização de um oficial 3°SGT+ para liberar o código 5 nessas situações.\r
Obs.: Como não é mais possível atirar de dentro de veículo, não há o que fazer. Mas caso um oficial esteja fora da viatura ou na água, ainda pode atirar.\r
É permitido disparar em indivíduos que entram na água durante um acompanhamento sem a necessidade de um 3°SGT+. Sempre que possível, é recomendado solicitar apoio e orientação de superiores para lidar com situações desse tipo, visando uma atuação segura e efetiva por parte dos policiais envolvidos.\r
Não é permitido realizar qualquer tipo de abordagem sem um motivo válido. As abordagens devem ser baseadas em suspeitas fundamentadas ou em situações em que haja indícios de atividades ilícitas.\r
É proibido o uso de técnicas ou manobras violentas, como o uso do "espaço" e "e", para derrubar indivíduos durante abordagens ou situações de controle. Os procedimentos devem ser realizados de maneira adequada e segura, utilizando o taser quando necessário.\r
É proibido realizar abordagem em grupos de motos (facções) juntos, a fim de gerar mais ações entre as facções e a polícia. — **REVOGADA**\r
## Apreensão Veicular\r
\r
Consiste na apreensão de um veículo após ações de ruas, juntamente com todos os seus itens ilegais no porta-luvas ou porta-malas.\r
\r
Qualquer oficial pode realizar este procedimento. Caso haja algum oficial da NFP (Federal) na cidade, o procedimento deve ser repassado a ele.\r
Apenas veículos que estavam envolvidos na ação podem ser apreendidos.\r
A apreensão pode ocorrer apenas na DP Principal, DP da Praça ou Presídio.\r
A contenção da área é necessária (cones, barreiras, viaturas etc.).\r
O relatório da apreensão deve ser enviado na categoria da NFP, no e-mail da polícia.\r
A imagem do relatório deve conter a característica física do veículo juntamente com o documento de tal.\r
Quaisquer outras informações sobre este procedimento, via e-mail emitidas pelo HC, são válidas.\r
## Regulamentos de Ações\r
\r
## Ações de Rua\r
\r
A prioridade na call é exclusiva da GOT, sendo passível de punição caso haja desrespeito na função de tais.\r
A prioridade de apreensão em ações de rua é da SWAT, porém apenas em ações em que estão presentes. Caso não tenha nenhum SWAT em QRV na ação, a apreensão é feita pela maior patente.\r
Não é permitido realizar ações de rua sem utilizar o coturno. A exceção ocorre somente em ações marcadas, em que é autorizado o não uso do coturno. — **REVOGADA**\r
Proibido abrir o capô e o porta-malas durante uma ação de rua.\r
O Mamba da GOT (helicóptero de carga) é autorizado a ser utilizado para realizar operações de DROP.\r
É expressamente proibido o uso de arremessáveis.\r
Corpos abatidos podem ser arrastados por todo o local da ação.\r
Não é permitido retornar a nenhuma ação na qual o policial já tenha sido abatido.\r
Membros da NFP só são liberados de ação de rua caso estejam em procedimento de mandado ou investigação.\r
Na realização de ações de rua, a SAS tem prioridade em fechar o perímetro da região.\r
Em um QRR MÁX. é indispensável uma rádio limpa para que a GOT consiga prosseguir com a situação. Modulações desnecessárias devem ser evitadas. Informações como QTH podem ser vistas pela grande aglomeração de oficiais em QRUs de disparos no mapa, e as características são ditas constantemente no PD.\r
Modulações durante um QRR MÁX. devem ser feitas SOMENTE para especificar QTH e características de indivíduos, como também quantidade de abatidos, desde que seja especificado o QTH. A utilização do PD é de extrema importância para que não seja modulado a cada minuto sobre a QRU.\r
Oficiais são proibidos de ficarem marcando locais com ações frequentes (por exemplo, G2 e saída de dominação). Toda viatura deve estar na cidade fazendo rota.\r
## Ações Marcadas\r
\r
NFP é liberada de escalação, exceto em situações de contingente baixo, onde pode ser necessário.\r
As escalações devem ser iniciadas 15 minutos antes do roubo, sendo também necessário enviar um anúncio informando o fechamento do perímetro, para manter a segurança e organização da operação.\r
Ações que os bandidos vão com contingente mínimo não obrigam a polícia a responder com o contingente mínimo. O responsável da escalação pode decidir se vai com o mínimo ou com o máximo, levando em conta o porte da ação, o local e outras informações pertinentes.\r
Não é permitido interferir em uma ação na qual você não tenha sido escalado.\r
Não é permitido retornar a uma ação após ter sido abatido.\r
É permitido retirar o coturno ao chegar no local de uma ação marcada. Dentro do pátio ou nas dependências da DP, o coturno NÃO PODE SER RETIRADO. — **REVOGADA**\r
É permitida a retirada de armamento de médio/alto calibre por qualquer oficial, sem necessidade de autorização. O responsável da ação também pode autorizar a utilização do águia caso não haja SAS em QAP presente na ação.\r
Proibido promover ou encorajar RR na ação com o propósito de entretenimento, prazer ou vontade de trocar tiro.\r
Proibido mentir no pátio no momento em que o responsável pergunta sobre os cursos. Sujeito a perda de TODOS os cursos e ADV.\r
## Regulamentos de Patentes\r
\r
Os oficiais que forem promovidos aos postos de 3° Sargento e 2° Tenente são obrigados a realizar a prova probatória.\r
O cumprimento dos critérios mínimos para promoção não garante automaticamente a promoção do oficial. A decisão final de promoção é tomada com base em uma análise, levando em consideração fatores como desempenho, conduta, avaliações e mérito. Portanto, é necessário que o oficial demonstre não apenas o atendimento aos critérios estabelecidos, mas também um desempenho exemplar. — **REVOGADA**\r
Os oficiais aposentados não são autorizados a realizar atividades policiais ativas. A aposentadoria implica na cessação das obrigações e responsabilidades inerentes ao cargo, e os oficiais aposentados são desligados de todas as atividades. Em algumas circunstâncias excepcionais, um oficial aposentado pode ser convidado a prestar serviços especiais, mediante acordo e autorização específica.\r
A aposentadoria na B.P.M. é permitida para oficiais de patente 3°SGT+, desde que tenham cumprido um tempo mínimo de 2 meses de serviço na corporação.\r
As promoções na B.P.M. podem ser contestadas, mas apenas no prazo de 1 dia após a reunião em que ocorreu a promoção. Caso haja algum erro nos critérios de promoção e o policial não tenha feito a contestação dentro desse prazo estabelecido, sua promoção será considerada inválida.\r
Os oficiais na B.P.M. serão avaliados para o cargo de HC (High Command) somente quando atingirem a patente de 2°TEN.\r
O oficial que retorna da aposentadoria dentro de um prazo de 40 dias pode ter seus cursos restabelecidos.\r
Obs.: Oficiais aposentados não têm permissão para ingressar em qualquer organização, seja ela legal ou ilegal. Se um oficial aposentado decidir entrar em uma organização após a aposentadoria, isso resultará automaticamente no cancelamento de sua aposentadoria.\r
## Aposentadoria Compulsória\r
\r
Consiste na obrigação do oficial a se aposentar em situações de sumiço e/ou ausência extrema. É válido apenas para 3°SGT+ e é cancelado automaticamente quando o oficial entra em alguma organização, seja legal ou ilegal.\r
\r
Tempo Ausente — Consequência\r
40 dias a 2 meses — Retorna na mesma patente e com os cursos.\r
2 meses — Retorna na mesma patente e SEM os cursos.\r
4 meses — Regressão de UMA patente e SEM os cursos.\r
5 meses — Regressão de DUAS patentes e SEM os cursos.\r
6 meses ou mais — Volta de CABO, independente da patente que saiu, e sem os cursos. (válido para SUBTEN+)\r
## Regulamentos de Armamentos\r
\r
Cada patente e batalhão tem seu armamento específico, conforme os avisos no discord. Isso significa que um Soldado não pode utilizar armamento de Cabo, e assim por diante. — **REVOGADA**\r
Totalmente proibida a utilização de armamento da polícia fora de serviço, sendo sujeito a exoneração direta.\r
A utilização do armamento policial deve se restringir a ações policiais de código 1 ou superior (tais como abordagens, acompanhamentos, conduções, QRRs etc.). A utilização de armamento em código 0 (ou seja, em patrulhamento) deve ser evitada ao máximo, com o armamento permanecendo em coldre. No caso do mau uso do armamento em código 0, o oficial será advertido sem aviso prévio.\r
Expressamente proibida a utilização do armamento de serviço para fins recreativos ou brincadeiras. Isso inclui atos como rolar atoa, apontá-lo para o ar sem motivo justificável, apontá-lo para outros oficiais ou civis sem necessidade, entre outras condutas similares.\r
Proibido realizar patrulhamento portando armamento de médio ou alto calibre. — **REVOGADA**\r
## Regulamentos de Viaturas\r
\r
Cada patente e departamento dentro da corporação possui uma viatura específica. As informações detalhadas sobre as viaturas atribuídas a cada função podem ser encontradas no e-mail interno da corporação, sendo totalmente proibida a utilização de viaturas que não condizem com sua autorização.\r
Permitida a troca de cores em viaturas para FOSCO ou METÁLICO preto. O perolado pode ser trocado para qualquer cor.\r
Não é permitida a troca de neon/xenon em viaturas, com exceção da cor branca para viaturas de alto comando (HC).\r
As áreas administrativas, incluindo FTO Chief, FTO Sup, I.A. e o Administrativo, juntamente com a equipe de instrutores de ação, têm permissão para utilizar a viatura departamental.\r
Estagiário de batalhão nunca poderá utilizar viatura blindada de batalhão.\r
O comando do batalhão deve manter atualizada uma lista com 10 pessoas autorizadas a utilizar a viatura blindada.\r
2.1. Oficiais que utilizarem a viatura blindada do batalhão sem estarem nessa lista serão advertidos pela Corregedoria.\r
Os 4 primeiros da hierarquia do batalhão (do 01 ao 04) podem utilizar o blindado sem a necessidade de estarem na lista.\r
## Sistema de Pontuação — REVOGADO\r
\r
> Esta seção está integralmente revogada.\r
\r
~~A Polícia possui, internamente, um sistema de recompensas baseado em pontuação, no qual o desempenho e a participação de cada policial são convertidos em pontos.~~\r
\r
~~Esses pontos podem ser trocados por recompensas e dinheiro in-game. No entanto, é estritamente proibida a venda, negociação ou comercialização desses pontos por dinheiro real.~~\r
\r
~~⚠️ Atenção: a tentativa de vender ou negociar pontos por dinheiro externo resultará em banimento imediato.~~\r
`,Ge=`# Código Penal Militar — B.P.M.\r
\r
\r
**Objetivo:** estabelecer as infrações militares, suas definições e respectivas punições, conforme a categoria hierárquica do integrante da corporação.\r
\r
O presente código está dividido em três seções e contempla os artigos 3º ao 22º.\r
\r
\r
## SEÇÃO 01 — DOS CRIMES MILITARES\r
\r
\r
### ART. 3º — PREVARICAÇÃO\r
\r
\r
Considera-se crime militar de prevaricação quando o integrante deixa de cumprir sua função obrigatória. Por exemplo, quando um oficial presencia um crime acontecendo e não intervém.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 4º — IMPORTUNAÇÃO OU ALUSÃO SEXUAL\r
\r
\r
Considera-se crime militar quando o integrante, em serviço, utiliza suas funções para praticar ou induzir alguém à prática de conjunção carnal, faz alusão ao ato sexual direcionada a terceiros ou pratica assédio sexual verbal ou físico.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 5º — HOMICÍDIO DOLOSO\r
\r
\r
Considera-se homicídio doloso quando o integrante, em serviço, comete homicídio contra terceiros, civis ou militares, por vontade própria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 6º — HOMICÍDIO CULPOSO\r
\r
\r
Considera-se homicídio culposo quando o integrante, em serviço, causa a morte de terceiros, civis ou militares, sem intenção, em decorrência de acidente.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou prisão militar de 50 a 150 meses.\r
- **Praça:** Advertência e/ou prisão militar de 50 a 180 meses.\r
- **Graduado:** Advertência e/ou prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência e/ou prisão militar de 50 a 250 meses.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 7º — INSUBMISSÃO\r
\r
\r
Ocorre quando o integrante, durante atividade policial, em combate ou não, deixa de obedecer às ordens gerais. Exemplo: durante um QRR Máximo, não seguir as ordens transmitidas pelo comando da ação via rádio.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 8º — DORMIR EM SERVIÇO\r
\r
\r
Caracteriza-se pelo abandono da atenção e da responsabilidade funcional em razão de dormir durante o período de serviço.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte, variando conforme a consecutividade.\r
- **Praça:** Definido pela corte, variando conforme a consecutividade.\r
- **Graduado:** Definido pela corte, variando conforme a consecutividade.\r
- **Oficial:** Definido pela corte, variando conforme a consecutividade.\r
\r
### ART. 9º — HOMICÍDIO QUALIFICADO\r
\r
\r
Ocorre quando o integrante planeja e executa a morte de terceiros com plena consciência e desejo do resultado, por motivo fútil.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 10 — NEGLIGÊNCIA COM ARMAMENTO POLICIAL\r
\r
\r
Considera-se crime militar negligenciar o armamento de serviço policial ou utilizá-lo para brincadeiras, como brincar de rolar com o armamento.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 02 — DOS CRIMES CONTRA A PESSOA E A ADMINISTRAÇÃO MILITAR\r
\r
\r
### ART. 11 — CALÚNIA\r
\r
\r
Considera-se calúnia quando o integrante, de propósito e com má-fé, denuncia falsamente outro integrante por crime militar perante a Corregedoria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
### ART. 12 — DIFAMAÇÃO E INJÚRIA\r
\r
\r
Consiste em atribuir ou proferir, de forma ofensiva e injustificada, informações ou acusações capazes de prejudicar a reputação, a dignidade ou o decoro de outra pessoa, seja integrante da corporação ou de outro emprego.\r
\r
Exemplo: espalhar, com intenção de desacreditar alguém, boatos sobre sua capacidade profissional ou proferir ofensas pessoais relacionadas ao seu desempenho.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 13 — APROPRIAÇÃO INDÉBITA\r
\r
\r
Consiste em obter para si item pertencente à corporação ou à Justiça. Exemplo: apropriar-se de item de apreensão ou de prisão.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Advertência + prisão militar de 100 meses e/ou exoneração (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 200 meses e/ou exoneração (a depender do caso).\r
- **Oficial:** Advertência + prisão militar de 250 meses e/ou exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 14 — OMISSÃO DE SOCORRO\r
\r
\r
Caracteriza-se quando o integrante causa acidente de trânsito conduzindo veículo militar e, posteriormente, evade-se do local sem prestar socorro à vítima.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação (a depender do caso).\r
- **Praça:** Orientação (a depender do caso).\r
- **Graduado:** Orientação (a depender do caso).\r
- **Oficial:** Orientação (a depender do caso).\r
\r
### ART. 15 — DESACATO A SUPERIOR E/OU INFERIORIZAÇÃO DE PATENTES\r
\r
\r
Caracteriza-se por:\r
\r
1. Desacatar superior, ofendendo sua dignidade ou decoro, atacando ou negando sua autoridade.\r
2. Diminuir o valor, a importância ou a relevância de uma pessoa em razão de sua patente, seja ela superior ou inferior à do autor.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso e da patente).\r
- **Praça:** Advertência + prisão militar de 150 meses (a depender do caso e da patente).\r
- **Graduado:** Advertência + prisão militar de 200 meses (a depender do caso e da patente).\r
- **Oficial:** Advertência + prisão militar de 250 meses (a depender do caso e da patente).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 16 — INOBSERVÂNCIA DO MANUAL DE CONDUTA\r
\r
\r
Consiste em deixar de observar, de propósito ou por falta de informação, os regulamentos do Manual de Conduta durante o serviço militar.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
### ART. 17 — VIOLÊNCIA ARBITRÁRIA E/OU ABUSO DE PODER\r
\r
\r
Caracteriza-se por:\r
\r
1. Utilizar força física de maneira injustificada e abusiva durante o exercício da função.\r
2. Utilizar os poderes da função pública para obter vantagens pessoais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Advertência + 1 a 3 laudos e 50 meses de prisão militar (a depender do caso).\r
- **Graduado:** Advertência + 1 a 5 laudos e 100 meses de prisão militar (a depender do caso).\r
- **Oficial:** Advertência + 1 a 5 laudos e 250 meses de prisão militar.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 18 — VAZAMENTO DE INFORMAÇÃO CONFIDENCIAL\r
\r
\r
Consiste em divulgar qualquer tipo de informação privada ou confidencial a terceiros não autorizados.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 03 — DO FAVORECIMENTO AO INIMIGO\r
\r
\r
### ART. 19 — TRAIÇÃO\r
\r
\r
Caracteriza-se por tomar armas contra militares da cidade e/ou participar de atividades ilegais contra a corporação.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
### ART. 20 — DO FAVOR AO INIMIGO E PREJUÍZO DA EFICIÊNCIA DA TROPA\r
\r
\r
Consiste em favorecer o inimigo em combate, direta ou indiretamente, provocando prejuízo proposital à eficiência da tropa.\r
\r
Exemplo: praticar TK proposital, podendo também responder pelo crime de homicídio doloso.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência + 150 meses de prisão militar (a depender do caso).\r
- **Praça:** Prisão militar de 50 a 150 meses.\r
- **Graduado:** Prisão militar de 50 a 200 meses.\r
- **Oficial:** Prisão militar de 50 a 250 meses.\r
\r
### ART. 21 — MOTIM\r
\r
\r
Caracteriza-se por motinar-se em combate, recusando ordens de comando e separando-se proposital e conscientemente da tropa, prejudicando sua eficiência.\r
\r
Exemplo: questionar e propositalmente deixar de cumprir as ordens do comando durante uma ação de rua.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
### ART. 22 — LIBERAÇÃO DE PRISIONEIRO\r
\r
\r
Caracteriza-se pela liberação indevida de indivíduo que se encontra sob custódia, em desacordo com os procedimentos e autorizações institucionais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
\r
## DISPOSIÇÕES FINAIS\r
\r
\r
1. As punições devem respeitar a categoria hierárquica do integrante.\r
2. Quando a punição estiver indicada como “definida pela corte”, caberá à autoridade competente analisar o caso.\r
3. Quando houver indicação de exoneração como possibilidade, sua aplicação dependerá da análise e decisão competente, conforme o texto do artigo.\r
4. A Corregedoria e as autoridades competentes devem observar os registros e elementos apresentados na apuração.\r
5. O desconhecimento deste código não dispensa o integrante do dever de conhecer e respeitar as normas da corporação.\r
\r
**BPM — BATALHÃO DE POLÍCIA MILITAR**\r
\r
*Disciplina, hierarquia e compromisso com a corporação.*\r
`,Ke=`# Apostila de Formação Policial — B.P.M.\r
\r
\r
MATERIAL DE ESTUDO • FORMAÇÃO • CAPACITAÇÃO OPERACIONAL\r
BPM | FORMAÇÃO POLICIAL\r
“Disciplina, hierarquia e compromisso com a vida.”\r
\r
Objetivo: preparar os integrantes do BPM para atuar com profissionalismo, comunicação, disciplina e conhecimento dos procedimentos operacionais da cidade.\r
\r
Público: Recrutas, Soldados e demais integrantes do Batalhão.\r
\r
Organização: cinco módulos obrigatórios e um módulo complementar para instrutores e superiores.\r
\r
Nota sobre a fonte: este material foi organizado para o BPM com base no documento de conduta operacional de referência | 2026. As regras abaixo preservam o conteúdo desse regulamento. Onde o documento não apresenta uma informação específica, isso será indicado em vez de inventar uma regra.\r
\r
\r
# MÓDULO 1 — MANUAL DE CONDUTA\r
## 1.1 Missão do policial\r
O policial militar deve proteger a sociedade e servir com responsabilidade. Toda atuação deve respeitar a legalidade, a ética, a disciplina, a hierarquia e a dignidade humana.\r
\r
O integrante do BPM deve:\r
- Manter postura profissional durante o serviço.\r
- Tratar cidadãos, colegas e superiores com respeito.\r
- Cumprir as normas e determinações institucionais.\r
- Manter equilíbrio emocional em situações de pressão.\r
- Preservar a imagem e a credibilidade da corporação.\r
- Priorizar a segurança e a preservação da vida.\r
## 1.2 Hierarquia e disciplina\r
A hierarquia organiza a cadeia de comando. Cada integrante deve respeitar as atribuições e responsabilidades de sua patente.\r
\r
As ordens superiores devem ser cumpridas, exceto quando forem manifestamente ilegais ou contrárias às normas institucionais.\r
\r
Divergências e irregularidades devem ser encaminhadas pelos canais internos competentes, sem exposição desnecessária da corporação.\r
## 1.3 Condutas proibidas\r
É proibido:\r
- Utilizar armamentos e equipamentos institucionais para fins recreativos.\r
- Agredir pessoas rendidas ou imobilizadas.\r
- Continuar utilizando força depois que a ameaça cessar.\r
- Praticar corrupção ou favorecer pessoas por interesse particular.\r
- Desviar, comercializar ou utilizar indevidamente materiais apreendidos.\r
- Compartilhar informações sigilosas com pessoas não autorizadas.\r
- Utilizar a patente ou a função para obter vantagens pessoais.\r
- Utilizar viaturas oficiais fora das atividades autorizadas.\r
## 1.4 Uso da força\r
O uso da força deve respeitar os princípios de necessidade e proporcionalidade.\r
- Medidas não letais devem ser priorizadas sempre que possível.\r
- A força deve ser interrompida quando a ameaça terminar.\r
- A força letal é excepcional e restrita às situações previstas no regulamento, como legítima defesa ou risco iminente à vida.\r
- Todo disparo deve possuir justificativa clara e fundamentada.\r
## 1.5 Responsabilidade disciplinar\r
O descumprimento das regras pode resultar em apuração interna e medidas disciplinares, considerando a gravidade da conduta e o histórico do agente.\r
\r
As medidas previstas no regulamento incluem:\r
- Advertência formal.\r
- Suspensão temporária.\r
- Rebaixamento de função ou patente, quando aplicável.\r
- Desligamento da corporação.\r
\r
# MÓDULO 2 — CÓDIGO PENAL MILITAR E PROCEDIMENTOS DE PRISÃO\r
## 2.1 Conhecimento das infrações\r
O policial deve saber identificar a situação que motivou a intervenção e consultar o código penal oficial da cidade antes de registrar ou aplicar penalidades.\r
\r
É necessário conhecer:\r
- A conduta praticada.\r
- A justificativa da intervenção.\r
- Os elementos que sustentam a ocorrência.\r
- A autoridade responsável pelo procedimento.\r
- A penalidade correspondente no código oficial.\r
Atenção: o documento disponibilizado é um Código de Conduta Operacional. Ele não contém a relação completa de crimes, artigos e penas do Código Penal Militar da cidade. Por isso, não serão inventados artigos, multas ou tempos de prisão. O BPM deverá anexar o Código Penal Militar oficial para completar este módulo.\r
## 2.2 Procedimento de prisão\r
O procedimento deve ser realizado com profissionalismo, controle e respeito aos direitos do detido.\r
\r
Etapas previstas no regulamento:\r
1. Informar ao indivíduo que está sendo preso.\r
2. Explicar o motivo da detenção de maneira clara.\r
3. Identificar o policial responsável.\r
4. Realizar a condução com segurança e respeito.\r
5. Informar a Central sobre o início e o andamento do transporte.\r
6. Realizar os procedimentos de custódia.\r
7. Registrar os itens apreendidos no sistema oficial.\r
O trajeto da condução não deve ser alterado sem justificativa operacional plausível.\r
## 2.3 Direitos do detido\r
O regulamento estabelece a seguinte leitura obrigatória:\r
“Você tem o direito de permanecer em silêncio. Tudo o que disser poderá ser utilizado contra você. Você tem direito à assistência jurídica. Você está ciente dos seus direitos?”\r
\r
Caso o indivíduo não responda, o texto prevê repetir a leitura até três vezes. Se permanecer em silêncio, entende-se que está exercendo seu direito de permanecer calado.\r
\r
A omissão da comunicação dos direitos é considerada irregularidade procedimental e pode gerar consequências na análise da prisão.\r
## 2.4 Corregedoria\r
A Corregedoria é responsável pela fiscalização interna, apuração de irregularidades e aplicação das medidas administrativas cabíveis.\r
\r
Todo policial deve colaborar com as apurações e apresentar informações verdadeiras sobre as ocorrências.\r
\r
# MÓDULO 3 — CURSO DE ACOMPANHAMENTO\r
## 3.1 Objetivo\r
O acompanhamento tem como finalidade acompanhar uma situação de fuga de forma coordenada, com comunicação constante e prioridade à segurança da população.\r
\r
O policial não deve iniciar patrulhamento individual em viatura convencional para realizar acompanhamento.\r
## 3.2 Funções das unidades\r
Função | Responsabilidades\r
VTR primária | Conduz o acompanhamento e comunica a Central até atingir o limite permitido de QSVs. O P2 é responsável pela modulação.\r
VTR secundária | Acompanha e recebe as informações da primária; pode assumir em caso de imprevisto. Se houver atropelamento e a equipe estiver com apenas duas QSVs, presta socorro e informa a Central sobre a saída do acompanhamento.\r
VTR terciária | Apoia as viaturas primária e secundária. Pode auxiliar em acidentes, atropelamentos ou obstruções e apoiar o planejamento de bloqueios, conforme autorização e procedimento vigente.\r
\r
## 3.3 Distanciamento e comunicação\r
Durante o acompanhamento:\r
- Recomenda-se manter, no mínimo, dois veículos de distância entre as unidades e em relação ao suspeito.\r
- A comunicação deve ocorrer via rádio.\r
- O início, a saída de unidades, a retomada do contato visual e a finalização devem ser comunicados.\r
- As ultrapassagens somente são permitidas pelo lado esquerdo.\r
- Apenas um operador deve realizar a comunicação principal.\r
- Interrupções na frequência devem ocorrer somente em situações urgentes.\r
## 3.4 Limite de recursos\r
O regulamento estabelece os seguintes limites:\r
Classificação | Emprego de recursos\r
Baixa complexidade | Máximo de 3 viaturas, com máximo de 1 GARRA.\r
Confirmação de armamento | Máximo de 4 unidades, priorizando equipes especializadas.\r
Alto risco / cenário crítico | Sem limite de viaturas, com coordenação do agente de maior patente presente.\r
\r
Contagem das unidades:\r
- Uma viatura de quatro rodas equivale a uma unidade.\r
- Uma motocicleta equivale a meia unidade.\r
- Duas motocicletas equivalem a uma unidade.\r
- Aeronaves não entram na contagem terrestre e possuem limite próprio.\r
## 3.5 Atuação das unidades especializadas\r
Unidade | Função descrita no regulamento\r
GTM | Prioridade em acompanhamentos envolvendo motocicletas.\r
GARRA | Condução principal em acompanhamentos de veículos terrestres.\r
GAT | Apoio aéreo e suporte tático, especialmente em situações de risco elevado.\r
\r
## 3.6 Acompanhamento com motocicletas\r
O regulamento prevê:\r
- Em caso de queda do suspeito, poderá ocorrer contenção imediata.\r
- Se o suspeito retomar a fuga na motocicleta, está previsto o procedimento de Código 3 em um pneu.\r
- Caso a fuga continue por mais cinco minutos, o regulamento prevê a possibilidade de atingir o outro pneu.\r
A aplicação de força deve respeitar os critérios de necessidade, proporcionalidade e autorização previstos no regulamento.\r
## 3.7 Aeronaves e veículos aquáticos\r
O regulamento prevê prazo de três minutos para transição para meio terrestre em acompanhamentos específicos envolvendo aeronaves e veículos aquáticos.\r
\r
Os procedimentos de intervenção devem respeitar as condições e autorizações previstas no documento.\r
## 3.8 Interferência externa\r
São exemplos de interferência externa:\r
- Fornecimento de combustível durante a fuga.\r
- Troca de condutor para ajudar o suspeito.\r
- Reparos emergenciais no veículo em fuga.\r
- Entrada de terceiros no veículo em deslocamento.\r
- Disponibilização de outro transporte para continuidade da evasão.\r
Essas situações devem ser comunicadas e tratadas conforme as regras de ampliação de recursos previstas no regulamento.\r
## 3.9 Saída de unidade\r
Uma unidade pode comunicar sua saída por motivos justificados, como:\r
- Danos na viatura.\r
- Falha mecânica.\r
- Falta de combustível.\r
- Envolvimento em acidente.\r
A saída não autoriza substituição automática por outra unidade nem retorno à ocorrência sem justificativa excepcional.\r
\r
## 3.10 Início do acompanhamento e códigos de ocorrência\r
O material de referência descreve o início de um acompanhamento quando um veículo desobedece à ordem de parada ou inicia fuga da guarnição. A ocorrência deve ser comunicada à Central e acompanhada até a captura, observadas as regras vigentes e a segurança das pessoas.\r
\r
Código | Situação\r
Código 0 | Em patrulha ou retorno à patrulha.\r
Código 1 | Baixo risco; limite de 3 QSVs. Exemplo: infração de trânsito, como desrespeito a semáforo ou falta de sinalização.\r
Código 2 | Médio risco; limite de 3 QSVs. Exemplos: ocorrência com tráfico de drogas, roubo a caixa eletrônico, corrida ilegal ou denúncia de veículo furtado/roubado.\r
Código 3 | Grande risco; limite de 3 QSVs. Exemplos: evasão de ocorrência com disparos, uso de colete ou ocultação facial, ou porte aparente de arma branca/armamento externo.\r
Código 4 | Sob controle; área limpa. Ação ou acompanhamento finalizado, ou indivíduo sob custódia.\r
Código 5 | Fogo aberto; o material de referência indica ausência de limite de QSVs.\r
Código 6 | Equipe no local; área em investigação. Exemplos: contagem de QRR máximo, perda de contato visual ou outras situações de investigação.\r
\r
Confirme os critérios de início, encerramento e emprego de recursos com as regras vigentes do B.P.M.\r
\r
## 3.11 GSA\r
Conforme a referência visual, a GSA tem prioridade na modulação para auxiliar o posicionamento e manter o contato visual do acompanhamento.\r
- A aeronave Águia não conta como QSV no acompanhamento.\r
- A aeronave Águia não é permitida em QRU de caixa eletrônico.\r
\r
Confirme a denominação da unidade, as atribuições e as restrições com a administração antes de aplicar este procedimento.\r
\r
## 3.12 Procedimentos em acompanhamento\r
1. Informe a QRU com o QTH atual e o sentido do deslocamento.\r
2. A modulação do acompanhamento é feita pelo P2 da viatura. A referência recomenda que apenas uma pessoa por VTR module para evitar confusões.\r
3. Se todas as viaturas perderem o contato visual, interrompa as atualizações do acompanhamento até retomá-lo. Ao recuperar o contato, chame a Central e atualize as informações.\r
4. Não inicie outro acompanhamento até que o anterior seja informado como Código 4 ou todas as vagas de unidades estejam preenchidas, conforme o procedimento vigente.\r
\r
## 3.13 Terminologia institucional\r
Use sempre o termo **acompanhamento** em títulos, textos, aulas e comunicações referentes a essa situação. Essa é a denominação utilizada pelo B.P.M. em todo o portal.\r
\r
## 3.14 Controle de viatura\r
Em muitas situações, o controle da sua VTR será essencial para continuar um acompanhamento. Utilize as seguintes teclas para a estabilização:\r
\r
Tecla | Controle\r
Shift | Viatura para baixo\r
Ctrl | Viatura para cima\r
A | Viatura para esquerda\r
D | Viatura para direita\r
\r
## 3.15 Formas de assumir a primária\r
1. A unidade que solicitar a função de VTR primária deve aguardar a permissão da viatura primária atual. A função só pode ser assumida após essa autorização.\r
2. A VTR secundária ou terciária que assumir a função deve fazê-lo pela faixa da esquerda. A VTR primária atual deve ceder posição pela faixa da direita, evitando colisões entre as viaturas.\r
\r
## 3.16 Informações do QTI\r
QTI | Informe à Central que está a caminho, para que a equipe em acompanhamento saiba que há apoio adicional se deslocando.\r
\r
## 3.17 Situações de QTA\r
Situação | Orientação\r
Capotamento da VTR | Apenas uma viatura, preferencialmente a terciária.\r
Furar pneu da VTR | A referência enviada não especifica a orientação para esta situação.\r
Avariação da VTR | Após o conserto da viatura, é permitido retornar normalmente.\r
\r
## 3.18 Situações de Código 5\r
Situação | Descrição\r
01 | Atropelamento proposital de civis ou oficiais.\r
02 | Derrubar propositalmente uma motocicleta policial.\r
03 | A pessoa sai de um veículo danificado ou do próprio veículo para entrar em outro.\r
04 | A pessoa bate mais de duas vezes na viatura de forma proposital.\r
05 | O veículo passa mais de cinco vezes pelo local patrulhado, como praça, quadra, oficina, hospital, rotatória da DP principal ou comunidade.\r
06 | Durante a fuga, a pessoa bate o veículo de frente no chão.\r
\r
> **Registro e autorização:** a referência exige GO-PRO e liberação de 3º SGT para as situações acima. A situação 02 é exceção e dispensa autorização prévia.\r
\r
A liberação de Código 5 do 3º SGT vale somente para a primeira pessoa. Se um passageiro ou colega de serviço também atirar, é necessária liberação individual por infrator.\r
\r
## 3.19 Regras para disparo em pneus\r
Regra | Orientação\r
01 | A liberação de Código 5 para disparo em pneu é individual para cada oficial, inclusive colegas de serviço que acompanhem a ocorrência, com Código 5 em fogo aberto ou desarmado.\r
02 | Liberar Código 5 somente para a pessoa cuja arma de fogo tenha sido identificada individualmente.\r
03 | Em fuga por calçadas ou na contramão, a referência menciona até a sexta viatura, de forma pontual. O critério precisa ser esclarecido pela administração.\r
04 | Somente a VTR primária do acompanhamento pode disparar contra os pneus do veículo em fuga. Deve avisar pelo rádio e informar à DP principal sobre o veículo que desobedeceu.\r
05 | Se outro veículo acompanhar a mesma ocorrência, pode haver disparo no pneu do segundo veículo com autorização de 3º SGT(-). Se a autorização já tiver sido comunicada previamente, não é necessária uma nova permissão.\r
\r
# MÓDULO 4 — CURSO DE MODULAÇÃO\r
## 4.1 Objetivo\r
A modulação é a comunicação oficial entre policiais e Central. Deve ser objetiva, organizada, clara e sem conversas desnecessárias.\r
\r
É proibido utilizar a frequência operacional para assuntos pessoais, discussões ou manifestações desrespeitosas.\r
## 4.2 Códigos operacionais\r
Os códigos de 0 a 6 indicam a situação e o nível de risco de uma ocorrência. A classificação e os recursos empregados devem seguir o regulamento vigente.\r
\r
Código | Situação\r
Código 0 | Patrulhamento ou retorno à patrulha.\r
Código 1 | Baixo risco; limite de 3 QSVs. Exemplo: infração de trânsito, como desrespeito a semáforo ou falta de sinalização.\r
Código 2 | Médio risco; limite de 3 QSVs. Exemplos: ocorrência com tráfico de drogas, roubo a caixa eletrônico, corrida ilegal ou denúncia de veículo furtado/roubado.\r
Código 3 | Grande risco; limite de 3 QSVs. Exemplos: evasão de ocorrência com disparos, abordagem com colete ou ocultação facial, ou porte aparente de arma branca ou armamento externo.\r
Código 4 | Sob controle; área limpa. Ação ou acompanhamento finalizado, ou indivíduo sob custódia.\r
Código 5 | Fogo aberto; o material de referência indica ausência de limite de QSVs.\r
Código 6 | Equipe no local; área em investigação. Exemplos: contagem de QRR máximo, perda de contato visual durante acompanhamento ou outras situações de investigação.\r
\r
Não confunda códigos de ocorrência com códigos de acompanhamento ou de viatura. Confirme definições e limites com o regulamento vigente antes de aplicar.\r
\r
## 4.3 Códigos de viatura\r
Durante o patrulhamento, o material de referência descreve estes estados para giroflex e sirene:\r
\r
Código | Situação | Giroflex | Sirene\r
Código 1 | Sem ocorrência | Desligado | Desligada\r
Código 2 | Com ocorrência | Ligado | Desligada\r
Código 3 | Com ocorrência | Ligado | Ligada\r
\r
Confirme a aplicação desses códigos no procedimento vigente do B.P.M.\r
\r
## 4.4 Padrão de transmissão\r
O policial deve:\r
1. Identificar-se.\r
2. Informar a localização.\r
3. Informar o tipo de ocorrência.\r
4. Comunicar as características importantes.\r
5. Solicitar apoio quando necessário.\r
6. Atualizar a Central sobre mudanças relevantes.\r
O alfabeto fonético deve ser utilizado para transmitir letras e placas.\r
## 4.5 Exemplos de comunicação\r
Início de serviço:\r
\r
“QAP Central, [patente] [nome], iniciando expediente, à disposição.”\r
\r
Início de acompanhamento:\r
\r
“Central, unidade [identificação], iniciando acompanhamento de veículo [características], sentido [localização].”\r
\r
Solicitação de apoio:\r
\r
“Central, solicito apoio na localização [referência], ocorrência em andamento.”\r
\r
Finalização:\r
\r
“Central, ocorrência finalizada, área segura, unidade disponível.”\r
\r
Os exemplos são modelos de transmissão. A terminologia oficial da cidade deve prevalecer quando houver divergência.\r
\r
## 4.6 Estrutura de uma modulação eficiente\r
Organize a transmissão para que a Central identifique rapidamente a ocorrência, o local e a unidade envolvida.\r
\r
Ocorrência — Informe o código ou o tipo de ocorrência e, quando necessário, a QRU relacionada.\r
\r
Local — Informe o QTH atual e o sentido do deslocamento.\r
\r
Identificação — Informe a identificação da viatura ou o QRA do integrante, conforme o procedimento vigente.\r
\r
Características e ocupantes — Descreva o veículo ou a pessoa e informe a quantidade de ocupantes, identificando-os como X1, X2, X3 e assim por diante. Não use “sem característica” quando houver detalhes que possam ser comunicados.\r
\r
## 4.7 Modelos de transmissão por situação\r
Os exemplos abaixo são modelos didáticos. Substitua os campos entre colchetes pelos dados da ocorrência e valide os códigos, procedimentos e termos com a administração.\r
\r
**Acompanhamento:** “QAP Central, VTR [identificação] iniciando acompanhamento a [veículo], [quantidade] ocupante(s), X1 [características], código [código], QTH [localização], sentido [direção].”\r
\r
**Abordagem:** “QAP Central, VTR [identificação], solicito QRR para abordagem de [veículo], [quantidade] ocupante(s), código [código], no QTH [localização].”\r
\r
**QRR máximo:** “QAP Central, QRR máximo no QTH [localização], [descrição objetiva da situação], solicito [apoio necessário].”\r
\r
Evite transmitir nomes de pessoas que não sejam necessários à operação. Em ocorrências críticas, mantenha a frequência livre para informações essenciais e siga a orientação do comando responsável.\r
\r
## 4.8 Códigos Q\r
Use os códigos Q para tornar as transmissões mais breves e claras. Familiarize-se com as definições e confirme a terminologia adotada pela Central.\r
\r
Código | Descrição\r
QAP | Na escuta\r
QRR | Apoio terrestre\r
QRL | Ocupado\r
QRU | Ocorrência\r
QRV | Às suas ordens\r
QSJ | Dinheiro\r
QSL | Compreendido\r
QSM | Repetir mensagem\r
QTA | Cancelar\r
QTC | Mensagem\r
\r
Código | Descrição\r
PTR | Patrulhamento\r
VTR/QSV | Viatura\r
TKS | Obrigado\r
QTX | Saindo de serviço\r
QRX | Aguardar/cessar\r
QRA | Identificação\r
QTO | Sanitário\r
QTI | A caminho\r
QTH | Localização\r
QSO | Aviso\r
\r
## 4.9 Barreiras na comunicação\r
Podem ocorrer barreiras individuais e organizacionais na comunicação da equipe pelo rádio.\r
\r
**A) Individuais** — Questões interpessoais que incluem dificuldades relacionadas a emoções e atenção:\r
- Evite transparecer emoções no rádio, como raiva ou estresse.\r
- A maior patente presente na VTR é responsável pela orientação da modulação.\r
- Procure soluções, não culpados.\r
- Não cause desavenças no rádio.\r
\r
**B) Organizacionais** — Questões ligadas ao funcionamento do canal e da equipe:\r
- Resolva problemas de relacionamento no rádio.\r
- Aprenda a ouvir antes de falar.\r
- Procure soluções, não culpados.\r
- Não cause desavenças no rádio.\r
\r
## 4.10 Utilização do rádio\r
O rádio é utilizado para comunicações que exigem compreensão imediata, objetiva e pontual.\r
\r
1. Não estabeleça conversas pessoais na frequência policial. O canal central é para assuntos profissionais; para assuntos pessoais, use o telefone ou converse pessoalmente.\r
2. Seja objetivo na modulação. Evite termos inconclusivos como “aqui”, “ok”, “é...”, “ué”, “tá...” ou “mas...”.\r
3. Antes de transmitir, verifique se o canal está livre.\r
4. Não use palavras obscenas nem linguagem inadequada.\r
5. Não conteste ordens de superiores na frequência.\r
6. Não inicie uma modulação sem especificar a QRU.\r
\r
## 4.11 Utilização do PD\r
O PD deve ser utilizado para informações detalhadas ou menos urgentes, como dados de veículo furtado com boletim de ocorrência ou descrições detalhadas de indivíduos procurados. O canal ajuda a evitar excesso de mensagens na rádio e não deve ser usado para assuntos pessoais.\r
\r
1. Use o PD para mensagens que não estejam relacionadas à QRU em andamento.\r
2. Solicite pelo PD a presença de um oficial, patente ou batalhão, conforme necessário.\r
3. Solicite pelo PD serviços de perícia, revista ou atendimento médico militar quando necessário.\r
4. Evite linguagem inadequada, como palavrões, gírias ou conversas pessoais.\r
5. Antes de chamar pela rádio, verifique pelo PD três vezes, com intervalo de 30 segundos entre as consultas.\r
\r
## 4.12 Comunicação específica\r
1. A GSA tem prioridade de modulação quando a Águia estiver na QRU.\r
2. Em ações de rua, a GSA é responsável pelo acompanhamento do andamento e pela modulação da situação.\r
3. A GSA atualiza pelo PD as informações do QRR máximo.\r
4. Evite modulações que não ajudem no andamento do QRR ou da QRU.\r
5. Em Código 5, evite perguntas como “qual QRU?” ou “qual característica?” quando as informações já tiverem sido passadas pelo PD e o QTH puder ser identificado pelo GPS.\r
\r
## 4.13 Alfabeto fonético\r
Utilize o alfabeto fonético para transmitir letras e placas com clareza.\r
\r
Letra | Código | Pronúncia\r
A | Alfa | Al fa\r
B | Bravo | Bra vo\r
C | Charlie | Tchar li\r
D | Delta | Del ta\r
E | Echo | É cô\r
F | Foxtrot | Fox trot\r
G | Golf | Golf\r
H | Hotel | Ho tel\r
I | India | In di a\r
J | Juliett | Dju li et\r
K | Kilo | Qui lô\r
L | Lima | Li ma\r
M | Mike | Maic\r
N | November | No vem ber\r
O | Oscar | Oss car\r
P | Papa | Pa pa\r
Q | Quebec | Qué bec\r
R | Romeo | Ro me ô\r
S | Sierra | Si e rra\r
T | Tango | Tan go\r
U | Uniform | Iu ni form\r
V | Victor | Vic tor\r
W | Whiskey | Uî qui\r
X | X-ray | Ecs rei\r
Y | Yankee | Ian qui\r
Z | Zulu | Zu lu\r
\r
## 4.14 Numeração fonética\r
0 | Nulo/negativo\r
1 | Primo\r
2 | Segundo\r
3 | Terceiro\r
4 | Quarto\r
5 | Quinto\r
6 | Sexto\r
7 | Sétimo\r
8 | Oitavo\r
9 | Nono\r
\r
# MÓDULO 5 — CURSO DE ABORDAGEM\r
## 5.1 Objetivo\r
Ensinar o policial a realizar uma abordagem com profissionalismo, segurança, comunicação e respeito aos procedimentos institucionais.\r
## 5.2 Posicionamento e sinalização\r
O regulamento prevê:\r
- Utilizar sinais luminosos e sonoros para emitir a ordem de parada.\r
- A sirene pode reforçar a comunicação inicial.\r
- Posicionar a viatura de forma estratégica e segura, preferencialmente à esquerda do veículo abordado.\r
- Considerar visibilidade, fluxo viário e riscos da situação.\r
## 5.3 Funções dos integrantes\r
Identificação | Função\r
P1 | Condutor da viatura e controle inicial.\r
P2 | Comunicação direta e contato com o abordado.\r
P3 | Segurança do perímetro e apoio operacional.\r
\r
## 5.4 Comunicação com o cidadão\r
O policial deve:\r
1. Cumprimentar o cidadão de maneira respeitosa.\r
2. Identificar-se funcionalmente.\r
3. Informar o motivo da abordagem.\r
4. Solicitar os documentos de maneira clara.\r
5. Explicar os procedimentos necessários.\r
6. Adotar as medidas cabíveis sem excessos.\r
## 5.5 Busca pessoal\r
A busca pessoal deve possuir justificativa plausível de envolvimento em atividade ilícita.\r
\r
O regulamento cita como exemplos:\r
- Presença visível de armamento.\r
- Equipamentos táticos expostos de forma suspeita, como coldres.\r
Importante: o uso de máscara, isoladamente, não é motivo suficiente para realizar uma busca.\r
## 5.6 Uso da força na abordagem\r
- Priorizar a comunicação.\r
- Emitir ordens claras e audíveis.\r
- Repetir as ordens quando necessário.\r
- Utilizar força somente quando necessária.\r
- Interromper a força quando a ameaça cessar.\r
- Não agredir indivíduos rendidos ou imobilizados.\r
## 5.7 Classificação de risco\r
A abordagem deve considerar o nível de risco apresentado pela situação. O policial deve manter postura profissional, avaliar o cenário e solicitar apoio quando necessário.\r
\r
## 5.8 Funções dentro da viatura\r
Uma viatura convencional possui quatro lugares — P1, P2, P3 e P4 — com funções específicas.\r
\r
Posição | Função\r
P1 — primeiro lugar | Condutor e autoridade máxima da VTR; responsável por autorizar disparos em abordagens ou QRRs, conforme o regulamento vigente.\r
P2 — segundo lugar | Passageiro ao lado do motorista; responsável pela modulação para a Central, acompanhamentos, solicitações de QRR e apoio nas abordagens.\r
P3 — terceiro lugar | Passageiro atrás do motorista; navega pelo GPS, informa rotas, visualiza QRUs, auxilia abordagens e acompanha o perímetro.\r
P4 — quarto lugar | Passageiro atrás do P2; exerce as funções de P3 na ausência dele e auxilia no transporte de indivíduos sob custódia.\r
\r
## 5.9 Níveis de sirene\r
Nível | Uso descrito no material\r
Primeira sirene — rodovias | Sonoridade mais baixa, indicada para locais com menor poluição sonora e para que a presença policial seja percebida em uma área maior.\r
Segunda sirene — cidade | Sonoridade maior, indicada para circulação na cidade e para ser ouvida pelos cidadãos.\r
Terceira sirene — transporte | Utilizada em ações de transporte de pessoas ou itens e, em determinadas situações, durante acompanhamento.\r
\r
## 5.10 Uso do Taser\r
Orientação | Conteúdo\r
Ordens legais | O material prevê o uso após o indivíduo não cumprir três ordens legais da autoridade policial; também menciona fugas a pé para impedir roubos de veículos ou agressões físicas.\r
Posição do indivíduo | O disparo só pode ocorrer quando o indivíduo estiver fora do veículo.\r
Veículos fechados | Não disparar o Taser de dentro de veículo fechado. O material cita exceções específicas, como caçamba, motocicleta ou porta quebrada.\r
Cuidado | Não atirar contra o vidro de um veículo.\r
Observação | Na situação descrita como roubo a caixa eletrônico, o material indica fuga limpa e uso do Taser somente em fuga a pé.\r
\r
## 5.11 Direito de Miranda\r
No ato da prisão, o material de referência determina a leitura dos direitos da pessoa detida:\r
\r
“Você está preso. Você tem o direito de permanecer em silêncio; tudo o que você disser poderá e deverá ser usado contra você no tribunal. Você tem o direito de ter um advogado e efetuar uma ligação ao chegar no departamento de polícia. Você entende seus direitos?”\r
\r
## 5.12 Conduta em abordagem\r
1. Mantenha educação, disciplina e cautela.\r
2. Trate o cidadão ou suspeito com respeito, independentemente da suspeita de infração.\r
3. Só arraste ou conduza pelo braço quando a situação estiver fora de controle ou houver resistência; peça cooperação quando possível.\r
4. Solicite apoio quando houver grande quantidade de suspeitos ou indivíduos, sem abordar em inferioridade numérica quando houver mais oficiais disponíveis.\r
5. Não abandone a pessoa abordada para atender outra ocorrência, salvo solicitação urgente de QRR.\r
6. Realize revista somente quando houver denúncia ou suspeita, conforme os procedimentos vigentes.\r
7. Trate ocultação facial como fator de suspeita, sem dispensar os demais procedimentos aplicáveis.\r
8. Se encontrar item ilegal ou perceber risco, algeme e explique o motivo por segurança.\r
9. Em ocorrências, siga o procedimento institucional para identificação e comunicação de nomes.\r
10. Registre corretamente a infração e o motivo da medida adotada.\r
\r
## 5.13 Passo a passo da abordagem de rotina\r
1. Acione giroflex e sirene para sinalizar a ordem de parada.\r
2. Informe pelo rádio que está realizando a abordagem, incluindo localização, descrição do veículo e quantidade de ocupantes.\r
3. Após a parada, estacione com segurança atrás do veículo; mantenha o giroflex ligado e desligue a sirene.\r
4. Saia da viatura e aproxime-se do veículo abordado conforme o procedimento vigente.\r
5. Identifique-se, explique o motivo da parada e solicite os documentos necessários.\r
6. Confira a documentação; se estiver regular, informe o resultado e encerre a abordagem conforme o procedimento vigente.\r
\r
## 5.14 Conduta no patrulhamento\r
1. Educação, disciplina e cautela devem orientar o patrulhamento e o contato com a comunidade.\r
2. Conduza com prudência, respeite as leis de trânsito e evite manobras que coloquem a população em risco.\r
3. Atenda solicitações de cidadãos quando possível; não deixe alguém sem auxílio por causa de outra modulação, salvo urgência.\r
4. A condução prudente continua válida durante acompanhamentos; não faça ultrapassagens que coloquem a VTR ou a população em risco.\r
5. Não faça brincadeiras com armamento policial.\r
6. Não use armamento de serviço sem justificativa; não aponte para pessoas ou veículos sem motivo plausível.\r
\r
## 5.15 Revista em sexo oposto\r
1. Solicite apoio pelo PD três vezes.\r
2. Solicite apoio pela rádio três vezes.\r
3. Se necessário, chame um oficial da unidade médica militar.\r
4. A revista deve ser realizada por profissional autorizado, conforme procedimento vigente.\r
5. Depois de conseguir o apoio autorizado, a revista pode ser realizada conforme as regras institucionais.\r
\r
**Método da caixa:** peça à pessoa que coloque os pertences em uma caixa, conforme o comando e o procedimento institucional.\r
\r
**Detector de metais:** utilize o detector conforme orientação institucional para verificar armamentos, munições, ferramentas ou outros objetos metálicos.\r
\r
# MÓDULO COMPLEMENTAR — OCORRÊNCIAS CRÍTICAS\r
Conhecimento obrigatório\r
Este conteúdo deve ser conhecido por todos os integrantes, mas a coordenação e as decisões especializadas ficam sob responsabilidade das autoridades e equipes competentes.\r
## Procedimentos gerais de modulação\r
O material de referência apresenta as seguintes orientações. QRX, “Prioridade”, QSV e MEC devem ser interpretados conforme a terminologia oficial vigente.\r
\r
1. Em modulação de alto risco com QRR máximo, iniciar a transmissão seguindo o padrão indicado no material, com “QRX” ou “Prioridade”.\r
2. Encerrar imediatamente uma modulação quando a situação anteriormente comunicada for finalizada.\r
3. Antes de iniciar uma nova modulação, informar o Código 4 para a QRU anterior ou comunicar que o número máximo de QSV foi atingido. O material indica exceção para a situação do item 1.\r
4. Se a pessoa acompanhada não seguir o sentido informado inicialmente, atualizar a Central sobre a mudança de direção, usando a expressão “sentido MEC” conforme o exemplo original. Confirmar o significado de “MEC” antes de adotá-lo como padrão.\r
\r
![Mapa de referência para comunicar sentidos a partir do QTH atual](/mapa-sentidos.png)\r
\r
*Exemplo visual de sentidos a partir do QTH atual. A referência do mapa precisa ser confirmada pela administração antes de uso operacional.*\r
\r
## 6.1 Situações com reféns\r
Quando houver confirmação de reféns:\r
- A prioridade absoluta é preservar a vida da vítima.\r
- O perímetro deve ser isolado.\r
- Equipes especializadas devem ser acionadas.\r
- A negociação deve ser conduzida por profissional designado e capacitado.\r
- Intervenções táticas são excepcionais e dependem das condições previstas no regulamento.\r
O documento estabelece prioridade para a Polícia Civil na negociação. Na ausência dela, a responsabilidade pode passar a integrante de unidade tática especializada devidamente certificado. Na ausência desses profissionais, o agente de maior patente presente assume provisoriamente.\r
## 6.2 Controle de perímetro\r
Em ocorrências críticas:\r
- Deve ser definida uma zona de conflito.\r
- A circulação deve ficar restrita à área delimitada.\r
- Deve existir uma unidade responsável pela segurança externa.\r
- A população deve ser orientada a manter distância.\r
- O foco principal deve ser a preservação de vidas.\r
## 6.3 Zona segura\r
Após o controle da situação:\r
1. Os envolvidos devem ser reunidos em local definido dentro do perímetro.\r
2. Deve ser respeitado o período de estabilização operacional.\r
3. Não são permitidos resgates antecipados durante esse período.\r
4. O responsável declara a área segura após um minuto sem disparos.\r
5. O perímetro é desfeito e iniciam-se os procedimentos finais.\r
## 6.4 Operações em áreas sensíveis\r
O regulamento exige planejamento, fundamentação e autorização adequada para incursões.\r
\r
As exceções dependem de comando superior e devem considerar risco iminente ou necessidade urgente, com registro da situação, aviso de incursão e execução controlada.\r
## 6.5 Resgate de feridos\r
O resgate deve ser coordenado, com prioridade para a extração segura da vítima e evitando riscos desnecessários.\r
`,qe=`## Noções Básicas
Noções básicas são padrões de atitude e ações adotados em determinadas situações de jogo. A percepção do que fazer é desenvolvida com treinamento, prática e repetição dos movimentos.

A repetição ajuda a desenvolver memória muscular e a executar movimentos com mais naturalidade. O material destaca a importância de praticar com atenção e constância.

## Movimentação
A movimentação é importante em partidas de PvP, tanto em ações ofensivas quanto defensivas. O material recomenda que ela seja feita de forma inteligente, intuitiva e objetiva.

## Mira
A mira é apresentada como um fundamento importante do PvP. O material recomenda posicioná-la na direção da cabeça do adversário durante os confrontos simulados.

DPI é a configuração de velocidade do mouse: em geral, um valor maior exige movimentos menores para deslocar a mira, enquanto um valor menor exige movimentos maiores. A sensibilidade ajusta a velocidade dentro do jogo; o DPI afeta o movimento do mouse de forma geral.

Não existe uma configuração única ideal. DPI e sensibilidade são ajustes pessoais e devem ser escolhidos conforme o conforto de cada jogador.

## Bug de Pixel
O documento descreve “bug de pixel” como uma diferença de visibilidade em determinados ângulos do cenário de jogo, na qual um jogador consegue ver o outro sem ser visto. A referência original aborda essa situação como uma mecânica de PvP.

![Referência visual de posicionamento em ambiente de jogo](/cdda-referencia.png)

O material relaciona a saída dessa situação à movimentação e observa que pode ser difícil superar a vantagem de alguém que conhece bem o cenário. Respeite as regras vigentes do ambiente de jogo.

## Comunicação
A comunicação é apresentada como base para a coordenação de ações simuladas. As informações devem ser objetivas, rápidas e precisas, para que a equipe compreenda a posição dos participantes mesmo quando não os vê diretamente.

O documento sugere praticar a descrição de posições durante os treinos. Uma comunicação clara ajuda a equipe a compartilhar informações de forma eficiente.

## Configurações
O material destaca ajustes no computador e nos gráficos do jogo para melhorar o desempenho e a visualização do cenário.

**Parte prática:** o documento original indica que as configurações seriam demonstradas na prática, mas não inclui os passos ou o vídeo dessa demonstração.

## Treino PvP
O objetivo do treino é desenvolver a habilidade individual e aplicar os fundamentos estudados, como movimentação, mira, cobertura e comunicação.

O documento recomenda sessões diárias de 30 a 60 minutos em um ambiente de treino definido pela corporação. Utilize o comando indicado pela administração do servidor e siga as regras locais.

## Glossário
**Rushar:** avançar, entrar ou invadir uma área do cenário de jogo.

**Pixel:** referência à posição em que um participante consegue visualizar outro atrás de uma estrutura do cenário.

**Call:** informação ou comunicação breve compartilhada com a equipe.
`,Je={"Comando Geral da Polícia BPM":`Início`,"Manual de Conduta Geral":`Início`,"Direito de Miranda":`Início`,"Importância da Rádio":`Comunicação`,"Regulamentos do canal central de comunicação":`Comunicação`,"Códigos de Ocorrência":`Comunicação`,'Códigos "Q"':`Comunicação`,"Alfabeto e Numeração Fonética":`Comunicação`,"Numeração fonética":`Comunicação`,"Guia Básico de Patrulhamento":`Comunicação`,"Níveis de Acompanhamento":`Comunicação`,"Uso Progressivo da Força":`Uso da Força`,"Regulamentos Básicos":`Regulamentos`,"Regulamentos Gerais":`Regulamentos`,"Regulamentos de Fardamentos":`Regulamentos`,"Regulamentos de Ocorrências":`Regulamentos`,"Apreensão Veicular":`Regulamentos`,"Regulamentos de Ações":`Operações`,"Ações de Rua":`Operações`,"Ações Marcadas":`Operações`,"Regulamentos de Patentes":`Patentes & Equipamentos`,"Aposentadoria Compulsória":`Patentes & Equipamentos`,"Regulamentos de Armamentos":`Patentes & Equipamentos`,"Regulamentos de Viaturas":`Patentes & Equipamentos`,"Sistema de Pontuação — REVOGADO":`Benefícios`},Ye=We.split(/^## /m).slice(1).map(e=>{let[t,...n]=e.split(`
`),r=t.trim(),i=n.join(`
`).split(`
`).map(e=>e.trim()).filter(Boolean).map(e=>e.replace(/^>\s*/,``).replace(/^[-*]\s+/,`• `));return{id:r.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),title:r,category:Je[r]??`Conduta`,summary:i[0]??`Conteúdo do manual de conduta.`,content:i}}),Xe=Ge.search(/^## SEÇÃO /m),Ze=Ge.slice(0,Xe<0?void 0:Xe),Qe=[Ze.match(/\*\*Objetivo:\*\*\s*([^\n]+)/i)?.[1]?.trim()??``,Ze.match(/O presente código[^\n]*/i)?.[0]?.trim()??``].filter(Boolean).join(` `),$e=[...Ge.matchAll(/^## (SEÇÃO .+)$/gm)],et=$e.map((e,t)=>{let n=e.index+e[0].length,r=$e[t+1]?.index??`# Código Penal Militar — B.P.M.\r
\r
\r
**Objetivo:** estabelecer as infrações militares, suas definições e respectivas punições, conforme a categoria hierárquica do integrante da corporação.\r
\r
O presente código está dividido em três seções e contempla os artigos 3º ao 22º.\r
\r
\r
## SEÇÃO 01 — DOS CRIMES MILITARES\r
\r
\r
### ART. 3º — PREVARICAÇÃO\r
\r
\r
Considera-se crime militar de prevaricação quando o integrante deixa de cumprir sua função obrigatória. Por exemplo, quando um oficial presencia um crime acontecendo e não intervém.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 4º — IMPORTUNAÇÃO OU ALUSÃO SEXUAL\r
\r
\r
Considera-se crime militar quando o integrante, em serviço, utiliza suas funções para praticar ou induzir alguém à prática de conjunção carnal, faz alusão ao ato sexual direcionada a terceiros ou pratica assédio sexual verbal ou físico.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 5º — HOMICÍDIO DOLOSO\r
\r
\r
Considera-se homicídio doloso quando o integrante, em serviço, comete homicídio contra terceiros, civis ou militares, por vontade própria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 6º — HOMICÍDIO CULPOSO\r
\r
\r
Considera-se homicídio culposo quando o integrante, em serviço, causa a morte de terceiros, civis ou militares, sem intenção, em decorrência de acidente.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou prisão militar de 50 a 150 meses.\r
- **Praça:** Advertência e/ou prisão militar de 50 a 180 meses.\r
- **Graduado:** Advertência e/ou prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência e/ou prisão militar de 50 a 250 meses.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 7º — INSUBMISSÃO\r
\r
\r
Ocorre quando o integrante, durante atividade policial, em combate ou não, deixa de obedecer às ordens gerais. Exemplo: durante um QRR Máximo, não seguir as ordens transmitidas pelo comando da ação via rádio.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 8º — DORMIR EM SERVIÇO\r
\r
\r
Caracteriza-se pelo abandono da atenção e da responsabilidade funcional em razão de dormir durante o período de serviço.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte, variando conforme a consecutividade.\r
- **Praça:** Definido pela corte, variando conforme a consecutividade.\r
- **Graduado:** Definido pela corte, variando conforme a consecutividade.\r
- **Oficial:** Definido pela corte, variando conforme a consecutividade.\r
\r
### ART. 9º — HOMICÍDIO QUALIFICADO\r
\r
\r
Ocorre quando o integrante planeja e executa a morte de terceiros com plena consciência e desejo do resultado, por motivo fútil.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 10 — NEGLIGÊNCIA COM ARMAMENTO POLICIAL\r
\r
\r
Considera-se crime militar negligenciar o armamento de serviço policial ou utilizá-lo para brincadeiras, como brincar de rolar com o armamento.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 02 — DOS CRIMES CONTRA A PESSOA E A ADMINISTRAÇÃO MILITAR\r
\r
\r
### ART. 11 — CALÚNIA\r
\r
\r
Considera-se calúnia quando o integrante, de propósito e com má-fé, denuncia falsamente outro integrante por crime militar perante a Corregedoria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
### ART. 12 — DIFAMAÇÃO E INJÚRIA\r
\r
\r
Consiste em atribuir ou proferir, de forma ofensiva e injustificada, informações ou acusações capazes de prejudicar a reputação, a dignidade ou o decoro de outra pessoa, seja integrante da corporação ou de outro emprego.\r
\r
Exemplo: espalhar, com intenção de desacreditar alguém, boatos sobre sua capacidade profissional ou proferir ofensas pessoais relacionadas ao seu desempenho.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 13 — APROPRIAÇÃO INDÉBITA\r
\r
\r
Consiste em obter para si item pertencente à corporação ou à Justiça. Exemplo: apropriar-se de item de apreensão ou de prisão.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Advertência + prisão militar de 100 meses e/ou exoneração (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 200 meses e/ou exoneração (a depender do caso).\r
- **Oficial:** Advertência + prisão militar de 250 meses e/ou exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 14 — OMISSÃO DE SOCORRO\r
\r
\r
Caracteriza-se quando o integrante causa acidente de trânsito conduzindo veículo militar e, posteriormente, evade-se do local sem prestar socorro à vítima.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação (a depender do caso).\r
- **Praça:** Orientação (a depender do caso).\r
- **Graduado:** Orientação (a depender do caso).\r
- **Oficial:** Orientação (a depender do caso).\r
\r
### ART. 15 — DESACATO A SUPERIOR E/OU INFERIORIZAÇÃO DE PATENTES\r
\r
\r
Caracteriza-se por:\r
\r
1. Desacatar superior, ofendendo sua dignidade ou decoro, atacando ou negando sua autoridade.\r
2. Diminuir o valor, a importância ou a relevância de uma pessoa em razão de sua patente, seja ela superior ou inferior à do autor.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso e da patente).\r
- **Praça:** Advertência + prisão militar de 150 meses (a depender do caso e da patente).\r
- **Graduado:** Advertência + prisão militar de 200 meses (a depender do caso e da patente).\r
- **Oficial:** Advertência + prisão militar de 250 meses (a depender do caso e da patente).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 16 — INOBSERVÂNCIA DO MANUAL DE CONDUTA\r
\r
\r
Consiste em deixar de observar, de propósito ou por falta de informação, os regulamentos do Manual de Conduta durante o serviço militar.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
### ART. 17 — VIOLÊNCIA ARBITRÁRIA E/OU ABUSO DE PODER\r
\r
\r
Caracteriza-se por:\r
\r
1. Utilizar força física de maneira injustificada e abusiva durante o exercício da função.\r
2. Utilizar os poderes da função pública para obter vantagens pessoais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Advertência + 1 a 3 laudos e 50 meses de prisão militar (a depender do caso).\r
- **Graduado:** Advertência + 1 a 5 laudos e 100 meses de prisão militar (a depender do caso).\r
- **Oficial:** Advertência + 1 a 5 laudos e 250 meses de prisão militar.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 18 — VAZAMENTO DE INFORMAÇÃO CONFIDENCIAL\r
\r
\r
Consiste em divulgar qualquer tipo de informação privada ou confidencial a terceiros não autorizados.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 03 — DO FAVORECIMENTO AO INIMIGO\r
\r
\r
### ART. 19 — TRAIÇÃO\r
\r
\r
Caracteriza-se por tomar armas contra militares da cidade e/ou participar de atividades ilegais contra a corporação.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
### ART. 20 — DO FAVOR AO INIMIGO E PREJUÍZO DA EFICIÊNCIA DA TROPA\r
\r
\r
Consiste em favorecer o inimigo em combate, direta ou indiretamente, provocando prejuízo proposital à eficiência da tropa.\r
\r
Exemplo: praticar TK proposital, podendo também responder pelo crime de homicídio doloso.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência + 150 meses de prisão militar (a depender do caso).\r
- **Praça:** Prisão militar de 50 a 150 meses.\r
- **Graduado:** Prisão militar de 50 a 200 meses.\r
- **Oficial:** Prisão militar de 50 a 250 meses.\r
\r
### ART. 21 — MOTIM\r
\r
\r
Caracteriza-se por motinar-se em combate, recusando ordens de comando e separando-se proposital e conscientemente da tropa, prejudicando sua eficiência.\r
\r
Exemplo: questionar e propositalmente deixar de cumprir as ordens do comando durante uma ação de rua.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
### ART. 22 — LIBERAÇÃO DE PRISIONEIRO\r
\r
\r
Caracteriza-se pela liberação indevida de indivíduo que se encontra sob custódia, em desacordo com os procedimentos e autorizações institucionais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
\r
## DISPOSIÇÕES FINAIS\r
\r
\r
1. As punições devem respeitar a categoria hierárquica do integrante.\r
2. Quando a punição estiver indicada como “definida pela corte”, caberá à autoridade competente analisar o caso.\r
3. Quando houver indicação de exoneração como possibilidade, sua aplicação dependerá da análise e decisão competente, conforme o texto do artigo.\r
4. A Corregedoria e as autoridades competentes devem observar os registros e elementos apresentados na apuração.\r
5. O desconhecimento deste código não dispensa o integrante do dever de conhecer e respeitar as normas da corporação.\r
\r
**BPM — BATALHÃO DE POLÍCIA MILITAR**\r
\r
*Disciplina, hierarquia e compromisso com a corporação.*\r
`.search(/^## DISPOSIÇÕES FINAIS/m);return e[1]+Ge.slice(n,r<0?void 0:r)}).flatMap(e=>{let t=e.split(`
`)[0].trim();return[...e.matchAll(/^### ART\.\s*(.*?)\s*[—-]\s*(.+)$/gm)].map((n,r,i)=>{let a=n.index+n[0].length,o=i[r+1]?.index??e.indexOf(`## DISPOSIÇÕES FINAIS`),s=e.slice(a,o<0?void 0:o).trim().split(`
`).map(e=>e.trim()).filter(Boolean),c=s.filter(e=>/^[-*]\s*\*\*/.test(e)).map(e=>e.replace(/^[-*]\s*/,``).replaceAll(`**`,``)),l=s.filter(e=>/^\*\*Observação:\*\*/i.test(e)).map(e=>e.replace(/\*\*/g,``)),u=s.filter(e=>!/^\*\*Punições por categoria:\*\*/i.test(e)&&!/^[-*]\s*\*\*/.test(e)&&!/^\*\*Observação:\*\*/i.test(e));return{section:t,number:n[1].trim(),title:n[2].trim(),body:u,punishments:c,notes:l}})}),tt=(`# Código Penal Militar — B.P.M.\r
\r
\r
**Objetivo:** estabelecer as infrações militares, suas definições e respectivas punições, conforme a categoria hierárquica do integrante da corporação.\r
\r
O presente código está dividido em três seções e contempla os artigos 3º ao 22º.\r
\r
\r
## SEÇÃO 01 — DOS CRIMES MILITARES\r
\r
\r
### ART. 3º — PREVARICAÇÃO\r
\r
\r
Considera-se crime militar de prevaricação quando o integrante deixa de cumprir sua função obrigatória. Por exemplo, quando um oficial presencia um crime acontecendo e não intervém.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 4º — IMPORTUNAÇÃO OU ALUSÃO SEXUAL\r
\r
\r
Considera-se crime militar quando o integrante, em serviço, utiliza suas funções para praticar ou induzir alguém à prática de conjunção carnal, faz alusão ao ato sexual direcionada a terceiros ou pratica assédio sexual verbal ou físico.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 5º — HOMICÍDIO DOLOSO\r
\r
\r
Considera-se homicídio doloso quando o integrante, em serviço, comete homicídio contra terceiros, civis ou militares, por vontade própria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Exoneração (a depender do caso).\r
- **Graduado:** Exoneração (a depender do caso).\r
- **Oficial:** Exoneração (a depender do caso).\r
\r
### ART. 6º — HOMICÍDIO CULPOSO\r
\r
\r
Considera-se homicídio culposo quando o integrante, em serviço, causa a morte de terceiros, civis ou militares, sem intenção, em decorrência de acidente.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou prisão militar de 50 a 150 meses.\r
- **Praça:** Advertência e/ou prisão militar de 50 a 180 meses.\r
- **Graduado:** Advertência e/ou prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência e/ou prisão militar de 50 a 250 meses.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 7º — INSUBMISSÃO\r
\r
\r
Ocorre quando o integrante, durante atividade policial, em combate ou não, deixa de obedecer às ordens gerais. Exemplo: durante um QRR Máximo, não seguir as ordens transmitidas pelo comando da ação via rádio.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 8º — DORMIR EM SERVIÇO\r
\r
\r
Caracteriza-se pelo abandono da atenção e da responsabilidade funcional em razão de dormir durante o período de serviço.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte, variando conforme a consecutividade.\r
- **Praça:** Definido pela corte, variando conforme a consecutividade.\r
- **Graduado:** Definido pela corte, variando conforme a consecutividade.\r
- **Oficial:** Definido pela corte, variando conforme a consecutividade.\r
\r
### ART. 9º — HOMICÍDIO QUALIFICADO\r
\r
\r
Ocorre quando o integrante planeja e executa a morte de terceiros com plena consciência e desejo do resultado, por motivo fútil.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 10 — NEGLIGÊNCIA COM ARMAMENTO POLICIAL\r
\r
\r
Considera-se crime militar negligenciar o armamento de serviço policial ou utilizá-lo para brincadeiras, como brincar de rolar com o armamento.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 02 — DOS CRIMES CONTRA A PESSOA E A ADMINISTRAÇÃO MILITAR\r
\r
\r
### ART. 11 — CALÚNIA\r
\r
\r
Considera-se calúnia quando o integrante, de propósito e com má-fé, denuncia falsamente outro integrante por crime militar perante a Corregedoria.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
### ART. 12 — DIFAMAÇÃO E INJÚRIA\r
\r
\r
Consiste em atribuir ou proferir, de forma ofensiva e injustificada, informações ou acusações capazes de prejudicar a reputação, a dignidade ou o decoro de outra pessoa, seja integrante da corporação ou de outro emprego.\r
\r
Exemplo: espalhar, com intenção de desacreditar alguém, boatos sobre sua capacidade profissional ou proferir ofensas pessoais relacionadas ao seu desempenho.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação e/ou advertência (a depender do caso).\r
- **Praça:** Orientação e/ou advertência (a depender do caso).\r
- **Graduado:** Orientação e/ou advertência (a depender do caso).\r
- **Oficial:** Orientação e/ou advertência (a depender do caso).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 13 — APROPRIAÇÃO INDÉBITA\r
\r
\r
Consiste em obter para si item pertencente à corporação ou à Justiça. Exemplo: apropriar-se de item de apreensão ou de prisão.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Advertência + prisão militar de 100 meses e/ou exoneração (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 200 meses e/ou exoneração (a depender do caso).\r
- **Oficial:** Advertência + prisão militar de 250 meses e/ou exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 14 — OMISSÃO DE SOCORRO\r
\r
\r
Caracteriza-se quando o integrante causa acidente de trânsito conduzindo veículo militar e, posteriormente, evade-se do local sem prestar socorro à vítima.\r
\r
**Punições por categoria:**\r
- **Aluno:** Orientação (a depender do caso).\r
- **Praça:** Orientação (a depender do caso).\r
- **Graduado:** Orientação (a depender do caso).\r
- **Oficial:** Orientação (a depender do caso).\r
\r
### ART. 15 — DESACATO A SUPERIOR E/OU INFERIORIZAÇÃO DE PATENTES\r
\r
\r
Caracteriza-se por:\r
\r
1. Desacatar superior, ofendendo sua dignidade ou decoro, atacando ou negando sua autoridade.\r
2. Diminuir o valor, a importância ou a relevância de uma pessoa em razão de sua patente, seja ela superior ou inferior à do autor.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso e da patente).\r
- **Praça:** Advertência + prisão militar de 150 meses (a depender do caso e da patente).\r
- **Graduado:** Advertência + prisão militar de 200 meses (a depender do caso e da patente).\r
- **Oficial:** Advertência + prisão militar de 250 meses (a depender do caso e da patente).\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 16 — INOBSERVÂNCIA DO MANUAL DE CONDUTA\r
\r
\r
Consiste em deixar de observar, de propósito ou por falta de informação, os regulamentos do Manual de Conduta durante o serviço militar.\r
\r
**Punições por categoria:**\r
- **Aluno:** Definido pela corte.\r
- **Praça:** Definido pela corte.\r
- **Graduado:** Definido pela corte.\r
- **Oficial:** Definido pela corte.\r
\r
### ART. 17 — VIOLÊNCIA ARBITRÁRIA E/OU ABUSO DE PODER\r
\r
\r
Caracteriza-se por:\r
\r
1. Utilizar força física de maneira injustificada e abusiva durante o exercício da função.\r
2. Utilizar os poderes da função pública para obter vantagens pessoais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração (a depender do caso).\r
- **Praça:** Advertência + 1 a 3 laudos e 50 meses de prisão militar (a depender do caso).\r
- **Graduado:** Advertência + 1 a 5 laudos e 100 meses de prisão militar (a depender do caso).\r
- **Oficial:** Advertência + 1 a 5 laudos e 250 meses de prisão militar.\r
\r
**Observação:** passível de exoneração.\r
\r
### ART. 18 — VAZAMENTO DE INFORMAÇÃO CONFIDENCIAL\r
\r
\r
Consiste em divulgar qualquer tipo de informação privada ou confidencial a terceiros não autorizados.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
**Observação:** passível de exoneração.\r
\r
\r
## SEÇÃO 03 — DO FAVORECIMENTO AO INIMIGO\r
\r
\r
### ART. 19 — TRAIÇÃO\r
\r
\r
Caracteriza-se por tomar armas contra militares da cidade e/ou participar de atividades ilegais contra a corporação.\r
\r
**Punições por categoria:**\r
- **Aluno:** Exoneração.\r
- **Praça:** Exoneração.\r
- **Graduado:** Exoneração.\r
- **Oficial:** Exoneração.\r
\r
### ART. 20 — DO FAVOR AO INIMIGO E PREJUÍZO DA EFICIÊNCIA DA TROPA\r
\r
\r
Consiste em favorecer o inimigo em combate, direta ou indiretamente, provocando prejuízo proposital à eficiência da tropa.\r
\r
Exemplo: praticar TK proposital, podendo também responder pelo crime de homicídio doloso.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência + 150 meses de prisão militar (a depender do caso).\r
- **Praça:** Prisão militar de 50 a 150 meses.\r
- **Graduado:** Prisão militar de 50 a 200 meses.\r
- **Oficial:** Prisão militar de 50 a 250 meses.\r
\r
### ART. 21 — MOTIM\r
\r
\r
Caracteriza-se por motinar-se em combate, recusando ordens de comando e separando-se proposital e conscientemente da tropa, prejudicando sua eficiência.\r
\r
Exemplo: questionar e propositalmente deixar de cumprir as ordens do comando durante uma ação de rua.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
### ART. 22 — LIBERAÇÃO DE PRISIONEIRO\r
\r
\r
Caracteriza-se pela liberação indevida de indivíduo que se encontra sob custódia, em desacordo com os procedimentos e autorizações institucionais.\r
\r
**Punições por categoria:**\r
- **Aluno:** Advertência e/ou exoneração (a depender do caso).\r
- **Praça:** Advertência + prisão militar de 50 a 150 meses (a depender do caso).\r
- **Graduado:** Advertência + prisão militar de 50 a 200 meses.\r
- **Oficial:** Advertência + prisão militar de 50 a 250 meses.\r
\r
\r
## DISPOSIÇÕES FINAIS\r
\r
\r
1. As punições devem respeitar a categoria hierárquica do integrante.\r
2. Quando a punição estiver indicada como “definida pela corte”, caberá à autoridade competente analisar o caso.\r
3. Quando houver indicação de exoneração como possibilidade, sua aplicação dependerá da análise e decisão competente, conforme o texto do artigo.\r
4. A Corregedoria e as autoridades competentes devem observar os registros e elementos apresentados na apuração.\r
5. O desconhecimento deste código não dispensa o integrante do dever de conhecer e respeitar as normas da corporação.\r
\r
**BPM — BATALHÃO DE POLÍCIA MILITAR**\r
\r
*Disciplina, hierarquia e compromisso com a corporação.*\r
`.split(/^## DISPOSIÇÕES FINAIS\s*$/m)[1]??``).split(`
`).filter(e=>/^\d+\./.test(e.trim())).map(e=>e.trim().replace(/^\d+\.\s*/,``)),nt=Ke.split(/^# /m).slice(1).map(e=>{let[t,...n]=e.split(`
`),r=t.trim();return{title:r,sections:n.join(`
`).split(/^## /m).filter(e=>e.trim()).map(e=>{let t=e.split(`
`);return{title:n.join(`
`).includes(`## `)?t.shift().trim():r,content:t.map(e=>e.trim()).filter(Boolean)}})}}),rt=qe.split(/^## /m).slice(1).map(e=>{let[t,...n]=e.split(`
`);return{title:t.trim(),sections:[{title:t.trim(),content:n.map(e=>e.trim()).filter(Boolean)}]}}),it=[{id:`basico`,title:`Curso Básico Policial`,description:`Fundamentos institucionais, conduta e referências iniciais para consulta.`,objective:`Apresentar os fundamentos institucionais e a documentação introdutória do B.P.M.`,modules:[]},{id:`acompanhamento`,title:`Curso de Acompanhamento`,description:`Procedimentos, códigos e organização das unidades durante um acompanhamento.`,objective:`Reunir em um único lugar os tópicos de acompanhamento enviados para consulta.`,modules:[]},{id:`modulacao`,title:`Curso de Modulação`,description:`Comunicação por rádio, códigos e estrutura das transmissões operacionais.`,objective:`Reunir em um só curso os materiais de modulação e comunicação operacional.`,modules:[]},{id:`abordagem`,title:`Curso de Abordagem`,description:`Funções, conduta e referências para os procedimentos de abordagem.`,objective:`Apresentar os materiais de abordagem fornecidos para leitura e consulta.`,modules:[]},{id:`cdda`,title:`Curso de Desenvolvimento de Ação (CDDA)`,description:`Fundamentos de movimentação, mira, comunicação e treino em ambiente de jogo.`,objective:`Estudar o material como preparação para as questões da avaliação do curso. Este portal é apenas para leitura e consulta.`,modules:[]}],at=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=o(((e,t)=>{t.exports=at()}))(),ot=[{id:`home`,title:`Início`,icon:D,label:`INÍCIO`},{id:`manual`,title:`Manual de conduta`,icon:ge,label:`MANUAL`},{id:`penal`,title:`Código penal`,icon:T,label:`CÓDIGO PENAL`},{id:`cursos`,title:`Cursos policiais`,icon:Oe,label:`CURSOS`},{id:`procedimentos`,title:`Procedimentos operacionais`,icon:we,label:`PROCEDIMENTOS`}],st=(0,k.jsx)(`img`,{className:`crest-image crest-image-small`,src:`/bpm-crest.png`,alt:`Brasão B.P.M.`}),ct=()=>{let e=window.location.pathname.split(`/`)[1];return[`manual`,`penal`,`cursos`,`procedimentos`].includes(e)?e:`home`};function lt(){let[e,t]=(0,C.useState)(ct),[n,r]=(0,C.useState)(Ye[0].id),[i,a]=(0,C.useState)(``),[o,s]=(0,C.useState)(!1),[c,l]=(0,C.useState)([]),[u,d]=(0,C.useState)(it[0].id),f=e=>{r(e),window.scrollTo({top:0,behavior:`smooth`})},p=e=>{t(e),s(!1),window.history.pushState({},``,e===`home`?`/`:`/${e}`),window.scrollTo({top:0,behavior:`smooth`})};window.onpopstate=()=>t(ct());let m=Ye.find(e=>e.id===n)??Ye[0],h=(0,C.useMemo)(()=>Ye.filter(e=>(e.title+` `+e.category+` `+e.summary+` `+e.content.join(` `)).toLowerCase().includes(i.toLowerCase())),[i]),g=Ye.filter(e=>e.id!==m.id&&e.category===m.category).slice(0,3),_=e=>l(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),v=[...new Set(Ye.map(e=>e.category))];return(0,k.jsxs)(`div`,{className:`app-shell`,children:[(0,k.jsxs)(`header`,{className:`topbar`,children:[(0,k.jsxs)(`a`,{className:`brand`,href:`/`,onClick:e=>{e.preventDefault(),p(`home`)},children:[st,(0,k.jsxs)(`span`,{className:`brand-copy`,children:[(0,k.jsx)(`b`,{children:`BATALHÃO DE POLÍCIA MILITAR`}),(0,k.jsx)(`small`,{children:`PORTAL INSTITUCIONAL`})]})]}),(0,k.jsx)(`nav`,{className:`topnav`,children:ot.slice(1).map(t=>(0,k.jsx)(`button`,{className:e===t.id?`nav-active`:``,onClick:()=>p(t.id),children:t.label},t.id))}),(0,k.jsxs)(`div`,{className:`top-right`,children:[(0,k.jsxs)(`div`,{className:`status`,children:[(0,k.jsx)(`span`,{}),`PORTAL INFORMATIVO`]}),(0,k.jsx)(`button`,{className:`mobile-menu`,onClick:()=>s(!o),"aria-label":`Abrir menu`,children:o?(0,k.jsx)(He,{}):(0,k.jsx)(Ae,{})})]})]}),(0,k.jsxs)(`aside`,{className:`sidebar ${o?`sidebar-open`:``}`,children:[(0,k.jsxs)(`div`,{className:`side-top`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`ÁREA INSTITUCIONAL`}),(0,k.jsx)(`h3`,{children:`Centro de consulta`})]}),(0,k.jsxs)(`button`,{className:`side-link ${e===`home`?`side-active`:``}`,onClick:()=>p(`home`),children:[(0,k.jsx)(D,{size:17}),`Página inicial`]}),(0,k.jsx)(`div`,{className:`side-divider`}),(0,k.jsx)(`span`,{className:`side-label`,children:`DOCUMENTAÇÃO`}),(0,k.jsxs)(`button`,{className:`side-link ${e===`manual`?`side-active`:``}`,onClick:()=>p(`manual`),children:[(0,k.jsx)(ge,{size:17}),`Manual de conduta`]}),(0,k.jsxs)(`div`,{className:`side-categories`,children:[(0,k.jsx)(`span`,{className:`side-label`,children:`NESTA DOCUMENTAÇÃO`}),v.map(t=>{let i=h.filter(e=>e.category===t);return(0,k.jsxs)(`div`,{className:`category`,children:[(0,k.jsxs)(`button`,{className:`category-toggle`,onClick:()=>_(t),children:[c.includes(t)?(0,k.jsx)(ve,{size:14}):(0,k.jsx)(be,{size:14}),(0,k.jsx)(`span`,{children:t}),(0,k.jsx)(`small`,{children:i.length})]}),c.includes(t)&&i.map(t=>(0,k.jsx)(`button`,{className:`article-link ${n===t.id&&e===`manual`?`article-active`:``}`,onClick:()=>{r(t.id),p(`manual`)},children:t.title},t.id))]},t)})]}),(0,k.jsx)(`div`,{className:`side-divider`}),(0,k.jsxs)(`button`,{className:`side-link ${e===`penal`?`side-active`:``}`,onClick:()=>p(`penal`),children:[(0,k.jsx)(T,{size:17}),`Código penal`]}),(0,k.jsxs)(`button`,{className:`side-link ${e===`cursos`?`side-active`:``}`,onClick:()=>p(`cursos`),children:[(0,k.jsx)(Oe,{size:17}),`Cursos policiais`]}),(0,k.jsxs)(`button`,{className:`side-link ${e===`procedimentos`?`side-active`:``}`,onClick:()=>p(`procedimentos`),children:[(0,k.jsx)(we,{size:17}),`Procedimentos`]}),(0,k.jsxs)(`div`,{className:`side-bottom`,children:[(0,k.jsx)(`div`,{className:`crest-outline`,children:(0,k.jsx)(Ie,{size:18})}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`b`,{children:`Conhecimento em serviço`}),(0,k.jsx)(`span`,{children:`Biblioteca oficial B.P.M.`})]}),(0,k.jsx)(me,{size:15})]})]}),(0,k.jsxs)(`main`,{className:`main-content`,children:[(0,k.jsx)(`div`,{className:`page-transition`,children:e===`home`?(0,k.jsx)(ut,{navigate:p}):e===`penal`?(0,k.jsx)(yt,{query:i,setQuery:a}):e===`cursos`?(0,k.jsx)(bt,{activeCourse:u,setActiveCourse:d}):e===`procedimentos`?(0,k.jsx)(xt,{navigate:p,setActiveCourse:d}):(0,k.jsx)(vt,{article:m,setArticle:f,query:i,setQuery:a,filtered:h,related:g})},e===`manual`?e+m.id:e===`cursos`?e+u:e),(0,k.jsxs)(`footer`,{className:`footer`,children:[(0,k.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` BATALHÃO DE POLÍCIA MILITAR`]}),(0,k.jsxs)(`span`,{children:[`PORTAL INSTITUCIONAL `,(0,k.jsx)(`i`,{children:`•`}),` BIBLIOTECA DIGITAL`]})]})]})]})}function ut({navigate:e}){return(0,k.jsxs)(`div`,{className:`home-page`,children:[(0,k.jsxs)(`section`,{className:`hero`,children:[(0,k.jsx)(`div`,{className:`hero-grid`}),(0,k.jsxs)(`div`,{className:`hero-topline`,children:[(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`i`,{}),` INSTITUCIONAL `,(0,k.jsx)(`b`,{children:`/`}),` BATALHÃO DE POLÍCIA MILITAR`]}),(0,k.jsx)(`span`,{children:`EST. 2026`})]}),(0,k.jsxs)(`div`,{className:`hero-main`,children:[(0,k.jsxs)(`div`,{className:`hero-copy`,children:[(0,k.jsxs)(`div`,{className:`hero-kicker`,children:[(0,k.jsx)(`span`,{children:`BRASIL`}),(0,k.jsx)(`i`,{}),(0,k.jsx)(`span`,{children:`SERVIR & PROTEGER`})]}),(0,k.jsxs)(`h1`,{children:[`ORDEM.`,(0,k.jsx)(`br`,{}),(0,k.jsx)(`em`,{children:`COMPROMISSO.`}),(0,k.jsx)(`br`,{}),`PRESENÇA.`]}),(0,k.jsx)(`p`,{children:`Um espaço de referência para conhecimento, diretrizes e formação policial. Informações essenciais organizadas para consulta, em um só lugar.`}),(0,k.jsxs)(`div`,{className:`hero-actions`,children:[(0,k.jsxs)(`button`,{className:`primary-btn`,onClick:()=>e(`manual`),children:[`EXPLORAR DOCUMENTAÇÃO `,(0,k.jsx)(fe,{size:16})]}),(0,k.jsxs)(`button`,{className:`text-btn`,onClick:()=>e(`cursos`),children:[`VER CURSOS `,(0,k.jsx)(me,{size:15})]})]})]}),(0,k.jsxs)(`div`,{className:`hero-emblem-wrap`,children:[(0,k.jsx)(`div`,{className:`emblem-orbit orbit-one`}),(0,k.jsx)(`div`,{className:`emblem-orbit orbit-two`}),(0,k.jsx)(`div`,{className:`emblem-center`,children:(0,k.jsx)(`img`,{src:`/bpm-crest.png`,alt:`Brasão oficial B.P.M.`})}),(0,k.jsxs)(`div`,{className:`emblem-coord`,children:[`BATALHÃO`,(0,k.jsx)(`br`,{}),`POLÍCIA MILITAR`]})]})]}),(0,k.jsxs)(`div`,{className:`hero-foot`,children:[(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`span`,{className:`tiny-dot`}),` CONHECIMENTO, DISCIPLINA E SERVIÇO`]}),(0,k.jsxs)(`span`,{children:[`01 — 04 `,(0,k.jsx)(ce,{size:13})]})]})]}),(0,k.jsxs)(`section`,{className:`intro-strip`,children:[(0,k.jsxs)(`div`,{className:`intro-mark`,children:[(0,k.jsx)(Ee,{size:23}),(0,k.jsx)(`span`,{children:`01\xA0 / \xA0QUEM SOMOS`})]}),(0,k.jsxs)(`div`,{className:`intro-text`,children:[(0,k.jsxs)(`p`,{children:[`Formação começa com `,(0,k.jsx)(`b`,{children:`conhecimento.`})]}),(0,k.jsx)(`span`,{children:`O portal B.P.M. reúne materiais institucionais, cursos e documentação de referência em uma biblioteca digital acessível e organizada.`})]}),(0,k.jsxs)(`div`,{className:`intro-aside`,children:[(0,k.jsx)(`span`,{children:`PROPÓSITO`}),(0,k.jsxs)(`b`,{children:[`SERVIR COM`,(0,k.jsx)(`br`,{}),`CONHECIMENTO.`]})]})]}),(0,k.jsxs)(`section`,{className:`resources`,children:[(0,k.jsxs)(`div`,{className:`section-heading`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`02 / CENTRO DE RECURSOS`}),(0,k.jsx)(`h2`,{children:`Encontre sua referência.`})]}),(0,k.jsx)(`span`,{className:`section-count`,children:`ACESSO DIRETO \xA0—\xA0 04 RECURSOS`})]}),(0,k.jsx)(`div`,{className:`resource-grid`,children:[{p:`cursos`,icon:Oe,k:`FORMAÇÃO`,t:`Cursos policiais`,d:`Conteúdos estruturados em módulos para leitura e consulta.`},{p:`manual`,icon:ge,k:`DIRETRIZES`,t:`Manual de conduta`,d:`Consulte as orientações e referências institucionais.`},{p:`penal`,icon:T,k:`LEGISLAÇÃO`,t:`Código penal`,d:`Acesse a legislação municipal validada pela administração.`},{p:`procedimentos`,icon:we,k:`OPERAÇÕES`,t:`Procedimentos operacionais`,d:`Referências operacionais publicadas pela corporação.`}].map((t,n)=>(0,k.jsxs)(`button`,{className:`resource-card`,onClick:()=>e(t.p),children:[(0,k.jsxs)(`div`,{className:`resource-top`,children:[(0,k.jsxs)(`span`,{children:[`0`,n+1,` / `,t.k]}),(0,k.jsx)(me,{size:17})]}),(0,k.jsx)(`div`,{className:`resource-icon`,children:(0,k.jsx)(t.icon,{size:21})}),(0,k.jsx)(`h3`,{children:t.t}),(0,k.jsx)(`p`,{children:t.d}),(0,k.jsxs)(`div`,{className:`resource-link`,children:[`ACESSAR `,(0,k.jsx)(fe,{size:14})]})]},t.t))})]}),(0,k.jsxs)(`section`,{className:`values-band`,children:[(0,k.jsxs)(`div`,{className:`values-intro`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`03 / NOSSA ESSÊNCIA`}),(0,k.jsxs)(`h2`,{children:[`Princípios que`,(0,k.jsx)(`br`,{}),(0,k.jsx)(`em`,{children:`nos orientam.`})]}),(0,k.jsx)(`p`,{children:`Os valores institucionais guiam o conhecimento compartilhado e a atuação da corporação.`}),(0,k.jsxs)(`button`,{className:`text-btn`,onClick:()=>e(`manual`),children:[`CONHECER A INSTITUIÇÃO `,(0,k.jsx)(me,{size:15})]})]}),[{icon:Ie,n:`Integridade`,d:`Responsabilidade e transparência em cada ação.`},{icon:Me,n:`Compromisso`,d:`Presença e dedicação a serviço da comunidade.`},{icon:Re,n:`Respeito`,d:`Profissionalismo pautado pela dignidade.`}].map((e,t)=>(0,k.jsxs)(`div`,{className:`value`,children:[(0,k.jsxs)(`span`,{children:[`0`,t+1]}),(0,k.jsx)(e.icon,{size:23}),(0,k.jsx)(`h3`,{children:e.n}),(0,k.jsx)(`p`,{children:e.d})]},e.n))]}),(0,k.jsxs)(`section`,{className:`quote-panel`,children:[(0,k.jsx)(`span`,{className:`quote-mark`,children:`“`}),(0,k.jsxs)(`p`,{children:[`Informação clara. `,(0,k.jsx)(`b`,{children:`Atuação consciente.`}),(0,k.jsx)(`br`,{}),`Excelência em cada serviço.`]}),st]}),(0,k.jsxs)(`section`,{className:`home-bottom`,children:[(0,k.jsxs)(`div`,{className:`bottom-label`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`04 / PRÓXIMO PASSO`}),(0,k.jsxs)(`p`,{children:[`O conhecimento fortalece`,(0,k.jsx)(`br`,{}),`cada missão.`]})]}),(0,k.jsxs)(`button`,{className:`primary-btn`,onClick:()=>e(`cursos`),children:[`EXPLORAR CURSOS POLICIAIS `,(0,k.jsx)(fe,{size:16})]}),(0,k.jsx)(`span`,{className:`bottom-serial`,children:`BPM \xA0 / \xA0 INSTITUCIONAL`})]})]})}function dt({crumb:e,title:t,desc:n}){return(0,k.jsxs)(`div`,{className:`doc-heading`,children:[(0,k.jsxs)(`div`,{className:`breadcrumbs`,children:[(0,k.jsx)(`span`,{children:`PORTAL B.P.M.`}),(0,k.jsx)(be,{size:13}),(0,k.jsx)(`span`,{children:e})]}),(0,k.jsxs)(`span`,{className:`doc-kicker`,children:[(0,k.jsx)(`span`,{}),` DOCUMENTAÇÃO INSTITUCIONAL`]}),(0,k.jsx)(`h1`,{children:t}),(0,k.jsx)(`p`,{children:n})]})}function ft({value:e,onChange:t,placeholder:n}){return(0,k.jsxs)(`label`,{className:`searchbox`,children:[(0,k.jsx)(Pe,{size:17}),(0,k.jsx)(`input`,{value:e,onChange:e=>t(e.target.value),placeholder:n}),(0,k.jsxs)(`kbd`,{children:[(0,k.jsx)(Se,{size:11}),` K`]})]})}function pt(e){return e.split(/(\*\*.*?\*\*|~~.*?~~)/g).map((e,t)=>e.startsWith(`**`)&&e.endsWith(`**`)?(0,k.jsx)(`strong`,{children:e.slice(2,-2)},t):e.startsWith(`~~`)&&e.endsWith(`~~`)?(0,k.jsx)(`s`,{children:e.slice(2,-2)},t):e)}function mt({lines:e}){let t=e.filter(e=>!/^\|?\s*:?-{3,}/.test(e)),n=[];for(let e=0;e<t.length;){if(!t[e].includes(`|`)){n.push({type:`line`,lines:[t[e++]]});continue}let r=[];for(;e<t.length&&t[e].includes(`|`);)r.push(t[e++].split(`|`).map(e=>e.trim()));let i=r[0]??[];(/^(código|tecla|identificação|unidade|classificação|função)$/i.test(i[0]??``)||/^(descrição|controle|função|responsabilidades?|emprego de recursos)$/i.test(i[1]??``))&&r.shift(),n.push({type:r.length>0&&r.every(e=>e.length===2)?`cards`:`table`,lines:r.map(e=>e.join(`|`))})}return(0,k.jsx)(`div`,{className:`training-text`,children:n.map((e,t)=>{if(e.type===`cards`)return(0,k.jsx)(`div`,{className:`training-info-grid ${e.lines.length===3?`training-info-grid-three`:``} ${e.lines.length===4?`training-info-grid-four`:``}`,children:e.lines.map((e,t)=>{let[n,r]=e.split(`|`);return(0,k.jsxs)(`div`,{className:`training-info-card`,children:[(0,k.jsx)(`span`,{className:`info-card-key`,children:pt(n)}),(0,k.jsx)(`span`,{className:`info-card-value`,children:pt(r)})]},t)})},t);if(e.type===`table`)return(0,k.jsx)(`div`,{className:`training-table`,children:e.lines.map((e,t)=>(0,k.jsx)(`div`,{className:`training-table-row`,style:{gridTemplateColumns:`repeat(`+e.split(`|`).length+`, minmax(0,1fr))`},children:e.split(`|`).map((e,t)=>(0,k.jsx)(`span`,{children:pt(e.trim())},t))},t))},t);let n=e.lines[0],r=n.match(/^!\[(.*?)\]\((.*?)\)$/);if(r)return(0,k.jsx)(`img`,{className:`training-reference-image`,src:r[2],alt:r[1]},t);let i=n.match(/^(\d+)\.\s*(.+)$/);return i?(0,k.jsxs)(`div`,{className:`training-step-card`,children:[(0,k.jsx)(`span`,{children:i[1].padStart(2,`0`)}),(0,k.jsx)(`p`,{children:pt(i[2])})]},t):n.startsWith(`- `)?(0,k.jsxs)(`div`,{className:`training-bullet`,children:[(0,k.jsx)(`span`,{children:`•`}),(0,k.jsx)(`p`,{children:pt(n.slice(2))})]},t):(0,k.jsx)(`p`,{children:pt(n)},t)})})}function ht({module:e,index:t}){let[n,r]=(0,C.useState)(!1);return(0,k.jsxs)(`section`,{className:`training-module ${n?`training-module-open`:``}`,children:[(0,k.jsxs)(`button`,{className:`training-module-toggle`,onClick:()=>r(!n),"aria-expanded":n,children:[(0,k.jsxs)(`span`,{className:`training-module-number`,children:[`0`,t+1]}),(0,k.jsxs)(`span`,{className:`training-module-heading`,children:[(0,k.jsx)(`small`,{children:`MÓDULO`}),(0,k.jsx)(`b`,{children:e.title.replace(/^MÓDULO\s*(\d+|COMPLEMENTAR)\s*[—-]?\s*/i,``)}),(0,k.jsxs)(`small`,{children:[e.sections.length,` TÓPICOS`]})]}),(0,k.jsx)(ve,{size:18})]}),n&&(0,k.jsx)(`div`,{className:`training-module-content`,children:e.sections.map(e=>(0,k.jsxs)(`article`,{className:`training-section`,children:[(0,k.jsx)(`h4`,{children:e.title}),(0,k.jsx)(mt,{lines:e.content})]},e.title))})]})}function gt({article:e,showModuleNumber:t=!0}){let n=[{n:1,left:`NORMALIDADE`,right:`PRESENÇA POLICIAL`,title:`Presença Policial`,color:`#25865c`,width:`84%`},{n:2,left:`COOPERATIVO`,right:`VERBALIZAÇÃO`,title:`Verbalização`,color:`#258bc9`,width:`76%`},{n:3,left:`RESISTÊNCIA PASSIVA`,right:`CONTROLE DE CONTATO`,title:`Controle de Contato`,color:`#e4b21d`,width:`68%`},{n:4,left:`RESISTÊNCIA ATIVA`,right:`CONTROLE FÍSICO`,title:`Controle Físico`,color:`#ed8126`,width:`60%`},{n:5,left:`AGRESSÃO NÃO LETAL`,right:`TÉCNICAS DEFENSIVAS NÃO LETAIS`,title:`Técnicas Defensivas Não Letais`,color:`#d94150`,width:`52%`},{n:6,left:`AGRESSÃO LETAL`,right:`FORÇA LETAL`,title:`Força Letal`,color:`#a42c43`,width:`44%`}],r=t=>{let n=e?.content.findIndex(e=>e.startsWith(`Nível ${t} ·`))??-1;return n>=0?e?.content[n+1]??``:``},i=e?.content.find(e=>e.startsWith(`Triângulo da Força:`))??``;return(0,k.jsxs)(`section`,{className:`force-progression-module`,children:[(0,k.jsxs)(`header`,{className:`force-module-heading`,children:[t&&(0,k.jsx)(`span`,{className:`training-module-number`,children:`06`}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`small`,{children:t?`MÓDULO`:`USO DA FORÇA`}),(0,k.jsx)(`h3`,{children:`Uso Progressivo da Força`})]})]}),(0,k.jsxs)(`div`,{className:`force-diagram`,"aria-label":`Escala visual dos níveis de uso progressivo da força`,children:[(0,k.jsx)(`div`,{className:`force-arrow`,"aria-hidden":`true`}),(0,k.jsxs)(`div`,{className:`force-levels`,children:[[...n].reverse().map(e=>(0,k.jsxs)(`div`,{className:`force-level-row`,style:{"--level-width":e.width,"--level-color":e.color},children:[(0,k.jsx)(`span`,{children:e.left}),(0,k.jsx)(`span`,{children:e.right})]},e.n)),(0,k.jsxs)(`div`,{className:`force-level-row force-foundation`,children:[(0,k.jsx)(`span`,{children:`SUSPEITO`}),(0,k.jsx)(`span`,{children:`AGENTE`})]})]})]}),(0,k.jsxs)(`div`,{className:`force-risk-model`,children:[(0,k.jsxs)(`svg`,{viewBox:`0 0 180 150`,role:`img`,"aria-label":`Triângulo da força letal: habilidade, oportunidade e risco`,children:[(0,k.jsx)(`path`,{d:`M90 10 L15 138 H165 Z`,fill:`none`,stroke:`#ef3348`,strokeWidth:`3`}),(0,k.jsx)(`circle`,{cx:`90`,cy:`91`,r:`20`,fill:`none`,stroke:`#ef3348`,strokeWidth:`2`}),(0,k.jsx)(`circle`,{cx:`90`,cy:`91`,r:`8`,fill:`none`,stroke:`#ef3348`,strokeWidth:`2`}),(0,k.jsx)(`path`,{d:`M90 60v62M59 91h62`,stroke:`#ef3348`,strokeWidth:`1.5`}),(0,k.jsx)(`text`,{x:`90`,y:`37`,textAnchor:`middle`,children:`HABILIDADE`}),(0,k.jsx)(`text`,{x:`48`,y:`129`,textAnchor:`middle`,children:`OPORTUNIDADE`}),(0,k.jsx)(`text`,{x:`132`,y:`129`,textAnchor:`middle`,children:`RISCO`})]}),(0,k.jsx)(`b`,{children:`RISCO`})]}),(0,k.jsx)(`div`,{className:`force-level-descriptions`,children:n.map(e=>(0,k.jsxs)(`article`,{className:`force-description`,style:{"--level-color":e.color},children:[(0,k.jsxs)(`h4`,{children:[`Nível `,e.n,` · `,e.title]}),(0,k.jsx)(`p`,{children:r(e.n)})]},e.n))}),(0,k.jsxs)(`aside`,{className:`force-triangle-note`,children:[(0,k.jsx)(`b`,{children:`Triângulo da Força:`}),` `,i.replace(/^Triângulo da Força:\s*/,``)]})]})}function _t({number:e,title:t,sections:n}){let[r,i]=(0,C.useState)(!1);return(0,k.jsxs)(`article`,{className:`training-topic-card ${r?`topic-open`:``}`,children:[(0,k.jsxs)(`button`,{onClick:()=>i(!r),"aria-expanded":r,children:[(0,k.jsx)(`span`,{className:`topic-number`,children:e}),(0,k.jsxs)(`span`,{className:`topic-title`,children:[(0,k.jsx)(`b`,{children:t}),(0,k.jsx)(`small`,{children:n.length?`${n.length} tópico(s) de consulta`:`Referência resumida`})]}),(0,k.jsx)(ve,{size:16})]}),r&&(0,k.jsx)(`div`,{className:`topic-content`,children:n.length?n.map(e=>(0,k.jsxs)(`section`,{className:`training-section`,children:[(0,k.jsx)(`h4`,{children:e.title}),(0,k.jsx)(mt,{lines:e.content})]},e.title)):(0,k.jsx)(`p`,{className:`topic-pending`,children:`A administração ainda não publicou o texto deste tópico.`})})]})}function vt({article:e,setArticle:t,query:n,setQuery:r,filtered:i,related:a}){let o=Ye.findIndex(t=>t.id===e.id),s=Ye[o-1],c=Ye[o+1];return(0,k.jsxs)(`div`,{className:`doc-page`,children:[(0,k.jsx)(dt,{crumb:`MANUAL DE CONDUTA`,title:e.title,desc:e.summary}),(0,k.jsxs)(`div`,{className:`doc-toolbar`,children:[(0,k.jsx)(ft,{value:n,onChange:r,placeholder:`Pesquisar na documentação...`}),(0,k.jsxs)(`span`,{className:`read-time`,children:[(0,k.jsx)(ge,{size:15}),` LEITURA INSTITUCIONAL`]})]}),(0,k.jsxs)(`div`,{className:`manual-layout`,children:[(0,k.jsxs)(`article`,{className:`article-body`,children:[(0,k.jsx)(`div`,{className:`article-meta`,children:(0,k.jsxs)(`span`,{className:`meta-tag`,children:[(0,k.jsx)(Be,{size:13}),e.category]})}),e.title===`Uso Progressivo da Força`?(0,k.jsx)(gt,{article:e,showModuleNumber:!1}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h2`,{children:e.title}),(0,k.jsx)(`div`,{className:`manual-content`,children:e.content.map((e,t)=>(0,k.jsx)(`p`,{children:pt(e)},t))}),e.bullets&&(0,k.jsx)(`ul`,{children:e.bullets.map(e=>(0,k.jsx)(`li`,{children:e},e))})]}),a.length>0&&(0,k.jsxs)(`div`,{className:`related`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`NESTA CATEGORIA`}),a.map(e=>(0,k.jsxs)(`button`,{onClick:()=>t(e.id),children:[e.title,(0,k.jsx)(fe,{size:14})]},e.id))]}),(0,k.jsxs)(`div`,{className:`article-pager`,children:[(0,k.jsxs)(`button`,{disabled:!s,onClick:()=>s&&t(s.id),children:[(0,k.jsx)(ue,{size:14}),(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`small`,{children:`ANTERIOR`}),s?.title??`Início da documentação`]})]}),(0,k.jsxs)(`button`,{disabled:!c,onClick:()=>c&&t(c.id),children:[(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`small`,{children:`PRÓXIMO`}),c?.title??`Último artigo`]}),(0,k.jsx)(fe,{size:14})]})]})]}),(0,k.jsxs)(`aside`,{className:`toc`,children:[(0,k.jsx)(`span`,{children:`NESTA PÁGINA`}),(0,k.jsx)(`button`,{className:`toc-active`,children:e.title}),(0,k.jsx)(`div`,{className:`toc-rule`}),(0,k.jsx)(`span`,{children:`MAIS NO MANUAL`}),Ye.filter(t=>t.id!==e.id).slice(0,4).map(e=>(0,k.jsx)(`button`,{onClick:()=>t(e.id),children:e.title},e.id))]})]}),(0,k.jsx)(`div`,{className:`search-results`,children:n&&(0,k.jsxs)(`span`,{children:[i.length,` resultado(s) encontrados`]})})]})}function yt({query:e,setQuery:t}){let[n,r]=(0,C.useState)([]),i=e.toLowerCase(),a=et.filter(e=>(e.number+` `+e.title+` `+e.section+` `+e.body.join(` `)+` `+e.punishments.join(` `)+` `+e.notes.join(` `)).toLowerCase().includes(i)),o=[...new Set(a.map(e=>e.section))],s=e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,k.jsxs)(`div`,{className:`doc-page`,children:[(0,k.jsx)(dt,{crumb:`CÓDIGO PENAL`,title:`Código Penal Militar`,desc:`Artigos, definições e penalidades organizados para consulta institucional.`}),(0,k.jsxs)(`div`,{className:`penal-intro`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`OBJETIVO`}),(0,k.jsx)(`p`,{children:Qe}),(0,k.jsxs)(`span`,{className:`article-count`,children:[et.length,` ARTIGOS / 03 SEÇÕES`]})]}),(0,k.jsxs)(`div`,{className:`doc-toolbar`,children:[(0,k.jsx)(ft,{value:e,onChange:t,placeholder:`Pesquisar artigos, infrações ou penalidades...`}),(0,k.jsxs)(`span`,{className:`read-time`,children:[(0,k.jsx)(T,{size:15}),` REFERÊNCIA INSTITUCIONAL`]})]}),(0,k.jsxs)(`div`,{className:`penal-category-list`,children:[o.map((t,r)=>{let i=a.filter(e=>e.section===t);return(0,k.jsxs)(`section`,{className:`penal-category`,children:[(0,k.jsxs)(`button`,{className:`penal-category-head`,onClick:()=>s(t),children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`span`,{className:`category-num`,children:[`0`,r+1]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h3`,{children:t}),(0,k.jsxs)(`span`,{children:[i.length,` artigos`]})]})]}),n.includes(t)||e?(0,k.jsx)(ve,{size:18}):(0,k.jsx)(be,{size:18})]}),(n.includes(t)||!!e)&&(0,k.jsx)(`div`,{className:`penal-articles`,children:i.map(e=>(0,k.jsxs)(`article`,{className:`penal-article`,children:[(0,k.jsxs)(`div`,{className:`penal-article-title`,children:[(0,k.jsxs)(`span`,{children:[`ART. `,e.number]}),(0,k.jsx)(`h4`,{children:e.title})]}),e.body.map((e,t)=>(0,k.jsx)(`p`,{children:pt(e)},t)),e.punishments.length>0&&(0,k.jsxs)(`div`,{className:`punishments`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`PUNIÇÕES POR CATEGORIA`}),(0,k.jsx)(`div`,{className:`punishment-grid`,children:e.punishments.map(e=>(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`b`,{children:e.split(`:`)[0]}),(0,k.jsx)(`span`,{children:e.split(`:`).slice(1).join(`:`).trim()})]},e))})]}),e.notes.map((e,t)=>(0,k.jsx)(`p`,{className:`penal-observation`,children:e},t))]},e.number))})]},t)}),a.length===0&&(0,k.jsxs)(`div`,{className:`empty-article`,children:[(0,k.jsx)(Pe,{size:20}),(0,k.jsx)(`b`,{children:`Nenhum artigo encontrado`}),(0,k.jsx)(`p`,{children:`Tente buscar por outro termo.`})]})]}),tt.length>0&&(0,k.jsxs)(`section`,{className:`final-provisions`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`DISPOSIÇÕES FINAIS`}),tt.map((e,t)=>(0,k.jsxs)(`p`,{children:[(0,k.jsxs)(`b`,{children:[`0`,t+1]}),e]},t))]})]})}function bt({activeCourse:e,setActiveCourse:t}){let n=it.find(t=>t.id===e)??it[0],r=e=>nt.find(t=>t.title.toLocaleLowerCase(`pt-BR`).includes(e.toLocaleLowerCase(`pt-BR`))),i=r(`CURSO DE ACOMPANHAMENTO`),a=r(`CURSO DE MODULAÇÃO`),o=r(`CURSO DE ABORDAGEM`),s=r(`MÓDULO COMPLEMENTAR`),c=(e,t)=>e?.sections.find(e=>e.title.startsWith(t)),l=e=>e.flatMap(([e,t])=>{let n=c(e,t);return n?[n]:[]}),u=n.id===`basico`?nt.slice(0,2):[],d=[{number:`01`,title:`Códigos de Viatura`,sections:l([[a,`4.3 Códigos de viatura`]])},{number:`02`,title:`Códigos de Ocorrência`,sections:l([[i,`3.10 Início`]])},{number:`03`,title:`GSA`,sections:l([[i,`3.11 GSA`]])},{number:`04`,title:`Procedimentos em Acompanhamento`,sections:l([[i,`3.12 Procedimentos`]])},{number:`05`,title:`Controle de Viatura`,sections:l([[i,`3.14 Controle`]])},{number:`06`,title:`Funções de Viatura`,sections:l([[i,`3.2 Funções`]])},{number:`07`,title:`Formas de Assumir a Primária`,sections:l([[i,`3.15 Formas`]])},{number:`08`,title:`Informações do QTI`,sections:l([[i,`3.16 Informações`]])},{number:`09`,title:`Situações de QTA`,sections:l([[i,`3.17 Situações`]])},{number:`10`,title:`Cerco em V`,sections:[]},{number:`11`,title:`Situações de Código 5`,sections:l([[i,`3.18 Situações`],[i,`3.19 Regras`]])}],f=[{number:`01`,title:`Processos para uma Modulação Eficiente`,sections:l([[a,`4.1 Objetivo`],[a,`4.6 Estrutura`],[a,`4.7 Modelos`]])},{number:`02`,title:`Códigos de Ocorrência`,sections:l([[a,`4.2 Códigos operacionais`]])},{number:`03`,title:`Padrão e Modelos de Transmissão`,sections:l([[a,`4.4 Padrão`],[a,`4.5 Exemplos`]])},{number:`04`,title:`Utilização do Rádio`,sections:l([[a,`4.10 Utilização`]])},{number:`05`,title:`Códigos Q`,sections:l([[a,`4.8 Códigos Q`]])},{number:`06`,title:`Utilização do PD`,sections:l([[a,`4.11 Utilização`]])},{number:`07`,title:`Procedimentos Gerais`,sections:l([[s,`Procedimentos gerais de modulação`]])},{number:`08`,title:`Comunicação Específica`,sections:l([[a,`4.12 Comunicação`]])},{number:`09`,title:`Barreiras na Comunicação`,sections:l([[a,`4.9 Barreiras`]])},{number:`10`,title:`Alfabeto Fonético`,sections:l([[a,`4.13 Alfabeto`]])},{number:`11`,title:`Numeração Fonética`,sections:l([[a,`4.14 Numeração`]])}],p=Ye.find(e=>e.title===`Uso Progressivo da Força`),m=[{number:`01`,title:`Funções Dentro da Viatura`,sections:l([[o,`5.8 Funções`]])},{number:`02`,title:`Níveis de Sirene`,sections:l([[o,`5.9 Níveis`]])},{number:`03`,title:`Uso do Taser`,sections:l([[o,`5.10 Uso`]])},{number:`04`,title:`Códigos de Ocorrência`,sections:l([[a,`4.2 Códigos operacionais`]])},{number:`05`,title:`Direito de Miranda`,sections:l([[o,`5.11 Direito`]])},{number:`06`,title:`Uso Progressivo da Força`,sections:p?[{title:p.title,content:p.content}]:[]},{number:`07`,title:`Conduta em Abordagem`,sections:l([[o,`5.12 Conduta`]])},{number:`08`,title:`Passo a Passo da Abordagem`,sections:l([[o,`5.13 Passo`]])},{number:`09`,title:`Conduta no Patrulhamento`,sections:l([[o,`5.14 Conduta`]])},{number:`10`,title:`Revista em Sexo Oposto`,sections:l([[o,`5.15 Revista`]])}],h=[`3.1 Objetivo`,`3.3 Distanciamento`,`3.4 Limite`,`3.5 Atuação`,`3.6 Acompanhamento`,`3.7 Aeronaves`,`3.8 Interferência`,`3.9 Saída`,`3.13 Terminologia`].map(e=>c(i,e)).filter(e=>!!e);return(0,k.jsxs)(`div`,{className:`doc-page`,children:[(0,k.jsx)(dt,{crumb:`CURSOS POLICIAIS`,title:`Centro de formação`,desc:`Acesse cada área de estudo separadamente. Escolha um curso para consultar os módulos.`}),(0,k.jsxs)(`div`,{className:`doc-toolbar`,children:[(0,k.jsxs)(`span`,{className:`course-total`,children:[(0,k.jsx)(Oe,{size:16}),it.length,` CURSOS DISPONÍVEIS`]}),(0,k.jsxs)(`span`,{className:`read-time`,children:[(0,k.jsx)(ge,{size:15}),` CONSULTA EDUCACIONAL`]})]}),(0,k.jsx)(`aside`,{className:`course-menu`,"aria-label":`Catálogo de cursos`,children:it.map((n,r)=>(0,k.jsxs)(`button`,{className:n.id===e?`course-selected`:``,onClick:()=>t(n.id),children:[(0,k.jsx)(`span`,{children:String(r+1).padStart(2,`0`)}),(0,k.jsx)(`b`,{children:n.title}),(0,k.jsx)(be,{size:15})]},n.id))}),(0,k.jsxs)(`div`,{className:`course-detail`,children:[(0,k.jsxs)(`div`,{className:`course-banner course-banner-clean`,children:[(0,k.jsx)(`span`,{className:`course-watermark`,children:(0,k.jsx)(Oe,{size:102,strokeWidth:.8})}),(0,k.jsx)(`span`,{className:`course-label`,children:`CURSO • MATERIAL DE CONSULTA`}),(0,k.jsx)(`h2`,{children:n.title}),(0,k.jsx)(`p`,{children:n.description}),(0,k.jsxs)(`div`,{className:`course-meta`,children:[(0,k.jsxs)(`span`,{children:[n.id===`acompanhamento`?d.length:n.id===`modulacao`?f.length:n.id===`abordagem`?m.length:n.id===`cdda`?rt.length:u.length,` MÓDULOS`]}),(0,k.jsx)(`span`,{children:`LEITURA E CONSULTA`}),(0,k.jsx)(`span`,{children:`B.P.M. / FORMAÇÃO`})]})]}),(0,k.jsxs)(`div`,{className:`course-objective`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`OBJETIVO DO CURSO`}),(0,k.jsx)(`p`,{children:n.objective})]}),n.id===`acompanhamento`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`MÓDULOS DO CURSO`}),(0,k.jsxs)(`span`,{children:[d.length,` TÓPICOS`]})]}),(0,k.jsx)(`div`,{className:`course-topic-grid`,children:d.map(e=>(0,k.jsx)(_t,{...e},e.number))}),(0,k.jsx)(`div`,{className:`modules-title supplemental-heading`,children:(0,k.jsx)(`span`,{className:`eyebrow`,children:`REFERÊNCIAS COMPLEMENTARES`})}),(0,k.jsx)(_t,{number:`REF`,title:`Fundamentos e recursos do acompanhamento`,sections:h})]}):n.id===`modulacao`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`MÓDULOS DO CURSO`}),(0,k.jsxs)(`span`,{children:[f.length,` TÓPICOS`]})]}),(0,k.jsx)(`div`,{className:`course-topic-grid`,children:f.map(e=>(0,k.jsx)(_t,{...e},e.number))})]}):n.id===`abordagem`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`MÓDULOS DO CURSO`}),(0,k.jsxs)(`span`,{children:[m.length,` TÓPICOS`]})]}),(0,k.jsx)(`div`,{className:`course-topic-grid`,children:m.map(e=>e.title===`Uso Progressivo da Força`?(0,k.jsx)(gt,{article:p},e.number):(0,k.jsx)(_t,{...e},e.number))})]}):n.id===`cdda`?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`penal-alert cdda-study-note`,children:[(0,k.jsx)(ge,{size:20}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`b`,{children:`Material de estudo para a avaliação`}),(0,k.jsx)(`span`,{children:`Leia os módulos e revise os conceitos antes de responder às questões da prova. O portal oferece apenas consulta e não registra respostas ou resultados.`})]})]}),(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`MÓDULOS DO CURSO`}),(0,k.jsxs)(`span`,{children:[rt.length,` TÓPICOS`]})]}),rt.map((e,t)=>(0,k.jsx)(ht,{module:e,index:t},e.title))]}):u.length>0?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`MATERIAL DE ESTUDO`}),(0,k.jsxs)(`span`,{children:[u.length,` MÓDULOS`]})]}),u.map((e,t)=>(0,k.jsx)(ht,{module:e,index:t},e.title))]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`CONTEÚDO PROGRAMÁTICO`}),(0,k.jsxs)(`span`,{children:[n.modules.length,` MÓDULOS`]})]}),n.modules.map((e,t)=>(0,k.jsxs)(`div`,{className:`module`,children:[(0,k.jsxs)(`div`,{className:`module-heading`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`span`,{children:[`MÓDULO 0`,t+1]}),(0,k.jsx)(`h3`,{children:e.title})]}),(0,k.jsxs)(`span`,{children:[e.lessons.length,` AULAS`]})]}),e.lessons.map((e,t)=>(0,k.jsxs)(`div`,{className:`lesson`,children:[(0,k.jsx)(`span`,{className:`lesson-num`,children:String(t+1).padStart(2,`0`)}),(0,k.jsx)(ge,{size:15}),(0,k.jsx)(`span`,{children:e}),(0,k.jsx)(`span`,{className:`lesson-read`,children:`LEITURA`})]},e))]},e.title))]})]})]})}function xt({navigate:e,setActiveCourse:t}){let n=nt.find(e=>e.title.includes(`MÓDULO COMPLEMENTAR`))?.sections.filter(e=>/^6\./.test(e.title))??[];return(0,k.jsxs)(`div`,{className:`doc-page`,children:[(0,k.jsx)(dt,{crumb:`PROCEDIMENTOS`,title:`Procedimentos operacionais`,desc:`Atalhos para os materiais operacionais já organizados nos cursos do B.P.M.`}),(0,k.jsxs)(`section`,{className:`procedure-intro`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`BIBLIOTECA OPERACIONAL / B.P.M.`}),(0,k.jsx)(`h2`,{children:`Conteúdo separado por assunto.`}),(0,k.jsx)(`p`,{children:`Os procedimentos de acompanhamento, modulação e abordagem estão nos respectivos cursos. Esta área reúne referências complementares que não fazem parte desses cursos.`}),(0,k.jsxs)(`button`,{className:`primary-btn`,onClick:()=>e(`cursos`),children:[`VER CURSOS `,(0,k.jsx)(fe,{size:15})]})]}),(0,k.jsx)(`div`,{className:`procedure-cards`,children:[{i:Me,t:`Acompanhamento`,c:`acompanhamento`,d:`Módulos e orientações de acompanhamento.`},{i:we,t:`Abordagem`,c:`abordagem`,d:`Conduta e sequência de abordagem.`},{i:Ie,t:`Modulação`,c:`modulacao`,d:`Comunicação de rádio e códigos.`}].map(n=>(0,k.jsxs)(`button`,{className:`procedure-card`,onClick:()=>{t(n.c),e(`cursos`)},children:[(0,k.jsx)(n.i,{size:19}),(0,k.jsx)(`h3`,{children:n.t}),(0,k.jsx)(`span`,{children:n.d}),(0,k.jsxs)(`b`,{children:[`ABRIR CURSO `,(0,k.jsx)(fe,{size:13})]})]},n.c))}),n.length>0&&(0,k.jsxs)(`section`,{className:`procedure-reference`,children:[(0,k.jsxs)(`div`,{className:`modules-title`,children:[(0,k.jsx)(`span`,{className:`eyebrow`,children:`REFERÊNCIAS OPERACIONAIS COMPLEMENTARES`}),(0,k.jsxs)(`span`,{children:[n.length,` TÓPICOS`]})]}),n.map((e,t)=>(0,k.jsx)(_t,{number:String(t+1).padStart(2,`0`),title:e.title.replace(/^\d+(?:\.\d+)?\s*/,``),sections:[e]},e.title))]})]})}(0,Ue.createRoot)(document.getElementById(`root`)).render((0,k.jsx)(C.StrictMode,{children:(0,k.jsx)(lt,{})}));
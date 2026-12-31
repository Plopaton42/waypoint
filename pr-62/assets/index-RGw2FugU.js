const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PopoverContentModal-CFwG_fCE.js","assets/PopoverContentImpl-B_-tm3JC.js","assets/PopperContent-x6S4ktcU.js","assets/PopoverContentNonModal-CgLp1qgr.js","assets/TooltipContentImpl-BXW0_wT6.js","assets/TooltipContentImpl-jQZidCUh.js","assets/TooltipContentHoverable-CdV8c6Pv.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),ee=1e4,te=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>ee&&(t=Object.create(null),n=1),t[r]=e(r)):i})},E=/-\w/g,D=te(e=>e.replace(E,e=>e.slice(1).toUpperCase())),ne=/\B([A-Z])/g,O=te(e=>e.replace(ne,`-$1`).toLowerCase()),re=te(e=>e.charAt(0).toUpperCase()+e.slice(1)),ie=te(e=>e?`on${re(e)}`:``),k=(e,t)=>!Object.is(e,t),ae=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},oe=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},se=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ce=e=>{let t=g(e)?Number(e):NaN;return isNaN(t)?e:t},le,ue=()=>le||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function A(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?me(r):A(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var de=/;(?![^(]*\))/g,fe=/:([^]+)/,pe=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function me(e){let t={};return e.replace(pe,e=>e.startsWith(`/*`)?``:e).split(de).forEach(e=>{if(e){let n=e.split(fe);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function j(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=j(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}function he(e){if(!e)return null;let{class:t,style:n}=e;return t&&!g(t)&&(e.class=j(t)),n&&(e.style=A(n)),e}var ge=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,_e=e(ge);ge+``;function ve(e){return!!e||e===``}function ye(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Ce(e[i],t[i],n);return r}function be(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Ce(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function xe(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?be(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!Ce(e[r],t[r],n))return!1}return we(e)===we(t)}function Se(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function Ce(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?Se(e,t,n,ye):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:Se(e,t,n,xe):String(e)===String(t))))}function we(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var Te=e=>!!(e&&e.__v_isRef===!0),M=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Te(e)?M(e.value):JSON.stringify(e,Ee,2):String(e),Ee=(e,t)=>Te(t)?Ee(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[De(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>De(e))}:_(t)?De(t):v(t)&&!d(t)&&!C(t)?String(t):t,De=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,Oe,ke=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Oe&&(Oe.active?(this.parent=Oe,this.index=(Oe.scopes||(Oe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=Oe;try{return Oe=this,e()}finally{Oe=t}}}on(){++this._on===1&&(this.prevScope=Oe,Oe=this)}off(){if(this._on>0&&--this._on===0){if(Oe===this)Oe=this.prevScope;else{let e=Oe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Ae(e){return new ke(e)}function je(){return Oe}function Me(e,t=!1){Oe&&(Oe.active?Oe.cleanups.push(e):e())}var Ne,Pe=new WeakSet,Fe=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Oe&&(Oe.active?Oe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Pe.has(this)&&(Pe.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ze(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Qe(this),He(this);let e=Ne,t=Je;Ne=this,Je=!0;try{return this.fn()}finally{Ue(this),Ne=e,Je=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ke(e);this.deps=this.depsTail=void 0,Qe(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Pe.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){We(this)&&this.run()}get dirty(){return We(this)}},Ie=0,Le,Re;function ze(e,t=!1){e.flags|=8,t?(e.next=Re,Re=e):(e.next=Le,Le=e)}function Be(){Ie++}function Ve(){if(--Ie>0)return;if(Re){let e=Re;for(Re=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Le;){let t=Le;for(Le=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function He(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ue(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ke(r),qe(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function We(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ge(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ge(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===$e)||(e.globalVersion=$e,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!We(e))))return;e.flags|=2;let t=e.dep,n=Ne,r=Je;Ne=e,Je=!0;try{He(e);let n=e.fn(e._value);(t.version===0||k(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{Ne=n,Je=r,Ue(e),e.flags&=-3}}function Ke(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ke(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function qe(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Je=!0,Ye=[];function Xe(){Ye.push(Je),Je=!1}function Ze(){let e=Ye.pop();Je=e===void 0||e}function Qe(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=Ne;Ne=void 0;try{t()}finally{Ne=e}}}var $e=0,et=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},tt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ne||!Je||Ne===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Ne)t=this.activeLink=new et(Ne,this),Ne.deps?(t.prevDep=Ne.depsTail,Ne.depsTail.nextDep=t,Ne.depsTail=t):Ne.deps=Ne.depsTail=t,nt(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=Ne.depsTail,t.nextDep=void 0,Ne.depsTail.nextDep=t,Ne.depsTail=t,Ne.deps===t&&(Ne.deps=e)}return t}trigger(e){this.version++,$e++,this.notify(e)}notify(e){Be();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Ve()}}};function nt(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)nt(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var rt=new WeakMap,it=Symbol(``),at=Symbol(``),ot=Symbol(``);function st(e,t,n){if(Je&&Ne){let t=rt.get(e);t||rt.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new tt),r.map=t,r.key=n),r.track()}}function ct(e,t,n,r,i,a){let o=rt.get(e);if(!o){$e++;return}let s=e=>{e&&e.trigger()};if(Be(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===ot||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(ot)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(it)),f(e)&&s(o.get(at)));break;case`delete`:i||(s(o.get(it)),f(e)&&s(o.get(at)));break;case`set`:f(e)&&s(o.get(it))}}Ve()}function lt(e,t){let n=rt.get(e);return n&&n.get(t)}function ut(e){let t=tn(e);return t===e||(st(t,`iterate`,ot),$t(e))?t:Qt(e)?Zt(e)?t.map(e=>an(rn(e))):t.map(an):t.map(rn)}function dt(e){return st(e=tn(e),`iterate`,ot),e}function ft(e,t){return Qt(e)?an(Zt(e)?rn(t):t):rn(t)}var pt={__proto__:null,[Symbol.iterator](){return mt(this,Symbol.iterator,e=>ft(this,e))},concat(...e){return ut(this).concat(...e.map(e=>d(e)?ut(e):e))},entries(){return mt(this,`entries`,e=>(e[1]=ft(this,e[1]),e))},every(e,t){return _t(this,`every`,e,t,void 0,arguments)},filter(e,t){return _t(this,`filter`,e,t,e=>e.map(e=>ft(this,e)),arguments)},find(e,t){return _t(this,`find`,e,t,e=>ft(this,e),arguments)},findIndex(e,t){return _t(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return _t(this,`findLast`,e,t,e=>ft(this,e),arguments)},findLastIndex(e,t){return _t(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return _t(this,`forEach`,e,t,void 0,arguments)},includes(...e){return yt(this,`includes`,e)},indexOf(...e){return yt(this,`indexOf`,e)},join(e){return ut(this).join(e)},lastIndexOf(...e){return yt(this,`lastIndexOf`,e)},map(e,t){return _t(this,`map`,e,t,void 0,arguments)},pop(){return bt(this,`pop`)},push(...e){return bt(this,`push`,e)},reduce(e,...t){return vt(this,`reduce`,e,t)},reduceRight(e,...t){return vt(this,`reduceRight`,e,t)},shift(){return bt(this,`shift`)},some(e,t){return _t(this,`some`,e,t,void 0,arguments)},splice(...e){return bt(this,`splice`,e)},toReversed(){return ut(this).toReversed()},toSorted(e){return ut(this).toSorted(e)},toSpliced(...e){return ut(this).toSpliced(...e)},unshift(...e){return bt(this,`unshift`,e)},values(){return mt(this,`values`,e=>ft(this,e))}};function mt(e,t,n){let r=dt(e),i=r[t],a=i.call(r);if(r!==e&&!$t(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>ht(a.next(),n),i!==gt[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>ht(a._next(),n)}return a}function ht(e,t){return e.done||(e.value=t(e.value)),e}var gt=Array.prototype;function _t(e,t,n,r,i,a){let o=dt(e),s=o!==e&&!$t(e),c=o[t];if(c!==gt[t]){let t=c.apply(e,a);return s?rn(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ft(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function vt(e,t,n,r){let i=dt(e),a=i!==e&&!$t(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=ft(e,t)),n.call(this,t,ft(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?ft(e,c):c}function yt(e,t,n){let r=tn(e);st(r,`iterate`,ot);let i=r[t](...n);return(i===-1||i===!1)&&en(n[0])?(n[0]=tn(n[0]),r[t](...n)):i}function bt(e,t,n=[]){Xe(),Be();let r=tn(e)[t].apply(e,n);return Ve(),Ze(),r}var xt=e(`__proto__,__v_isRef,__isVue`),St=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function Ct(e){_(e)||(e=String(e));let t=tn(this);return st(t,`has`,e),t.hasOwnProperty(e)}var wt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Wt:Ut:i?Ht:Vt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=pt[t]))return e;if(t===`hasOwnProperty`)return Ct}let o=Reflect.get(e,t,on(e)?e:n);if((_(t)?St.has(t):xt(t))||(r||st(e,`get`,t),i))return o;if(on(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Jt(e):e}return v(o)?r?Jt(o):Kt(o):o}},Tt=class extends wt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=Qt(i);if(!$t(n)&&!Qt(n)&&(i=tn(i),n=tn(n)),!a&&on(i)&&!on(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,on(e)?e:r);return e===tn(r)&&s&&(o?k(n,i)&&ct(e,`set`,t,n,i):ct(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&ct(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&St.has(t)||st(e,`has`,t),n}ownKeys(e){return st(e,`iterate`,d(e)?`length`:it),Reflect.ownKeys(e)}},Et=class extends wt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},Dt=new Tt,Ot=new Et,kt=new Tt(!0),At=new Et(!0),jt=e=>e,Mt=e=>Reflect.getPrototypeOf(e);function Nt(e,t,n){return function(...r){let i=this.__v_raw,a=tn(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?jt:t?an:rn;return!t&&st(a,`iterate`,l?at:it),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Pt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Ft(e,t){let n={get(n){let r=this.__v_raw,i=tn(r),a=tn(n);e||(k(n,a)&&st(i,`get`,n),st(i,`get`,a));let{has:o}=Mt(i),s=t?jt:e?an:rn;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&st(tn(t),`iterate`,it),t.size},has(t){let n=this.__v_raw,r=tn(n),i=tn(t);return e||(k(t,i)&&st(r,`has`,t),st(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=tn(a),s=t?jt:e?an:rn;return!e&&st(o,`iterate`,it),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Pt(`add`),set:Pt(`set`),delete:Pt(`delete`),clear:Pt(`clear`)}:{add(e){let n=tn(this),r=Mt(n),i=tn(e),a=!t&&!$t(e)&&!Qt(e)?i:e;return r.has.call(n,a)||k(e,a)&&r.has.call(n,e)||k(i,a)&&r.has.call(n,i)||(n.add(a),ct(n,`add`,a,a)),this},set(e,n){t||$t(n)||Qt(n)||(n=tn(n));let r=tn(this),{has:i,get:a}=Mt(r),o=i.call(r,e);o||=(e=tn(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?k(n,s)&&ct(r,`set`,e,n,s):ct(r,`add`,e,n),this},delete(e){let t=tn(this),{has:n,get:r}=Mt(t),i=n.call(t,e);i||=(e=tn(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&ct(t,`delete`,e,void 0,a),o},clear(){let e=tn(this),t=e.size!==0,n=e.clear();return t&&ct(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Nt(r,e,t)}),n}function It(e,t){let n=Ft(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var Lt={get:It(!1,!1)},Rt={get:It(!1,!0)},zt={get:It(!0,!1)},Bt={get:It(!0,!0)},Vt=new WeakMap,Ht=new WeakMap,Ut=new WeakMap,Wt=new WeakMap;function Gt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Kt(e){return Qt(e)?e:Xt(e,!1,Dt,Lt,Vt)}function qt(e){return Xt(e,!1,kt,Rt,Ht)}function Jt(e){return Xt(e,!0,Ot,zt,Ut)}function Yt(e){return Xt(e,!0,At,Bt,Wt)}function Xt(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Gt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Zt(e){return Qt(e)?Zt(e.__v_raw):!!(e&&e.__v_isReactive)}function Qt(e){return!!(e&&e.__v_isReadonly)}function $t(e){return!!(e&&e.__v_isShallow)}function en(e){return e?!!e.__v_raw:!1}function tn(e){let t=e&&e.__v_raw;return t?tn(t):e}function nn(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&oe(e,`__v_skip`,!0),e}var rn=e=>v(e)?Kt(e):e,an=e=>v(e)?Jt(e):e;function on(e){return e?e.__v_isRef===!0:!1}function N(e){return cn(e,!1)}function sn(e){return cn(e,!0)}function cn(e,t){return on(e)?e:new ln(e,t)}var ln=class{constructor(e,t){this.dep=new tt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:tn(e),this._value=t?e:rn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||$t(e)||Qt(e);e=n?e:tn(e),k(e,t)&&(this._rawValue=e,this._value=n?e:rn(e),this.dep.trigger())}};function un(e){e.dep&&e.dep.trigger()}function P(e){return on(e)?e.value:e}function dn(e){return h(e)?e():P(e)}var fn={get:(e,t,n)=>t===`__v_raw`?e:P(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return on(i)&&!on(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function pn(e){return Zt(e)?e:new Proxy(e,fn)}var mn=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new tt,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function hn(e){return new mn(e)}function gn(e){let t=d(e)?Array(e.length):{};for(let n in e)t[n]=bn(e,n);return t}var _n=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=_(t)?t:String(t),this._raw=tn(e);let r=!0,i=e;if(!d(e)||_(this._key)||!w(this._key))do r=!en(i)||$t(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=P(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&on(this._raw[this._key])){let t=this._object[this._key];if(on(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return lt(this._raw,this._key)}},vn=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function yn(e,t,n){return on(e)?e:h(e)?new vn(e):v(e)&&arguments.length>1?bn(e,t,n):N(e)}function bn(e,t,n){return new _n(e,t,n)}var xn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new tt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=$e-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&Ne!==this)return ze(this,!0),!0}get value(){let e=this.dep.track();return Ge(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function Sn(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new xn(r,i,n)}var Cn={},wn=new WeakMap,Tn=void 0;function En(e,t=!1,n=Tn){if(n){let t=wn.get(n);t||wn.set(n,t=[]),t.push(e)}}function Dn(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:$t(e)||o===!1||o===0?On(e,1):On(e),m,g,_,v,y=!1,b=!1;if(on(e)?(g=()=>e.value,y=$t(e)):Zt(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Zt(e)||$t(e)),g=()=>e.map(e=>{if(on(e))return e.value;if(Zt(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){Xe();try{_()}finally{Ze()}}let t=Tn;Tn=m;try{return f?f(e,3,[v]):e(v)}finally{Tn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>On(e(),t)}let x=je(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{try{return e(...t)}finally{S()}}}let C=b?Array(e.length).fill(Cn):Cn,w=e=>{if(m.flags&1&&(m.dirty||e)){if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>k(e,C[t])):k(t,C))){let e=Tn;Xe();try{_&&_(),Tn=m;let e=[t,C===Cn?void 0:b&&C[0]===Cn?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{Tn=e,Ze()}}}else m.run()}};return u&&u(w),m=new Fe(g),m.scheduler=l?()=>l(w,!1):w,v=e=>En(e,!1,m),_=m.onStop=()=>{let e=wn.get(m);if(e){if(f)f(e,4);else for(let t of e)t();wn.delete(m)}},n?a?w(!0):C=m.run():l?l(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function On(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,on(e))On(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)On(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{On(e,t,n)});else if(C(e)){for(let r in e)On(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&On(e[r],t,n)}return e}function kn(e,t,n,r){try{return r?e(...r):e()}catch(e){jn(e,t,n)}}function An(e,t,n,r){if(h(e)){let i=kn(e,t,n,r);return i&&y(i)&&i.catch(e=>{jn(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(An(e[a],t,n,r));return i}}function jn(e,n,r,i=!0,a=!1){let o=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:c}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,o=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n&&!t.isUnmounted&&(!a||t.scope.active)){for(let t=0;t<n.length;t++)if(n[t](e,i,o)===!1)return}t=t.parent}if(s){Xe(),kn(s,null,10,[e,i,o]),Ze();return}}Mn(e,r,o,i,c)}function Mn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var Nn=[],Pn=-1,Fn=[],In=null,Ln=0,Rn=Promise.resolve(),zn=null;function Bn(e){let t=zn||Rn;return e?t.then(this?e.bind(this):e):t}function Vn(e){let t=Pn+1,n=Nn.length;for(;t<n;){let r=t+n>>>1,i=Nn[r],a=Yn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function Hn(e){if(!(e.flags&1)){let t=Yn(e),n=Nn[Nn.length-1];!n||!(e.flags&2)&&t>=Yn(n)?Nn.push(e):Nn.splice(Vn(t),0,e),e.flags|=1,Un()}}function Un(){zn||=Rn.then(Xn)}function Wn(e){if(!d(e))In&&e.id===-1?In.splice(Ln+1,0,e):e.flags&1||(Fn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Fn.push(e[t]);Un()}function Gn(e,t,n,r=Pn+1){for(;r<Nn.length;r++){let n=Nn[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;Nn.splice(r,1),r=e?r-1:Pn,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Kn(e,t,n=0){if(Fn.length){let e=Fn,r=0;if(t){e=[];for(let i=0;i<Fn.length;i++){let a=Fn[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?Fn[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Yn(e)-Yn(t));if(Fn.length=r,In){for(let e=0;e<i.length;e++)In.push(i[e]);return}for(In=i,Ln=0;Ln<In.length;Ln++){let e=In[Ln];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}In=null,Ln=0}}var qn=!1;function Jn(e,t){if(qn){e();return}let n=t===void 0?void 0:new Set(Fn);e(),qn=!0;try{Gn(void 0,t),Kn(void 0,n,t)}finally{qn=!1}}var Yn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Xn(e){try{for(Pn=0;Pn<Nn.length;Pn++){let e=Nn[Pn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),kn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Pn<Nn.length;Pn++){let e=Nn[Pn];e&&(e.flags&=-2)}Pn=-1,Nn.length=0,Kn(e),zn=null,(Nn.length||Fn.length)&&Xn(e)}}var Zn=null,Qn=null;function $n(e){let t=Zn;return Zn=e,Qn=e&&e.type.__scopeId||null,t}function F(e,t=Zn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Xa(-1);let i=$n(t),a=Ka.length,o;try{o=e(...n)}finally{for(let e=Ka.length;e>a;e--)Ja();$n(i),r._d&&Xa(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function er(e,n){if(Zn===null)return e;let r=Ao(Zn),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&On(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function tr(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(Xe(),An(u,n,8,[e.el,l,i,t]),Ze())}}function nr(e,t){if(ho){let n=ho.provides,r=ho.parent&&ho.parent.provides;r===n&&(n=ho.provides=Object.create(r)),n[e]=t}}function rr(e,t,n=!1){let r=go();if(r||Xi){let i=Xi?Xi._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var ir=Symbol.for(`v-scx`),ar=()=>rr(ir);function or(e,t){return lr(e,null,t)}function sr(e,t){return lr(e,null,{flush:`post`})}function cr(e,t){return lr(e,null,{flush:`sync`})}function I(e,t,n){return lr(e,t,n)}function lr(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(So){if(c===`sync`){let e=ar();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=ho;u.call=(e,t,n)=>An(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{e.i=p,ka(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():Hn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=Dn(e,n,u);return So&&(f?f.push(h):d&&h()),h}function ur(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?dr(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=yo(this),s=lr(i,a.bind(r),n);return o(),s}function dr(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var fr=new WeakMap,pr=Symbol(`_vte`),mr=e=>e.__isTeleport,hr=e=>e&&(e.disabled||e.disabled===``),gr=e=>e&&(e.defer||e.defer===``),_r=e=>typeof SVGElement<`u`&&e instanceof SVGElement,vr=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,yr=(e,t)=>{let n=e&&e.to;return g(n)?t?t(n):null:n},br={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=hr(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=hr(e.props),r=e.target=yr(e.props,m),a=Tr(r,e,h,p);r&&(o!==`svg`&&_r(r)?o=`svg`:o!==`mathml`&&vr(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(b(e,r,a),wr(e,!1)))},S=e=>{let t=()=>{if(fr.get(e)===t){if(fr.delete(e),hr(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),wr(e,!0)}x(e)}};fr.set(e,t),ka(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),gr(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),wr(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=fr.get(e);if(u){u.flags|=8,fr.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=hr(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||_r(p)?o=`svg`:(o===`mathml`||vr(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),Fa(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):xr(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=yr(t.props,m);e&&(t.target=e,xr(t,e,null,l,0))}else g&&xr(t,p,h,l,1);wr(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=hr(f),m=a||!p,h=fr.get(e);if(h&&(h.flags|=8,fr.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:xr,hydrate:Sr};function xr(e,t,n,{o:{insert:r},m:i},a=2){a===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!fr.has(e)&&(!d||hr(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function Sr(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=yr(t.props,c),h=hr(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(f(m,c),p(e,t),t.targetAnchor||Tr(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||Tr(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),wr(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var Cr=br;function wr(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Tr(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[pr]=o,e&&(r(a,e,i),r(o,e,i)),o}var Er=Symbol(`_leaveCb`),Dr=Symbol(`_enterCb`);function Or(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return oi(()=>{e.isMounted=!0}),li(()=>{e.isUnmounting=!0}),e}var kr=[Function,Array],Ar={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:kr,onEnter:kr,onAfterEnter:kr,onEnterCancelled:kr,onBeforeLeave:kr,onLeave:kr,onAfterLeave:kr,onLeaveCancelled:kr,onBeforeAppear:kr,onAppear:kr,onAfterAppear:kr,onAppearCancelled:kr},jr={name:`BaseTransition`,props:Ar,setup(e,{slots:t}){let n=go(),r=Or();return()=>{let i=t.default&&zr(t.default(),!0),a=i&&i.length?Mr(i):n.subTree?J():void 0;if(!a)return;let o=tn(e),{mode:s}=o;if(r.isLeaving)return Ir(a);let c=Lr(a);if(!c)return Ir(a);let l=Fr(c,o,r,n);c.type!==Wa&&Rr(c,l);let u=n.subTree&&Lr(n.subTree);if(u&&u.type!==Wa&&!$a(u,c)&&Br(n.subTree)){let e=Fr(u,o,r,n);if(Rr(u,e),s===`out-in`&&c.type!==Wa)return r.isLeaving=!0,e.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8)){if(n.effect.flags&2){let e=()=>{n.job.flags&8||n.update()};e.i=n,Hn(e)}else n.update()}delete e.afterLeave,u=void 0},Ir(a);s===`in-out`&&c.type!==Wa?e.delayLeave=(e,t,n)=>{let i=Pr(r,u);i[String(u.key)]=u,e[Er]=()=>{t(),e[Er]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function Mr(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Wa){t=n;break}}return t}var Nr=jr;function Pr(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function Fr(e,t,n,r){let{appear:i,mode:a,persisted:o=!1,onBeforeEnter:s,onEnter:c,onAfterEnter:l,onEnterCancelled:u,onBeforeLeave:f,onLeave:p,onAfterLeave:m,onLeaveCancelled:h,onBeforeAppear:g,onAppear:_,onAfterAppear:v,onAppearCancelled:y}=t,b=String(e.key),x=Pr(n,e),S=(e,t)=>{e&&An(e,r,9,t)},C=(e,t)=>{let n=t[1];S(e,t),d(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},w={mode:a,persisted:o,beforeEnter(t){let r=s;if(!n.isMounted){if(i)r=g||s;else return}t[Er]&&t[Er](!0);let a=x[b];if(a&&$a(e,a)){let e=a.el[Er];if(!e){let t=Br(a);e=t&&t.el[Er]}e&&e()}S(r,[t])},enter(e){if(e[Er]){w.delayedLeave&&w.delayedLeave();return}let t=c,r=l,a=u;if(!n.isMounted){if(i)t=_||c,r=v||l,a=y||u;else return}let o=!1;e[Dr]=t=>{o||(o=!0,S(t?a:r,[e]),w.delayedLeave&&w.delayedLeave(),e[Dr]=void 0)};let s=e[Dr].bind(null,!1);t?C(t,[e,s]):s()},leave(t,r){let i=String(e.key);if(t[Dr]&&t[Dr](!0),n.isUnmounting)return r();S(f,[t]);let a=!1;t[Er]=n=>{a||(a=!0,r(),S(n?h:m,[t]),t[Er]=void 0,x[i]===e&&delete x[i])};let o=t[Er].bind(null,!1);x[i]=e,p?C(p,[t,o]):o()},clone(e){let i=Fr(e,t,n,r);return i.afterLeave=()=>{w.afterLeave&&w.afterLeave()},i.delayLeave=(e,t,n)=>{w.delayLeave?w.delayLeave(e,t,n):n()},i.delayedLeave=()=>{w.delayedLeave&&w.delayedLeave()},i}};return w}function Ir(e){if(Qr(e))return e=io(e),e.children=null,e}function Lr(e){if(!Qr(e))return mr(e.type)&&e.children?Mr(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function Rr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Rr(mr(n.type)&&Lr(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&Rr(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===V&&d(e.children)){let n=ia(e.children,!1);n&&Rr(n,t)}}function zr(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===V?(o.patchFlag&128&&i++,r=r.concat(zr(o.children,t,s))):(t||o.type!==Wa)&&r.push(s==null?o:io(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function Br(e){if(e.component)return Br(e.component.subTree);if(e.type===V){let t=d(e.children)&&ia(e.children,!1);return t?Br(t):void 0}if(e.type!==Wa)return e}function L(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function Vr(){let e=go();return e?(e.appContext.config.idPrefix||`v`)+`-`+e.ids[0]+e.ids[1]++:``}function Hr(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function Ur(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Wr=new WeakMap;function Gr(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>Gr(e,n&&(d(n)?n[t]:n),r,a,o));return}if(Yr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Gr(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?Ao(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=tn(v),b=v===t?i:e=>!Ur(_,e)&&u(y,e),x=(e,t)=>!(t&&Ur(_,t));if(m!=null&&m!==p){if(Kr(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(on(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))kn(p,f,12,[l,_]);else{let t=g(p),n=on(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Wr.delete(e)};t.id=-1,Wr.set(e,t),ka(t,r)}else Kr(e),i()}}}function Kr(e){let t=Wr.get(e);t&&(t.flags|=8,Wr.delete(e))}var qr=e=>e.nodeType===8;ue().requestIdleCallback,ue().cancelIdleCallback;function Jr(e,t){if(qr(e)&&e.data===`[`){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(qr(r)){if(r.data===`]`){if(--n===0)break}else r.data===`[`&&n++}r=r.nextSibling}}else t(e)}var Yr=e=>!!e.type.__asyncLoader;function Xr(e){h(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:a,timeout:o,suspensible:s=!0,onError:c}=e,l=null,u,d=0,f=()=>(d++,l=null,p()),p=()=>{let e;return l||(e=l=t().catch(e=>{if(e=e instanceof Error?e:Error(String(e)),c)return new Promise((t,n)=>{c(e,()=>t(f()),()=>n(e),d+1)});throw e}).then(t=>e!==l&&l?l:(t&&(t.__esModule||t[Symbol.toStringTag]===`Module`)&&(t=t.default),u=t,t)))};return L({name:`AsyncComponentWrapper`,__asyncLoader:p,__asyncHydrate(e,t,n){let r=e.isConnected,i=!1;(t.bu||=[]).push(()=>i=!0);let o=()=>{i||!e.parentNode||r&&!e.isConnected||n()},s=a?()=>{let n=a(o,t=>Jr(e,t));n&&(t.bum||=[]).push(n)}:o;u?s():p().then(()=>!t.isUnmounted&&s())},get __asyncResolved(){return u},setup(){let e=ho;if(Hr(e),u)return()=>Zr(u,e);let t=t=>{l=null,jn(t,e,13,!r,!0)};if(s&&e.suspense||So)return p().then(t=>()=>Zr(t,e)).catch(e=>(t(e),()=>r?K(r,{error:e}):null));let a=N(!1),c=N(),d=N(!!i),f,m;return Me(()=>{f!=null&&clearTimeout(f),m!=null&&clearTimeout(m)}),i&&(m=setTimeout(()=>{e.isUnmounted||(d.value=!1)},i)),o!=null&&(f=setTimeout(()=>{if(!e.isUnmounted&&!a.value&&!c.value){let e=Error(`Async component timed out after ${o}ms.`);t(e),c.value=e}},o)),p().then(()=>{e.isUnmounted||(a.value=!0,e.parent&&Qr(e.parent.vnode)&&e.parent.update())}).catch(n=>{e.isUnmounted?l=null:(t(n),c.value=n)}),()=>{if(a.value&&u)return Zr(u,e);if(c.value&&r)return K(r,{error:c.value});if(n&&!d.value)return Zr(n,e)}}})}function Zr(e,t){let{ref:n,props:r,children:i,ce:a}=t.vnode,o=K(e,r,i);return o.ref=n,o.ce=a,delete t.vnode.ce,o}var Qr=e=>e.type.__isKeepAlive;function $r(e,t){ti(e,`a`,t)}function ei(e,t){ti(e,`da`,t)}function ti(e,t,n=ho){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(ri(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Qr(e.parent.vnode)&&ni(r,t,n,e),e=e.parent}}function ni(e,t,n,r){let i=ri(t,e,r,!0),a=ri(`um`,()=>c(r[t],i),n);a.flags=16}function ri(e,t,n=ho,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Xe();let i=yo(n),a=An(t,n,e,r);return i(),Ze(),a};return r?i.unshift(a):i.push(a),a}}var ii=e=>(t,n=ho)=>{So&&e!==`sp`||ri(e,(...e)=>t(...e),n)},ai=ii(`bm`),oi=ii(`m`),si=ii(`bu`),ci=ii(`u`),li=ii(`bum`),ui=ii(`um`),di=ii(`sp`),fi=ii(`rtg`),pi=ii(`rtc`);function mi(e,t=ho){ri(`ec`,e,t)}var hi=`components`,gi=Symbol.for(`v-ndc`);function R(e){return g(e)?_i(hi,e,!1)||e:e||gi}function _i(e,t,n=!0,r=!1){let i=Zn||ho;if(i){let n=i.type;if(e===hi){let e=jo(n,!1);if(e&&(e===t||e===D(t)||e===re(D(t))))return n}let a=vi(i[e]||n[e],t)||vi(i.appContext[e],t);return!a&&r?n:a}}function vi(e,t){return e&&(e[t]||e[D(t)]||e[re(D(t))])}function z(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Zt(e),r=!1,s=!1;n&&(r=!$t(e),s=Qt(e),e=dt(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?an(rn(e[n])):rn(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function yi(e,t){for(let n=0;n<t.length;n++){let r=t[n];if(d(r))for(let t=0;t<r.length;t++)e[r[t].name]=r[t].fn;else r&&(e[r.name]=r.key?(...e)=>{let t=r.fn(...e);return t&&(t.key=r.key),t}:r.fn)}return e}function B(e,t,n,r,i,a){if(n??={},Zn.ce||Zn.parent&&Yr(Zn.parent)&&Zn.parent.ce){let e=a!=null&&n.key==null?s({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),H(),W(V,null,[K(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let c=Ka.length;H();let l;try{let i=o&&bi(o(n)),s=n.key||a||i&&i.key;l=W(V,{key:(s&&!_(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=Ka.length;e>c;e--)Ja();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+`-s`]),l}function bi(e){return e.some(e=>!Qa(e)||!(e.type===Wa||e.type===V&&!bi(e.children)))?e:null}function xi(e,t){let n={};for(let r in e)n[t&&/[A-Z]/.test(r)?`on:${r}`:ie(r)]=e[r];return n}var Si=e=>e?xo(e)?Ao(e):Si(e.parent):null,Ci=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Si(e.parent),$root:e=>Si(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Li(e),$forceUpdate:e=>e.f||=()=>{Hn(e.update)},$nextTick:e=>e.n||=Bn.bind(e.proxy),$watch:e=>ur.bind(e)}),wi=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),Ti={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(wi(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Mi&&(s[n]=0)}let d=Ci[n],f,p;if(d)return n===`$attrs`&&st(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return wi(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||wi(n,c)||u(o,c)||u(i,c)||u(Ci,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Ei(){return Oi(`useSlots`).slots}function Di(){return Oi(`useAttrs`).attrs}function Oi(e){let t=go();return t.setupContext||=ko(t)}function ki(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function Ai(e,t){let n=ki(e);for(let e in t){if(e.startsWith(`__skip`))continue;let r=n[e];r?d(r)||h(r)?r=n[e]={type:r,default:t[e]}:r.default=t[e]:r===null&&(r=n[e]={default:t[e]}),r&&t[`__skip_${e}`]&&(r.skipFactory=!0)}return n}function ji(e,t){return!e||!t?e||t:d(e)&&d(t)?e.concat(t):s({},ki(e),ki(t))}var Mi=!0;function Ni(e){let t=Li(e),n=e.proxy,i=e.ctx;Mi=!1,t.beforeCreate&&Fi(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:T,renderTracked:ee,renderTriggered:te,errorCaptured:E,serverPrefetch:D,expose:ne,inheritAttrs:O,components:re,directives:ie,filters:k}=t;if(u&&Pi(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=Kt(t))}if(Mi=!0,o)for(let e in o){let t=o[e],a=X({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Ii(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{nr(t,e[t])})}f&&Fi(f,e,`c`);function ae(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(ae(ai,p),ae(oi,m),ae(si,g),ae(ci,_),ae($r,y),ae(ei,b),ae(mi,E),ae(pi,ee),ae(fi,te),ae(li,S),ae(ui,w),ae(di,D),d(ne)){if(ne.length){let t=e.exposed||={};ne.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}T&&e.render===r&&(e.render=T),O!=null&&(e.inheritAttrs=O),re&&(e.components=re),ie&&(e.directives=ie),D&&Hr(e)}function Pi(e,t,n=r){d(e)&&(e=Hi(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?rr(r.from||n,r.default,!0):rr(r.from||n):rr(r),on(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Fi(e,t,n){An(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ii(e,t,n,r){let i=r.includes(`.`)?dr(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&I(i,n)}else if(h(e))I(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>Ii(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&I(i,r,e)}}}function Li(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Ri(c,e,o,!0)),Ri(c,t,o)),v(t)&&a.set(t,c),c}function Ri(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Ri(e,a,n,!0),i&&i.forEach(t=>Ri(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=zi[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var zi={data:Bi,props:Gi,emits:Gi,methods:Wi,computed:Wi,beforeCreate:Ui,created:Ui,beforeMount:Ui,mounted:Ui,beforeUpdate:Ui,updated:Ui,beforeDestroy:Ui,beforeUnmount:Ui,destroyed:Ui,unmounted:Ui,activated:Ui,deactivated:Ui,errorCaptured:Ui,serverPrefetch:Ui,components:Wi,directives:Wi,watch:Ki,provide:Bi,inject:Vi};function Bi(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Vi(e,t){return Wi(Hi(e),Hi(t))}function Hi(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Ui(e,t){return e?[...new Set([].concat(e,t))]:t}function Wi(e,t){return e?s(Object.create(null),e,t):t}function Gi(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),ki(e),ki(t??{})):t}function Ki(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=Ui(e[r],t[r]);return n}function qi(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ji=0;function Yi(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=qi(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Ji++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Fo,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||K(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,Ao(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(An(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Xi;Xi=l;try{return e()}finally{Xi=t}}};return l}}var Xi=null;function Zi(e,n,r=t){let i=go(),a=D(n),o=O(n),s=Qi(e,a),c=hn((s,c)=>{let l,u=t,d;return cr(()=>{let t=e[a];k(l,t)&&(l=t,c())}),{get(){return s(),r.get?r.get(l):l},set(e){let s=r.set?r.set(e):e;if(!k(s,l)&&!(u!==t&&k(e,u)))return;let f=i.vnode.props,p=!!(f&&(n in f||a in f||o in f)&&(`onUpdate:${n}`in f||`onUpdate:${a}`in f||`onUpdate:${o}`in f));p||(l=e,c()),i.emit(`update:${n}`,s),k(e,u)&&(k(e,s)&&!k(s,d)||p&&u!==t&&!k(s,l))&&c(),u=e,d=s}}});return c[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?s||t:c,done:!1}:{done:!0}}}},c}var Qi=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${D(t)}Modifiers`]||e[`${O(t)}Modifiers`];function $i(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&Qi(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(se)));let c,l=i[c=ie(n)]||i[c=ie(D(n))];!l&&o&&(l=i[c=ie(O(n))]),l&&An(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,An(u,e,6,a)}}var ea=new WeakMap;function ta(e,t,n=!1){let r=n?ea:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=ta(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function na(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,O(t))||u(e,t))}function ra(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=$n(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=oo(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=oo(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:aa(c)}}catch(t){Ka.length=0,jn(t,e,1),v=K(Wa)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=oa(y,a)),b=io(b,y,!1,!0))}return n.dirs&&(b=io(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&Rr(mr(b.type)&&Lr(b)||b,n.transition),v=b,$n(_),v}function ia(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Qa(r)){if(r.type!==Wa||r.children===`v-if`){if(n)return;n=r}}else return}return n}var aa=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},oa=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function sa(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?ca(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(la(o,r,n)&&!na(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||ca(r,o,l):!!o;return!1}function ca(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||la(t,e,a)&&!na(n,a))return!0}return!1}function la(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!Ce(r,i):r!==i}function ua({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var da={},fa=()=>Object.create(da),pa=e=>Object.getPrototypeOf(e)===da;function ma(e,t,n,r=!1){let i={},a=fa();e.propsDefaults=Object.create(null),ga(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:qt(i):e.type.props?i:a,e.attrs=a}function ha(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=tn(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(na(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=D(o);i[t]=_a(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{ga(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=O(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=_a(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&ct(e.attrs,`set`,``)}function ga(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(T(t))continue;let l=n[t],d;a&&u(a,d=D(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:na(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=tn(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=_a(a,n,s,i[s],e,!u(i,s))}}return s}function _a(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=yo(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===O(n))&&(r=!0))}return r}var va=new WeakMap;function ya(e,r,i=!1){let a=i?va:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=ya(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=D(c[e]);ba(n)&&(l[n]=t)}else if(c)for(let e in c){let t=D(e);if(ba(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function ba(e){return e[0]!==`$`&&!T(e)}var xa=e=>e===`_`||e===`_ctx`||e===`$stable`,Sa=e=>d(e)?e.map(oo):[oo(e)],Ca=(e,t,n)=>{if(t._n)return t;let r=F((...e)=>Sa(t(...e)),n);return r._c=!1,r},wa=(e,t,n)=>{let r=e._ctx;for(let n in e){if(xa(n))continue;let i=e[n];if(h(i))t[n]=Ca(n,i,r);else if(i!=null){let e=Sa(i);t[n]=()=>e}}},Ta=(e,t)=>{let n=Sa(t);e.slots.default=()=>n},Ea=(e,t,n)=>{for(let r in t)(n||!xa(r))&&(e[r]=t[r])},Da=(e,t,n)=>{let r=e.slots=fa();if(e.vnode.shapeFlag&32){let e=t._;e?(Ea(r,t,n),n&&oe(r,`_`,e,!0)):wa(t,r)}else t&&Ta(e,t)},Oa=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:Ea(a,n,r):(o=!n.$stable,wa(n,a)),s=n}else n&&(Ta(e,n),s={default:1});if(o)for(let e in a)!xa(e)&&s[e]==null&&delete a[e]},ka=Ha;function Aa(e){return ja(e)}function ja(e,i){let a=ue();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!$a(e,t)&&(i=_e(e),pe(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case Ua:y(e,t,r,i);break;case Wa:b(e,t,r,i);break;case Ga:e??x(t,r,i,s);break;case V:re(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?ie(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,ye)}d!=null&&a?Gr(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&Gr(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)ee(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),D(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},ee=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&E(e.children,d,null,r,i,Ma(e,a),s,u),_&&tr(e,null,r,`created`),te(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!T(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&lo(f,r,e)}_&&tr(e,null,r,`beforeMount`);let v=Pa(i,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[Va]=!0),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&ka(()=>{try{f&&lo(f,r,e),v&&g.enter(d),_&&tr(e,null,r,`mounted`)}finally{}},i)},te=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Ba(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;te(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},E=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?so(e[l]):oo(e[l]);v(null,c,t,n,r,i,a,o,s)}},D=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&Na(r,!1),(g=h.onVnodeBeforeUpdate)&&lo(g,r,n,e),f&&tr(n,e,r,`beforeUpdate`),r&&Na(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ne(e.dynamicChildren,d,l,r,i,Ma(n,a),o):s||le(e,n,l,null,r,i,Ma(n,a),o,!1),u>0){if(u&16)O(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&O(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&ka(()=>{g&&lo(g,r,n,e),f&&tr(n,e,r,`updated`)},i)},ne=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||za(c),d=u&&(c.type===V||!$a(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},O=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!T(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(T(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},re=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),E(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(ne(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Fa(e,t,!0)):le(e,t,n,f,i,a,s,c,l)},ie=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):k(t,n,r,i,a,o,c):oe(e,t,c)},k=(e,t,n,r,i,a,o)=>{let s=e.component=mo(e,r,i);if(Qr(e)&&(s.ctx.renderer=ye),Co(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,se,o,a),!e.el){let r=s.subTree=K(Wa);b(null,r,t,n),e.placeholder=r.el}}else se(s,e,t,n,i,a,o)},oe=(e,t,n)=>{let r=t.component=e.component;if(sa(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ce(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},se=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=La(e);if(n){t&&(t.el=c.el,ce(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?ka(t,i):l())};t.flags=48,ka(t,i)});return}}let u=t,d;Na(e,!1),t?(t.el=c.el,ce(e,t,o)):t=c,n&&ae(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&lo(d,s,t,c),Na(e,!0);let f=ra(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el||za(p)),_e(p),e,i,a),t.el=f.el,u===null&&ua(e,f.el),r&&ka(r,i),(d=t.props&&t.props.onVnodeUpdated)&&ka(()=>lo(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=Yr(t);if(Na(e,!1),l&&ae(l),!m&&(o=c&&c.onVnodeBeforeMount)&&lo(o,d,t),Na(e,!0),s&&xe){let t=()=>{e.subTree=ra(e),xe(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=ra(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&ka(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;ka(()=>lo(o,d,e),i)}(t.shapeFlag&256||d&&Yr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&ka(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Fe(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>Hn(u),Na(e,!0),l()},ce=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,ha(e,t.props,r,n),Oa(e,t.children,n),Xe(),Gn(e),Ze()},le=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){de(l,d,n,r,i,a,o,s,c);return}if(f&256){A(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&ge(l,i,a),d!==l&&p(n,d)):u&16?m&16?de(l,d,n,r,i,a,o,s,c):ge(l,i,a,!0):(u&8&&p(n,``),m&16&&E(d,n,r,i,a,o,s,c))},A=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?so(t[p]):oo(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?ge(e,a,o,!0,!1,f):E(t,r,i,a,o,s,c,l,f)},de=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?so(t[u]):oo(t[u]);if($a(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?so(t[p]):oo(t[p]);if($a(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?so(t[u]):oo(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)pe(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?so(t[u]):oo(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){pe(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&$a(n,t[_])){i=_;break}i===void 0?pe(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?Ia(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||za(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?fe(n,r,p,2):_--)}}},fe=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)fe(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,ye);else if(c===V){o(a,t,n);for(let e=0;e<u.length;e++)fe(u[e],t,n,r);o(e.anchor,t,n)}else if(c===Ga)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[Er]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),ka(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[Er];a._isLeaving&&a[Er](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},pe=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Xe(),Gr(s,null,n,e,!0),Ze()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!Yr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&lo(_,t,e),u&6)he(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&tr(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,ye,r):l&&!l.hasOnce&&(a!==V||d>0&&d&64)?ge(l,t,n,!1,!0):(a===V&&d&384||!i&&u&16)&&ge(c,t,n),r&&me(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&ka(()=>{_&&lo(_,t,e),h&&tr(e,null,t,`unmounted`),v&&(e.el=null)},n)},me=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===V;if(a&&!i){j(n,r);return}if(t===Ga){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?Br(e):e,c=()=>{a?m(n)&&j(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},j=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},he=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Ra(c),Ra(l),r&&ae(r),i.stop(),a?(a.flags|=8,pe(o,e,t,n)):o&&(o.transition=e.vnode.transition,pe(o,e,t,n)),s&&ka(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,ka(u,t)},ge=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)pe(e[o],t,n,r,i)},_e=e=>{if(e.shapeFlag&6)return _e(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[pr];return n?h(n):t},ve=(e,t,n)=>{Jn(()=>{e==null?t._vnode&&pe(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:po())},ye={p:v,um:pe,m:fe,r:me,mt:k,mc:E,pc:le,pbc:ne,n:_e,o:e},be,xe;return i&&([be,xe]=i(ye)),{render:ve,hydrate:be,createApp:Yi(ve,be)}}function Ma({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Na({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Pa(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Fa(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=so(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Fa(t,a)),a.type===Ua&&(a.patchFlag===-1&&(a=i[e]=so(a)),a.el=t.el),a.type===Wa&&!a.el&&(a.el=t.el)}}function Ia(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function La(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:La(t)}function Ra(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function za(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return za(t.subTree);let n=e.suspense;return n&&n.activeBranch?za(n.activeBranch):null}var Ba=e=>e.__isSuspense,Va=Symbol(`_deferredEnter`);function Ha(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):Wn(e)}var V=Symbol.for(`v-fgt`),Ua=Symbol.for(`v-txt`),Wa=Symbol.for(`v-cmt`),Ga=Symbol.for(`v-stc`),Ka=[],qa=null;function H(e=!1){Ka.push(qa=e?null:[])}function Ja(){Ka.pop(),qa=Ka[Ka.length-1]||null}var Ya=1;function Xa(e,t=!1){Ya+=e,e<0&&qa&&t&&(qa.hasOnce=!0)}function Za(e){return e.dynamicChildren=Ya>0?qa||n:null,Ja(),Ya>0&&qa&&qa.push(e),e}function U(e,t,n,r,i,a){return Za(G(e,t,n,r,i,a,!0))}function W(e,t,n,r,i){return Za(K(e,t,n,r,i,!0))}function Qa(e){return e?e.__v_isVNode===!0:!1}function $a(e,t){return e.type===t.type&&e.key===t.key}var eo=({key:e})=>e??null,to=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||on(e)||h(e)?{i:Zn,r:e,k:t,f:!!n}:e);function G(e,t=null,n=null,r=0,i=null,a=e===V?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&eo(t),ref:t&&to(t),scopeId:Qn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Zn};return s?(co(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),Ya>0&&!o&&qa&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&qa.push(c),c}var K=no;function no(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==gi||(e=Wa),Qa(e)){let r=io(e,t,!0);return n&&co(r,n),Ya>0&&!a&&qa&&(r.shapeFlag&6?qa[qa.indexOf(e)]=r:qa.push(r)),r.patchFlag=-2,r}if(Mo(e)&&(e=e.__vccOpts),t){t=ro(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=j(e)),v(n)&&(en(n)&&!d(n)&&(n=s({},n)),t.style=A(n))}let o=g(e)?1:Ba(e)?128:mr(e)?64:v(e)?4:h(e)?2:0;return G(e,t,n,r,i,o,a,!0)}function ro(e){return e?en(e)?s({},e):pa(e)?s({},e[Do]||e):e:null}function io(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?Y(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&eo(l),ref:t&&t.ref?n&&a?d(a)?a.concat(to(t)):[a,to(t)]:to(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==V?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&io(e.ssContent),ssFallback:e.ssFallback&&io(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&Rr(u,c.clone(u)),u}function q(e=` `,t=0){return K(Ua,null,e,t)}function ao(e,t){let n=K(Ga,null,e);return n.staticCount=t,n}function J(e=``,t=!1){return t?(H(),W(Wa,null,e)):K(Wa,null,e)}function oo(e){return e==null||typeof e==`boolean`?K(Wa):d(e)?K(V,null,e.slice()):Qa(e)?so(e):K(Ua,null,String(e))}function so(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:io(e)}function co(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),co(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!pa(t)?t._ctx=Zn:r===3&&Zn&&(Zn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){co(e,{default:t});return}t={default:t,_ctx:Zn},n=32}else t=String(t),r&64?(n=16,t=[q(t)]):n=8;e.children=t,e.shapeFlag|=n}function Y(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=j([t.class,r.class]));else if(e===`style`)t.style=A([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function lo(e,t,n,r=null){An(e,t,7,[n,r])}var uo=qi(),fo=0;function po(){return fo}function mo(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||uo,o={uid:fo++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ke(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ya(i,a),emitsOptions:ta(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=$i.bind(null,o),e.ce&&e.ce(o),o}var ho=null,go=()=>ho||Zn,_o,vo;{let e=ue(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};_o=t(`__VUE_INSTANCE_SETTERS__`,e=>ho=e),vo=t(`__VUE_SSR_SETTERS__`,e=>So=e)}var yo=e=>{let t=ho;return _o(e),e.scope.on(),()=>{e.scope.off(),_o(t)}},bo=()=>{ho&&ho.scope.off(),_o(null)};function xo(e){return e.vnode.shapeFlag&4}var So=!1;function Co(e,t=!1,n=!1){t&&vo(t);let{props:r,children:i}=e.vnode,a=xo(e);ma(e,r,a,t),Da(e,i,n||t);let o=a?wo(e,t):void 0;return t&&vo(!1),o}function wo(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ti);let{setup:r}=n;if(r){Xe();let n=e.setupContext=r.length>1?ko(e):null,i=yo(e),a=kn(r,e,0,[e.props,n]),o=y(a);if(Ze(),i(),(o||e.sp)&&!Yr(e)&&Hr(e),o){if(a.then(bo,bo),t)return a.then(n=>{vo(!0);try{To(e,n,t)}finally{vo(!1)}}).catch(t=>{jn(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else To(e,a,t)}else Eo(e,t)}function To(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=pn(t)),Eo(e,n)}function Eo(e,t,n){let i=e.type;e.render||=i.render||r;{let t=yo(e);Xe();try{Ni(e)}finally{Ze(),t()}}}var Do=Symbol(),Oo={get(e,t){return st(e,`get`,``),t===Do?e:e[t]}};function ko(e){return{attrs:new Proxy(e.attrs,Oo),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Ao(e){return e.exposed?e.exposeProxy||=new Proxy(pn(nn(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ci)return Ci[n](e)},has(e,t){return t in e||t in Ci}}):e.proxy}function jo(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function Mo(e){return h(e)&&`__vccOpts`in e}var X=(e,t)=>Sn(e,t,So);function Z(e,t,n){try{Xa(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?Qa(t)?K(e,null,[t]):K(e,t):K(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Qa(n)&&(n=[n]),K(e,t,n))}finally{Xa(1)}}function No(e,t,n,r){let i=n[r];if(i&&Po(i,e))return i;let a=t();return a.memo=e.slice(),a.cacheIndex=r,n[r]=a}function Po(e,t){let n=e.memo;if(n.length!=t.length)return!1;for(let e=0;e<n.length;e++)if(k(n[e],t[e]))return!1;return Ya>0&&qa&&qa.push(e),!0}var Fo=`3.5.46`,Io=void 0,Lo=typeof window<`u`&&window.trustedTypes;if(Lo)try{Io=Lo.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ro=Io?e=>Io.createHTML(e):e=>e,zo=`http://www.w3.org/2000/svg`,Bo=`http://www.w3.org/1998/Math/MathML`,Vo=typeof document<`u`?document:null,Ho=Vo&&Vo.createElement(`template`),Uo={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Vo.createElementNS(zo,e):t===`mathml`?Vo.createElementNS(Bo,e):n?Vo.createElement(e,{is:n}):Vo.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Vo.createTextNode(e),createComment:e=>Vo.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Vo.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Ho.innerHTML=Ro(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Ho.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Wo=`transition`,Go=`animation`,Ko=Symbol(`_vtc`),qo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Jo=s({},Ar,qo),Yo=(e=>(e.displayName=`Transition`,e.props=Jo,e))((e,{slots:t})=>Z(Nr,Qo(e),t)),Xo=(e,t=[])=>{d(e)?e.forEach(e=>e(...t)):e&&e(...t)},Zo=e=>e?d(e)?e.some(e=>e.length>1):e.length>1:!1;function Qo(e){let t={};for(let n in e)n in qo||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:l=a,appearActiveClass:u=o,appearToClass:d=c,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=$o(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:T=b}=t,ee=(e,t,n,r)=>{e._enterResolve=void 0,e._enterCancelled=r,ns(e,t?d:c),ns(e,t?u:o),n&&n()},te=(e,t)=>{e._leaveResolve=void 0,e._isLeaving=!1,ns(e,f),ns(e,m),ns(e,p),t&&t()},E=e=>(t,n)=>{let i=e?w:y,o=()=>{t._enterResolve===o&&ee(t,e,n)};t._enterResolve=o,Xo(i,[t,o]),rs(()=>{ns(t,e?l:a),t._enterResolve===o&&(ts(t,e?d:c),Zo(i)||as(t,r,g,o))})};return s(t,{onBeforeEnter(e){Xo(v,[e]),ts(e,a),ts(e,o)},onBeforeAppear(e){Xo(C,[e]),ts(e,l),ts(e,u)},onEnter:E(!1),onAppear:E(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>{e._leaveResolve===n&&te(e,t)};e._leaveResolve=n,ts(e,f),e._enterCancelled?(ts(e,p),ls(e)):(ls(e),ts(e,p)),rs(()=>{e._leaveResolve===n&&(ns(e,f),ts(e,m),Zo(x)||as(e,r,_,n))}),Xo(x,[e,n])},onEnterCancelled(e){ee(e,!1,void 0,!0),Xo(b,[e])},onAppearCancelled(e){ee(e,!0,void 0,!0),Xo(T,[e])},onLeaveCancelled(e){te(e),Xo(S,[e])}})}function $o(e){if(e==null)return null;if(v(e))return[es(e.enter),es(e.leave)];{let t=es(e);return[t,t]}}function es(e){return ce(e)}function ts(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Ko]||(e[Ko]=new Set)).add(t)}function ns(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[Ko];n&&(n.delete(t),n.size||(e[Ko]=void 0))}function rs(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var is=0;function as(e,t,n,r){let i=e._endId=++is,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=os(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function os(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${Wo}Delay`),a=r(`${Wo}Duration`),o=ss(i,a),s=r(`${Go}Delay`),c=r(`${Go}Duration`),l=ss(s,c),u=null,d=0,f=0;t===Wo?o>0&&(u=Wo,d=o,f=a.length):t===Go?l>0&&(u=Go,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?Wo:Go:null,f=u?u===Wo?a.length:c.length:0);let p=u===Wo&&/\b(?:transform|all)(?:,|$)/.test(r(`${Wo}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function ss(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>cs(t)+cs(e[n])))}function cs(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function ls(e){return(e?e.ownerDocument:document).body.offsetHeight}function us(e,t,n){let r=e[Ko];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var ds=Symbol(`_vod`),fs=Symbol(`_vsh`),ps={name:`show`,beforeMount(e,{value:t},{transition:n}){e[ds]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):ms(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),ms(e,!0),r.enter(e)):r.leave(e,()=>{ms(e,!1)}):ms(e,t))},beforeUnmount(e,{value:t}){ms(e,t)}};function ms(e,t){e.style.display=t?e[ds]:`none`,e[fs]=!t}var hs=Symbol(``),gs=/(?:^|;)\s*display\s*:/;function _s(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??ys(r,t,``)}else for(let e in t)n[e]??ys(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?ys(r,i,``):Cs(e,i,!g(t)&&t?t[i]:void 0,o)||ys(r,i,o)}}else if(i){if(t!==n){let e=r[hs];e&&(n+=`;`+e),r.cssText=n,a=gs.test(n)}}else t&&e.removeAttribute(`style`);ds in e&&(i&&t===n||(e[ds]=a?r.display:``),e[fs]&&(r.display=`none`))}var vs=/\s*!important$/;function ys(e,t,n){if(d(n))n.forEach(n=>ys(e,t,n));else if(n??=``,t.startsWith(`--`))vs.test(n)?e.setProperty(t,n.replace(vs,``),`important`):e.setProperty(t,n);else{let r=Ss(e,t);vs.test(n)?e.setProperty(O(r),n.replace(vs,``),`important`):e[r]=n}}var bs=[`Webkit`,`Moz`,`ms`],xs={};function Ss(e,t){let n=xs[t];if(n)return n;let r=D(t);if(r!==`filter`&&r in e)return xs[t]=r;r=re(r);for(let n=0;n<bs.length;n++){let i=bs[n]+r;if(i in e)return xs[t]=i}return t}function Cs(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var ws=`http://www.w3.org/1999/xlink`;function Ts(e,t,n,r,i,a=_e(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(ws,t.slice(6,t.length)):e.setAttributeNS(ws,t,n):n==null||a&&!ve(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Es(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ro(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ve(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Ds(e,t,n,r){e.addEventListener(t,n,r)}function Os(e,t,n,r){e.removeEventListener(t,n,r)}var ks=Symbol(`_vei`);function As(e,t,n,r,i=null){let a=e[ks]||(e[ks]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Ns(t);r?Ds(e,n,a[t]=Ls(r,i),s):o&&(Os(e,n,o,s),a[t]=void 0)}}var js=/(Once|Passive|Capture)$/,Ms=/^on:?(?:Once|Passive|Capture)$/;function Ns(e){let t,n;for(;(n=e.match(js))&&!Ms.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):O(e.slice(2)),t]}var Ps=0,Fs=Promise.resolve(),Is=()=>Ps||=(Fs.then(()=>Ps=0),Date.now());function Ls(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&An(e,t,5,a)}}else An(r,t,5,[e])};return n.value=e,n.attached=Is(),n}var Rs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,zs=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?us(e,r,c):t===`style`?_s(e,n,r):a(t)?o(t)||As(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):Bs(e,t,r,c))?(Es(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Ts(e,t,r,c,s,t!==`value`)):e._isVueCE&&(Vs(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Es(e,D(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Ts(e,t,r,c))};function Bs(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Rs(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Rs(t)&&g(n)?!1:t in e}function Vs(e,t){let n=e._def.props;if(!n)return!1;let r=D(t);return Array.isArray(n)?n.some(e=>D(e)===r):Object.keys(n).some(e=>D(e)===r)}var Hs=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>ae(t,e):t};function Us(e){e.target.composing=!0}function Ws(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var Gs=Symbol(`_assign`),Ks=Symbol(`_initialValue`);function qs(e,t,n){return t&&(e=e.trim()),n&&(e=se(e)),e}var Js={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[Ks]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[Ks]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Gs]=Hs(i);let a=r||i.props&&i.props.type===`number`;Ds(e,t?`change`:`input`,t=>{t.target.composing||e[Gs](qs(e.value,n,a))}),(n||a)&&Ds(e,`change`,()=>{e.value=qs(e.value,n,a)}),t||(Ds(e,`compositionstart`,Us),Ds(e,`compositionend`,Ws),Ds(e,`change`,Ws))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[Ks];delete e[Ks],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[Gs](qs(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[Gs]=Hs(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?se(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},Ys=[`ctrl`,`shift`,`alt`,`meta`],Xs={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Ys.some(n=>e[`${n}Key`]&&!t.includes(n))},Zs=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Xs[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Qs={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},$s=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=O(n.key);if(t.some(e=>e===r||Qs[e]===r))return e(n)}))},ec=s({patchProp:zs},Uo),tc;function nc(){return tc||=Aa(ec)}var rc=((...e)=>{let t=nc().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=ac(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,ic(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function ic(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function ac(e){return g(e)?document.querySelector(e):e}var oc=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},sc=e=>e===``,cc=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),lc=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),uc=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),dc=e=>{let t=uc(e);return t.charAt(0).toUpperCase()+t.slice(1)},fc={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},pc=({name:e,iconNode:t,absoluteStrokeWidth:n,"absolute-stroke-width":r,strokeWidth:i,"stroke-width":a,size:o=fc.width,color:s=fc.stroke,...c},{slots:l})=>Z(`svg`,{...fc,...c,width:o,height:o,stroke:s,"stroke-width":sc(n)||sc(r)||n===!0||r===!0?Number(i||a||fc[`stroke-width`])*24/Number(o):i||a||fc[`stroke-width`],class:cc(`lucide`,c.class,...e?[`lucide-${lc(dc(e))}-icon`,`lucide-${lc(e)}`]:[`lucide-icon`]),...!l.default&&!oc(c)&&{"aria-hidden":`true`}},[...t.map(e=>Z(...e)),...l.default?[l.default()]:[]]),mc=(e,t)=>(n,{slots:r,attrs:i})=>Z(pc,{...i,...n,iconNode:t,name:e},r),hc=mc(`activity`,[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,key:`169zse`}]]),gc=mc(`app-window`,[[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}],[`path`,{d:`M10 4v4`,key:`pp8u80`}],[`path`,{d:`M2 8h20`,key:`d11cs7`}],[`path`,{d:`M6 4v4`,key:`1svtjw`}]]),_c=mc(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),vc=mc(`arrow-up-right`,[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]),yc=mc(`bell`,[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]),bc=mc(`calendar-days`,[[`path`,{d:`M8 2v4`,key:`1cmpym`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`4`,rx:`2`,key:`1hopcy`}],[`path`,{d:`M3 10h18`,key:`8toen8`}],[`path`,{d:`M8 14h.01`,key:`6423bh`}],[`path`,{d:`M12 14h.01`,key:`1etili`}],[`path`,{d:`M16 14h.01`,key:`1gbofw`}],[`path`,{d:`M8 18h.01`,key:`lrp35t`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}],[`path`,{d:`M16 18h.01`,key:`kzsmim`}]]),xc=mc(`calendar-plus`,[[`path`,{d:`M16 19h6`,key:`xwg31i`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`path`,{d:`M19 16v6`,key:`tddt3s`}],[`path`,{d:`M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5`,key:`1glfrc`}],[`path`,{d:`M3 10h18`,key:`8toen8`}],[`path`,{d:`M8 2v4`,key:`1cmpym`}]]),Sc=mc(`calendar-range`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`4`,rx:`2`,key:`1hopcy`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`path`,{d:`M3 10h18`,key:`8toen8`}],[`path`,{d:`M8 2v4`,key:`1cmpym`}],[`path`,{d:`M17 14h-6`,key:`bkmgh3`}],[`path`,{d:`M13 18H7`,key:`bb0bb7`}],[`path`,{d:`M7 14h.01`,key:`1qa3f1`}],[`path`,{d:`M17 18h.01`,key:`1bdyru`}]]),Cc=mc(`car`,[[`path`,{d:`M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2`,key:`5owen`}],[`circle`,{cx:`7`,cy:`17`,r:`2`,key:`u2ysq9`}],[`path`,{d:`M9 17h6`,key:`r8uit2`}],[`circle`,{cx:`17`,cy:`17`,r:`2`,key:`axvx0g`}]]),wc=mc(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),Tc=mc(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),Ec=mc(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),Dc=mc(`chevrons-up-down`,[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]),Oc=mc(`circle-dot`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}]]),kc=mc(`component`,[[`path`,{d:`M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z`,key:`1uwlt4`}],[`path`,{d:`M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z`,key:`10291m`}],[`path`,{d:`M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z`,key:`1tqoq1`}],[`path`,{d:`M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z`,key:`1x6lto`}]]),Ac=mc(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),jc=mc(`corner-down-left`,[[`path`,{d:`M20 4v7a4 4 0 0 1-4 4H4`,key:`6o5b7l`}],[`path`,{d:`m9 10-5 5 5 5`,key:`1kshq7`}]]),Mc=mc(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),Nc=mc(`figma`,[[`path`,{d:`M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z`,key:`1340ok`}],[`path`,{d:`M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z`,key:`1hz3m3`}],[`path`,{d:`M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z`,key:`1oz8n2`}],[`path`,{d:`M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z`,key:`1ff65i`}],[`path`,{d:`M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z`,key:`pdip6e`}]]),Pc=mc(`file-text`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),Fc=mc(`gauge`,[[`path`,{d:`m12 14 4-4`,key:`9kzdfg`}],[`path`,{d:`M3.34 19a10 10 0 1 1 17.32 0`,key:`19p75a`}]]),Ic=mc(`house`,[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]]),Lc=mc(`list-tree`,[[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`M3 10a2 2 0 0 0 2 2h3`,key:`1npucw`}],[`path`,{d:`M3 5v12a2 2 0 0 0 2 2h3`,key:`x1gjn2`}]]),Rc=mc(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),zc=mc(`message-square-text`,[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}],[`path`,{d:`M7 11h10`,key:`1twpyw`}],[`path`,{d:`M7 15h6`,key:`d9of3u`}],[`path`,{d:`M7 7h8`,key:`af5zfr`}]]),Bc=mc(`mouse-pointer-click`,[[`path`,{d:`M14 4.1 12 6`,key:`ita8i4`}],[`path`,{d:`m5.1 8-2.9-.8`,key:`1go3kf`}],[`path`,{d:`m6 12-1.9 2`,key:`mnht97`}],[`path`,{d:`M7.2 2.2 8 5.1`,key:`1cfko1`}],[`path`,{d:`M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z`,key:`s0h3yz`}]]),Vc=mc(`panel-bottom`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M3 15h18`,key:`5xshup`}]]),Hc=mc(`panel-left`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}]]),Uc=mc(`pencil`,[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]),Wc=mc(`rectangle-horizontal`,[[`rect`,{width:`20`,height:`12`,x:`2`,y:`6`,rx:`2`,key:`9lu3g6`}]]),Gc=mc(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),Kc=mc(`share-2`,[[`circle`,{cx:`18`,cy:`5`,r:`3`,key:`gq8acd`}],[`circle`,{cx:`6`,cy:`12`,r:`3`,key:`w7nqdw`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`,key:`47mynk`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`,key:`1n3mei`}]]),qc=mc(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),Jc=mc(`square-check`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),Yc=mc(`tag`,[[`path`,{d:`M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,key:`vktsd0`}],[`circle`,{cx:`7.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`kqv944`}]]),Xc=mc(`toggle-right`,[[`circle`,{cx:`15`,cy:`12`,r:`3`,key:`1afu0r`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`7`,key:`g7kal2`}]]),Zc=mc(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),Qc=mc(`user-round`,[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]]),$c=mc(`wrench`,[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,key:`1ngwbx`}]]),el=mc(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]);function tl(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var nl=tl();function rl(e){nl=e}var il={exec:()=>null};function al(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function Q(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(cl.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var ol=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),sl=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,cl={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(sl+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:al(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:al(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:al(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:al(e=>RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:al(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:al(e=>RegExp(`^ {0,${e}}(?:</?(?:${hl})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:al(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},ll=/^(?:[ \t]*(?:\n|$))+/,ul=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,dl=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,fl=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,pl=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ml=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,hl=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,gl=Q(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,hl).getRegex(),_l=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,vl=Q(_l).replace(/bull/g,ml).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,gl).getRegex(),yl=Q(_l).replace(/bull/g,ml).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,gl).getRegex(),bl=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,xl=/^[^\n]+/,Sl=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Cl=Q(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,Sl).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),wl=Q(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,ml).getRegex(),Tl=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,El=Q(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,Tl).replace(`tag`,hl).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Dl=e=>Q(bl).replace(`hr`,fl).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,gl).getRegex(),Ol=Dl(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),kl=Dl(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Al=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,jl={blockquote:Q(/^(first)(?:next)*/).replace(`first`,Q(Al).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,Q(Al).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,kl).getRegex(),code:ul,def:Cl,fences:dl,heading:pl,hr:fl,html:El,lheading:vl,list:wl,newline:ll,paragraph:Ol,table:il,text:xl},Ml=Q(sl+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,fl).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,gl).getRegex(),Nl={...jl,lheading:yl,table:Ml,paragraph:Q(bl).replace(`hr`,fl).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,cl.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,gl).getRegex()},Pl={...jl,html:Q(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,Tl).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:il,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:Q(bl).replace(`hr`,fl).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).replace(`lheading`,vl).getRegex()},Fl=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Il=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ll=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Rl=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,zl=/[\p{P}\p{S}]/u,Bl=/[\s\p{P}\p{S}]/u,Vl=/[^\s\p{P}\p{S}]/u,Hl=Q(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Bl).getRegex(),Ul=/[\p{Pi}\p{Ps}"']/u,Wl=/(?!~)[\p{P}\p{S}]/u,Gl=/(?!~)[\s\p{P}\p{S}]/u,Kl=/(?:[^\s\p{P}\p{S}]|~)/u,ql=Q(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,ol?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Jl=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Yl=Q(Jl,`u`).replace(/punct/g,zl).getRegex(),Xl=Q(Jl,`u`).replace(/punct/g,Wl).getRegex(),Zl=Q(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Ul).replace(/punct/g,zl).getRegex(),Ql=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,$l=Q(Ql,`gu`).replace(/notPunctSpace/g,Vl).replace(/punctSpace/g,Bl).replace(/punct/g,zl).getRegex(),eu=Q(Ql,`gu`).replace(/notPunctSpace/g,Kl).replace(/punctSpace/g,Gl).replace(/punct/g,Wl).getRegex(),tu=Q(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Vl).replace(/punctSpace/g,Bl).replace(/punct/g,zl).getRegex(),nu=Q(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Vl).replace(/punctSpace/g,Bl).replace(/punct/g,zl).getRegex(),ru=Q(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Vl).replace(/punctSpace/g,Bl).replace(/punct/g,zl).getRegex(),iu=Q(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,zl).getRegex(),au=Q(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Vl).replace(/punctSpace/g,Bl).replace(/punct/g,zl).getRegex(),ou=Q(/\\(punct)/,`gu`).replace(/punct/g,zl).getRegex(),su=Q(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,zl).getRegex(),cu=Q(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),lu=Q(Tl).replace(`(?:-->|$)`,`-->`).getRegex(),uu=Q(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,lu).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),du=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,fu=Q(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,du).getRegex(),pu=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,mu=Q(/\((?:char)*\)/).replace(`char`,pu).getRegex(),hu=Q(/\((?:char|p1)*\)/).replace(`char`,pu).replace(`p1`,mu).getRegex(),gu=Q(/\((?:char|p2)*\)/).replace(`char`,pu).replace(`p2`,hu).getRegex(),_u=Q(/(?!<)(?:char|p3)+/).replace(`char`,pu).replace(`p3`,gu).getRegex(),vu=Q(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,fu).replace(`href`,Q(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,_u).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),yu=Q(/^!?\[(label)\]\[(ref)\]/).replace(`label`,fu).replace(`ref`,Sl).getRegex(),bu=Q(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Sl).getRegex(),xu=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Su=Q(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,du).getRegex(),Cu=Q(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,Q(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Su).replace(`ref`,xu).getRegex()).replace(`nolink`,Q(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,xu).getRegex()).getRegex(),wu=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Tu=Q(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),Eu={_backpedal:il,anyPunctuation:ou,anyPunctuationOutsideCode:su,autolink:cu,blockSkip:ql,br:Ll,code:Il,del:il,delLDelim:il,delRDelim:il,emStrongLDelim:Yl,emStrongRDelimAst:$l,emStrongRDelimUnd:nu,escape:Fl,link:vu,nolink:bu,punctuation:Hl,reflink:yu,reflinkSearch:Cu,tag:uu,text:Rl,url:il},Du={...Eu,emStrongLDelim:Zl,emStrongRDelimAst:tu,emStrongRDelimUnd:ru,link:Q(/^!?\[(label)\]\((.*?)\)/).replace(`label`,fu).getRegex(),reflink:Q(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,fu).getRegex()},Ou={...Eu,emStrongRDelimAst:eu,emStrongLDelim:Xl,delLDelim:iu,delRDelim:au,url:Q(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,Tu).replace(`protocol`,wu).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:Q(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,wu).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,ol?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},ku={...Ou,br:Q(Ll).replace(`{2,}`,`*`).getRegex(),text:Q(Ou.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},Au={normal:jl,gfm:Nl,pedantic:Pl},ju={normal:Eu,gfm:Ou,breaks:ku,pedantic:Du},Mu={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},Nu=e=>Mu[e];function Pu(e,t){if(t){if(cl.escapeTest.test(e))return e.replace(cl.escapeReplace,Nu)}else if(cl.escapeTestNoEncode.test(e))return e.replace(cl.escapeReplaceNoEncode,Nu);return e}function Fu(e){return cl.numericCharacterReference.test(e)?e.replace(cl.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function Iu(e){try{e=encodeURI(e).replace(cl.percentDecode,`%`)}catch{return null}return e}function Lu(e,t){let n=e.replace(cl.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(cl.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(cl.slashPipe,`|`);return n}function Ru(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function zu(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&cl.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function Bu(e){return e.trim().replace(cl.multipleSpaceGlobal,` `).toLowerCase().toUpperCase().toLowerCase()}function Vu(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}var Hu=new WeakMap;function Uu(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function Wu(e,t){let n=Uu(t),r=Hu.get(e);r?r.push(n):Hu.set(e,[n])}function Gu(e){let t=Hu.get(e);t&&(t.pop(),t.length===0&&Hu.delete(e))}function Ku(e,t,n){let r=Hu.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:Uu(t).lastPossibleEmStrongCloserIndex[n]}function qu(e,t){let n=Hu.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:Uu(t).lastPossibleDelCloserIndex}function Ju(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Yu(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=Xu(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=cl.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=cl.blockquoteListItemStart.test(o),n)return e;let s=cl.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function Xu(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=Zu(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=Zu(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function Zu(e,t){return e===`	`?4-t%4:1}function Qu(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function $u(e,t,n,r,i){let a=t.href,o=t.title||null,s=Qu(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function ed(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function td(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var nd=class{options;rules;lexer;constructor(e){this.options=e||nl}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:zu(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=ed(e,t[3]||``,this.rules);return t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`),{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=Ru(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:Ru(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:Ru(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=Ru(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?Yu(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+Ju(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let d=i.at(-1);if(d?.type===`code`||d?.type===`heading`||d?.type===`hr`||d?.type===`html`||d?.type===`table`)break;if(d?.type===`blockquote`){let t=d,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0;let s=this.blockquote(o);this.lexer.state.inBlockquote=u,i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,f=l?e.slice(0,-l):e;if(f.length>0&&(n=`${n}
${f.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text,e=e.slice(f.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(d?.type===`list`){let t=d,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o;let s=o.raw.length>t.raw.length?a.slice(t.raw.length+1,o.raw.length).split(`
`).length:0;if(s>0){let t=e.slice(0,s).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}if(e=e.slice(s),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?Ju(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>Ju(e,d)),p=e.split(`
`,1)[0],m=!f.trim(),h=0;if(this.options.pedantic?(h=2,a=f.trimStart()):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),h+=d),m&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1;for(;e;){let l=e.split(`
`,1)[0],u;if(p=l,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),u=p):u=p.replace(this.rules.other.leadingSpaceTab,e=>Ju(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(u.search(this.rules.other.nonSpaceChar)>=h||!p.trim())a+=`
`+u.slice(h),c=!1;else{if(m)break;let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)){let t;for(;!n.test(e)&&(t=this.rules.other.nestedBlockMarker.exec(e));)e=e.slice(t[0].length);if(!e.trim())break}if(e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let t=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(p)&&this.rules.block.lheading.test(`${f}
${p}`)?`    ${u.replace(/^ {0,3}/,``)}`:p;a+=`
`+t,c=!0}m=!p.trim(),e=e.substring(l.length+1),f=u.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();let u=[];for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?t.tokens[0]&&[`paragraph`,`text`].includes(t.tokens[0].type)&&`tokens`in t.tokens[0]&&t.tokens[0].tokens?(t.tokens[0].raw=e.raw+t.tokens[0].raw,t.tokens[0].text=e.raw+t.tokens[0].text,t.tokens[0].tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){if(this.lexer.state.lastToken?.type===`paragraph`&&!this.rules.other.htmlBeginRegex(4).test(e))return;let n=zu(t[0]);return{type:`html`,block:!0,raw:n,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:n}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&Vu(t[2],`()`)!==-1)return;let e=Bu(t[1]),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:Ru(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=Lu(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=Lu(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:Ru(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Lu(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:Ru(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&td(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=Ru(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=Vu(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].indexOf(`!`)===0?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=Ru(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),$u(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&td(e,r[1],n,this.rules))return;let i=t[Bu(r[2]||r[1])];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return $u(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=o-s+n,g=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let _=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,v=Ku(this,t,i),y=t.length-e.length+n;if(v<y)return;t=t.slice(-1*e.length+n);let b=v-y;for(_.lastIndex=0;(r=_.exec(t))!==null&&!(r.index>b);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;if(f=[...u].length,r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||g)&&h%3&&!((h+f)%3)){if(a&&(r[5]||r[6]))break;m+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+m);let t=[...r[0]][0].length,i=e.slice(0,n+r.index+t+f);if(Math.min(n,f)%2){let e=i.slice(1,-1);return{type:`em`,raw:i,text:e,tokens:this.lexer.inlineTokens(e)}}let o=i.slice(2,-2);return{type:`strong`,raw:i,text:o,tokens:this.lexer.inlineTokens(o)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=qu(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:Fu(t[0]),escaped:e}}}},rd=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||nl,this.options.tokenizer=this.options.tokenizer||new nd,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:cl,block:Au.normal,inline:ju.normal};this.options.pedantic?(t.block=Au.pedantic,t.inline=ju.pedantic):this.options.gfm&&(t.block=Au.gfm,t.inline=this.options.breaks?ju.breaks:ju.gfm),this.tokenizer.rules=t}static get rules(){return{block:Au,inline:ju}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(cl.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(cl.tabCharGlobal,`    `).replace(cl.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===nd.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,Bu(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==nd.prototype.emStrong||this.tokenizer.del!==nd.prototype.del?this.#r(e):e;if(!n)return this.#t(e,r,t);Wu(this.tokenizer,r);try{return this.#t(e,r,t)}finally{Gu(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}let s=e[0];if(s===`*`||s===`_`){let a=t.length-e.length;if(Ku(this.tokenizer,t,s)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===s.charCodeAt(0);)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}else if(s===`~`){let a=t.length-e.length;if(qu(this.tokenizer,t)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let c=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(c=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(c)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e){let{blockSkip:t,tag:n,autolink:r}=this.tokenizer.rules.inline,i=``,a=0,o;for(t.lastIndex=0;o=t.exec(e);){let s=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(s)===`<`){let i=e.slice(s),a=n.exec(i)||r.exec(i);if(!a){t.lastIndex=s+1;continue}c=s+a[0].length,t.lastIndex=c}i+=e.slice(a,s)+`[`+`a`.repeat(c-s-2)+`]`,a=c}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,Bu(t.slice(r+1,-1))))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function id(e){return e.map(e=>e.type===`codespan`||e.type===`escape`?{...e,text:Pu(e.text,!0)}:`tokens`in e&&e.tokens?{...e,tokens:id(e.tokens)}:e)}var ad=class{options;parser;constructor(e){this.options=e||nl}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(cl.notSpaceStart)?.[0],i=e?e.replace(cl.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+Pu(r)+`">`+(n?i:Pu(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:Pu(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${Pu(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?Pu(n,!0):this.parser.parseInline(r),o=Iu(e);if(o===null)return a;e=Pu(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+Pu(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(id(r),this.parser.textRenderer));let i=Iu(e);if(i===null)return Pu(n);e=i;let a=`<img src="${Pu(e)}" alt="${Pu(n)}"`;return t&&(a+=` title="${Pu(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:Pu(e.text)}},od=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},sd=class e{options;renderer;textRenderer;constructor(e){this.options=e||nl,this.options.renderer=this.options.renderer||new ad,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new od,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},cd=class{options;block;constructor(e){this.options=e||nl}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?rd.lex:rd.lexInline}provideParser(e=this.block){return e?sd.parse:sd.parseInline}};function ld(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var ud=new class{defaults=tl();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=sd;Renderer=ad;TextRenderer=od;Lexer=rd;Tokenizer=nd;Hooks=cd;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(ld(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)ld(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)ld(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;ld(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{if(e[r]){let i=e[r].flat(1/0);ld(n,this.walkTokens(i,t))}}):e.tokens&&ld(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new ad(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new nd(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new cd;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=cd.passThroughHooks.has(n)?e=>{if(t.options.async&&cd.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(t.options.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return ld(n,r.call(this,e)),t&&ld(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return rd.lex(e,t??this.defaults)}parser(e,t){return sd.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?rd.lex:rd.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?sd.parse:sd.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?rd.lex:rd.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?sd.parse:sd.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+Pu(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function dd(e,t){return ud.parse(e,t)}dd.options=dd.setOptions=function(e){return ud.setOptions(e),dd.defaults=ud.defaults,rl(dd.defaults),dd},dd.getDefaults=tl,dd.defaults=nl,dd.use=function(...e){return ud.use(...e),dd.defaults=ud.defaults,rl(dd.defaults),dd},dd.walkTokens=function(e,t){return ud.walkTokens(e,t)},dd.parseInline=ud.parseInline,dd.Parser=sd,dd.parser=sd.parse,dd.Renderer=ad,dd.TextRenderer=od,dd.Lexer=rd,dd.lexer=rd.lex,dd.Tokenizer=nd,dd.Hooks=cd,dd.parse=dd,dd.options,dd.setOptions,dd.walkTokens,dd.parseInline,sd.parse,rd.lex;var fd={$schema:`../../tools/contract/contract.schema.json`,name:`accordion`,title:`Accordion`,status:`draft`,category:`layout`,summary:`Replie un contenu secondaire sous un titre cliquable.`,keywords:[`accordéon`,`replier`,`déplier`,`faq`,`collapse`],props:[{name:`variant`,category:`variant`,type:`enum`,values:[`secondary`,`outlined`,`ghost`],default:`outlined`,platform:`both`,description:"Emphase du bloc : `outlined` avec contour, `secondary` avec un en-tête teinté, `ghost` sans contour pour une liste dense."},{name:`size`,category:`size`,type:`enum`,values:[`sm`,`lg`],default:`sm`,platform:`both`,description:`Hauteur de l'en-tête et taille du titre.`},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`],default:`default`,platform:`figma`,description:"Prévisualise le survol de l'en-tête. En code : `:hover`. L'état `focus` n'est pas encore dessiné dans Figma.",figma:{values:[`default`,`hover`]}},{name:`expanded`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:"Contenu déplié, piloté en `v-model:expanded`."},{name:`showDivider`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Trace un filet entre l'en-tête et le contenu.`},{name:`tintedBody`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Teinte le fond du contenu, pour le détacher d'une page blanche.`},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:`Titre de l'en-tête.`},{name:`description`,category:`content`,type:`string`,platform:`both`,figma:{type:`TEXT`},description:"Précision sous le titre. Dans Figma, sa visibilité se règle avec `showDescription`."},{name:`showDescription`,category:`content`,type:`boolean`,default:!1,platform:`figma`,description:"Affiche la description dans Figma. En code : la présence de `description`."},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,figma:{name:`showIcon`,type:`BOOLEAN`},description:"Icône avant le titre. Dans Figma : le booléen `showIcon`, sans choix d'icône."}],slots:[{name:`default`,description:`Contenu replié : texte, liste, formulaire court.`,figma:`content`,demo:`text`}],events:[{name:`update:expanded`,payload:`boolean`,description:`Émis quand le contenu se déplie ou se replie.`}],a11y:{element:`div, avec un button pour l'en-tête`,keyboard:[{keys:`Tab`,action:`Donne le focus à l'en-tête.`},{keys:`Entrée, Espace`,action:`Déplie ou replie le contenu.`}],rules:[`L'en-tête est un bouton natif qui porte aria-expanded et aria-controls.`,`Le contenu replié est inerte et invisible : il n'est ni lu ni atteint au clavier.`,`Le chevron est décoratif (aria-hidden) : l'état est porté par aria-expanded.`,`Le focus clavier est visible sur le bloc entier (anneau de focus, WCAG 2.4.7).`,`Le titre reste lisible seul : il annonce le contenu sans le déplier.`,`Dans une page, l'accordéon se place sous un titre de niveau adapté : il ne remplace pas la hiérarchie des titres.`]},motion:[{trigger:`hover, focus`,property:`background-color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`dépliage, repliage`,property:`grid-template-rows : la hauteur du contenu s'ouvre de 0 à sa taille`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`dépliage, repliage`,property:`rotate du chevron, avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`21578:1092`}},pd={$schema:`../../tools/contract/contract.schema.json`,name:`alert`,title:`Alert`,status:`draft`,category:`feedback`,summary:`Message dans la page : ce qui se passe, et quoi faire. Il reste là où il s'applique.`,keywords:[`message d'alerte`,`bandeau`,`notification`,`message d'erreur`,`avertissement`],props:[{name:`intent`,category:`intent`,type:`enum`,values:[`default`,`info`,`success`,`warning`,`danger`],default:`default`,platform:`both`,description:`Sens du message : neutre, information, succès, avertissement, danger. Il choisit la couleur et le pictogramme.`},{name:`bordered`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,description:`Contour dans la teinte du message.`},{name:`showClose`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Bouton de fermeture. Réservé à un message qu'on peut ignorer.`},{name:`title`,category:`content`,type:`string`,platform:`both`,description:`Le fait, en quelques mots.`,example:`La Clio a 10\xA0min de retard`},{name:`description`,category:`content`,type:`string`,platform:`both`,description:`Une phrase qui explique ou dit quoi faire.`,example:`La Sandero de 14\xA0h\xA015 attend le pont\xA02. Le pont\xA03 est libre.`},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,description:"Remplace le pictogramme choisi par `intent`."},{name:`open`,category:`behavior`,type:`boolean`,platform:`vue`,description:"Alerte visible, pilotable avec `v-model:open`. Sans elle, l'alerte est visible et gère sa fermeture seule."},{name:`closeLabel`,category:`behavior`,type:`string`,default:`Fermer`,platform:`vue`,description:`Nom du bouton de fermeture pour un lecteur d'écran.`}],slots:[{name:`actions`,description:`Une action qui règle le problème, au plus deux. En regard du texte quand la place le permet, dessous sinon.`,demo:[`empty`,`trigger`]}],events:[{name:`update:open`,payload:`boolean`,description:`Émis quand la personne ferme l'alerte.`}],a11y:{element:`div`,role:`status, ou alert pour danger`,keyboard:[{keys:`Tab`,action:`Va à l'action, puis au bouton de fermeture.`},{keys:`Entrée, Espace`,action:`Ferme l'alerte quand le bouton de fermeture a le focus.`}],rules:[`Un message qui arrive est annoncé sans prendre le focus : poliment, ou tout de suite pour danger (WCAG 4.1.3). La zone d'annonce reste dans la page, d'où l'intérêt de v-model:open plutôt que d'un v-if.`,`Après une fermeture au clavier, l'application place le focus sur la suite logique, à partir de update:open (WCAG 2.4.3).`,`Le sens ne repose pas sur la couleur seule : le texte dit le problème (WCAG 1.4.1).`,`Le texte a un contraste d'au moins 4,5:1 sur chaque teinte (WCAG 1.4.3).`,`L'animation est coupée quand la personne demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`arrivée ou départ`,property:`hauteur et opacité : l'alerte prend ou rend sa place`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`arrivée`,property:`le pictogramme se trace d'un trait`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-standard`}]},md={$schema:`../../tools/contract/contract.schema.json`,name:`app-bar`,title:`AppBar`,status:`draft`,category:`navigation`,summary:`Barre d'application en haut d'un écran : le retour ou le logo, le titre de la rubrique, et un emplacement pour les actions secondaires.`,keywords:[`en-tête`,`header`,`barre du haut`,`topbar`],props:[{name:`bordered`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Filet sous la barre, pour la détacher d'un contenu qui défile dessous.`},{name:`heading`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:"Rend le titre en `h1`. À activer quand l'écran n'a pas de PageHeader : il faut un seul titre de niveau 1 par écran."},{name:`showBack`,category:`content`,type:`boolean`,default:!1,platform:`both`,description:"Affiche le bouton de retour à gauche, qui émet `back`. Il prend la place du logo."},{name:`title`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:`Nom de la rubrique ou de l'écran, un à trois mots. Il reste sur une ligne.`,example:`Rendez-vous`},{name:`logo`,category:`content`,type:`component`,platform:`both`,figma:{type:`BOOLEAN`},description:`Logo de la marque à gauche, sur un écran racine sans retour. Dans Figma : booléen de visibilité.`},{name:`backLabel`,category:`behavior`,type:`string`,default:`Retour`,platform:`vue`,description:`Nom accessible du bouton de retour. À préciser quand la destination n'est pas évidente : « Retour à l'agenda ».`}],slots:[{name:`actions`,description:`Actions secondaires de l'écran, à droite : une ou deux actions en icône, un avatar, un menu.`,demo:[`trigger`,`empty`]}],events:[{name:`back`,description:`Émis au clic sur le bouton de retour. La navigation reste à la charge de l'écran.`}],a11y:{element:`header`,keyboard:[{keys:`Tab`,action:`Passe du bouton de retour aux actions, dans l'ordre de lecture.`},{keys:`Entrée, Espace`,action:`Active le bouton de retour.`}],rules:["Le bouton de retour est un vrai bouton nommé par `backLabel` : une icône seule ne suffit pas (WCAG 4.1.2).","L'écran a un seul titre de niveau 1 : celui de PageHeader, ou celui de la barre avec `heading` quand il n'y a pas de PageHeader (WCAG 1.3.1, 2.4.6).",`Le logo est décoratif dans la barre et masqué aux lecteurs d'écran : le nom de l'application est porté par le titre de la page.`,`La cible du retour et des actions fait au moins 24 px de côté (WCAG 2.5.8).`,`L'entrée du titre est coupée quand l'utilisateur demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`changement de titre`,property:`opacity, transform : le titre arrive en glissant de 4 px vers le haut`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`bordered`,property:`border-color : le filet apparaît`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`}]},hd={$schema:`../../tools/contract/contract.schema.json`,name:`badge`,title:`Badge`,status:`draft`,category:`display`,summary:`Affiche un nombre à côté d'un libellé : des éléments à traiter, des résultats, des choix posés.`,keywords:[`compteur`,`pastille`,`nombre`],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22290:654`},props:[{name:`intent`,category:`intent`,type:`enum`,values:[`default`,`info`,`success`,`warning`,`danger`,`special`],default:`default`,platform:`both`,description:"Couleur du compteur, selon ce que le nombre veut dire : neutre par défaut, `info` pour une simple indication, `success`, `warning` et `danger` quand le nombre appelle un jugement, `special` (violet) pour ce qui sort du lot sans être un statut : une nouveauté, un contenu généré, une sélection à part."},{name:`variant`,category:`variant`,type:`enum`,values:[`soft`,`solid`,`inverted`],default:`soft`,platform:`both`,description:"`soft` : fond pâle, le cas courant. `solid` : fond plein, pour un nombre qui doit se voir de loin. `inverted` : fond de surface, à poser sur un élément déjà teinté."},{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`,`lg`,`xl`],default:`md`,platform:`both`,description:`Côté du badge : 16, 20, 24 ou 28 px. Il suit la taille du composant qui le porte.`},{name:`count`,category:`content`,type:`number`,required:!0,platform:`both`,example:4,description:`Le nombre affiché.`,figma:{type:`TEXT`}},{name:`max`,category:`content`,type:`number`,default:99,platform:`vue`,description:`Plafond d'affichage : au-delà, le badge affiche le plafond suivi de « + » (« 99+ »).`},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Ce que le nombre veut dire, pour un lecteur d'écran (« 4 bons à affecter »), quand le texte voisin ne le dit pas.`}],a11y:{element:`span`,role:"aucun ; role=img quand `ariaLabel` est renseigné",keyboard:[],rules:[`Le badge n'est pas interactif et ne prend pas le focus.`,"Un nombre seul ne dit pas ce qu'il compte : le libellé voisin le dit, sinon `ariaLabel` le précise.",`La couleur ne porte pas seule le sens : le nombre est toujours lisible, et un état critique est aussi écrit à côté.`,`Le texte a un contraste d'au moins 4,5:1 sur son fond.`]},motion:[]},gd={$schema:`../../tools/contract/contract.schema.json`,name:`bottom-nav`,title:`BottomNav`,status:`draft`,category:`navigation`,summary:`Barre de navigation en bas d'un écran mobile : trois à cinq destinations principales, toujours à portée de pouce.`,keywords:[`navigation mobile`,`barre du bas`,`menu mobile`],props:[{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,description:"État d'une destination, dans Figma. En code : survol et focus natifs, `disabled` par destination."},{name:`modelValue`,category:`modifier`,type:`string`,platform:`vue`,description:"`value` de la destination active, pilotée en `v-model`."},{name:`floating`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Barre flottante : détachée des bords de l'écran, en pilule, avec une ombre. Le contenu défile dessous.`},{name:`showLabel`,category:`content`,type:`boolean`,default:!0,platform:`both`,description:"Affiche le libellé sous l'icône. À `false`, le libellé reste le nom accessible de la destination."},{name:`items`,category:`content`,type:`list`,required:!0,platform:`vue`,description:`Les destinations, dans l'ordre d'affichage : trois à cinq.`,item:[{name:`value`,type:`string`,required:!0,description:"Identifiant de la destination, renvoyé par le `v-model`."},{name:`label`,type:`string`,required:!0,description:`Libellé, un mot.`},{name:`icon`,type:`component`,description:`Icône de la destination.`},{name:`badge`,type:`number`,description:`Compteur accroché à l'icône : ce qui attend dans cette rubrique.`},{name:`href`,type:`string`,description:`Adresse de la destination : elle devient un lien.`},{name:`disabled`,type:`boolean`,description:`Destination indisponible.`}],demo:[{value:`1`,label:`Accueil`,icon:!0},{value:`2`,label:`Agenda`,icon:!0,badge:3},{value:`3`,label:`Activité`,icon:!0},{value:`4`,label:`Profil`,icon:!0}]},{name:`ariaLabel`,category:`behavior`,type:`string`,default:`Navigation principale`,platform:`vue`,description:`Nom accessible de la barre, pour la distinguer d'une autre navigation de l'écran.`}],events:[{name:`update:modelValue`,payload:`string`,description:"Émis au clic sur une destination disponible, avec sa `value`."}],a11y:{element:`nav`,keyboard:[{keys:`Tab`,action:`Passe d'une destination à la suivante.`},{keys:`Entrée, Espace`,action:`Ouvre la destination qui a le focus.`}],rules:["La barre est un `nav` nommé, et non une liste d'onglets : chaque destination change d'écran (WCAG 1.3.1, 2.4.1).",'La destination active porte `aria-current="page"` : elle ne se distingue pas par la couleur seule, le repère et la graisse la marquent aussi (WCAG 1.4.1).',"Sans libellé visible (`showLabel` à false), chaque destination garde son libellé comme nom accessible (WCAG 4.1.2).",`Chaque destination fait au moins 48 px de haut : la cible dépasse 24 px (WCAG 2.5.8).`,`Les mouvements de la pastille et de la pression sont coupés quand l'utilisateur demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`destination active`,property:`transform : le repère glisse d'une destination à l'autre, avec un léger rebond`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-bounce`},{trigger:`destination active`,property:`transform : l'icône de la destination atteinte remonte et reprend sa taille avec un rebond`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-bounce`},{trigger:`survol, destination active`,property:`color, background-color : le texte, l'icône et le fond de la destination changent de teinte`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`pression`,property:`transform : la destination se comprime à 96 %`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}]},_d={$schema:`../../tools/contract/contract.schema.json`,name:`button`,title:`Button`,status:`draft`,category:`action`,summary:`Déclenche une action ou navigue vers une page.`,keywords:[`bouton`,`action`,`cta`,`lien`],props:[{name:`intent`,category:`intent`,type:`enum`,values:[`default`,`destructive`,`alternative`],default:`default`,platform:`both`,description:"Coloration sémantique. `destructive` pour une action risquée ou irréversible, `alternative` pour une mise en avant, en forme de pilule."},{name:`variant`,category:`variant`,type:`enum`,values:[`primary`,`secondary`,`tertiary`,`outlined`,`ghost`,`inverted`],default:`primary`,platform:`both`,description:"Niveau d'emphase visuelle. `inverted` est la variante pleine et sombre, pour un bouton posé sur une image ou une carte."},{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`,`lg`,`xl`,`xxl`],default:`md`,platform:`both`,description:`Taille du bouton.`,figma:{default:`xxl`}},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`active`,`focus`,`disabled`],default:`default`,platform:`figma`,description:"Prévisualise les états. En code : `:hover`, `:active`, `:focus-visible` et la prop `disabled`."},{name:`iconOnly`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:"Bouton sans libellé visible : seule l'icône de `leadingIcon` s'affiche, et `label` devient le nom accessible."},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:"Désactive le bouton. Dans Figma : `state=disabled`."},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:"Libellé du bouton, un verbe d'action. Avec `iconOnly`, il n'est pas affiché mais reste lu par les lecteurs d'écran."},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,figma:{type:`BOOLEAN`},description:"Icône avant le libellé. Dans Figma : booléen de visibilité, l'icône se choisit avec `iconSwap`."},{name:`trailingIcon`,category:`content`,type:`component`,platform:`both`,figma:{type:`BOOLEAN`},description:"Icône après le libellé. Dans Figma : booléen de visibilité, l'icône se choisit avec `iconSwap`."},{name:`iconSwap`,category:`content`,type:`component`,platform:`figma`,figma:{type:`INSTANCE_SWAP`},description:"Choix de l'icône dans Figma. En code, c'est la valeur de `leadingIcon` ou `trailingIcon`."},{name:`type`,category:`behavior`,type:`enum`,values:[`button`,`submit`,`reset`],default:`button`,platform:`vue`,description:"Attribut `type` du bouton natif. Ignoré quand `href` est fourni."},{name:`href`,category:`behavior`,type:`string`,platform:`vue`,description:"Rend un lien `<a>` au lieu d'un `<button>`."},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible, quand le libellé seul ne suffit pas hors contexte.`}],combinations:[{when:{intent:`destructive`},allow:{variant:[`primary`,`secondary`]}},{when:{intent:`alternative`},allow:{variant:[`primary`,`secondary`,`tertiary`]}}],a11y:{element:`button, ou a quand href est fourni`,keyboard:[{keys:`Tab`,action:`Donne le focus au bouton.`},{keys:`Entrée`,action:`Déclenche l'action ou suit le lien.`},{keys:`Espace`,action:`Déclenche l'action (bouton natif uniquement).`}],rules:["Le libellé est toujours renseigné et décrit l'action : avec `iconOnly`, il n'est plus affiché mais reste le nom accessible du bouton.",`Les icônes sont décoratives et masquées aux lecteurs d'écran (aria-hidden).`,`Le focus clavier est visible sur toutes les variantes (anneau de focus, WCAG 2.4.7).`,`La cible fait au moins 24 par 24 px : la plus petite taille, sm, mesure 32 px de haut (WCAG 2.5.8).`,`Le libellé a un contraste d'au moins 4,5:1 sur sa surface, sauf à l'état désactivé (WCAG 1.4.3).`,`L'état désactivé utilise l'attribut natif disabled : le bouton sort de l'ordre de tabulation.`]},motion:[{trigger:`hover, active, focus`,property:`background-color, color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`pression`,property:`transform : compression à 96 %, l'icône de fin glisse de 2 px`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`17187:1090`}},vd={$schema:`../../tools/contract/contract.schema.json`,name:`calendar`,title:`Calendar`,status:`draft`,category:`form`,summary:`Choisit une date ou une période dans une grille : des jours, des mois ou des années.`,keywords:[`calendrier`,`date`,`sélecteur de date`,`date picker`,`période`],props:[{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`],default:`md`,platform:`both`,description:"Place prise par le calendrier : `md` par défaut, `sm` avec un cadre resserré, pour un panneau étroit ou un calque."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,figma:{atom:`.calendar_cell`},description:"Prévisualise les états d'une date. En code : `:hover`, `:focus-visible`, et `disabled` pour une date hors bornes."},{name:`selection`,category:`modifier`,type:`enum`,values:[`single`,`range`],default:`single`,platform:`both`,description:`Ce qu'on choisit : une date seule, ou une période avec son début et sa fin.`},{name:`granularity`,category:`modifier`,type:`enum`,values:[`day`,`month`,`year`],default:`day`,platform:`both`,description:`L'unité choisie : un jour, un mois ou une année. Le titre remonte aux panneaux supérieurs pour sauter loin.`},{name:`selected`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,figma:{type:`VARIANT`,atom:`.calendar_cell`},description:"Date choisie, ou borne d'une période, dans Figma. En code : la date du `v-model` ou de `end`."},{name:`inRange`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,figma:{type:`VARIANT`,atom:`.calendar_cell`},description:"Date entre les deux bornes d'une période, dans Figma. En code : calculé depuis `v-model` et `end`."},{name:`outside`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,figma:{type:`VARIANT`,atom:`.calendar_cell`},description:`Jour d'un mois voisin, dans Figma. En code : calculé depuis le mois affiché.`},{name:`modelValue`,category:`content`,type:`string`,platform:`vue`,example:`2026-08-18`,description:"La date choisie, au format ISO `AAAA-MM-JJ`, pilotée en `v-model`. En période, c'est le début."},{name:`end`,category:`content`,type:`string`,platform:`vue`,description:"Fin de la période, au format ISO, pilotée en `v-model:end`. Vide tant que la seconde borne n'est pas choisie."},{name:`today`,category:`content`,type:`string`,platform:`vue`,example:`2026-08-13`,description:`Date du jour, au format ISO, marquée d'un point. Absente : la date du navigateur.`},{name:`label`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.calendar_cell`},description:"Texte d'une date, dans Figma. En code : calculé depuis la date et `locale`."},{name:`showToday`,category:`content`,type:`boolean`,default:!1,platform:`figma`,figma:{atom:`.calendar_cell`},description:"Affiche le point de la date du jour, dans Figma. En code : la date égale à `today`."},{name:`min`,category:`behavior`,type:`string`,platform:`vue`,description:`Première date sélectionnable, au format ISO : les dates antérieures sont désactivées.`},{name:`max`,category:`behavior`,type:`string`,platform:`vue`,description:`Dernière date sélectionnable, au format ISO : les dates postérieures sont désactivées.`},{name:`locale`,category:`behavior`,type:`string`,default:`fr-FR`,platform:`vue`,description:`Langue des mois et des jours (balise BCP 47).`},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible du calendrier : la grille des dates comme celle des mois ou des années. Par défaut « Calendrier ».`,default:`Calendrier`}],events:[{name:`update:modelValue`,payload:`string`,description:`Émis au choix d'une date, ou du début d'une période.`},{name:`update:end`,payload:`string | undefined`,description:"Émis au choix de la fin d'une période. `undefined` quand un nouveau début remet la période à zéro."}],a11y:{element:`div`,role:`En vue jour : grille de dates de Reka UI (role=application, cellules gridcell, chaque date en button). En vue mois ou année : group, chaque période en button`,keyboard:[{keys:`Tab`,action:`Parcourt la flèche précédente, le titre, la flèche suivante, puis entre dans la grille sur la date choisie.`},{keys:`Flèches`,action:`Dans la grille : passe à la date voisine, ou à la même date une ligne plus haut ou plus bas.`},{keys:`Entrée, Espace`,action:`Choisit la date. Sur le titre : remonte au panneau des mois, puis des années.`}],rules:[`Chaque date est un bouton nommé en toutes lettres (« mardi 18 août 2026 »), pas par son seul numéro (WCAG 4.1.2).`,`La date choisie porte aria-pressed, la date du jour aria-current=date.`,`Une date hors bornes est indisponible : aria-disabled en vue jour (primitive Reka UI), attribut natif disabled en vue mois et année.`,`La sélection ne repose pas sur la couleur seule : la date choisie passe en gras sur fond plein (WCAG 1.4.1).`,`Une seule date de la grille est dans l'ordre de tabulation : les flèches parcourent les autres.`,`Chaque cible fait 32 par 32 px, au-dessus du minimum de 24 px (WCAG 2.5.8).`,`Le focus clavier est visible (anneau de focus, WCAG 2.4.7).`]},motion:[{trigger:`hover, focus, sélection`,property:`background-color, color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`pression`,property:`transform : la date se comprime à 96 %`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22249:10971`,atoms:[{name:`.calendar_cell`,nodeId:`22249:10405`,variants:13}],variants:12}},yd={$schema:`../../tools/contract/contract.schema.json`,name:`card`,title:`Card`,status:`draft`,category:`layout`,summary:`Surface qui regroupe ce qui se choisit, s'ouvre ou se déplace d'un bloc : un titre, un contenu libre, des actions.`,keywords:[`carte`,`vignette`,`tuile`,`encart`],props:[{name:`size`,category:`size`,type:`enum`,values:[`md`,`lg`,`xl`],default:`lg`,platform:`both`,description:"Marge intérieure de 12, 16 ou 24\xA0px. `md` a aussi un titre de 18\xA0px et un rayon de 16\xA0px, contre 24 et 24."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`active`],default:`default`,platform:`figma`,description:`État à dessiner dans Figma. Dans le code, il vient du navigateur.`},{name:`bordered`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Contour, quand la carte est posée sur un fond blanc.`},{name:`showDivider`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Filet entre l'en-tête et le contenu.`},{name:`title`,category:`content`,type:`string`,platform:`both`,description:`Titre de la carte.`,example:`Vidange et filtre à huile`},{name:`subtitle`,category:`content`,type:`string`,platform:`both`,description:`Une ligne de contexte sous le titre.`,example:`Peugeot 208, demain à 9\xA0h\xA030`},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,description:`Icône dans une pastille, avant le titre.`},{name:`href`,category:`behavior`,type:`string`,platform:`vue`,description:`Rend toute la carte cliquable. Le lien porte le titre, qui devient obligatoire.`},{name:`level`,category:`behavior`,type:`number`,default:2,platform:`vue`,description:`Niveau du titre, de 1 à 6.`}],slots:[{name:`default`,description:`Contenu libre de la carte.`,demo:[`text`,`settings`,`empty`]},{name:`actions`,description:`Une action en regard du titre.`,demo:[`empty`,`trigger`]},{name:`footer`,description:`Actions en bas de la carte.`,demo:[`empty`,`actions`]}],a11y:{element:`div`,keyboard:[{keys:`Tab`,action:`Avec href, donne le focus à la carte en un seul arrêt.`},{keys:`Entrée`,action:`Ouvre le lien.`}],rules:[`Le titre est un vrai titre, au niveau que la page demande (WCAG 1.3.1).`,`Une carte cliquable n'a qu'un lien, nommé par son titre : un lecteur d'écran n'entend pas toute la carte (WCAG 2.4.4). Un bouton de actions ou de footer reste à part ; un contrôle dans le contenu libre serait couvert par le lien.`,`L'anneau de focus entoure la carte entière (WCAG 2.4.7).`,`L'animation est coupée quand la personne demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`survol d'une carte cliquable`,property:`la carte se soulève de 4\xA0px, son ombre grandit`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`pression`,property:`transform : scale(--rt-motion-scale-press)`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`}]},bd={$schema:`../../tools/contract/contract.schema.json`,name:`checkbox`,title:`Checkbox`,status:`draft`,category:`form`,summary:`Case à cocher : un choix qui s'active ou non, seul ou parmi d'autres qui se cumulent.`,keywords:[`case à cocher`,`cocher`,`choix multiple`],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22303:978`,variants:126},props:[{name:`variant`,category:`variant`,type:`enum`,values:[`card`,`row`,`plain`],default:`card`,platform:`both`,description:"`card` : la case est dans une carte, la forme de base, dont toute la surface se clique et se teinte une fois le choix fait. `row` : une ligne légère de liste, teintée au survol et au choix, celle des choix d'un filtre. `plain` : le contrôle et son texte seuls, pour une liste dense."},{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`,`lg`],default:`md`,platform:`both`,description:"Taille du contrôle et du texte : 16, 20 ou 24 px. `sm` sert aux listes denses et aux choix d'un filtre."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,description:"État d'aperçu. En code, les états sont natifs : survol, focus clavier, `disabled`."},{name:`modelValue`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:"Case cochée ou non (`v-model`).",figma:{name:`checked`,type:`VARIANT`}},{name:`indeterminate`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`État « en partie » : la case résume des choix dont certains seulement sont cochés. Elle affiche un tiret.`,figma:{type:`VARIANT`}},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Rend la case indisponible : ni clic, ni focus.`},{name:`invalid`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Signale un choix manquant ou refusé : le contrôle passe en rouge tant qu'il n'est pas coché.`,figma:{type:`VARIANT`}},{name:`labelPosition`,category:`modifier`,type:`enum`,values:[`end`,`start`],default:`end`,platform:`both`,description:"Place du texte : `end`, après le contrôle (défaut) ; `start`, avant lui, le contrôle calé en bout de ligne."},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Prend toute la largeur du parent : dans un formulaire ou une liste, les cartes s'alignent sur les autres champs. Dans Figma, c'est le réglage de largeur du calque.`},{name:`required`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`La case doit être cochée pour valider le formulaire.`},{name:`showLabel`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,description:`Affiche le texte, dans Figma. Masqué, il reste la case seule : celle d'un choix de filtre. En code, ce dessin seul est réservé aux composants du design system (un choix de FilterSelect).`},{name:`showDescription`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,description:"Affiche la description, dans Figma. En code : la prop `description` renseignée."},{name:`showCount`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,description:"Affiche le compteur, dans Figma. En code : la prop `count` renseignée."},{name:`label`,category:`content`,type:`string`,platform:`both`,example:`Recevoir le rappel par SMS`,description:`Texte de la case. Cliquer dessus coche la case.`,figma:{type:`TEXT`}},{name:`description`,category:`content`,type:`string`,platform:`both`,description:`Précision sous le libellé.`,figma:{type:`TEXT`}},{name:`count`,category:`content`,type:`number`,platform:`both`,figma:{type:`TEXT`,default:`12`},description:`Compteur en bout de ligne : le nombre de résultats derrière ce choix, dans un filtre.`},{name:`errorMessage`,category:`content`,type:`string`,platform:`both`,description:"Message affiché sous la case quand `invalid` est vrai.",figma:{type:`TEXT`}},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:"Nom lu par un lecteur d'écran quand la case n'a pas de `label` visible."}],events:[{name:`update:modelValue`,payload:`boolean`,description:`Émis quand la case est cochée ou décochée.`}],a11y:{element:`button dans un label`,role:`checkbox`,keyboard:[{keys:`Tab`,action:`Donne le focus à la case.`},{keys:`Espace`,action:`Coche ou décoche.`}],rules:["La case porte un nom : son `label`, ou `ariaLabel` quand le texte est ailleurs (WCAG 4.1.2).","La description et le message d'erreur sont rattachés à la case (`aria-describedby`).","Une case en erreur l'annonce (`aria-invalid`), et le message dit quoi faire : la couleur ne porte pas seule le sens (WCAG 1.4.1).",`Le texte est cliquable : la cible dépasse les 24 px du contrôle (WCAG 2.5.8).`]},motion:[{trigger:`survol, choix`,property:`background-color, border-color : le contrôle et la carte changent de teinte`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`choix`,property:`stroke-dashoffset : la coche se trace d'un trait`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`pression`,property:`transform : le contrôle se comprime à 96 %`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}]},xd={$schema:`../../tools/contract/contract.schema.json`,name:`date-nav`,title:`DateNav`,status:`draft`,category:`navigation`,summary:`Fait défiler une date ou une période, d'un pas à la fois.`,keywords:[`date précédente`,`date suivante`,`navigation par date`],props:[{name:`variant`,category:`variant`,type:`enum`,values:[`outlined`,`secondary`,`tertiary`,`ghost`],default:`outlined`,platform:`both`,description:"Variante des deux flèches, qui sont des Button en `iconOnly` : `outlined` cerclé, `secondary` teinté, `tertiary` neutre, `ghost` sans fond."},{name:`bordered`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Entoure la barre d'un contour et d'un fond de surface : pour la poser seule sur une page.`},{name:`active`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`,atom:`.day_display`,default:!0},description:`La date devient un bouton sur fond teinté : son clic ouvre le calendrier, où l'on choisit une date ou une période.`},{name:`granularity`,category:`modifier`,type:`enum`,values:[`day`,`month`,`year`],default:`day`,platform:`both`,figma:{atom:`.date_type`},description:`Ce qu'on fait défiler : un jour, un mois ou une année. Règle le format affiché et le pas des flèches.`},{name:`range`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,figma:{type:`VARIANT`,atom:`.date_type`},description:"Affiche une période, dans Figma. En code : la présence de `end`."},{name:`numeric`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`,atom:`.date_type`},description:`Écrit la date en chiffres (13/08/26), pour un espace étroit.`},{name:`editable`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:"La date se tape au clavier (jj/mm/aa). Seulement en chiffres (`numeric`), sur un jour seul : sinon la prop est sans effet."},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Occupe toute la largeur : les flèches aux bords, la date au centre.`},{name:`modelValue`,category:`content`,type:`string`,required:!0,platform:`vue`,example:`2026-08-13`,description:"La date affichée, au format ISO `AAAA-MM-JJ`, pilotée en `v-model`. Avec `end`, c'est le début de la période."},{name:`end`,category:`content`,type:`string`,platform:`vue`,description:"Fin de la période, au format ISO, pilotée en `v-model:end`. Absente, le composant affiche une date seule."},{name:`details`,category:`content`,type:`enum`,values:[`none`,`incrementation`,`label`],default:`none`,platform:`figma`,figma:{atom:`.day_display`},description:"Ce qui suit la date, dans Figma : rien, un compteur ou une étiquette. En code : `badge` ou `tag`."},{name:`badge`,category:`content`,type:`string`,platform:`vue`,description:`Compteur après la date. Accepte aussi un nombre.`},{name:`tag`,category:`content`,type:`string`,platform:`vue`,description:"Étiquette après la date, pour la situer (« Aujourd'hui »). Ignorée si `badge` est fourni."},{name:`calendar`,category:`behavior`,type:`boolean`,default:!0,platform:`vue`,description:"Avec `active`, le clic sur la date ouvre le calendrier intégré. À `false`, seul `open` est émis : l'application ouvre son propre sélecteur."},{name:`min`,category:`behavior`,type:`string`,platform:`vue`,description:`Première date atteignable, au format ISO : la flèche précédente se désactive à cette borne.`},{name:`max`,category:`behavior`,type:`string`,platform:`vue`,description:`Dernière date atteignable, au format ISO : la flèche suivante se désactive à cette borne.`},{name:`locale`,category:`behavior`,type:`string`,default:`fr-FR`,platform:`vue`,description:`Langue du format de date (balise BCP 47).`},{name:`previousLabel`,category:`behavior`,type:`string`,default:`Période précédente`,platform:`vue`,description:`Nom accessible de la flèche précédente.`},{name:`nextLabel`,category:`behavior`,type:`string`,default:`Période suivante`,platform:`vue`,description:`Nom accessible de la flèche suivante.`},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible du groupe (« Jour affiché », « Période du rapport »), quand aucun titre visible ne le nomme.`}],events:[{name:`update:modelValue`,payload:`string`,description:`Émis au clic sur une flèche ou au choix d'une date dans le calendrier, au format ISO.`},{name:`update:end`,payload:`string`,description:"Émis avec `update:modelValue` quand une période est affichée, avec sa nouvelle fin."},{name:`open`,description:"Émis au clic sur la date quand `active`, que le calendrier intégré soit utilisé ou non."}],a11y:{element:`div`,role:`group`,keyboard:[{keys:`Tab`,action:`Passe de la flèche précédente à la date (si elle est active), puis à la flèche suivante.`},{keys:`Entrée, Espace`,action:`Sur une flèche : recule ou avance d'un pas. Sur la date active : ouvre le calendrier.`},{keys:`Chiffres`,action:"Avec `editable` : tape la date, les séparateurs se posent seuls. Entrée valide, Échap annule."},{keys:`Flèche haut, Flèche bas`,action:"Avec `editable`, dans le champ : avance ou recule d'un jour."},{keys:`Échap`,action:`Ferme le calendrier et rend le focus à la date.`}],rules:["Les deux flèches sont des boutons natifs, nommés par `previousLabel` et `nextLabel` : l'icône seule ne suffit pas (WCAG 4.1.2).",`La date est annoncée à chaque changement (aria-live), sans déplacer le focus.`,"Aux bornes `min` et `max`, la flèche porte l'attribut natif disabled et sort de l'ordre de tabulation.",`Chaque cible fait 32 par 32 px, au-dessus du minimum de 24 px (WCAG 2.5.8).`,`Le focus clavier est visible sur les flèches et sur la date active (anneau de focus, WCAG 2.4.7).`,`Le calendrier s'ouvre dans un calque qui prend le focus, se ferme à Échap ou au clic à côté, et rend le focus à la date.`,"La date n'est un bouton que si `active` : inerte, elle reste un texte et ne prend pas le focus.",`Le champ de saisie est nommé avec son format (« Date (jj/mm/aa) ») : le format ne repose pas sur le seul texte d'exemple (WCAG 3.3.2).`,`Une date tapée incomplète, inexistante ou hors bornes n'est pas retenue : le champ reprend la date en cours.`]},motion:[{trigger:`hover, focus`,property:`background-color, color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`pression`,property:`transform : la flèche ou la date active se comprime à 96 %`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`ouverture du calendrier`,property:`opacity, scale : le calendrier grandit depuis la date avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`20971:12873`,atoms:[{name:`.day_display`,nodeId:`20971:10768`},{name:`.date_type`,nodeId:`20971:10828`}]}},Sd={$schema:`../../tools/contract/contract.schema.json`,name:`day-strip`,title:`DayStrip`,status:`draft`,category:`navigation`,summary:`Choisit une date parmi quelques dates voisines, visibles ensemble.`,keywords:[`jours`,`semaine`,`créneau`],tokens:[`--rt-tab-bar-control-border-width-item-md`,`--rt-tab-bar-control-gap-icon-md`,`--rt-tab-bar-control-padding-item-pt-md`,`--rt-tab-bar-control-padding-item-px-md`,`--rt-tab-bar-control-padding-item-pb-md`,`--rt-tab-bar-control-radius-hover-focus-md`,`--rt-tab-bar-item-default-on-surface`,`--rt-tab-bar-item-default-on-surface-hover`,`--rt-tab-bar-item-default-border`,`--rt-tab-bar-item-default-surface-hover`,`--rt-tab-bar-item-active-primary-on-surface`,`--rt-tab-bar-item-active-primary-border`,`--rt-tab-bar-item-disabled-on-surface`],props:[{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,figma:{atom:`.DayStripeItem`},description:"Prévisualise les états d'une date. En code : `:hover`, `:focus-visible` et `disabled` sur l'élément."},{name:`active`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,figma:{type:`VARIANT`,atom:`.DayStripeItem`},description:"Date active, dans Figma. En code : la date du `v-model`."},{name:`modelValue`,category:`modifier`,type:`string`,platform:`vue`,example:`2026-10-13`,description:"La date active, au format ISO `AAAA-MM-JJ`, pilotée en `v-model`. Pour des mois ou des années, n'importe quel jour de la période."},{name:`format`,category:`modifier`,type:`enum`,values:[`day/month/year`,`day/month`,`month/year`,`year`],default:`day/month/year`,platform:`both`,description:"Ce que montre chaque date, et donc le pas entre deux dates : un jour (`day/month/year`, `day/month`), un mois (`month/year`) ou une année (`year`)."},{name:`numeric`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Écrit les dates en chiffres (13/10/2026) : le jour de la semaine disparaît.`},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Les dates se partagent toute la largeur : sur mobile, ou sous un en-tête.`},{name:`showDayName`,category:`content`,type:`boolean`,default:!0,platform:`both`,figma:{type:`VARIANT`},description:`Affiche le jour de la semaine devant la date, quand le format montre des jours.`},{name:`showSublabel`,category:`content`,type:`boolean`,default:!0,platform:`both`,figma:{type:`VARIANT`},description:`Affiche au-dessus de chaque date sa distance à aujourd'hui (« Demain », « Dans 3 jours »).`},{name:`showBadge`,category:`content`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:"Affiche les compteurs des dates, quand `items` en fournit."},{name:`showDayNumber`,category:`content`,type:`boolean`,default:!0,platform:`figma`,figma:{atom:`.DayStripeItem`},description:"Affiche le numéro du jour, dans Figma. En code : réglé par `format`."},{name:`showMonth`,category:`content`,type:`boolean`,default:!0,platform:`figma`,figma:{atom:`.DayStripeItem`},description:"Affiche le mois, dans Figma. En code : réglé par `format`."},{name:`showYear`,category:`content`,type:`boolean`,default:!0,platform:`figma`,figma:{atom:`.DayStripeItem`},description:"Affiche l'année, dans Figma. En code : réglé par `format`."},{name:`sublabel`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.DayStripeItem`},description:"Texte au-dessus de la date, dans Figma. En code : calculé depuis `today`."},{name:`dayName`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.DayStripeItem`},description:`Jour de la semaine, dans Figma. En code : calculé depuis la date.`},{name:`dayNumber`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.DayStripeItem`},description:`Numéro du jour, dans Figma. En code : calculé depuis la date.`},{name:`month`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.DayStripeItem`},description:`Mois, dans Figma. En code : calculé depuis la date.`},{name:`year`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.DayStripeItem`},description:`Année, dans Figma. En code : calculée depuis la date.`},{name:`start`,category:`content`,type:`string`,required:!0,platform:`vue`,example:`2026-10-12`,description:`Première date de la bande, au format ISO. Les suivantes s'en déduisent, un pas après l'autre.`},{name:`count`,category:`content`,type:`number`,default:5,platform:`vue`,description:`Nombre de dates dans la bande.`},{name:`today`,category:`content`,type:`string`,platform:`vue`,example:`2026-10-12`,description:`Date du jour, au format ISO, d'où se calculent les sous-libellés. Absente : la date du navigateur.`},{name:`items`,category:`content`,type:`list`,platform:`vue`,description:`Précisions sur certaines dates : un compteur, une indisponibilité. Une date absente de la liste s'affiche sans.`,item:[{name:`date`,type:`string`,required:!0,description:`La date concernée, au format ISO.`},{name:`badge`,type:`string`,description:"Compteur après la date, affiché avec `showBadge`. Accepte aussi un nombre."},{name:`disabled`,type:`boolean`,description:`Date indisponible.`}],demo:[{date:`2026-10-12`,badge:`4`},{date:`2026-10-13`,badge:`4`},{date:`2026-10-14`,badge:`4`},{date:`2026-10-15`,badge:`4`},{date:`2026-10-16`,badge:`4`}]},{name:`locale`,category:`behavior`,type:`string`,default:`fr-FR`,platform:`vue`,description:`Langue des dates et des sous-libellés (balise BCP 47).`},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible de la bande, quand aucun titre visible ne la nomme.`}],events:[{name:`update:modelValue`,payload:`string`,description:"Émis quand une date devient active, au format ISO (le premier jour du mois ou de l'année selon `format`)."}],a11y:{element:`div`,role:`tablist, chaque date en role=tab`,keyboard:[{keys:`Tab`,action:`Entre dans la bande sur la date active, puis en sort.`},{keys:`Flèche droite, Flèche gauche`,action:`Passe à la date suivante ou précédente, en boucle, et l'active.`},{keys:`Début, Fin`,action:`Va à la première ou à la dernière date.`}],rules:[`La bande porte role=tablist, chaque date role=tab et aria-selected.`,`Une seule date est dans l'ordre de tabulation : les flèches parcourent les autres.`,`La date active ne repose pas sur la couleur seule : l'indicateur épais se place dessous (WCAG 1.4.1).`,`Une date indisponible porte disabled et sort du parcours clavier.`,`Le compteur est lu avec la date.`,`La date active revient dans la zone visible quand la bande défile.`,`Le focus clavier est visible (anneau de focus, WCAG 2.4.7).`]},motion:[{trigger:`hover, focus`,property:`background-color, color, border-radius, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`changement de date`,property:`transform, width : un indicateur unique glisse vers la date active, avec un léger rebond`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`21284:16079`,atoms:[{name:`.DayStripeItem`,nodeId:`21445:8464`,variants:14}],variants:36}},Cd={$schema:`../../tools/contract/contract.schema.json`,name:`drawer`,title:`Drawer`,status:`draft`,category:`overlay`,summary:`Tiroir qui glisse depuis un bord de l'écran pour porter un contenu ou un parcours : en bas sur mobile, à droite sur grand écran.`,keywords:[`tiroir`,`modale`,`modal`,`fenêtre`,`boîte de dialogue`,`dialog`,`panneau latéral`,`bottom sheet`],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22296:565`},props:[{name:`side`,category:`modifier`,type:`enum`,values:[`auto`,`bottom`,`right`],default:`auto`,platform:`both`,description:"Bord d'où sort le tiroir. `auto` : en bas quand la zone fait moins de 768 px de large, à droite au-delà. `bottom` et `right` forcent le bord. Dans Figma : `bottom` ou `right`, `auto` n'a pas de dessin propre.",figma:{values:[`bottom`,`right`],default:`bottom`}},{name:`open`,category:`modifier`,type:`boolean`,platform:`vue`,description:"Pilote l'ouverture (`v-model:open`). Sans lui, le tiroir s'ouvre par son déclencheur.",example:!0},{name:`showHandle`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,description:`Affiche la poignée en haut du tiroir du bas : elle dit qu'il se referme en le tirant vers le bas. Sans effet à droite.`},{name:`showBack`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:"Affiche le bouton de retour dans l'en-tête, pour un parcours en plusieurs étapes. Son clic émet `back`."},{name:`showClose`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,description:`Affiche le bouton de fermeture dans l'en-tête.`},{name:`showDescription`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,description:"Affiche la description, dans Figma. En code : la prop `description` renseignée."},{name:`showFooter`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,description:"Affiche le pied d'actions, dans Figma. En code : le slot `footer` rempli."},{name:`title`,category:`content`,type:`string`,required:!0,platform:`both`,example:`Filtrer les bons`,description:`Titre du tiroir, affiché dans l'en-tête. C'est aussi son nom pour un lecteur d'écran.`,figma:{type:`TEXT`}},{name:`description`,category:`content`,type:`string`,platform:`both`,description:`Phrase d'aide sous le titre.`,figma:{type:`TEXT`}},{name:`backLabel`,category:`behavior`,type:`string`,default:`Retour`,platform:`vue`,description:`Nom du bouton de retour pour un lecteur d'écran.`},{name:`closeLabel`,category:`behavior`,type:`string`,default:`Fermer`,platform:`vue`,description:`Nom du bouton de fermeture pour un lecteur d'écran.`}],slots:[{name:`default`,description:`Contenu du tiroir : une liste de choix, un formulaire, l'étape d'un parcours. Il défile seul quand il dépasse.`,demo:[`settings`,`menu`,`text`]},{name:`footer`,description:`Actions épinglées en bas du tiroir : une action principale, et au besoin une action secondaire avant elle.`,demo:[`actions`,`empty`]},{name:`trigger`,description:"Le bouton qui ouvre le tiroir. Absent, le tiroir se pilote avec `v-model:open`.",demo:`trigger`}],events:[{name:`update:open`,payload:`boolean`,description:`Émis quand le tiroir s'ouvre ou se ferme : bouton de fermeture, Échap, clic sur le voile, glissement.`},{name:`back`,payload:`aucun`,description:`Émis au clic sur le bouton de retour.`}],a11y:{element:`div, ajouté en fin de body ou de la zone bornée`,role:`dialog`,keyboard:[{keys:`Entrée, Espace`,action:`Sur le déclencheur : ouvre le tiroir.`},{keys:`Tab`,action:`Parcourt les éléments du tiroir, sans en sortir.`},{keys:`Échap`,action:`Ferme le tiroir et rend le focus au déclencheur.`}],rules:["Le tiroir est modal : le focus y entre à l'ouverture, y reste, et revient à la fermeture au déclencheur, ou à l'élément qui a ouvert le tiroir par `v-model:open` (WCAG 2.4.3).",`Le titre nomme le tiroir, la description le décrit : les deux sont annoncés à l'ouverture.`,`Le glissement n'est jamais le seul moyen de fermer : Échap, le voile et le bouton de fermeture font la même chose (WCAG 2.5.1).`,`Sans bouton de fermeture, une action du pied de tiroir permet d'en sortir.`,`Les boutons de l'en-tête font 32 px de côté et portent un nom lu (WCAG 2.5.8, 4.1.2).`,`Avec « réduire les animations », le tiroir apparaît et disparaît sans glisser.`]},motion:[{trigger:`ouverture`,property:`translate du tiroir depuis son bord ; opacity du voile`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-standard`},{trigger:`fermeture`,property:`translate du tiroir vers son bord ; opacity du voile`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`glissement`,property:`transform : le tiroir suit le doigt, puis revient ou se ferme`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-standard`}]},wd={$schema:`../../tools/contract/contract.schema.json`,name:`empty-state`,title:`EmptyState`,status:`draft`,category:`feedback`,summary:`Ce qu'on voit quand il n'y a rien à montrer : pourquoi c'est vide, et quoi faire.`,keywords:[`état vide`,`aucun résultat`,`liste vide`],props:[{name:`size`,category:`size`,type:`enum`,values:[`md`,`lg`],default:`lg`,platform:`both`,description:"`lg` occupe un écran ou une grande zone, `md` se glisse dans une carte ou une liste."},{name:`title`,category:`content`,type:`string`,required:!0,platform:`both`,description:`Le fait, dit simplement.`,example:`Rien de prévu aujourd'hui`},{name:`description`,category:`content`,type:`string`,platform:`both`,description:`Pourquoi c'est vide, ou ce qui va remplir cette zone.`,example:`Le prochain est demain à 9\xA0h\xA030, une vidange sur une Peugeot 208.`},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,description:"Icône au-dessus du titre. Le slot `media` la remplace."},{name:`level`,category:`behavior`,type:`number`,default:2,platform:`vue`,description:`Niveau du titre, de 1 à 6.`}],slots:[{name:`media`,description:`Un dessin utile à la place de l'icône : le contenu attendu, en exemple.`},{name:`actions`,description:`L'action qui remplit la zone, et au besoin une seconde.`,demo:[`trigger`,`empty`]}],a11y:{element:`div`,keyboard:[],rules:[`Le titre est un vrai titre, au niveau que la page demande (WCAG 1.3.1).`,`L'icône est décorative et masquée aux lecteurs d'écran.`,`Quand une recherche ou un filtre vide la liste, l'application l'annonce dans sa propre zone status : le composant ne sait pas ce qui a changé (WCAG 4.1.3).`,`L'animation est coupée quand la personne demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`arrivée`,property:`le dessin monte de 16\xA0px`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-bounce`}]},Td={$schema:`../../tools/contract/contract.schema.json`,name:`filter-select`,title:`FilterSelect`,status:`draft`,category:`form`,summary:`Filtre une liste sur un critère : une puce qui ouvre un panneau de choix, unique ou multiple, ou qui s'allume seule quand il n'y a qu'un choix.`,keywords:[`filtre`,`puce`,`chip`,`critère`],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22292:1381`,variants:27,atoms:[{name:`.filter_select_option`,nodeId:`22292:734`,variants:42}]},props:[{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`,`lg`],default:`sm`,platform:`both`,description:"Hauteur de la puce et de ses choix : `sm` (28 px) par défaut, `md` (36 px) et `lg` (44 px) pour des cibles plus larges, au doigt notamment. L'icône, le chevron et la croix grandissent avec la puce."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`active`,`focus`,`disabled`],default:`default`,platform:`figma`,description:"Prévisualise les états de la puce. En code : `:hover`, le panneau ouvert (`active`), `:focus-visible` et la prop `disabled`."},{name:`multiple`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Plusieurs choix à la fois : des cases à cocher, un compteur sur la puce, et la sélection ne s'applique qu'avec « Appliquer ». Sans lui, un seul choix, appliqué au clic.`,figma:{type:`VARIANT`}},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Désactive le filtre.`},{name:`dismissible`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Ajoute une croix à un filtre posé, pour le retirer d'un geste. Sur un filtre à panneau, elle remplace le chevron au survol et au clavier ; sur un filtre sans panneau, elle reste affichée tant qu'il est allumé.`},{name:`showHeader`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Ajoute au panneau un en-tête avec le nom du filtre, le total des compteurs et un bouton de fermeture : quand le panneau s'ouvre loin de sa puce, ou sur mobile.`},{name:`panel`,category:`modifier`,type:`enum`,values:[`auto`,`popover`,`drawer`],default:`auto`,platform:`vue`,description:"Où s'ouvrent les choix. `auto`, la règle par défaut : un tiroir (Drawer) en bas de l'écran quand la zone fait moins de 768 px de large, un panneau ancré au filtre au-delà. `popover` impose le panneau ancré, `drawer` impose le tiroir, quelle que soit la largeur."},{name:`modelValue`,category:`modifier`,type:`string`,platform:`both`,description:"Valeur appliquée, pilotée en `v-model` : la `value` du choix, ou un tableau de `value` avec `multiple`. Vide, le filtre ne filtre rien. Sans `items`, c'est un booléen : la puce est allumée ou éteinte.",example:``,figma:{name:`selected`,type:`VARIANT`}},{name:`open`,category:`modifier`,type:`boolean`,platform:`vue`,description:"Ouvre le panneau, pilotable en `v-model:open`."},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,description:`Nom du critère (« Escales », « Statut »). Avec un choix unique posé, la puce affiche le choix à sa place.`,example:`Statut`,figma:{type:`TEXT`}},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,description:`Icône avant le libellé.`,figma:{type:`BOOLEAN`}},{name:`iconSwap`,category:`content`,type:`component`,platform:`figma`,figma:{type:`INSTANCE_SWAP`},description:"Choix de l'icône dans Figma. En code, c'est la valeur de `leadingIcon`."},{name:`badge`,category:`content`,type:`number`,platform:`vue`,description:`Nombre affiché dans la puce, dans un Badge : des bons affectés, des résultats derrière le filtre. En choix multiple posé, le compteur des choix prend sa place.`},{name:`badgeIntent`,category:`content`,type:`enum`,values:[`default`,`info`,`success`,`warning`,`danger`,`special`],default:`info`,platform:`vue`,description:`Couleur du badge, selon ce que le nombre veut dire.`},{name:`showBadge`,category:`content`,type:`boolean`,default:!1,platform:`figma`,description:"Affiche le badge de la puce, dans Figma. En code : la prop `badge` renseignée."},{name:`showCount`,category:`content`,type:`boolean`,default:!1,platform:`figma`,description:`Affiche le compteur des choix cochés, dans Figma. En code : un choix multiple posé.`},{name:`showChevron`,category:`content`,type:`boolean`,default:!0,platform:`figma`,description:"Affiche le chevron, dans Figma. En code : il disparaît quand `items` a un choix au plus."},{name:`count`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.filter_select_option`},description:"Nombre de résultats d'un choix, dans Figma. En code : champ `count` de chaque élément."},{name:`items`,category:`content`,type:`list`,platform:`vue`,description:`Les choix du filtre, dans l'ordre d'affichage. Sans choix, ou avec un seul, la puce n'a ni chevron ni panneau : elle s'allume et s'éteint au clic.`,item:[{name:`value`,type:`string`,required:!0,description:"Identifiant du choix, renvoyé par le `v-model`."},{name:`label`,type:`string`,required:!0,description:`Libellé du choix.`},{name:`count`,type:`number`,description:`Nombre de résultats pour ce choix, affiché à droite.`},{name:`disabled`,type:`boolean`,description:`Choix indisponible.`}],demo:[{value:`non-envoyee`,label:`Demande non envoyée`,count:3},{value:`en-attente`,label:`En attente d'accord`,count:3},{value:`ok`,label:`BT flotte OK`,count:8},{value:`refuse`,label:`BT flotte refusé`,count:5}]},{name:`clearLabel`,category:`behavior`,type:`string`,default:`Effacer le filtre`,platform:`vue`,description:"Nom accessible de la croix d'un filtre `dismissible`, suivi du nom du critère."},{name:`closeLabel`,category:`behavior`,type:`string`,default:`Fermer`,platform:`vue`,description:`Nom accessible du bouton de fermeture de l'en-tête.`},{name:`resetLabel`,category:`behavior`,type:`string`,default:`Réinitialiser`,platform:`vue`,description:`Libellé du bouton qui décoche tout, en choix multiple.`},{name:`applyLabel`,category:`behavior`,type:`string`,default:`Appliquer`,platform:`vue`,description:`Libellé du bouton qui applique la sélection, en choix multiple.`}],events:[{name:`update:modelValue`,payload:`string | string[] | boolean | undefined`,description:`Émis quand la valeur appliquée change : au clic sur un choix unique, sur « Appliquer » en choix multiple, sur la croix, ou au clic sur une puce sans panneau.`},{name:`update:open`,payload:`boolean`,description:`Émis quand le panneau s'ouvre ou se ferme.`}],a11y:{element:`button, qui ouvre un panneau role=dialog contenant un groupe de boutons radio (choix unique) ou de cases à cocher (choix multiple)`,role:`button (aria-haspopup=dialog, aria-expanded), dialog, radiogroup et radio, ou group et checkbox`,keyboard:[{keys:`Entrée, Espace`,action:`Ouvre le panneau depuis la puce, ou l'allume et l'éteint quand elle n'a pas de panneau. Dans la liste : en choix unique, applique le choix et referme ; en choix multiple, coche ou décoche la case.`},{keys:`Flèche bas, Flèche haut`,action:`En choix unique, passe au choix suivant ou précédent sans rien appliquer : Entrée applique. En choix multiple, Tab passe d'une case à l'autre.`},{keys:`Échap`,action:`Ferme le panneau sans rien appliquer et rend le focus à la puce.`},{keys:`Tab`,action:`Passe de la puce à sa croix, puis, dans le panneau, de la liste aux boutons.`}],rules:[`La puce est un bouton nommé par le critère et les choix posés (« Statut : En attente d'accord »), avec aria-expanded.`,`Les choix sont de vrais Radio (choix unique, role=radiogroup) et Checkbox (choix multiple, dans un role=group nommé par le critère), en ligne légère : chacun porte son rôle, son état et son clavier.`,`Un filtre posé ne repose pas sur la couleur seule : le choix ou le compteur s'affiche dans la puce.`,"Avec `dismissible`, la croix d'un filtre à panneau est un bouton à part, atteignable au clavier, nommé par `clearLabel` et le critère.",`Le focus entre dans le panneau à l'ouverture et revient à la puce à la fermeture.`,`Les textes lus viennent tous de props, pour être traduits.`,`Sans panneau, la puce est un bouton à bascule : elle porte aria-pressed et n'annonce aucun menu.`]},motion:[{trigger:`hover, focus, sélection`,property:`background-color, border-color, color, box-shadow, opacity`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`ouverture du panneau`,property:`transform du chevron (demi-tour) ; opacity et transform du panneau`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}]},Ed={$schema:`../../tools/contract/contract.schema.json`,name:`page-header`,title:`PageHeader`,status:`draft`,category:`layout`,summary:`Bloc de titre d'un écran : un surtitre éventuel, le titre, un sous-titre, et les actions de l'écran en regard.`,keywords:[`titre de page`,`en-tête de page`],props:[{name:`size`,category:`size`,type:`enum`,values:[`md`,`lg`],default:`md`,platform:`both`,description:"`md` pour un écran mobile (titre de 24 px). `lg` pour un grand écran (titre de 32 px, marges plus larges)."},{name:`bordered`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Filet sous le bloc, pour le détacher du contenu.`},{name:`title`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:`Titre de l'écran : ce qu'on y fait ou ce qu'on y voit.`,example:`Bonjour, Camille`},{name:`subtitle`,category:`content`,type:`string`,platform:`both`,figma:{type:`TEXT`},description:`Une phrase de contexte sous le titre.`,example:`Voici votre programme de la journée.`},{name:`overline`,category:`content`,type:`string`,platform:`both`,figma:{type:`TEXT`},description:`Surtitre court au-dessus du titre : la rubrique, l'étape (« Étape 2 sur 4 »).`},{name:`level`,category:`behavior`,type:`number`,default:1,platform:`vue`,description:"Niveau du titre, de 1 à 6. `1` pour le titre de l'écran ; un niveau plus bas pour le titre d'une section."}],slots:[{name:`actions`,description:`Actions de l'écran, en regard du titre : un ou deux boutons.`,demo:[`empty`,`trigger`]}],a11y:{element:`div`,keyboard:[],rules:["Le titre est un vrai titre (`h1` à `h6`) : un écran a un seul titre de niveau 1 (WCAG 1.3.1, 2.4.6).",`Le surtitre est écrit en capitales par le style, pas dans le texte : un lecteur d'écran le lit comme un mot (WCAG 1.3.1).`,`Le sous-titre a un contraste d'au moins 4,5:1 sur le fond (WCAG 1.4.3).`,`L'entrée du texte est coupée quand l'utilisateur demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`changement de titre`,property:`opacity, transform : le texte arrive en glissant de 8 px vers le haut`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`}]},Dd={$schema:`../../tools/contract/contract.schema.json`,name:`popover`,title:`Popover`,status:`draft`,category:`overlay`,summary:`Panneau flottant de contenu libre, avec un pointeur vers son déclencheur.`,keywords:[`panneau flottant`,`menu contextuel`],props:[{name:`side`,category:`modifier`,type:`enum`,values:[`top`,`right`,`bottom`,`left`],default:`top`,platform:`both`,figma:{default:`left`},description:"Côté du panneau qui porte le pointeur, face au déclencheur : `top` place le panneau sous lui."},{name:`align`,category:`modifier`,type:`enum`,values:[`start`,`center`,`end`],default:`center`,platform:`both`,description:`Place du pointeur le long de ce côté : au début, au centre ou à la fin.`},{name:`open`,category:`modifier`,type:`boolean`,platform:`vue`,description:"Avec un déclencheur : pilote l'ouverture depuis le parent, en `v-model:open`. Sans cette prop, le composant gère son ouverture seul."},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible du panneau, quand son contenu n'a pas de titre.`}],slots:[{name:`default`,description:`Contenu du panneau : menu d'actions, réglages, texte.`,figma:`content`,demo:[`settings`,`menu`,`text`,`empty`]},{name:`trigger`,description:`Le bouton qui ouvre le panneau. Présent, le panneau s'ancre à lui et s'ouvre au clic ; absent, le panneau est rendu seul, comme dans Figma.`}],events:[{name:`update:open`,payload:`boolean`,description:`Émis quand le panneau s'ouvre ou se ferme.`}],a11y:{element:`div, ajouté en fin de body quand le panneau est ancré à un déclencheur`,role:`dialog`,keyboard:[{keys:`Entrée, Espace`,action:`Sur le déclencheur : ouvre ou ferme le panneau.`},{keys:`Tab`,action:`Parcourt les éléments du panneau, puis revient au reste de la page.`},{keys:`Échap`,action:`Ferme le panneau et rend le focus au déclencheur.`}],rules:[`Le déclencheur porte aria-expanded et aria-controls : l'état du panneau est annoncé.`,`À l'ouverture, le focus entre dans le panneau ; à la fermeture, il revient au déclencheur (WCAG 2.4.3).`,`Le panneau se ferme avec Échap et au clic en dehors.`,`Le panneau a un nom accessible : un titre dans son contenu, ou la prop ariaLabel.`,`Le déclencheur est un bouton, pas un élément survolé : le panneau ne s'ouvre jamais au survol.`]},motion:[{trigger:`ouverture`,property:`opacity, scale : la bulle grandit depuis le déclencheur avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`fermeture`,property:`opacity, scale`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`17805:10329`}},Od={$schema:`../../tools/contract/contract.schema.json`,name:`radio`,title:`Radio`,status:`draft`,category:`form`,summary:`Groupe de boutons radio : un seul choix parmi quelques-uns, tous visibles.`,keywords:[`bouton radio`,`choix unique`,`option`],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`22303:1664`,variants:15,atoms:[{name:`.radio_item`,nodeId:`22303:1459`,variants:90}]},props:[{name:`variant`,category:`variant`,type:`enum`,values:[`card`,`row`,`plain`],default:`card`,platform:`both`,description:"`card` : chaque choix est une carte, la forme de base, dont toute la surface se clique et se teinte une fois le choix fait. `row` : une ligne légère de liste, teintée au survol et au choix, celle des choix d'un filtre. `plain` : le contrôle et son texte seuls, pour une liste dense."},{name:`size`,category:`size`,type:`enum`,values:[`sm`,`md`,`lg`],default:`md`,platform:`both`,description:"Taille du contrôle et du texte : 16, 20 ou 24 px. `sm` sert aux listes denses et aux choix d'un filtre."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,description:"État d'aperçu. En code, les états sont natifs : survol, focus clavier, `disabled`.",figma:{atom:`.radio_item`}},{name:`modelValue`,category:`modifier`,type:`string`,platform:`vue`,example:`centre`,description:"Valeur du choix coché (`v-model`)."},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Rend tout le groupe indisponible : ni clic, ni focus.`},{name:`invalid`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Signale un choix manquant ou refusé : le contrôle passe en rouge tant qu'il n'est pas coché.`,figma:{type:`VARIANT`,atom:`.radio_item`}},{name:`labelPosition`,category:`modifier`,type:`enum`,values:[`end`,`start`],default:`end`,platform:`both`,description:"Place du texte : `end`, après le contrôle (défaut) ; `start`, avant lui, le contrôle calé en bout de ligne."},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Prend toute la largeur du parent : dans un formulaire ou une liste, les cartes s'alignent sur les autres champs. Dans Figma, c'est le réglage de largeur du calque.`},{name:`selected`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,figma:{type:`VARIANT`,atom:`.radio_item`},description:"Choix coché, dans Figma. En code : le choix dont la valeur est `modelValue`."},{name:`showLabel`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,figma:{atom:`.radio_item`},description:`Affiche le texte du choix, dans Figma. Masqué, il reste le bouton seul : celui d'un choix de filtre.`},{name:`showDescription`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,figma:{atom:`.radio_item`},description:`Affiche la description du choix, dans Figma.`},{name:`showCount`,category:`modifier`,type:`boolean`,default:!1,platform:`figma`,description:"Affiche le compteur, dans Figma. En code : le champ `count` d'un choix renseigné.",figma:{atom:`.radio_item`}},{name:`items`,category:`content`,type:`list`,platform:`vue`,description:`Les choix du groupe.`,item:[{name:`value`,type:`string`,required:!0,description:`Valeur émise quand le choix est coché.`},{name:`label`,type:`string`,required:!0,description:`Texte du choix.`},{name:`description`,type:`string`,description:`Précision sous le libellé.`},{name:`count`,type:`number`,description:`Compteur en bout de ligne : le nombre de résultats derrière ce choix, dans un filtre.`},{name:`disabled`,type:`boolean`,description:`Choix indisponible.`}],demo:[{value:`centre`,label:`En centre`,description:`Vous déposez le véhicule.`},{value:`domicile`,label:`À domicile`,description:`Un technicien se déplace.`},{value:`entreprise`,label:`Sur site`,description:`Pour une flotte.`,disabled:!0}]},{name:`label`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.radio_item`},description:"Texte du choix, dans Figma. En code : champ `label` de chaque élément."},{name:`description`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.radio_item`},description:"Précision sous le libellé, dans Figma. En code : champ `description` de chaque élément."},{name:`count`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.radio_item`},description:"Compteur d'un choix, dans Figma. En code : le champ `count` d'un élément de `items`."},{name:`ariaLabel`,category:`behavior`,type:`string`,default:`Choix`,platform:`vue`,description:`Nom du groupe pour un lecteur d'écran : la question à laquelle les choix répondent.`}],events:[{name:`update:modelValue`,payload:`string`,description:`Émis quand un choix est coché.`}],a11y:{element:`div, un bouton radio natif par choix dans un label`,role:`radiogroup`,keyboard:[{keys:`Tab`,action:`Entre dans le groupe, sur le choix coché ou le premier.`},{keys:`Flèches`,action:`Passent au choix suivant ou précédent et le cochent.`},{keys:`Espace`,action:`Coche le choix qui a le focus.`}],rules:["Le groupe porte un nom (`ariaLabel`) : la question posée (WCAG 4.1.2).",`Un seul arrêt de tabulation pour tout le groupe, les flèches font le reste.`,"Un groupe en erreur l'annonce (`aria-invalid`) : la couleur ne porte pas seule le sens (WCAG 1.4.1).",`Le texte est cliquable : la cible dépasse les 24 px du contrôle (WCAG 2.5.8).`]},motion:[{trigger:`survol, choix`,property:`background-color, border-color : le contrôle et la carte changent de teinte`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`choix`,property:`transform : le point arrive en grossissant, avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`pression`,property:`transform : le contrôle se comprime à 96 %`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`relâchement`,property:`transform : retour à la taille d'origine avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}]},kd={$schema:`../../tools/contract/contract.schema.json`,name:`switch`,title:`Switch`,status:`draft`,category:`form`,summary:`Active ou désactive un réglage, avec effet immédiat.`,keywords:[`interrupteur`,`toggle`,`bascule`,`réglage`],props:[{name:`size`,category:`size`,type:`enum`,values:[`xxs`,`xs`,`sm`],default:`sm`,platform:`both`,figma:{atom:`.toggle`,default:`xxs`},description:`Hauteur du contrôle : 24, 28 ou 32 px. La largeur ne change pas.`},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,figma:{atom:`.toggle`},description:"Prévisualise les états. En code : `:hover`, `:focus-visible` et la prop `disabled`."},{name:`modelValue`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{name:`active`,type:`VARIANT`,atom:`.toggle`,default:!0},description:"Valeur du switch, pilotée en `v-model`. Dans Figma : `active`."},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:"Désactive le switch. Dans Figma : `state=disabled`."},{name:`labelPosition`,category:`modifier`,type:`enum`,values:[`start`,`end`],default:`end`,platform:`both`,description:`Place le libellé avant ou après le contrôle.`},{name:`boldLabel`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Passe le libellé en gras, quand le switch est le titre de sa ligne.`},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Occupe toute la largeur : le contrôle se cale au bord, le libellé prend la place restante. Pour une liste de réglages.`},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:`Libellé du réglage. Toujours fourni : s'il est masqué, il sert de nom accessible.`},{name:`showLabel`,category:`content`,type:`boolean`,default:!0,platform:`both`,description:`Affiche le libellé à côté du contrôle.`},{name:`showIcon`,category:`content`,type:`boolean`,default:!0,platform:`both`,figma:{type:`VARIANT`,atom:`.toggle`},description:`Affiche la coche ou la croix dans le curseur.`}],events:[{name:`update:modelValue`,payload:`boolean`,description:`Émis à chaque bascule, avec la nouvelle valeur.`}],a11y:{element:`button dans un label`,role:`switch`,keyboard:[{keys:`Tab`,action:`Donne le focus au switch.`},{keys:`Espace`,action:`Bascule la valeur.`},{keys:`Entrée`,action:`Bascule la valeur.`}],rules:[`Le contrôle porte role=switch et aria-checked : la valeur est annoncée « activé » ou « désactivé ».`,`Le libellé visible nomme le contrôle et se clique. Masqué, il devient l'aria-label.`,`L'état ne repose pas sur la couleur seule : le curseur change de côté et l'icône passe de la croix à la coche (WCAG 1.4.1).`,`La cible fait au moins 24 par 24 px : la plus petite taille mesure 58 par 24 px (WCAG 2.5.8).`,`Le focus clavier est visible (anneau de focus, WCAG 2.4.7).`,`L'état désactivé utilise l'attribut natif disabled : le switch sort de l'ordre de tabulation.`]},motion:[{trigger:`hover, focus, bascule`,property:`background-color, border-color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`bascule`,property:`transform : le curseur glisse d'un bord à l'autre avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`hover`,property:`margin : le curseur s'affine`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`pression`,property:`width, margin : le curseur se compresse vite, puis reprend sa forme avec un rebond au relâchement`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`18789:9198`,atoms:[{name:`.toggle`,nodeId:`18789:9508`}]}},Ad={$schema:`../../tools/contract/contract.schema.json`,name:`tab-bar`,title:`TabBar`,status:`draft`,category:`navigation`,summary:`Bascule entre des vues de même niveau, une seule visible à la fois.`,keywords:[`onglet`,`tabs`,`vues`],props:[{name:`variant`,category:`variant`,type:`enum`,values:[`primary`,`secondary`],default:`primary`,platform:`both`,figma:{atom:`.TabBarItem`},description:"Couleur de l'onglet actif : `primary` en couleur de marque, `secondary` en neutre foncé, pour une barre de second niveau."},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`,`disabled`],default:`default`,platform:`figma`,figma:{atom:`.TabBarItem`},description:"Prévisualise les états d'un onglet. En code : `:hover`, `:focus-visible` et `disabled` sur l'élément."},{name:`active`,category:`modifier`,type:`boolean`,default:!0,platform:`figma`,figma:{type:`VARIANT`,atom:`.TabBarItem`},description:"Onglet actif, dans Figma. En code : l'onglet dont la `value` est celle du `v-model`."},{name:`modelValue`,category:`modifier`,type:`string`,platform:`vue`,description:"`value` de l'onglet actif, pilotée en `v-model`."},{name:`showIcon`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Affiche les icônes des onglets, quand l'élément en fournit.`},{name:`showBadge`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Affiche les compteurs des onglets, quand l'élément en fournit.`},{name:`showSublabel`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:`Affiche les sous-libellés des onglets, quand l'élément en fournit.`},{name:`fill`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Les onglets se partagent toute la largeur : sur mobile, ou sous un en-tête.`},{name:`label`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.TabBarItem`},description:"Libellé d'un onglet, dans Figma. En code : champ `label` de chaque élément."},{name:`sublabel`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.TabBarItem`},description:"Sous-libellé d'un onglet, dans Figma. En code : champ `sublabel` de chaque élément."},{name:`items`,category:`content`,type:`list`,required:!0,platform:`vue`,description:`Les onglets, dans l'ordre d'affichage.`,item:[{name:`value`,type:`string`,required:!0,description:"Identifiant de l'onglet, renvoyé par le `v-model`."},{name:`label`,type:`string`,required:!0,description:`Libellé, un ou deux mots.`},{name:`sublabel`,type:`string`,description:"Précision sous le libellé, affichée avec `showSublabel`."},{name:`icon`,type:`component`,description:"Icône avant le libellé, affichée avec `showIcon`."},{name:`badge`,type:`string`,description:"Compteur après le libellé, affiché avec `showBadge`. Accepte aussi un nombre."},{name:`disabled`,type:`boolean`,description:`Onglet indisponible.`}],demo:[{value:`1`,label:`Label`,sublabel:`Sublabel`,icon:!0,badge:`4`},{value:`2`,label:`Label`,sublabel:`Sublabel`,icon:!0,badge:`4`},{value:`3`,label:`Label`,sublabel:`Sublabel`,icon:!0,badge:`4`},{value:`4`,label:`Label`,sublabel:`Sublabel`,icon:!0,badge:`4`},{value:`5`,label:`Label`,sublabel:`Sublabel`,icon:!0,badge:`4`}]},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible de la barre, quand aucun titre visible ne la nomme.`}],events:[{name:`update:modelValue`,payload:`string`,description:"Émis quand un onglet devient actif, avec sa `value`."}],a11y:{element:`div`,role:`tablist, chaque onglet en role=tab`,keyboard:[{keys:`Tab`,action:`Entre dans la barre sur l'onglet actif, puis en sort.`},{keys:`Flèche droite, Flèche gauche`,action:`Passe à l'onglet suivant ou précédent, en boucle, et l'active.`},{keys:`Début, Fin`,action:`Va au premier ou au dernier onglet.`}],rules:[`La barre porte role=tablist, chaque onglet role=tab et aria-selected.`,`Un seul onglet est dans l'ordre de tabulation : les flèches parcourent les autres.`,`L'onglet actif ne repose pas sur la couleur seule : l'indicateur épais se place dessous (WCAG 1.4.1).`,`Un onglet indisponible porte disabled et sort du parcours clavier.`,`Les icônes sont décoratives (aria-hidden). Le compteur est lu avec le libellé.`,`Le focus clavier est visible (anneau de focus, WCAG 2.4.7).`]},motion:[{trigger:`hover, focus`,property:`background-color, color, border-radius, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`changement d'onglet`,property:`transform, width : un indicateur unique glisse vers l'onglet choisi, avec un léger rebond`,duration:`--rt-motion-duration-450`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`21334:54551`,atoms:[{name:`.TabBarItem`,nodeId:`21334:54604`,variants:14}]}},jd={$schema:`../../tools/contract/contract.schema.json`,name:`tag`,title:`Tag`,status:`draft`,category:`display`,summary:`Étiquette courte qui qualifie un élément : un statut, une catégorie, un attribut.`,keywords:[`étiquette`,`statut`,`libellé`],props:[{name:`intent`,category:`intent`,type:`enum`,values:[`default`,`info`,`success`,`warning`,`danger`],default:`default`,platform:`both`,description:`Sens porté par la couleur : neutre, information, succès, avertissement, danger.`},{name:`variant`,category:`variant`,type:`enum`,values:[`soft`,`outlined`,`solid`,`ghost`],default:`soft`,platform:`both`,description:"Emphase : `soft` teinté, `outlined` avec contour, `solid` plein, `ghost` sans fond."},{name:`size`,category:`size`,type:`enum`,values:[`xs`,`sm`,`md`],default:`xs`,platform:`both`,description:`Hauteur de l'étiquette : 20, 24 ou 28 px.`},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,figma:{type:`TEXT`},description:`Texte de l'étiquette, un à trois mots.`},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,figma:{type:`BOOLEAN`},description:"Icône avant le texte. Dans Figma : booléen de visibilité, l'icône se choisit avec `iconSwap`."},{name:`iconSwap`,category:`content`,type:`component`,platform:`figma`,figma:{type:`INSTANCE_SWAP`},description:"Choix de l'icône dans Figma. En code, c'est la valeur de `leadingIcon`."}],a11y:{element:`span`,keyboard:[],rules:[`Le tag n'est pas interactif : il ne reçoit pas le focus et ne se clique pas. Un filtre cliquable est un Chip.`,`Le sens ne repose pas sur la couleur seule : le texte dit le statut (« En retard », pas un tag rouge vide) (WCAG 1.4.1).`,`L'icône est décorative et masquée aux lecteurs d'écran (aria-hidden).`,`Le texte a un contraste d'au moins 4,5:1 sur son fond (WCAG 1.4.3).`]},figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`21563:572`}},Md={$schema:`../../tools/contract/contract.schema.json`,name:`text-field`,title:`TextField`,status:`draft`,category:`form`,summary:`Champ de saisie d'une ligne : un libellé, une aide, une valeur, et une erreur qui dit comment la corriger.`,keywords:[`champ de saisie`,`champ texte`,`input`,`saisie`,`recherche`,`mot de passe`,`formulaire`],props:[{name:`size`,category:`size`,type:`enum`,values:[`md`,`lg`],default:`lg`,platform:`both`,description:`Hauteur du champ : 44\xA0px pour un outil dense, 56\xA0px, la taille de base.`},{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`focus`],default:`default`,platform:`figma`,description:`État à dessiner dans Figma. Dans le code, il vient du navigateur.`},{name:`modelValue`,category:`modifier`,type:`string`,default:``,platform:`vue`,description:"Valeur du champ, avec `v-model`."},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Désactive le champ : sa valeur ne part pas avec le formulaire.`},{name:`readonly`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:`Valeur qui se lit et se copie, sans se modifier.`},{name:`invalid`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,description:"Valeur refusée. À poser avec `errorMessage`."},{name:`required`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Champ obligatoire, pour le navigateur et les lecteurs d'écran.`},{name:`label`,category:`content`,type:`string`,platform:`both`,description:`Nom du champ, toujours visible.`,example:`Immatriculation`},{name:`description`,category:`content`,type:`string`,platform:`both`,description:`Aide sous le libellé : le format attendu, où trouver l'information.`,example:`Sur la carte grise, case A.`},{name:`errorMessage`,category:`content`,type:`string`,platform:`both`,description:"Ce qui ne va pas et comment le corriger. Visible avec `invalid`.",example:`Il manque deux lettres, par exemple AB-123-CD.`},{name:`placeholder`,category:`content`,type:`string`,platform:`both`,description:`Exemple de valeur. Ne remplace jamais le libellé.`},{name:`leadingIcon`,category:`content`,type:`component`,platform:`both`,description:`Icône décorative dans le champ, avant la valeur.`},{name:`suffix`,category:`content`,type:`string`,platform:`both`,description:`Unité après la valeur : « km », « € ».`},{name:`type`,category:`behavior`,type:`enum`,values:[`text`,`email`,`tel`,`password`,`search`,`url`],default:`text`,platform:`vue`,description:"Type de l'`input`. `password` ajoute le bouton qui affiche la valeur."},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom du champ quand le libellé n'est pas affiché.`},{name:`revealLabel`,category:`behavior`,type:`string`,default:`Afficher le mot de passe`,platform:`vue`,description:`Nom du bouton qui affiche le mot de passe.`}],events:[{name:`update:modelValue`,payload:`string`,description:`Émis à chaque frappe.`}],a11y:{element:`input dans un div`,keyboard:[{keys:`Tab`,action:`Donne le focus au champ, puis au bouton qui affiche le mot de passe.`},{keys:`Entrée, Espace`,action:`Affiche ou masque le mot de passe quand son bouton a le focus.`}],rules:[`Le libellé est un vrai label relié au champ, visible en permanence (WCAG 1.3.1, 3.3.2).`,`Un champ obligatoire se dit aussi dans son libellé ou en tête du formulaire : required ne montre rien à l'écran (WCAG 3.3.2).`,`L'aide et l'erreur sont reliées au champ (aria-describedby) et l'erreur s'annonce quand elle arrive (WCAG 3.3.1, 4.1.3).`,`Les attributs HTML posés sur le composant vont à l'input : autocomplete, inputmode, name, maxlength (WCAG 1.3.5).`,`L'erreur se lit dans son texte, pas dans la seule couleur du contour (WCAG 1.4.1).`,`Le contour au repos reste sous 3:1, comme les autres contrôles : à régler avec le token de contour (WCAG 1.4.11).`,`L'animation est coupée quand la personne demande moins de mouvement (prefers-reduced-motion).`]},motion:[{trigger:`focus`,property:`contour, fond et anneau`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`arrivée de l'erreur`,property:`hauteur et opacité : le message se déplie`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`},{trigger:`affichage du mot de passe`,property:`le trait de l'œil s'efface`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-standard`}]},Nd={$schema:`../../tools/contract/contract.schema.json`,name:`tooltip`,title:`Tooltip`,status:`draft`,category:`overlay`,summary:`Bulle courte qui nomme ou précise un élément, au survol et au focus.`,keywords:[`infobulle`,`bulle`,`aide`],props:[{name:`side`,category:`modifier`,type:`enum`,values:[`top`,`right`,`bottom`,`left`],default:`bottom`,platform:`both`,figma:{default:`left`},description:"Côté de la bulle qui porte le pointeur, face au déclencheur : `bottom` place la bulle au-dessus de lui."},{name:`align`,category:`modifier`,type:`enum`,values:[`start`,`center`,`end`],default:`center`,platform:`both`,description:`Place du pointeur le long de ce côté : au début, au centre ou à la fin.`},{name:`open`,category:`modifier`,type:`boolean`,platform:`vue`,description:"Avec un déclencheur : pilote l'ouverture depuis le parent, en `v-model:open`. Sans cette prop, le composant gère son ouverture seul."},{name:`disabled`,category:`modifier`,type:`boolean`,default:!1,platform:`vue`,description:`Avec un déclencheur : empêche la bulle de s'ouvrir.`},{name:`label`,category:`content`,type:`string`,required:!0,platform:`both`,description:`Texte de la bulle, une phrase courte.`,figma:{type:`TEXT`,atom:`.type_content`}},{name:`contentType`,category:`content`,type:`enum`,values:[`text`,`slot`],default:`text`,platform:`figma`,figma:{atom:`.type_content`},description:"Dans Figma, choisit entre le texte et le slot de contenu riche. En code : le slot `content` remplace `label`."},{name:`delayDuration`,category:`behavior`,type:`number`,default:300,platform:`vue`,description:`Avec un déclencheur : délai avant ouverture au survol, en millisecondes.`}],slots:[{name:`default`,description:"Contenu riche à la place de `label`, sans élément interactif.",figma:`content`,atom:`.type_content`},{name:`trigger`,description:`L'élément décrit. Présent, la bulle s'ancre à lui et s'ouvre au survol et au focus ; absent, la bulle est rendue seule, comme dans Figma.`}],events:[{name:`update:open`,payload:`boolean`,description:`Émis quand la bulle s'ouvre ou se ferme.`}],a11y:{element:`div, ajouté en fin de body quand la bulle est ancrée à un déclencheur`,role:`tooltip`,keyboard:[{keys:`Tab`,action:`Le focus sur le déclencheur ouvre la bulle, sans délai.`},{keys:`Échap`,action:`Ferme la bulle.`}],rules:[`La bulle est reliée au déclencheur par aria-describedby : son texte est lu après le nom de l'élément.`,`Elle s'ouvre au survol et au focus clavier, jamais au survol seul (WCAG 1.4.13).`,`Elle reste ouverte tant que le pointeur est sur elle et se ferme avec Échap (WCAG 1.4.13).`,`Elle ne contient aucun élément interactif : un contenu cliquable relève du Popover.`,`Le déclencheur est un élément focalisable (bouton, lien, champ).`,`Le texte a un contraste d'au moins 4,5:1 sur la surface de la bulle (WCAG 1.4.3).`]},motion:[{trigger:`ouverture`,property:`opacity, scale : la bulle grandit depuis le déclencheur avec un léger rebond`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`},{trigger:`fermeture`,property:`opacity, scale`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`17770:24249`,atoms:[{name:`.type_content`,nodeId:`17770:25893`}]}},Pd={$schema:`../../tools/contract/contract.schema.json`,name:`tree-view`,title:`TreeView`,status:`draft`,category:`navigation`,summary:`Présente une arborescence dont chaque nœud se déplie pour montrer ses enfants.`,keywords:[`arbre`,`arborescence`,`dossiers`,`hiérarchie`],props:[{name:`state`,category:`state`,type:`enum`,values:[`default`,`hover`,`active`,`focus`,`disabled`],default:`default`,platform:`figma`,figma:{atom:`.tree_item`,values:[`default`,`hover`,`active`,`disabled`]},description:"Prévisualise les états d'une ligne. En code : `:hover`, la ligne choisie ou dépliée, et `disabled` sur l'élément. L'état `focus` n'est pas encore dessiné dans Figma."},{name:`outlined`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,figma:{type:`VARIANT`,atom:`.tree_item`},description:`Contour autour de chaque ligne. Sans contour, l'arbre est plus léger, pour un panneau dense.`},{name:`expanded`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`VARIANT`},description:"Déplie l'arbre à l'affichage, jusqu'au niveau donné par `level`. L'utilisateur ouvre et ferme ensuite chaque nœud."},{name:`level`,category:`modifier`,type:`enum`,values:[`1`,`2`,`3`,`4`,`5`],default:`1`,platform:`both`,description:"Nombre de niveaux visibles quand `expanded` est posé : `2` montre les racines et leurs enfants. Au-delà du deuxième niveau, seule la première branche de chaque niveau s'ouvre."},{name:`modelValue`,category:`modifier`,type:`string`,platform:`vue`,description:"`id` de la ligne choisie, pilotée en `v-model`, pour un arbre qui sert à choisir. Seule une ligne sans enfant se choisit : une ligne qui a des enfants se déplie."},{name:`showIcon`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,figma:{type:`BOOLEAN`,atom:`.tree_item`},description:`Affiche l'icône des lignes, quand l'élément en fournit une.`},{name:`showChevron`,category:`modifier`,type:`boolean`,default:!0,platform:`both`,figma:{type:`BOOLEAN`,atom:`.tree_item`},description:`Affiche le chevron des lignes qui ont des enfants.`},{name:`showDescription`,category:`modifier`,type:`boolean`,default:!1,platform:`both`,figma:{type:`BOOLEAN`,atom:`.tree_item`},description:`Affiche la description sous le libellé, quand l'élément en fournit une : les lignes sont plus hautes.`},{name:`label`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.tree_item`},description:"Libellé d'une ligne, dans Figma. En code : champ `label` de chaque élément."},{name:`description`,category:`content`,type:`string`,platform:`figma`,figma:{type:`TEXT`,atom:`.tree_item`},description:"Description d'une ligne, dans Figma. En code : champ `description` de chaque élément."},{name:`items`,category:`content`,type:`list`,required:!0,platform:`vue`,description:`Les nœuds racine, dans l'ordre d'affichage. Chaque nœud porte ses enfants.`,item:[{name:`id`,type:`string`,required:!0,description:"Identifiant du nœud, unique dans l'arbre, renvoyé par le `v-model`."},{name:`label`,type:`string`,required:!0,description:`Libellé, quelques mots.`},{name:`description`,type:`string`,description:"Précision sous le libellé, affichée avec `showDescription`."},{name:`icon`,type:`component`,description:"Icône avant le libellé, affichée avec `showIcon`."},{name:`disabled`,type:`boolean`,description:`Ligne indisponible.`},{name:`children`,type:`list`,description:`Nœuds enfants, de même forme.`}],demo:[{id:`1`,label:`Label`,description:`Description`,icon:!0,children:[{id:`1.1`,label:`Label`,description:`Description`,icon:!0,children:[{id:`1.1.1`,label:`Label`,description:`Description`,icon:!0,children:[{id:`1.1.1.1`,label:`Label`,description:`Description`,icon:!0,children:[{id:`1.1.1.1.1`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.1.1.2`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.1.1.3`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.1.1.4`,label:`Label`,description:`Description`,icon:!0}]},{id:`1.1.1.2`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.1.3`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.1.4`,label:`Label`,description:`Description`,icon:!0}]},{id:`1.1.2`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.3`,label:`Label`,description:`Description`,icon:!0},{id:`1.1.4`,label:`Label`,description:`Description`,icon:!0}]},{id:`1.2`,label:`Label`,description:`Description`,icon:!0},{id:`1.3`,label:`Label`,description:`Description`,icon:!0},{id:`1.4`,label:`Label`,description:`Description`,icon:!0}]}]},{name:`ariaLabel`,category:`behavior`,type:`string`,platform:`vue`,description:`Nom accessible de l'arbre, quand aucun titre visible ne le nomme.`}],events:[{name:`update:modelValue`,payload:`string`,description:"Émis quand une ligne sans enfant est choisie, avec son `id`."}],a11y:{element:`ul`,role:`tree, chaque ligne en role=treeitem`,keyboard:[{keys:`Tab`,action:`Entre dans l'arbre sur une seule ligne, puis en sort.`},{keys:`Flèche bas, Flèche haut`,action:`Passe à la ligne visible suivante ou précédente.`},{keys:`Flèche droite`,action:`Déplie la ligne, puis va à son premier enfant.`},{keys:`Flèche gauche`,action:`Replie la ligne, puis remonte à son parent.`},{keys:`Entrée, Espace`,action:`Déplie ou replie une ligne qui a des enfants, choisit une ligne qui n'en a pas.`},{keys:`Début, Fin`,action:`Va à la première ou à la dernière ligne visible.`}],rules:[`L'arbre porte role=tree, chaque ligne role=treeitem, aria-level et aria-expanded quand elle a des enfants.`,`Une seule ligne est dans l'ordre de tabulation : les flèches parcourent les autres.`,`La ligne choisie porte aria-selected ; elle ne repose pas sur la couleur seule : son libellé reste lisible et le chevron dit ce qui s'ouvre.`,`Une ligne indisponible porte aria-disabled et ne répond ni au clic ni au clavier.`,`Les icônes, les chevrons et les traits de liaison sont décoratifs (aria-hidden).`,`Le focus clavier est visible (anneau de focus, WCAG 2.4.7).`]},motion:[{trigger:`hover, focus, sélection`,property:`background-color, color, box-shadow`,duration:`--rt-motion-duration-150`,easing:`--rt-motion-easing-standard`},{trigger:`ouverture d'un nœud`,property:`transform du chevron (demi-tour) ; opacity et transform des lignes qui apparaissent`,duration:`--rt-motion-duration-300`,easing:`--rt-motion-easing-bounce`}],figma:{fileKey:`zTOrsaTZ0I7JHoBg7bC46z`,nodeId:`18916:7975`,variants:6,atoms:[{name:`.tree_item`,nodeId:`18914:1307`,variants:7}]}},Fd={class:`rt-button__label`},Id=L({__name:`Button`,props:{intent:{default:`default`},variant:{default:`primary`},size:{default:`md`},iconOnly:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},label:{},leadingIcon:{},trailingIcon:{},type:{default:`button`},href:{},ariaLabel:{}},setup(e){let t=e,n=X(()=>t.iconOnly&&!!(t.leadingIcon??t.trailingIcon)),r=X(()=>t.ariaLabel??(n.value?t.label:void 0)),i=X(()=>!!t.href&&!t.disabled);return(t,a)=>(H(),W(R(i.value?`a`:`button`),{class:j([`rt-button`,[`rt-button--${e.intent}`,`rt-button--${e.variant}`,`rt-button--${e.size}`,{"rt-button--icon-only":n.value}]]),href:i.value?e.href:void 0,type:i.value?void 0:e.type,disabled:i.value?void 0:e.disabled,"aria-label":r.value},{default:F(()=>[n.value?(H(),W(R(e.leadingIcon??e.trailingIcon),{key:0,class:`rt-button__icon`,"aria-hidden":`true`})):(H(),U(V,{key:1},[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-button__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,Fd,M(e.label),1),e.trailingIcon?(H(),W(R(e.trailingIcon),{key:1,class:`rt-button__icon`,"aria-hidden":`true`})):J(``,!0)],64))]),_:1},8,[`class`,`href`,`type`,`disabled`,`aria-label`]))}}),Ld={class:`rt-app-bar__leading`},Rd={class:`rt-app-bar__actions`},zd=L({__name:`AppBar`,props:{bordered:{type:Boolean,default:!1},heading:{type:Boolean,default:!1},showBack:{type:Boolean,default:!1},title:{},logo:{},backLabel:{default:`Retour`}},emits:[`back`],setup(e,{emit:t}){let n=t,r=()=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},[Z(`path`,{d:`m15 18-6-6 6-6`})]);return(t,i)=>(H(),U(`header`,{class:j([`rt-app-bar`,{"rt-app-bar--bordered":e.bordered}])},[G(`div`,Ld,[e.showBack?(H(),W(Id,{key:0,variant:`ghost`,size:`md`,"icon-only":``,"leading-icon":r,label:e.backLabel,onClick:i[0]||=e=>n(`back`)},null,8,[`label`])):e.logo?(H(),W(R(e.logo),{key:1,class:`rt-app-bar__logo`,"aria-hidden":`true`})):J(``,!0)]),(H(),W(R(e.heading?`h1`:`div`),{key:e.title,class:`rt-app-bar__title`},{default:F(()=>[q(M(e.title),1)]),_:1})),G(`div`,Rd,[B(t.$slots,`actions`)])],2))}}),Bd=[`role`,`aria-label`],Vd=L({__name:`Badge`,props:{intent:{default:`default`},variant:{default:`soft`},size:{default:`md`},count:{},max:{default:99},ariaLabel:{}},setup(e){let t=e,n=X(()=>t.count>t.max?`${t.max}+`:String(t.count));return(t,r)=>(H(),U(`span`,{class:j([`rt-badge`,[`rt-badge--${e.intent}`,`rt-badge--${e.variant}`,`rt-badge--${e.size}`]]),role:e.ariaLabel?`img`:void 0,"aria-label":e.ariaLabel},M(n.value),11,Bd))}}),Hd=[`aria-label`],Ud=[`data-state`],Wd={class:`rt-bottom-nav__mark`},Gd={key:0,class:`rt-bottom-nav__label`},Kd=L({__name:`BottomNav`,props:{modelValue:{},floating:{type:Boolean,default:!1},showLabel:{type:Boolean,default:!0},items:{},ariaLabel:{default:`Navigation principale`}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=X(()=>n.items.findIndex(e=>e.value===n.modelValue)),i=t;return(t,n)=>(H(),U(`nav`,{class:j([`rt-bottom-nav`,{"rt-bottom-nav--icons":!e.showLabel,"rt-bottom-nav--floating":e.floating}]),"aria-label":e.ariaLabel,style:A({"--_count":e.items.length,"--_index":Math.max(r.value,0)})},[G(`span`,{class:`rt-bottom-nav__indicator`,"data-state":r.value<0?`hidden`:`visible`,"aria-hidden":`true`},null,8,Ud),(H(!0),U(V,null,z(e.items,t=>(H(),W(R(t.href&&!t.disabled?`a`:`button`),{key:t.value,class:`rt-bottom-nav__item`,type:t.href&&!t.disabled?void 0:`button`,href:t.href&&!t.disabled?t.href:void 0,disabled:t.disabled&&!t.href?!0:void 0,"aria-disabled":t.disabled?`true`:void 0,"aria-current":t.value===e.modelValue?`page`:void 0,"aria-label":e.showLabel?void 0:t.label,"data-state":t.value===e.modelValue?`active`:`inactive`,onClick:e=>t.disabled||i(`update:modelValue`,t.value)},{default:F(()=>[G(`span`,Wd,[t.icon?(H(),W(R(t.icon),{key:0,class:`rt-bottom-nav__icon`,"aria-hidden":`true`})):J(``,!0),t.badge===void 0?J(``,!0):(H(),W(Vd,{key:1,class:`rt-bottom-nav__badge`,intent:`danger`,variant:`solid`,size:`sm`,count:t.badge},null,8,[`count`]))]),e.showLabel?(H(),U(`span`,Gd,M(t.label),1)):J(``,!0)]),_:2},1032,[`type`,`href`,`disabled`,`aria-disabled`,`aria-current`,`aria-label`,`data-state`,`onClick`]))),128))],14,Hd))}}),qd={key:0,class:`rt-page-header__overline`},Jd={key:1,class:`rt-page-header__subtitle`},Yd={key:0,class:`rt-page-header__actions`},Xd=L({__name:`PageHeader`,props:{size:{default:`md`},bordered:{type:Boolean,default:!1},title:{},subtitle:{},overline:{},level:{default:1}},setup(e){return(t,n)=>(H(),U(`div`,{class:j([`rt-page-header`,[`rt-page-header--${e.size}`,{"rt-page-header--bordered":e.bordered}]])},[(H(),U(`div`,{key:e.title,class:`rt-page-header__text`},[e.overline?(H(),U(`p`,qd,M(e.overline),1)):J(``,!0),(H(),W(R(`h${e.level}`),{class:`rt-page-header__title`},{default:F(()=>[q(M(e.title),1)]),_:1})),e.subtitle?(H(),U(`p`,Jd,M(e.subtitle),1)):J(``,!0)])),t.$slots.actions?(H(),U(`div`,Yd,[B(t.$slots,`actions`)])):J(``,!0)],2))}}),Zd={class:`mobile-header`},Qd={key:0,class:`mobile-navigator`},$d={class:`mobile-content`},ef={class:`mobile-nav`},tf=L({__name:`MobileFrame`,props:{activeTab:{default:`Agenda`},solidHeader:{type:Boolean,default:!1},section:{default:`Mon espace`},title:{default:`Bonjour, Camille`},subtitle:{default:`Voici votre programme de la journée.`}},setup(e){let t=[{value:`Accueil`,label:`Accueil`,icon:Ic},{value:`Agenda`,label:`Agenda`,icon:bc},{value:`Activité`,label:`Activité`,icon:hc},{value:`Profil`,label:`Profil`,icon:Qc}],n=e,r=N(n.activeTab);return I(()=>n.activeTab,e=>r.value=e),(n,i)=>(H(),U(`div`,{class:j([`mobile-context`,{"mobile-context--solid":e.solidHeader}]),"data-rt-boundary":``},[i[4]||=ao(`<div class="mobile-status"><span class="mobile-time">9:41</span><span class="dynamic-island"></span><div class="mobile-indicators"><span class="cellular"><i></i><i></i><i></i><i></i></span><span class="wifi"></span><span class="battery"><i></i></span></div></div>`,1),G(`div`,Zd,[B(n.$slots,`appbar`,{},()=>[K(zd,{title:e.section,"show-back":``},{actions:F(()=>[B(n.$slots,`action`,{},()=>[i[1]||=G(`span`,{class:`mobile-appbar__avatar`,"aria-hidden":`true`},`CM`,-1)])]),_:3},8,[`title`])]),B(n.$slots,`header`,{},()=>[K(Xd,{title:e.title,subtitle:e.subtitle,level:2},null,8,[`title`,`subtitle`])])]),n.$slots.default?(H(),U(`div`,Qd,[B(n.$slots,`default`)])):J(``,!0),G(`div`,$d,[B(n.$slots,`content`,{},()=>[i[3]||=G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`Votre agenda`),G(`span`,null,`3 événements`)],-1),(H(),U(V,null,z([[`09:30`,`Point équipe produit`],[`11:00`,`Revue des maquettes`],[`14:30`,`Atelier planification`]],([e,t])=>G(`div`,{key:e,class:`agenda-row`},[G(`span`,null,M(e),1),G(`div`,null,[G(`strong`,null,M(t),1),i[2]||=G(`small`,null,`Paris · 45 min`,-1)])])),64))])]),G(`div`,ef,[B(n.$slots,`nav`,{},()=>[K(Kd,{modelValue:r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e,items:t},null,8,[`modelValue`])])]),i[5]||=G(`span`,{class:`home-indicator`},null,-1)],2))}});function nf(e){return typeof e==`string`?`'${e}'`:new sf().serialize(e)}var rf=` _-,;:!?.'"()[]{}@*/\\&#%\`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz`,af=(function(){let e=new Uint8Array(128);for(let t=0;t<69;t++)e[rf.charCodeAt(t)]=t+1;for(let t=65;t<=90;t++)e[t]=e[t+32];return e})();function of(e,t){if(e===t)return 0;let n=Math.min(e.length,t.length),r=0;for(let i=0;i<n;i++){let n=e.charCodeAt(i),a=t.charCodeAt(i);if(n===a)continue;let o=n<128&&af[n]?af[n]:n+128,s=a<128&&af[a]?af[a]:a+128;if(o!==s)return o<s?-1:1;r===0&&(r=n>a?-1:1)}return e.length===t.length?r:e.length<t.length?-1:1}var sf=(function(){class e{#e=new Map;compare(e,t){let n=typeof e,r=typeof t;return n===`string`&&r===`string`?of(e,t):n===`number`&&r===`number`?e-t:of(this.serialize(e,!0),this.serialize(t,!0))}serialize(e,t){if(e===null)return`null`;switch(typeof e){case`string`:return t?e:`'${e}'`;case`bigint`:return`${e}n`;case`object`:return this.$object(e);case`function`:return this.$function(e)}return String(e)}serializeObject(e){let t=Object.prototype.toString.call(e);if(t!==`[object Object]`)return this.serializeBuiltInType(t.length<10?`unknown:${t}`:t.slice(8,-1),e);let n=e.constructor,r=n===Object||n===void 0?``:n.name;if(r!==``&&globalThis[r]===n)return this.serializeBuiltInType(r,e);if(`toJSON`in e&&typeof e.toJSON==`function`){let t=e.toJSON();return r+(typeof t==`object`&&t?this.$object(t):`(${this.serialize(t)})`)}let i=Object.keys(e).sort(of),a=`${r}{`;for(let t=0;t<i.length;t++){let n=i[t];a+=`${n}:${this.serialize(e[n])}`,t<i.length-1&&(a+=`,`)}return a+`}`}serializeBuiltInType(e,t){let n=this[`$`+e];if(n)return n.call(this,t);if(typeof t.entries==`function`)return this.serializeObjectEntries(e,t.entries());throw Error(`Cannot serialize ${e}`)}serializeObjectEntries(e,t){let n=Array.from(t).sort((e,t)=>this.compare(e[0],t[0])),r=`${e}{`;for(let e=0;e<n.length;e++){let[t,i]=n[e];r+=`${this.serialize(t,!0)}:${this.serialize(i)}`,e<n.length-1&&(r+=`,`)}return r+`}`}$object(e){let t=this.#e.get(e);return t===void 0&&(this.#e.set(e,`#${this.#e.size}`),t=this.serializeObject(e),this.#e.set(e,t)),t}$function(e){let t=Function.prototype.toString.call(e);return t.slice(-15)===`[native code] }`?`${e.name||``}()[native]`:`${e.name}(${e.length})${t.replace(/\s*\n\s*/g,``)}`}$Array(e){let t=`[`;for(let n=0;n<e.length;n++)t+=this.serialize(e[n]),n<e.length-1&&(t+=`,`);return t+`]`}$Date(e){try{return`Date(${e.toISOString()})`}catch{return`Date(null)`}}$ArrayBuffer(e){return`ArrayBuffer[${new Uint8Array(e).join(`,`)}]`}$Set(e){return`Set${this.$Array(Array.from(e).sort((e,t)=>this.compare(e,t)))}`}$Map(e){return this.serializeObjectEntries(`Map`,e.entries())}}for(let t of[`Error`,`RegExp`,`URL`])e.prototype[`$`+t]=function(e){return`${t}(${e})`};for(let t of[`Int8Array`,`Uint8Array`,`Uint8ClampedArray`,`Int16Array`,`Uint16Array`,`Int32Array`,`Uint32Array`,`Float32Array`,`Float64Array`])e.prototype[`$`+t]=function(e){return`${t}[${e.join(`,`)}]`};for(let t of[`BigInt64Array`,`BigUint64Array`])e.prototype[`$`+t]=function(e){return`${t}[${e.join(`n,`)}${e.length>0?`n`:``}]`};return e})();function cf(e,t){return e===t||nf(e)===nf(t)}function lf(e,t,n){let r=e.findIndex(e=>cf(e,t)),i=e.findIndex(e=>cf(e,n));if(r===-1||i===-1)return[];let[a,o]=[r,i].sort((e,t)=>e-t);return e.slice(a,o+1)}var uf=`2.12.0`;function df(e,t){return t??(typeof e==`string`?`${e}Context`:e.join(`/`))}function ff(e,t){return[n=>{let r=rr(t,n);if(r||r===null)return r;throw Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e)?`one of the following components: ${e.join(`, `)}`:`\`${e}\``}`)},e=>(nr(t,e),e)]}function pf(e,t,n){return ff(t,Symbol.for(`reka-ui@${e}:${df(t,n)}`))}function mf(e,t){return pf(uf,e,t)}function hf(e){return typeof e==`string`&&!e.includes(`-`)}function gf(e,t,n){return!n&&t!==`template`&&hf(t)?e||void 0:e}var _f=[`button`,`input`,`select`,`textarea`,`fieldset`,`option`,`optgroup`];function vf(e,t){let n=t.disabled;return n!=null&&n!==!1&&t[`aria-disabled`]===void 0&&t.ariaDisabled===void 0&&hf(e)&&e!==`template`&&!_f.includes(e)?`true`:void 0}function yf(){let e=document.activeElement;if(e==null)return null;for(;e!=null&&e.shadowRoot!=null&&e.shadowRoot.activeElement!=null;)e=e.shadowRoot.activeElement;return e}function bf(e,t,n){let r=n.originalEvent.target,i=new CustomEvent(e,{bubbles:!1,cancelable:!0,detail:n});t&&r.addEventListener(e,t,{once:!0}),r.dispatchEvent(i)}function xf(e){if(typeof window>`u`||typeof e!=`object`||!e)return!1;let t=e.ownerDocument?.defaultView??window;return e instanceof HTMLElement||e instanceof t.HTMLElement}function Sf(e){return e==null}function Cf(e,t){return Sf(e)?!1:Array.isArray(e)?e.some(e=>cf(e,t)):cf(e,t)}function wf(e,t){return je()?(Me(e,t),!0):!1}function Tf(){let e=new Set,t=t=>{e.delete(t)};return{on:n=>{e.add(n);let r=()=>t(n);return wf(r),{off:r}},off:t,trigger:(...t)=>Promise.all(Array.from(e).map(e=>e(...t))),clear:()=>{e.clear()}}}function Ef(e){let t=!1,n,r=Ae(!0);return((...i)=>(t||=(n=r.run(()=>e(...i)),!0),n))}var Df=typeof window<`u`&&typeof document<`u`;typeof WorkerGlobalScope<`u`&&globalThis instanceof WorkerGlobalScope;var Of=e=>e!==void 0,kf=Object.prototype.toString,Af=e=>kf.call(e)===`[object Object]`,jf=Mf();function Mf(){var e,t;return Df&&!!((e=window)!=null&&(e=e.navigator)!=null&&e.userAgent)&&(/iP(?:ad|hone|od)/.test(window.navigator.userAgent)||((t=window)==null||(t=t.navigator)==null?void 0:t.maxTouchPoints)>2&&/iPad|Macintosh/.test(window?.navigator.userAgent))}function Nf(e){return Array.isArray(e)?e:[e]}function Pf(e){return e||go()}function Ff(e){if(!Df)return e;let t=0,n,r,i=()=>{--t,r&&t<=0&&(r.stop(),n=void 0,r=void 0)};return((...a)=>(t+=1,r||(r=Ae(!0),n=r.run(()=>e(...a))),wf(i),n))}function If(e){return Kt(on(e)?new Proxy({},{get(t,n,r){return P(Reflect.get(e.value,n,r))},set(t,n,r){return on(e.value[n])&&!on(r)?e.value[n].value=r:e.value[n]=r,!0},deleteProperty(t,n){return Reflect.deleteProperty(e.value,n)},has(t,n){return Reflect.has(e.value,n)},ownKeys(){return Object.keys(e.value)},getOwnPropertyDescriptor(){return{enumerable:!0,configurable:!0}}}):e)}function Lf(e){return If(X(e))}function Rf(e,...t){let n=t.flat(),r=n[0];return Lf(()=>Object.fromEntries(typeof r==`function`?Object.entries(gn(e)).filter(([e,t])=>!r(dn(t),e)):Object.entries(gn(e)).filter(e=>!n.includes(e[0]))))}function zf(e,t=1e4){return hn((n,r)=>{let i=dn(e),a,o=()=>setTimeout(()=>{i=dn(e),r()},dn(t));return wf(()=>{clearTimeout(a)}),{get(){return n(),i},set(e){i=e,r(),clearTimeout(a),a=o()}}})}function Bf(e,t){Pf(t)&&li(e,t)}function Vf(e,t,n={}){let{immediate:r=!0,immediateCallback:i=!1}=n,a=sn(!1),o;function s(){o&&=(clearTimeout(o),void 0)}function c(){a.value=!1,s()}function l(...n){i&&e(),s(),a.value=!0,o=setTimeout(()=>{a.value=!1,o=void 0,e(...n)},dn(t))}return r&&(a.value=!0,Df&&l()),wf(c),{isPending:Yt(a),start:l,stop:c}}function Hf(e,t,n){return I(e,t,{...n,immediate:!0})}var Uf=Df?window:void 0;Df&&window.document,Df&&window.navigator,Df&&window.location;function Wf(e){let t=dn(e);return t?.$el??t}function Gf(...e){let t=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)),n=X(()=>{let t=Nf(dn(e[0])).filter(e=>e!=null);return t.every(e=>typeof e!=`string`)?t:void 0});return Hf(()=>[n.value?.map(e=>Wf(e))??[Uf].filter(e=>e!=null),Nf(dn(n.value?e[1]:e[0])),Nf(P(n.value?e[2]:e[1])),dn(n.value?e[3]:e[2])],([e,n,r,i],a,o)=>{if(!e?.length||!n?.length||!r?.length)return;let s=Af(i)?{...i}:i,c=e.flatMap(e=>n.flatMap(n=>r.map(r=>t(e,n,r,s))));o(()=>{c.forEach(e=>e())})},{flush:`post`})}function Kf(){let e=sn(!1),t=go();return t&&oi(()=>{e.value=!0},t),e}function qf(e){let t=Kf();return X(()=>(t.value,!!e()))}function Jf(e){return typeof e==`function`?e:typeof e==`string`?t=>t.key===e:Array.isArray(e)?t=>e.includes(t.key):()=>!0}function Yf(...e){let t,n,r={};e.length===3?(t=e[0],n=e[1],r=e[2]):e.length===2?typeof e[1]==`object`?(t=!0,n=e[0],r=e[1]):(t=e[0],n=e[1]):(t=!0,n=e[0]);let{target:i=Uf,eventName:a=`keydown`,passive:o=!1,dedupe:s=!1}=r,c=Jf(t);return Gf(i,a,e=>{e.repeat&&dn(s)||c(e)&&n(e)},o)}function Xf(e){return JSON.parse(JSON.stringify(e))}function Zf(e,t,n={}){let{window:r=Uf,...i}=n,a,o=qf(()=>r&&`ResizeObserver`in r),s=()=>{a&&=(a.disconnect(),void 0)},c=I(X(()=>{let t=dn(e);return Array.isArray(t)?t.map(e=>Wf(e)):[Wf(t)]}),e=>{if(s(),o.value&&r){a=new ResizeObserver(t);for(let t of e)t&&a.observe(t,i)}},{immediate:!0,flush:`post`}),l=()=>{s(),c()};return wf(l),{isSupported:o,stop:l}}function Qf(e,t,n,r={}){var i,a;let{clone:o=!1,passive:s=!1,eventName:c,deep:l=!1,defaultValue:u,shouldEmit:d}=r,f=go(),p=n||f?.emit||(f==null||(i=f.$emit)==null?void 0:i.bind(f))||(f==null||(a=f.proxy)==null||(a=a.$emit)==null?void 0:a.bind(f?.proxy)),m=c;t||=`modelValue`,m||=`update:${t.toString()}`;let h=e=>o?typeof o==`function`?o(e):Xf(e):e,g=()=>Of(e[t])?h(e[t]):u,_=e=>{d?d(e)&&p(m,e):p(m,e)};if(s){let n=N(g()),r=!1;return I(()=>e[t],e=>{r||(r=!0,n.value=h(e),Bn(()=>r=!1))}),I(n,n=>{!r&&(n!==e[t]||l)&&_(n)},{deep:l}),n}return X({get(){return g()},set(e){_(e)}})}function $f(e){return e?e.flatMap(e=>e.type===V?$f(e.children):[e]):[]}var ep=Object.freeze({calendarLabel:`Event Date`,calendarPrev:`Previous page`,calendarNext:`Next page`,carouselRoleDescription:`carousel`,carouselSlideRoleDescription:`slide`,carouselSlideLabel:`{index} of {total}`,carouselPrev:`Previous slide`,carouselNext:`Next slide`,carouselIndicatorGroup:`Choose slide to display`,carouselIndicator:`Go to slide {index}`,carouselIndicatorTab:`Slide {index}`,carouselStopRotation:`Stop slide rotation`,carouselStartRotation:`Start slide rotation`,colorAreaRoleDescription:`Color picker`,colorAreaThumbRoleDescription:`Color thumb`,colorChannelRed:`Red`,colorChannelGreen:`Green`,colorChannelBlue:`Blue`,colorChannelHue:`Hue`,colorChannelSaturation:`Saturation`,colorChannelLightness:`Lightness`,colorChannelBrightness:`Brightness`,colorChannelAlpha:`Alpha`,colorSwatchRoleDescription:`color swatch`,colorSwatchTransparent:`transparent`,comboboxTrigger:`Show popup`,dateFieldDay:`day,`,dateFieldMonth:`month, `,dateFieldYear:`year, `,dateFieldHour:`hour, `,dateFieldMinute:`minute, `,dateFieldSecond:`second, `,dateFieldDayPeriod:`AM/PM`,dateFieldTimeZoneName:`timezone, `,dateFieldEra:`era`,dateFieldEmpty:`Empty`,editableInput:`editable input`,editableEdit:`edit`,editableSubmit:`submit`,editableCancel:`cancel`,monthPickerLabel:`Month Picker`,monthPickerPrev:`Previous year`,monthPickerNext:`Next year`,numberFieldRoleDescription:`Number field`,numberFieldIncrement:`Increase`,numberFieldDecrement:`Decrease`,paginationLabel:`pagination`,paginationFirst:`First Page`,paginationPrev:`Previous Page`,paginationNext:`Next Page`,paginationLast:`Last Page`,paginationPage:`Page {page}`,pinInputLabel:`pin input`,pinInputLabelIndexed:`pin input {index} of {total}`,sliderMinimum:`Minimum`,sliderMaximum:`Maximum`,sliderValue:`Value {index} of {total}`,sliderAreaRoleDescription:`2D slider`,stepperLabel:`progress`,stepperAnnouncement:`Step {step} of {total}`,tagGroupRemove:`Remove`,toastLabel:`Notification`,toastViewportLabel:`Notifications ({hotkey})`,yearPickerLabel:`Year Picker`,yearPickerPrev:`Previous page`,yearPickerNext:`Next page`}),tp=/\{(\w+)\}/g;function np(e,t,n={}){return typeof t==`function`?t(n):t.replace(tp,(e,t)=>t in n?String(n[t]):e)}var rp=(e,...t)=>np(e,ep[e],t[0]),[ip,ap]=mf(`ConfigProvider`),op=new WeakMap;function sp(e,t){let n=op.get(e);n||(n={owners:new Set,original:e.body.style.pointerEvents},op.set(e,n)),n.owners.add(t),e.body.style.pointerEvents=`none`}function cp(e,t){let n=op.get(e);n?.owners.delete(t)&&n.owners.size===0&&(op.delete(e),e.body.style.pointerEvents=n.original)}var lp=Symbol(`useBodyScrollLock`),up=Ff(()=>{let e=N(new Map),t=N(),n,r=X(()=>{for(let t of e.value.values())if(t)return!0;return!1}),i=ip({scrollBody:N(!0)}),a=null,o=()=>{n&&=(document.body.style.paddingRight=n.paddingRight,document.body.style.marginRight=n.marginRight,void 0),cp(document,lp),document.documentElement.style.removeProperty(`--scrollbar-width`),document.body.style.overflow=t.value??``,jf&&a?.(),t.value=void 0};return I(r,(e,s)=>{if(!Df)return;if(!e){s&&o();return}t.value===void 0&&(t.value=document.body.style.overflow);let c=window.innerWidth-document.documentElement.clientWidth;if(c>0){let{style:e}=document.body;n??={paddingRight:e.paddingRight,marginRight:e.marginRight};let t=i.scrollBody?.value;if(t){let n=typeof t==`object`?t:{},{padding:r=n.margin!==!0,margin:i=!1}=n,a=getComputedStyle(document.body),o=(e,t)=>e===!0?`${(Number.parseFloat(t)||0)+c}px`:typeof e==`number`?`${e}px`:String(e),s=r===!1?void 0:o(r,a.paddingRight),l=i===!1?void 0:o(i,a.marginRight);s!==void 0&&(e.paddingRight=s),l!==void 0&&(e.marginRight=l)}document.documentElement.style.setProperty(`--scrollbar-width`,`${c}px`),document.body.style.overflow=`hidden`}if(jf){let e,t=Gf(document,[`touchstart`,`touchend`,`touchcancel`],t=>{let n=t.touches[0];e=t.type===`touchstart`&&t.touches.length===1?{identifier:n.identifier,x:n.clientX,y:n.clientY}:void 0},{passive:!0}),n=Gf(document,`touchmove`,t=>{let n=t.touches[0];e&&t.touches.length===1&&n.identifier===e.identifier&&Math.hypot(n.clientX-e.x,n.clientY-e.y)<=.01||(e=void 0,pp(t))},{passive:!1});a=()=>{t(),n()}}Bn(()=>{r.value&&(sp(document,lp),document.body.style.overflow=`hidden`)})},{immediate:!0,flush:`sync`}),e});function dp(e){let t=Math.random().toString(36).substring(2,7),n=up();n.value.set(t,e??!1);let r=X({get:()=>n.value.get(t)??!1,set:e=>n.value.set(t,e)});return Bf(()=>{n.value.delete(t)}),r}function fp(e){let t=window.getComputedStyle(e);if(t.overflowX===`scroll`||t.overflowY===`scroll`||t.overflowX===`auto`&&e.clientWidth<e.scrollWidth||t.overflowY===`auto`&&e.clientHeight<e.scrollHeight)return!0;{let t=e.parentNode;return!(t instanceof Element)||t.tagName===`BODY`?!1:fp(t)}}function pp(e){let t=e||window.event,n=t.target;return n instanceof Element&&fp(n)?!1:t.touches.length>1||(t.preventDefault&&t.cancelable&&t.preventDefault(),!1)}function mp(e,t){return e-t*Math.floor(e/t)}var hp=1721426;function gp(e,t,n,r){t=vp(e,t);let i=t-1,a=-2;return n<=2?a=0:_p(t)&&(a=-1),1721425+365*i+Math.floor(i/4)-Math.floor(i/100)+Math.floor(i/400)+Math.floor((367*n-362)/12+a+r)}function _p(e){return e%4==0&&(e%100!=0||e%400==0)}function vp(e,t){return e===`BC`?1-t:t}function yp(e){let t=`AD`;return e<=0&&(t=`BC`,e=1-e),[t,e]}var bp={standard:[31,28,31,30,31,30,31,31,30,31,30,31],leapyear:[31,29,31,30,31,30,31,31,30,31,30,31]},xp=class{fromJulianDay(e){let t=e,n=t-hp,r=Math.floor(n/146097),i=mp(n,146097),a=Math.floor(i/36524),o=mp(i,36524),s=Math.floor(o/1461),c=mp(o,1461),l=Math.floor(c/365),[u,d]=yp(r*400+a*100+s*4+l+ +(a!==4&&l!==4)),f=t-gp(u,d,1,1),p=2;t<gp(u,d,3,1)?p=0:_p(d)&&(p=1);let m=Math.floor(((f+p)*12+373)/367);return new Vm(u,d,m,t-gp(u,d,m,1)+1)}toJulianDay(e){return gp(e.era,e.year,e.month,e.day)}getDaysInMonth(e){return bp[_p(e.year)?`leapyear`:`standard`][e.month-1]}getMonthsInYear(e){return 12}getDaysInYear(e){return _p(e.year)?366:365}getMaximumMonthsInYear(){return 12}getMaximumDaysInMonth(){return 31}getYearsInEra(e){return 9999}getEras(){return[`BC`,`AD`]}isInverseEra(e){return e.era===`BC`}balanceDate(e){e.year<=0&&(e.era=e.era===`BC`?`AD`:`BC`,e.year=1-e.year)}constructor(){this.identifier=`gregory`}},Sp={"001":1,AD:1,AE:6,AF:6,AI:1,AL:1,AM:1,AN:1,AR:1,AT:1,AU:1,AX:1,AZ:1,BA:1,BE:1,BG:1,BH:6,BM:1,BN:1,BY:1,CH:1,CL:1,CM:1,CN:1,CR:1,CY:1,CZ:1,DE:1,DJ:6,DK:1,DZ:6,EC:1,EE:1,EG:6,ES:1,FI:1,FJ:1,FO:1,FR:1,GB:1,GE:1,GF:1,GP:1,GR:1,HR:1,HU:1,IE:1,IQ:6,IR:6,IS:1,IT:1,JO:6,KG:1,KW:6,KZ:1,LB:1,LI:1,LK:1,LT:1,LU:1,LV:1,LY:6,MC:1,MD:1,ME:1,MK:1,MN:1,MQ:1,MV:5,MY:1,NL:1,NO:1,NZ:1,OM:6,PL:1,QA:6,RE:1,RO:1,RS:1,RU:1,SD:6,SE:1,SI:1,SK:1,SM:1,SY:6,TJ:1,TM:1,TR:1,UA:1,UY:1,UZ:1,VA:1,VN:1,XK:1};function Cp(e,t){return t=am(t,e.calendar),e.era===t.era&&e.year===t.year&&e.month===t.month&&e.day===t.day}function wp(e,t){return t=am(t,e.calendar),e=Bp(e),t=Bp(t),e.era===t.era&&e.year===t.year&&e.month===t.month}function Tp(e,t){return Dp(e.calendar,t.calendar)&&Cp(e,t)}function Ep(e,t){return Dp(e.calendar,t.calendar)&&wp(e,t)}function Dp(e,t){return e.isEqual?.(t)??t.isEqual?.(e)??e.identifier===t.identifier}function Op(e,t){return Cp(e,Mp(t))}var kp={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6};function Ap(e,t,n){let r=e.calendar.toJulianDay(e),i=n?kp[n]:Gp(t),a=Math.ceil(r+1-i)%7;return a<0&&(a+=7),a}function jp(e){return nm(Date.now(),e)}function Mp(e){return rm(jp(e))}function Np(e,t){return e.calendar.toJulianDay(e)-t.calendar.toJulianDay(t)}function Pp(e,t){return Fp(e)-Fp(t)}function Fp(e){return e.hour*36e5+e.minute*6e4+e.second*1e3+e.millisecond}var Ip=null,Lp=!1;function Rp(){return Ip??=new Intl.DateTimeFormat().resolvedOptions().timeZone,Ip}function zp(){return Lp}function Bp(e){return e.subtract({days:e.day-1})}function Vp(e){return e.add({days:e.calendar.getDaysInMonth(e)-e.day})}var Hp=new Map,Up=new Map;function Wp(e){if(Intl.Locale){let t=Hp.get(e);return t||(t=new Intl.Locale(e).maximize().region,t&&Hp.set(e,t)),t}let t=e.split(`-`)[1];return t===`u`?void 0:t}function Gp(e){let t=Up.get(e);if(!t){if(Intl.Locale){let n=new Intl.Locale(e);if(`getWeekInfo`in n&&(t=n.getWeekInfo(),t))return Up.set(e,t),t.firstDay}let n=Wp(e);if(e.includes(`-fw-`)){let n=e.split(`-fw-`)[1].split(`-`)[0];t=n===`mon`?{firstDay:1}:n===`tue`?{firstDay:2}:n===`wed`?{firstDay:3}:n===`thu`?{firstDay:4}:n===`fri`?{firstDay:5}:n===`sat`?{firstDay:6}:{firstDay:0}}else t=e.includes(`-ca-iso8601`)?{firstDay:1}:{firstDay:n&&Sp[n]||0};Up.set(e,t)}return t.firstDay}function Kp(e){return e=am(e,new xp),qp(vp(e.era,e.year),e.month,e.day,e.hour,e.minute,e.second,e.millisecond)}function qp(e,t,n,r,i,a,o){let s=new Date;return s.setUTCHours(r,i,a,o),s.setUTCFullYear(e,t-1,n),s.getTime()}function Jp(e,t){if(t===`UTC`)return 0;if(e>0&&t===Rp()&&!zp())return new Date(e).getTimezoneOffset()*-6e4;let{year:n,month:r,day:i,hour:a,minute:o,second:s}=Xp(e,t);return qp(n,r,i,a,o,s,0)-Math.floor(e/1e3)*1e3}var Yp=new Map;function Xp(e,t){let n=Yp.get(t);n||(n=new Intl.DateTimeFormat(`en-US`,{timeZone:t,hour12:!1,era:`short`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`}),Yp.set(t,n));let r=n.formatToParts(new Date(e)),i={};for(let e of r)e.type!==`literal`&&(i[e.type]=e.value);return{year:i.era===`BC`||i.era===`B`?-i.year+1:+i.year,month:+i.month,day:+i.day,hour:i.hour===`24`?0:+i.hour,minute:+i.minute,second:+i.second}}var Zp=864e5;function Qp(e,t,n,r){return(n===r?[n]:[n,r]).filter(n=>$p(e,t,n))}function $p(e,t,n){let r=Xp(n,t);return e.year===r.year&&e.month===r.month&&e.day===r.day&&e.hour===r.hour&&e.minute===r.minute&&e.second===r.second}function em(e,t,n=`compatible`){let r=im(e);if(t===`UTC`)return Kp(r);if(t===Rp()&&n===`compatible`&&!zp()){r=am(r,new xp);let e=new Date,t=vp(r.era,r.year);return e.setFullYear(t,r.month-1,r.day),e.setHours(r.hour,r.minute,r.second,r.millisecond),e.getTime()}let i=Kp(r),a=Jp(i-Zp,t),o=Jp(i+Zp,t),s=Qp(r,t,i-a,i-o);if(s.length===1)return s[0];if(s.length>1)switch(n){case`compatible`:case`earlier`:return s[0];case`later`:return s[s.length-1];case`reject`:throw RangeError(`Multiple possible absolute times found`)}switch(n){case`earlier`:return Math.min(i-a,i-o);case`compatible`:case`later`:return Math.max(i-a,i-o);case`reject`:throw RangeError(`No such absolute time found`)}}function tm(e,t,n=`compatible`){return new Date(em(e,t,n))}function nm(e,t){let n=Jp(e,t),r=new Date(e+n),i=r.getUTCFullYear(),a=r.getUTCMonth()+1,o=r.getUTCDate(),s=r.getUTCHours(),c=r.getUTCMinutes(),l=r.getUTCSeconds(),u=r.getUTCMilliseconds();return new Um(i<1?`BC`:`AD`,i<1?-i+1:i,a,o,t,n,s,c,l,u)}function rm(e){return new Vm(e.calendar,e.era,e.year,e.month,e.day)}function im(e,t){let n=0,r=0,i=0,a=0;if(`timeZone`in e)({hour:n,minute:r,second:i,millisecond:a}=e);else if(`hour`in e&&!t)return e;return t&&({hour:n,minute:r,second:i,millisecond:a}=t),new Hm(e.calendar,e.era,e.year,e.month,e.day,n,r,i,a)}function am(e,t){if(Dp(e.calendar,t))return e;let n=t.fromJulianDay(e.calendar.toJulianDay(e)),r=e.copy();return r.calendar=t,r.era=n.era,r.year=n.year,r.month=n.month,r.day=n.day,hm(r),r}function om(e,t,n){return e instanceof Um?e.timeZone===t?e:cm(e,t):nm(em(e,t,n),t)}function sm(e){let t=Kp(e)-e.offset;return new Date(t)}function cm(e,t){return am(nm(Kp(e)-e.offset,t),e.calendar)}var lm=36e5;function um(e,t){let n=e.copy(),r=`hour`in n?Cm(n,t):0;dm(n,t.years||0),n.calendar.balanceYearMonth&&n.calendar.balanceYearMonth(n,e),n.month+=t.months||0,fm(n),mm(n),n.day+=(t.weeks||0)*7,n.day+=t.days||0,n.day+=r,pm(n),n.calendar.balanceDate&&n.calendar.balanceDate(n),n.year<1&&(n.year=1,n.month=1,n.day=1);let i=n.calendar.getYearsInEra(n);if(n.year>i){let e=n.calendar.isInverseEra?.(n);n.year=i,n.month=e?1:n.calendar.getMonthsInYear(n),n.day=e?1:n.calendar.getDaysInMonth(n)}n.month<1&&(n.month=1,n.day=1);let a=n.calendar.getMonthsInYear(n);return n.month>a&&(n.month=a,n.day=n.calendar.getDaysInMonth(n)),n.day=Math.max(1,Math.min(n.calendar.getDaysInMonth(n),n.day)),n}function dm(e,t){e.calendar.isInverseEra?.(e)&&(t=-t),e.year+=t}function fm(e){for(;e.month<1;)dm(e,-1),e.month+=e.calendar.getMonthsInYear(e);let t=0;for(;e.month>(t=e.calendar.getMonthsInYear(e));)e.month-=t,dm(e,1)}function pm(e){for(;e.day<1;)e.month--,fm(e),e.day+=e.calendar.getDaysInMonth(e);for(;e.day>e.calendar.getDaysInMonth(e);)e.day-=e.calendar.getDaysInMonth(e),e.month++,fm(e)}function mm(e){e.month=Math.max(1,Math.min(e.calendar.getMonthsInYear(e),e.month)),e.day=Math.max(1,Math.min(e.calendar.getDaysInMonth(e),e.day))}function hm(e){e.calendar.constrainDate&&e.calendar.constrainDate(e),e.year=Math.max(1,Math.min(e.calendar.getYearsInEra(e),e.year)),mm(e)}function gm(e){let t={};for(let n in e)typeof e[n]==`number`&&(t[n]=-e[n]);return t}function _m(e,t){return um(e,gm(t))}function vm(e,t){let n=e.copy();return t.era!=null&&(n.era=t.era),t.year!=null&&(n.year=t.year),t.month!=null&&(n.month=t.month),t.day!=null&&(n.day=t.day),hm(n),n}function ym(e,t){let n=e.copy();return t.hour!=null&&(n.hour=t.hour),t.minute!=null&&(n.minute=t.minute),t.second!=null&&(n.second=t.second),t.millisecond!=null&&(n.millisecond=t.millisecond),xm(n),n}function bm(e){e.second+=Math.floor(e.millisecond/1e3),e.millisecond=Sm(e.millisecond,1e3),e.minute+=Math.floor(e.second/60),e.second=Sm(e.second,60),e.hour+=Math.floor(e.minute/60),e.minute=Sm(e.minute,60);let t=Math.floor(e.hour/24);return e.hour=Sm(e.hour,24),t}function xm(e){e.millisecond=Math.max(0,Math.min(e.millisecond,999)),e.second=Math.max(0,Math.min(e.second,59)),e.minute=Math.max(0,Math.min(e.minute,59)),e.hour=Math.max(0,Math.min(e.hour,23))}function Sm(e,t){let n=e%t;return n<0&&(n+=t),n}function Cm(e,t){return e.hour+=t.hours||0,e.minute+=t.minutes||0,e.second+=t.seconds||0,e.millisecond+=t.milliseconds||0,bm(e)}function wm(e,t,n,r){let i=e.copy();switch(t){case`era`:{let t=e.calendar.getEras(),a=t.indexOf(e.era);if(a<0)throw Error(`Invalid era: `+e.era);a=Em(a,n,0,t.length-1,r?.round),i.era=t[a],hm(i);break}case`year`:i.calendar.isInverseEra?.(i)&&(n=-n),i.year=Em(e.year,n,-1/0,9999,r?.round),i.year===-1/0&&(i.year=1),i.calendar.balanceYearMonth&&i.calendar.balanceYearMonth(i,e);break;case`month`:i.month=Em(e.month,n,1,e.calendar.getMonthsInYear(e),r?.round);break;case`day`:i.day=Em(e.day,n,1,e.calendar.getDaysInMonth(e),r?.round);break;default:throw Error(`Unsupported field `+t)}return e.calendar.balanceDate&&e.calendar.balanceDate(i),hm(i),i}function Tm(e,t,n,r){let i=e.copy();switch(t){case`hour`:{let t=e.hour,a=0,o=23;if(r?.hourCycle===12){let e=t>=12;a=e?12:0,o=e?23:11}i.hour=Em(t,n,a,o,r?.round);break}case`minute`:i.minute=Em(e.minute,n,0,59,r?.round);break;case`second`:i.second=Em(e.second,n,0,59,r?.round);break;case`millisecond`:i.millisecond=Em(e.millisecond,n,0,999,r?.round);break;default:throw Error(`Unsupported field `+t)}return i}function Em(e,t,n,r,i=!1){if(i){e+=Math.sign(t),e<n&&(e=r);let i=Math.abs(t);e=t>0?Math.ceil(e/i)*i:Math.floor(e/i)*i,e>r&&(e=n)}else e+=t,e<n?e=r-(n-e-1):e>r&&(e=n+(e-r-1));return e}function Dm(e,t){let n;return n=t.years!=null&&t.years!==0||t.months!=null&&t.months!==0||t.weeks!=null&&t.weeks!==0||t.days!=null&&t.days!==0?em(um(im(e),{years:t.years,months:t.months,weeks:t.weeks,days:t.days}),e.timeZone):Kp(e)-e.offset,n+=t.milliseconds||0,n+=(t.seconds||0)*1e3,n+=(t.minutes||0)*6e4,n+=(t.hours||0)*36e5,am(nm(n,e.timeZone),e.calendar)}function Om(e,t){return Dm(e,gm(t))}function km(e,t,n,r){switch(t){case`hour`:{let t=0,i=23;if(r?.hourCycle===12){let n=e.hour>=12;t=n?12:0,i=n?23:11}let a=im(e),o=am(ym(a,{hour:t}),new xp),s=[em(o,e.timeZone,`earlier`),em(o,e.timeZone,`later`)].filter(t=>nm(t,e.timeZone).day===o.day)[0],c=am(ym(a,{hour:i}),new xp),l=[em(c,e.timeZone,`earlier`),em(c,e.timeZone,`later`)].filter(t=>nm(t,e.timeZone).day===c.day).pop(),u=Kp(e)-e.offset,d=Math.floor(u/lm),f=u%lm;return u=Em(d,n,Math.floor(s/lm),Math.floor(l/lm),r?.round)*lm+f,am(nm(u,e.timeZone),e.calendar)}case`minute`:case`second`:case`millisecond`:return Tm(e,t,n,r);case`era`:case`year`:case`month`:case`day`:return am(nm(em(wm(im(e),t,n,r),e.timeZone),e.timeZone),e.calendar);default:throw Error(`Unsupported field `+t)}}function Am(e,t,n){let r=im(e),i=ym(vm(r,t),t);return i.compare(r)===0?e:am(nm(em(i,e.timeZone,n),e.timeZone),e.calendar)}var jm=/^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/,Mm=/^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;function Nm(e){let t=e.match(jm);if(!t)throw Mm.test(e)?Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`):Error(`Invalid ISO 8601 date string: `+e);let n=new Vm(Pm(t[1],0,9999),Pm(t[2],1,12),1);return n.day=Pm(t[3],1,n.calendar.getDaysInMonth(n)),n}function Pm(e,t,n){let r=Number(e);if(r<t||r>n)throw RangeError(`Value out of range: ${t} <= ${r} <= ${n}`);return r}function Fm(e){return`${String(e.hour).padStart(2,`0`)}:${String(e.minute).padStart(2,`0`)}:${String(e.second).padStart(2,`0`)}${e.millisecond?String(e.millisecond/1e3).slice(1):``}`}function Im(e){let t=am(e,new xp),n;return n=t.era===`BC`?t.year===1?`0000`:`-`+String(Math.abs(1-t.year)).padStart(6,`00`):String(t.year).padStart(4,`0`),`${n}-${String(t.month).padStart(2,`0`)}-${String(t.day).padStart(2,`0`)}`}function Lm(e){return`${Im(e)}T${Fm(e)}`}function Rm(e){let t=Math.sign(e)<0?`-`:`+`;e=Math.abs(e);let n=Math.floor(e/36e5),r=Math.floor(e%36e5/6e4),i=Math.floor(e%36e5%6e4/1e3),a=`${t}${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`;return i!==0&&(a+=`:${String(i).padStart(2,`0`)}`),a}function zm(e){return`${Lm(e)}${Rm(e.offset)}[${e.timeZone}]`}function Bm(e){let t=typeof e[0]==`object`?e.shift():new xp,n;if(typeof e[0]==`string`)n=e.shift();else{let e=t.getEras();n=e[e.length-1]}let r=e.shift(),i=e.shift(),a=e.shift();return[t,n,r,i,a]}var Vm=class e{constructor(...e){let[t,n,r,i,a]=Bm(e);this.calendar=t,this.era=n,this.year=r,this.month=i,this.day=a,hm(this)}copy(){return this.era?new e(this.calendar,this.era,this.year,this.month,this.day):new e(this.calendar,this.year,this.month,this.day)}add(e){return um(this,e)}subtract(e){return _m(this,e)}set(e){return vm(this,e)}cycle(e,t,n){return wm(this,e,t,n)}toDate(e){return tm(this,e)}toString(){return Im(this)}compare(e){return Np(this,e)}},Hm=class e{constructor(...e){let[t,n,r,i,a]=Bm(e);this.calendar=t,this.era=n,this.year=r,this.month=i,this.day=a,this.hour=e.shift()||0,this.minute=e.shift()||0,this.second=e.shift()||0,this.millisecond=e.shift()||0,hm(this)}copy(){return this.era?new e(this.calendar,this.era,this.year,this.month,this.day,this.hour,this.minute,this.second,this.millisecond):new e(this.calendar,this.year,this.month,this.day,this.hour,this.minute,this.second,this.millisecond)}add(e){return um(this,e)}subtract(e){return _m(this,e)}set(e){return vm(ym(this,e),e)}cycle(e,t,n){switch(e){case`era`:case`year`:case`month`:case`day`:return wm(this,e,t,n);default:return Tm(this,e,t,n)}}toDate(e,t){return tm(this,e,t)}toString(){return Lm(this)}compare(e){let t=Np(this,e);return t===0?Pp(this,im(e)):t}},Um=class e{constructor(...e){let[t,n,r,i,a]=Bm(e),o=e.shift(),s=e.shift();this.calendar=t,this.era=n,this.year=r,this.month=i,this.day=a,this.timeZone=o,this.offset=s,this.hour=e.shift()||0,this.minute=e.shift()||0,this.second=e.shift()||0,this.millisecond=e.shift()||0,hm(this)}copy(){return this.era?new e(this.calendar,this.era,this.year,this.month,this.day,this.timeZone,this.offset,this.hour,this.minute,this.second,this.millisecond):new e(this.calendar,this.year,this.month,this.day,this.timeZone,this.offset,this.hour,this.minute,this.second,this.millisecond)}add(e){return Dm(this,e)}subtract(e){return Om(this,e)}set(e,t){return Am(this,e,t)}cycle(e,t,n){return km(this,e,t,n)}toDate(){return sm(this)}toString(){return zm(this)}toAbsoluteString(){return this.toDate().toISOString()}compare(e){return this.toDate().getTime()-om(e,this.timeZone).toDate().getTime()}},Wm=[[1868,9,8],[1912,7,30],[1926,12,25],[1989,1,8],[2019,5,1]],Gm=[[1912,7,29],[1926,12,24],[1989,1,7],[2019,4,30]],Km=[1867,1911,1925,1988,2018],qm=[`meiji`,`taisho`,`showa`,`heisei`,`reiwa`];function Jm(e){let t=Wm.findIndex(([t,n,r])=>e.year<t||e.year===t&&e.month<n||e.year===t&&e.month===n&&e.day<r);return t===-1?Wm.length-1:t===0?0:t-1}function Ym(e){let t=Km[qm.indexOf(e.era)];if(!t)throw Error(`Unknown era: `+e.era);return new Vm(e.year+t,e.month,e.day)}var Xm=class extends xp{fromJulianDay(e){let t=super.fromJulianDay(e),n=Jm(t);return new Vm(this,qm[n],t.year-Km[n],t.month,t.day)}toJulianDay(e){return super.toJulianDay(Ym(e))}balanceDate(e){let t=Ym(e),n=Jm(t);qm[n]!==e.era&&(e.era=qm[n],e.year=t.year-Km[n]),this.constrainDate(e)}constrainDate(e){let t=qm.indexOf(e.era),n=Gm[t];if(n!=null){let[r,i,a]=n,o=r-Km[t];e.year=Math.max(1,Math.min(o,e.year)),e.year===o&&(e.month=Math.min(i,e.month),e.month===i&&(e.day=Math.min(a,e.day)))}if(e.year===1&&t>=0){let[,n,r]=Wm[t];e.month=Math.max(n,e.month),e.month===n&&(e.day=Math.max(r,e.day))}}getEras(){return qm}getYearsInEra(e){let t=qm.indexOf(e.era),n=Wm[t],r=Wm[t+1];if(r==null)return 9999-n[0]+1;let i=r[0]-n[0];return(e.month<r[1]||e.month===r[1]&&e.day<r[2])&&i++,i}getDaysInMonth(e){return super.getDaysInMonth(Ym(e))}getMinimumMonthInYear(e){let t=Zm(e);return t?t[1]:1}getMinimumDayInMonth(e){let t=Zm(e);return t&&e.month===t[1]?t[2]:1}constructor(...e){super(...e),this.identifier=`japanese`}};function Zm(e){if(e.year===1)return Wm[qm.indexOf(e.era)]}var Qm=-543,$m=class extends xp{fromJulianDay(e){let t=super.fromJulianDay(e),n=vp(t.era,t.year);return new Vm(this,n-Qm,t.month,t.day)}toJulianDay(e){return super.toJulianDay(eh(e))}getEras(){return[`BE`]}getDaysInMonth(e){return super.getDaysInMonth(eh(e))}balanceDate(){}constructor(...e){super(...e),this.identifier=`buddhist`}};function eh(e){let[t,n]=yp(e.year+Qm);return new Vm(t,n,e.month,e.day)}var th=1911;function nh(e){return e.era===`minguo`?e.year+th:1-e.year+th}function rh(e){let t=e-th;return t>0?[`minguo`,t]:[`before_minguo`,1-t]}var ih=class extends xp{fromJulianDay(e){let t=super.fromJulianDay(e),[n,r]=rh(vp(t.era,t.year));return new Vm(this,n,r,t.month,t.day)}toJulianDay(e){return super.toJulianDay(ah(e))}getEras(){return[`before_minguo`,`minguo`]}balanceDate(e){let[t,n]=rh(nh(e));e.era=t,e.year=n}isInverseEra(e){return e.era===`before_minguo`}getDaysInMonth(e){return super.getDaysInMonth(ah(e))}getYearsInEra(e){return e.era===`before_minguo`?9999:8088}constructor(...e){super(...e),this.identifier=`roc`}};function ah(e){let[t,n]=yp(nh(e));return new Vm(t,n,e.month,e.day)}var oh=1948320,sh=[0,31,62,93,124,155,186,216,246,276,306,336],ch=class{fromJulianDay(e){let t=e-oh,n=1+Math.floor((33*t+3)/12053),r=t-(365*(n-1)+Math.floor((8*n+21)/33)),i=Math.floor(r<216?r/31:(r-6)/30),a=r-sh[i]+1;return new Vm(this,n,i+1,a)}toJulianDay(e){let t=1948319+365*(e.year-1)+Math.floor((8*e.year+21)/33);return t+=sh[e.month-1],t+=e.day,t}getMonthsInYear(){return 12}getDaysInMonth(e){return e.month<=6?31:e.month<=11||mp(25*e.year+11,33)<8?30:29}getMaximumMonthsInYear(){return 12}getMaximumDaysInMonth(){return 31}getEras(){return[`AP`]}getYearsInEra(){return 9377}constructor(){this.identifier=`persian`}},lh=78,uh=80,dh=class extends xp{fromJulianDay(e){let t=super.fromJulianDay(e),n=t.year-lh,r=e-gp(t.era,t.year,1,1),i;r<uh?(n--,i=_p(t.year-1)?31:30,r+=i+155+90+10):(i=_p(t.year)?31:30,r-=uh);let a,o;if(r<i)a=1,o=r+1;else{let e=r-i;e<155?(a=Math.floor(e/31)+2,o=e%31+1):(e-=155,a=Math.floor(e/30)+7,o=e%30+1)}return new Vm(this,n,a,o)}toJulianDay(e){let[t,n]=yp(e.year+lh),r,i;return _p(n)?(r=31,i=gp(t,n,3,21)):(r=30,i=gp(t,n,3,22)),e.month===1?i+e.day-1:(i+=r+Math.min(e.month-2,5)*31,e.month>=8&&(i+=(e.month-7)*30),i+=e.day-1,i)}getDaysInMonth(e){return e.month===1&&_p(e.year+lh)||e.month>=2&&e.month<=6?31:30}getYearsInEra(){return 9919}getEras(){return[`saka`]}balanceDate(){}constructor(...e){super(...e),this.identifier=`indian`}},fh=1948440,ph=1948439,mh=1300,hh=1600,gh=460322;function _h(e,t,n,r){return r+Math.ceil(29.5*(n-1))+(t-1)*354+Math.floor((3+11*t)/30)+e-1}function vh(e,t,n){let r=Math.floor((30*(n-t)+10646)/10631),i=Math.min(12,Math.ceil((n-(29+_h(t,r,1,1)))/29.5)+1);return new Vm(e,r,i,n-_h(t,r,i,1)+1)}function yh(e){return(14+11*e)%30<11}var bh=class{fromJulianDay(e){return vh(this,fh,e)}toJulianDay(e){return _h(fh,e.year,e.month,e.day)}getDaysInMonth(e){let t=29+e.month%2;return e.month===12&&yh(e.year)&&t++,t}getMonthsInYear(){return 12}getDaysInYear(e){return yh(e.year)?355:354}getMaximumMonthsInYear(){return 12}getMaximumDaysInMonth(){return 30}getYearsInEra(){return 9665}getEras(){return[`AH`]}constructor(){this.identifier=`islamic-civil`}},xh=class extends bh{fromJulianDay(e){return vh(this,ph,e)}toJulianDay(e){return _h(ph,e.year,e.month,e.day)}constructor(...e){super(...e),this.identifier=`islamic-tbla`}},Sh=`qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=`,Ch,wh;function Th(e){return gh+wh[e-mh]}function Eh(e,t){let n=e-mh,r=1<<11-(t-1);return(Ch[n]&r)===0?29:30}function Dh(e,t){let n=Th(e);for(let r=1;r<t;r++)n+=Eh(e,r);return n}function Oh(e){return wh[e+1-mh]-wh[e-mh]}var kh=class extends bh{constructor(){if(super(),this.identifier=`islamic-umalqura`,Ch||=new Uint16Array(Uint8Array.from(atob(Sh),e=>e.charCodeAt(0)).buffer),!wh){wh=new Uint32Array(301);let e=0;for(let t=mh;t<=hh;t++){wh[t-mh]=e;for(let n=1;n<=12;n++)e+=Eh(t,n)}}}fromJulianDay(e){let t=e-fh,n=Th(mh),r=Th(hh);if(t<n||t>r)return super.fromJulianDay(e);{let e=1299,n=1,r=1;for(;r>0;){e++,r=t-Th(e)+1;let i=Oh(e);if(r===i){n=12;break}if(r<i){let t=Eh(e,n);for(n=1;r>t;)r-=t,n++,t=Eh(e,n);break}}return new Vm(this,e,n,t-Dh(e,n)+1)}}toJulianDay(e){return e.year<mh||e.year>hh?super.toJulianDay(e):fh+Dh(e.year,e.month)+(e.day-1)}getDaysInMonth(e){return e.year<mh||e.year>hh?super.getDaysInMonth(e):Eh(e.year,e.month)}getDaysInYear(e){return e.year<mh||e.year>hh?super.getDaysInYear(e):Oh(e.year)}},Ah=347997,jh=25920,Mh=765433;function Nh(e){return mp(e*7+1,19)<7}function Ph(e){let t=Math.floor((235*e-234)/19),n=12084+13753*t,r=t*29+Math.floor(n/25920);return mp(3*(r+1),7)<3&&(r+=1),r}function Fh(e){let t=Ph(e-1),n=Ph(e);return Ph(e+1)-n===356?2:+(n-t===382)}function Ih(e){return Ph(e)+Fh(e)}function Lh(e){return Ih(e+1)-Ih(e)}function Rh(e){let t=Lh(e);switch(t>380&&(t-=30),t){case 353:return 0;case 354:return 1;case 355:return 2}}function zh(e,t){if(t>=6&&!Nh(e)&&t++,t===4||t===7||t===9||t===11||t===13)return 29;let n=Rh(e);return t===2?n===2?30:29:t===3?n===0?29:30:t===6?Nh(e)?30:0:30}var Bh=class{fromJulianDay(e){let t=e-Ah,n=t*jh/Mh,r=Math.floor((19*n+234)/235)+1,i=Ih(r),a=Math.floor(t-i);for(;a<1;)r--,i=Ih(r),a=Math.floor(t-i);let o=1,s=0;for(;s<a;)s+=zh(r,o),o++;o--,s-=zh(r,o);let c=a-s;return new Vm(this,r,o,c)}toJulianDay(e){let t=Ih(e.year);for(let n=1;n<e.month;n++)t+=zh(e.year,n);return t+e.day+Ah}getDaysInMonth(e){return zh(e.year,e.month)}getMonthsInYear(e){return Nh(e.year)?13:12}getDaysInYear(e){return Lh(e.year)}getMaximumMonthsInYear(){return 13}getMaximumDaysInMonth(){return 30}getYearsInEra(){return 9999}getEras(){return[`AM`]}balanceYearMonth(e,t){t.year!==e.year&&(Nh(t.year)&&!Nh(e.year)&&t.month>6?e.month--:!Nh(t.year)&&Nh(e.year)&&t.month>6&&e.month++)}constructor(){this.identifier=`hebrew`}},Vh=1723856,Hh=1824665,Uh=5500;function Wh(e,t,n,r){return e+365*t+Math.floor(t/4)+30*(n-1)+r-1}function Gh(e,t){let n=Math.floor(4*(t-e)/1461);t>=Wh(e,n+1,1,1)&&n++;let r=1+Math.floor((t-Wh(e,n,1,1))/30),i=t+1-Wh(e,n,r,1);return[n,r,i]}function Kh(e){return Math.floor(e%4/3)}function qh(e,t){return t%13==0?Kh(e)+5:30}var Jh=class{fromJulianDay(e){let[t,n,r]=Gh(Vh,e),i=`AM`;return t<=0&&(i=`AA`,t+=Uh),new Vm(this,i,t,n,r)}toJulianDay(e){let t=e.year;return e.era===`AA`&&(t-=Uh),Wh(Vh,t,e.month,e.day)}getDaysInMonth(e){return qh(e.year,e.month)}getMonthsInYear(){return 13}getDaysInYear(e){return 365+Kh(e.year)}getMaximumMonthsInYear(){return 13}getMaximumDaysInMonth(){return 30}getYearsInEra(e){return e.era===`AA`?9999:9991}getEras(){return[`AA`,`AM`]}constructor(){this.identifier=`ethiopic`}},Yh=class extends Jh{fromJulianDay(e){let[t,n,r]=Gh(Vh,e);return t+=Uh,new Vm(this,`AA`,t,n,r)}getEras(){return[`AA`]}getYearsInEra(){return 9999}constructor(...e){super(...e),this.identifier=`ethioaa`}},Xh=class extends Jh{fromJulianDay(e){let[t,n,r]=Gh(Hh,e),i=`CE`;return t<=0&&(i=`BCE`,t=1-t),new Vm(this,i,t,n,r)}toJulianDay(e){let t=e.year;return e.era===`BCE`&&(t=1-t),Wh(Hh,t,e.month,e.day)}getDaysInMonth(e){let t=e.year;return e.era===`BCE`&&(t=1-t),qh(t,e.month)}isInverseEra(e){return e.era===`BCE`}balanceDate(e){e.year<=0&&(e.era=e.era===`BCE`?`CE`:`BCE`,e.year=1-e.year)}getEras(){return[`BCE`,`CE`]}getYearsInEra(e){return e.era===`BCE`?9999:9715}constructor(...e){super(...e),this.identifier=`coptic`}};function Zh(e){switch(e){case`buddhist`:return new $m;case`ethiopic`:return new Jh;case`ethioaa`:return new Yh;case`coptic`:return new Xh;case`hebrew`:return new Bh;case`indian`:return new dh;case`islamic-civil`:return new bh;case`islamic-tbla`:return new xh;case`islamic-umalqura`:return new kh;case`japanese`:return new Xm;case`persian`:return new ch;case`roc`:return new ih;default:return new xp}}var Qh=new Map,$h=class{constructor(e,t={}){this.formatter=tg(e,t),this.options=t}format(e){return this.formatter.format(e)}formatToParts(e){return this.formatter.formatToParts(e)}formatRange(e,t){if(typeof this.formatter.formatRange==`function`)return this.formatter.formatRange(e,t);if(t<e)throw RangeError(`End date must be >= start date`);return`${this.formatter.format(e)} \u{2013} ${this.formatter.format(t)}`}formatRangeToParts(e,t){if(typeof this.formatter.formatRangeToParts==`function`)return this.formatter.formatRangeToParts(e,t);if(t<e)throw RangeError(`End date must be >= start date`);let n=this.formatter.formatToParts(e),r=this.formatter.formatToParts(t);return[...n.map(e=>({...e,source:`startRange`})),{type:`literal`,value:` – `,source:`shared`},...r.map(e=>({...e,source:`endRange`}))]}resolvedOptions(){let e=this.formatter.resolvedOptions();return ag()&&(this.resolvedHourCycle||=og(e.locale,this.options),e.hourCycle=this.resolvedHourCycle,e.hour12=this.resolvedHourCycle===`h11`||this.resolvedHourCycle===`h12`),e.calendar===`ethiopic-amete-alem`&&(e.calendar=`ethioaa`),e}},eg={true:{ja:`h11`},false:{}};function tg(e,t={}){if(typeof t.hour12==`boolean`&&rg()){t={...t};let n=eg[String(t.hour12)][e.split(`-`)[0]],r=t.hour12?`h12`:`h23`;t.hourCycle=n??r,delete t.hour12}let n=e+(t?Object.entries(t).sort((e,t)=>e[0]<t[0]?-1:1).join():``);if(Qh.has(n))return Qh.get(n);let r=new Intl.DateTimeFormat(e,t);return Qh.set(n,r),r}var ng=null;function rg(){return ng??=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,hour12:!1}).format(new Date(2020,2,3,0))===`24`,ng}var ig=null;function ag(){return ig??=new Intl.DateTimeFormat(`fr`,{hour:`numeric`,hour12:!1}).resolvedOptions().hourCycle===`h12`,ig}function og(e,t){if(!t.timeStyle&&!t.hour)return;e=e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/,``),e+=(e.includes(`-u-`)?``:`-u`)+`-nu-latn`;let n=tg(e,{...t,timeZone:void 0}),r=parseInt(n.formatToParts(new Date(2020,2,3,0)).find(e=>e.type===`hour`).value,10),i=parseInt(n.formatToParts(new Date(2020,2,3,23)).find(e=>e.type===`hour`).value,10);if(r===0&&i===23)return`h23`;if(r===24&&i===23)return`h24`;if(r===0&&i===11)return`h11`;if(r===12&&i===11)return`h12`;throw Error(`Unexpected hour cycle result`)}function sg(e,t=Rp()){return lg(e)?e.toDate():e.toDate(t)}function cg(e){return e instanceof Hm}function lg(e){return e instanceof Um}function ug(e){return cg(e)||lg(e)}function dg(e){if(e instanceof Date){let t=e.getFullYear(),n=e.getMonth()+1;return new Date(t,n,0).getDate()}return e.set({day:100}).day}function fg(e,t){return e.compare(t)<0}function pg(e,t){return e.compare(t)>0}function mg(e,t){return e.compare(t)<=0}function hg(e,t){return e.compare(t)>=0}function gg(e,t,n){return hg(e,t)&&mg(e,n)}function _g(e,t,n){return pg(e,t)&&fg(e,n)}function vg(e,t,n){let r=Ap(e,n,`sun`);return t>r?e.subtract({days:r+7-t}):t===r?e:e.subtract({days:r-t})}function yg(e,t,n){let r=Ap(e,n,`sun`),i=t===0?6:t-1;return r===i?e:r>i?e.add({days:7-r+i}):e.add({days:i-r})}function bg(e,t,n){return e===t?!0:Array.isArray(e)||Array.isArray(t)?!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((e,r)=>{let i=t[r];return!!i&&n(e,i)}):!e||!t?!1:n(e,t)}function xg(e){return Array.isArray(e)?e.at(-1):e}function Sg(e,t,n,r,i){if(n===void 0&&r===void 0&&i===void 0)return!0;let a=rm(t),o=e;for(;rm(o).compare(a)<0;)if(o=o.add({days:1}),(r?.(o)||n?.(o))&&!i?.(o))return!1;return!0}function Cg(e){let{defaultValue:t,defaultPlaceholder:n,granularity:r=`day`,locale:i=`en`}=e;if(Array.isArray(t)&&t.length)return t.at(-1).copy();if(t&&!Array.isArray(t))return t.copy();if(n)return n.copy();let a=new Date,o=a.getFullYear(),s=a.getMonth()+1,c=a.getDate(),l=[`hour`,`minute`,`second`],u=Zh(new $h(i).resolvedOptions().calendar);return l.includes(r??`day`)?am(new Hm(o,s,c,0,0,0),u):am(new Vm(o,s,c),u)}function wg(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t!==null&&t!==Object.prototype&&Object.getPrototypeOf(t)!==null||Symbol.iterator in e?!1:Symbol.toStringTag in e?Object.prototype.toString.call(e)===`[object Module]`:!0}function Tg(e,t,n=`.`,r){if(!wg(t))return Tg(e,{},n,r);let i={...t};for(let t of Object.keys(e)){if(t===`__proto__`||t===`constructor`)continue;let a=e[t];a!=null&&(r&&r(i,t,a,n)||(i[t]=Array.isArray(a)&&Array.isArray(i[t])?[...a,...i[t]]:wg(a)&&wg(i[t])?Tg(a,i[t],(n?`${n}.`:``)+t.toString(),r):a))}return i}function Eg(e){return(...t)=>t.reduce((t,n)=>Tg(t,n,``,e),{})}var Dg=Eg();function Og(e,t){let n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n}function kg(e){if(!e)return;let t=e.querySelector(`[data-selected]`);if(t)return t.focus();let n=e.querySelector(`[data-today]`);if(n)return n.focus();let r=e.querySelector(`[data-value]:not([data-outside-view]):not([data-disabled])`);if(r)return r.focus()}function Ag(e,t){let n=[],r=e.add({days:1}),i=t;for(;r.compare(i)<0;)n.push(r),r=r.add({days:1});return n}function jg(e){let{dateObj:t,weekStartsOn:n,fixedWeeks:r,locale:i}=e,a=dg(t),o=Array.from({length:a},(e,n)=>t.set({day:n+1})),s=Bp(t),c=Vp(t),l=vg(s,n,i),u=yg(c,n,i),d=Ag(l.subtract({days:1}),s),f=Ag(c,u.add({days:1})),p=d.length+o.length+f.length;if(r&&p<42){let e=42-p,n=f.at(-1);n||=Vp(t);let r=Array.from({length:e},(e,t)=>{let r=t+1;return n.add({days:r})});f.push(...r)}let m=d.concat(o,f);return{value:t,cells:m,rows:Og(m,7)}}function Mg(e){let{numberOfMonths:t,dateObj:n,...r}=e,i=[];if(!t||t===1)return i.push(jg({...r,dateObj:n})),i;i.push(jg({...r,dateObj:n}));for(let e=1;e<t;e++){let t=n.add({months:e});i.push(jg({...r,dateObj:t}))}return i}function Ng(e){return(1-Ap(new Vm(2025,1,6),e)+7)%7}function Pg(e,t,n){if(e)return 0;if(!t||n.as!==`div`||n.asChild)return-1}function Fg(e){let{baseDate:t,boundary:n,locale:r,weekStartsOn:i}=e,a=n===`start`?vg(t,i,r):yg(t,i,r),o=n===`start`?-1:1;Vg({...e,target:a,directionSign:o,allowOutsideView:!0})}function Ig(e){let{baseDate:t,isNext:n,isYear:r,isOutsideVisibleView:i}=e,a=n?1:-1,o=Bg(Lg(t,r?`year`:`month`,a),e.minValue,e.maxValue),s=e=>(r?e.add({years:a}):e.add({months:a})).set({day:1});i(o)&&(n&&!e.isNextButtonDisabled(s)?e.nextPage(s):!n&&!e.isPrevButtonDisabled(s)&&e.prevPage(s)),Vg({...e,target:o,directionSign:a})}function Lg(e,t,n){let r=e.add(t===`month`?{months:n}:{years:n}),i=dg(r),a=Math.min(e.day,i);return r.set({day:a})}function Rg(e,t){return rm(e).compare(rm(t))}function zg(e,t){let n=am(rm(t),e.calendar);return e.set({era:n.era,year:n.year,month:n.month,day:n.day})}function Bg(e,t,n){let r=e;return t&&Rg(r,t)<0&&(r=zg(r,t)),n&&Rg(r,n)>0&&(r=zg(r,n)),r}function Vg(e){let t=Bg(e.target,e.minValue,e.maxValue),n=0,r=e.minValue&&Rg(t,e.minValue)===0,i=e.maxValue&&Rg(t,e.maxValue)===0;r||i?r&&e.directionSign<0?n=1:i&&e.directionSign>0&&(n=-1):n=e.allowOutsideView?-e.directionSign:e.directionSign,e.onPlaceholderChange(t),Bn(()=>Hg(e.parentElement,t,n,0,e))}function Hg(e,t,n,r,i){if(r>=24)return;let a=`[data-value='${t.toString()}']`,o=e.querySelector(`${a}:not([data-outside-view])`)??(i.allowOutsideView?e.querySelector(a):null);if(!o)Bn(()=>Hg(e,t,n,r+1,i));else if(o.hasAttribute(`data-disabled`)||o.hasAttribute(`data-unavailable`)){if(!n)return;let a=Bg(t.add({days:n}),i.minValue,i.maxValue);if(a.compare(t)===0)return;i.onPlaceholderChange(a),Bn(()=>Hg(e,a,n,r+1,i))}else i.allowOutsideView&&o.hasAttribute(`data-outside-view`)&&!o.hasAttribute(`tabindex`)&&o.setAttribute(`tabindex`,`-1`),o.focus()}function Ug(e){return e.key===` `?`Space`:e.key}function Wg(e,t={}){let n=N(e);function r(){return n.value}function i(e){n.value=e}function a(e,r){return new $h(n.value,{...t,...r}).format(e)}function o(e,t=!0){return ug(e)&&t?a(sg(e),{dateStyle:`long`,timeStyle:`long`}):a(sg(e),{dateStyle:`long`})}function s(e,r={}){return new $h(n.value,{...t,month:`long`,year:`numeric`,...r}).format(e)}function c(e,r={}){return new $h(n.value,{...t,month:`long`,...r}).format(e)}function l(){let e=Mp(Rp());return[1,2,3,4,5,6,7,8,9,10,11,12].map(t=>({label:c(sg(e.set({month:t}))),value:t}))}function u(e,r={}){return new $h(n.value,{...t,year:`numeric`,...r}).format(e)}function d(e,r){return lg(e)?new $h(n.value,{...t,...r,timeZone:e.timeZone}).formatToParts(sg(e)):new $h(n.value,{...t,...r}).formatToParts(sg(e))}function f(e,r=`narrow`){return new $h(n.value,{...t,weekday:r}).format(e)}function p(e,r){let i=new $h(n.value,{...t,hour:`numeric`,hourCycle:`h23`,hour12:void 0,numberingSystem:`latn`,...r?{timeZone:r}:{}}).formatToParts(e),a=Number(i.find(e=>e.type===`hour`)?.value);return!Number.isNaN(a)&&a>=12?`PM`:`AM`}let m={year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`};function h(e,t,n={}){let r=d(e,{...m,...n}).find(e=>e.type===t);return r?r.value:``}return{setLocale:i,getLocale:r,fullMonth:c,fullYear:u,fullMonthAndYear:s,toParts:d,custom:a,part:h,dayPeriod:p,selectedDate:o,dayOfWeek:f,getMonths:l}}function Gg(e){let t=ip({dir:N(`ltr`)});return X(()=>e?.value||t.dir?.value||`ltr`)}function Kg(e){let t=go(),n=t?.type.emits,r={};return n?.length||console.warn(`No emitted event found. Please check component: ${t?.type.__name}`),n?.forEach(t=>{r[ie(D(t))]=(...n)=>e(t,...n)}),r}function qg(e){return X(()=>!dn(e)||!!Wf(e)?.closest(`form`))}function Jg(e){if(e&&`$el`in e&&[`#text`,`#comment`].includes(e.$el?.nodeName)){let t=e.$.subTree;for(;t.component;)t=t.component.subTree;let n=e.$el.nextElementSibling;return t.anchor&&n&&n.compareDocumentPosition(t.anchor)&4?n:void 0}return Wf(e)}function Yg(){let e=go(),t=N(),n=X(()=>r());ci(()=>{n.value!==r()&&un(t)});function r(){return Jg(t.value)}if(!Df)return{forwardRef:e=>{t.value=e},currentRef:t,currentElement:n};let i=Object.assign({},e.exposed),a={};for(let t in e.props)Object.defineProperty(a,t,{enumerable:!0,configurable:!0,get:()=>e.props[t]});if(Object.keys(i).length>0)for(let e in i)Object.defineProperty(a,e,{enumerable:!0,configurable:!0,get:()=>i[e]});Object.defineProperty(a,"$el",{enumerable:!0,configurable:!0,get:()=>{let n=t.value;return n?n instanceof Element?n:n.$el:e.vnode.el}}),e.exposed=a;let o,s,c=[];function l(e){let t=0;for(let n in e)if(c[t++]!==n)return!1;return t===c.length}function u(r){if(!(r&&r===o&&r===t.value&&r.$.exposed===s&&r.$el&&l(s))){if(t.value=r&&`$el`in r&&!r.$el?null:r,o=void 0,s=void 0,c=[],!r||!t.value)e.exposed=a,n.value;else if(!(r instanceof Element)&&!Object.hasOwn(r,`$el`)){let n=r.$.exposed,i=a;for(let e in n){c.push(e),i===a&&(i=Object.defineProperties({},Object.getOwnPropertyDescriptors(a)));let n=Object.getOwnPropertyDescriptor(a,e);Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>{let r=t.value,i=r instanceof Element?void 0:r?.$?.exposed;return i&&e in i?i[e]:n?.get?.()}})}e.exposed=i,o=r,s=n}}}return{forwardRef:u,currentRef:t,currentElement:n}}function Xg(e){let t=go(),n=Object.keys(t?.type.props??{}).reduce((e,n)=>{let r=(t?.type.props[n]).default;return r!==void 0&&(e[n]=r),e},{}),r=yn(e);return X(()=>{let e={},i=t?.vnode.props??{};return Object.keys(i).forEach(t=>{e[D(t)]=i[t]}),Object.keys({...n,...e}).reduce((e,t)=>(r.value[t]!==void 0&&(e[t]=r.value[t]),e),{})})}function Zg(e,t){let n=Xg(e),r=t?Kg(t):{};return X(()=>({...n.value,...r}))}function Qg(){let e=go()?.vnode?.scopeId;return e?{[e]:``}:{}}var $g=Symbol.for(`reka-ui:agent`),e_=globalThis[$g]||={};function t_(e,t,n,r,i){e_.root?.(e,t,n,r,i)}function n_(e,t,n,r){e_.item?.(e,t,n,r)}var r_=function(e){return typeof document>`u`?null:(Array.isArray(e)?e[0]:e).ownerDocument.body},i_=new WeakMap,a_=new WeakMap,o_={},s_=0,c_=function(e){return e&&(e.host||c_(e.parentNode))},l_=function(e,t){return t.map(function(t){if(e.contains(t))return t;var n=c_(t);return n&&e.contains(n)?n:(console.error(`aria-hidden`,t,`in not contained inside`,e,`. Doing nothing`),null)}).filter(function(e){return!!e})},u_=function(e,t,n,r){var i=l_(t,Array.isArray(e)?e:[e]);o_[n]||(o_[n]=new WeakMap);var a=o_[n],o=[],s=new Set,c=new Set(i),l=function(e){e&&!s.has(e)&&(s.add(e),l(e.parentNode))};i.forEach(l);var u=function(e){e&&!c.has(e)&&Array.prototype.forEach.call(e.children,function(e){if(s.has(e))u(e);else try{var t=e.getAttribute(r),i=t!==null&&t!==`false`,c=(i_.get(e)||0)+1,l=(a.get(e)||0)+1;i_.set(e,c),a.set(e,l),o.push(e),c===1&&i&&a_.set(e,!0),l===1&&e.setAttribute(n,`true`),i||e.setAttribute(r,`true`)}catch(t){console.error(`aria-hidden: cannot operate on `,e,t)}})};return u(t),s.clear(),s_++,function(){o.forEach(function(e){var t=i_.get(e)-1,i=a.get(e)-1;i_.set(e,t),a.set(e,i),t||(a_.has(e)||e.removeAttribute(r),a_.delete(e)),i||e.removeAttribute(n)}),s_--,s_||(i_=new WeakMap,i_=new WeakMap,a_=new WeakMap,o_={})}},d_=function(e,t,n){n===void 0&&(n=`data-aria-hidden`);var r=Array.from(Array.isArray(e)?e:[e]),i=t||r_(e);return i?(r.push.apply(r,Array.from(i.querySelectorAll(`[aria-live], script`))),u_(r,i,n,`aria-hidden`)):function(){return null}};function f_(e){let t;function n(){t?.(),t=void 0}I(()=>Wf(e),async(e,r,i)=>{if(n(),!e)return;let a=!1;if(i(()=>{a=!0}),await Bn(),await Bn(),a)return;let o=!1;try{o=!!e?.closest(`[popover]:not(:popover-open)`)}catch{}o||(e_.hiding?.(),t=d_(e))},{flush:`sync`}),li(n)}function p_(e,t=`reka`){if(e)return e;let n=ip({useId:void 0}),r=n.useId?n.useId():Vr();return t?`${t}-${r}`:r}function m_(){return{ALT:`Alt`,ARROW_DOWN:`ArrowDown`,ARROW_LEFT:`ArrowLeft`,ARROW_RIGHT:`ArrowRight`,ARROW_UP:`ArrowUp`,BACKSPACE:`Backspace`,CAPS_LOCK:`CapsLock`,CONTROL:`Control`,DELETE:`Delete`,END:`End`,ENTER:`Enter`,ESCAPE:`Escape`,F1:`F1`,F10:`F10`,F11:`F11`,F12:`F12`,F2:`F2`,F3:`F3`,F4:`F4`,F5:`F5`,F6:`F6`,F7:`F7`,F8:`F8`,F9:`F9`,HOME:`Home`,META:`Meta`,PAGE_DOWN:`PageDown`,PAGE_UP:`PageUp`,SHIFT:`Shift`,SPACE:` `,TAB:`Tab`,CTRL:`Control`,ASTERISK:`*`,SPACE_CODE:`Space`}}function h_(e){let t=ip({locale:N(`en`)});return X(()=>e?.value||t.locale?.value||`en`)}var g_=new WeakMap;function __(e,t,n){let r=g_.get(e);r||g_.set(e,r={});let i=r[t];if(i)return i;if(i=r[t]={claims:new Map,types:new Set,id:sn()},n){let n=Object.getOwnPropertyDescriptor(e,t),r=n?.value,a=n?.get?()=>n.get.call(e):()=>r,{types:o,id:s}=i;Object.defineProperty(e,t,{configurable:!0,enumerable:!0,get(){let e=go(),t=a();return e&&o.has(e.type)?t:s.value||t},set:n?.set?t=>{n.set.call(e,t)}:e=>{r=e}})}return i}function v_(e){let t=e.claims.values().next().value;e.id.value!==t&&(e.id.value=t)}function y_(e){let t=e.attrs.id;return typeof t==`string`&&t?t:void 0}function b_(e){return e.provides}function x_(e,t){for(let n=e.parent;n;n=n.parent){let e=b_(n);if(!(n.parent&&e===b_(n.parent))&&Object.getOwnPropertySymbols(e).some(n=>e[n]===t))return n}}function S_(e,t){if(e){if(e.component)t(e.component),S_(e.component.subTree,t);else if(e.suspense)S_(e.suspense.activeBranch,t),S_(e.suspense.pendingBranch,t);else if(Array.isArray(e.children))for(let n of e.children)S_(n,t)}}function C_(e,t){let n=x_(e,t);n&&n.update&&(n.proxy?.$forceUpdate(),S_(n.subTree,t=>{t!==e&&!t.isUnmounted&&t.update&&t.proxy?.$forceUpdate()}))}function w_(e){let t=e.subTree?.el?.id;return t&&t!==e.subTree.props?.id?t:void 0}function T_(e,t,n,r,i,a){let o=!g_.get(t)?.[n],s=__(t,n,r);s.types.add(e.type);let c=()=>{let t=i&&w_(e)||y_(e);t?s.claims.set(e,t):s.claims.delete(e),v_(s)};c(),o&&r&&C_(e,t);let l,u;if(i){let t=()=>{c();let t=e.subTree?.el;t!==u&&typeof MutationObserver<`u`&&(u=t??void 0,l??=new MutationObserver(c),l.disconnect(),t instanceof Element&&l.observe(t,{attributes:!0,attributeFilter:[`id`]}))};a?oi(t,e):t(),ci(t,e)}else si(c,e);li(()=>{l?.disconnect(),s.claims.delete(e),v_(s)},e)}function E_(e,t,n=!0){let r=go();if(!r)return;let i=!!r.props.asChild;y_(r)?T_(r,e,t,n,i,!0):i&&oi(()=>{w_(r)&&T_(r,e,t,n,!0,!1)})}function D_(e,t){let n=N(),r=(r,i)=>{if(t.multiple&&Array.isArray(e.value)){if(t.selectionBehavior===`replace`)e.value=[r],n.value=r;else{let t=e.value.findIndex(e=>i(e));e.value=t===-1?[...e.value,r]:e.value.filter((e,n)=>n!==t)}}else e.value=t.selectionBehavior===`replace`?{...r}:!Array.isArray(e.value)&&i(e.value)?void 0:{...r};return e.value};function i(r,i,a,o){if(!n?.value||!t.multiple||!Array.isArray(e.value))return;let s=a().filter(e=>e.ref.dataset.disabled!==``).find(e=>e.ref===i)?.value;if(!s)return;let c=null;switch(r){case`prev`:case`next`:c=lf(o,n.value,s);break;case`first`:c=lf(o,n.value,o?.[0]);break;case`last`:c=lf(o,n.value,o.at(-1))}e.value=c}return{firstValue:n,onSelectItem:r,handleMultipleReplace:i}}function O_(e,t){let n=N(e);function r(e){return t[n.value][e]??n.value}return{state:n,dispatch:e=>{n.value=r(e)}}}function k_(){return ip(null)?.translate??rp}var A_=new WeakMap;function j_(e){let t=A_.get(e);return t||(t=N(0),A_.set(e,t)),t}function M_(e,t){for(let n of t){let t=N(e[n]);Object.defineProperty(e,n,{enumerable:!0,get:()=>t.value,set:e=>{t.value=e}})}return e}function N_(e,t,n){let r=Di(),i=r.id;typeof i==`string`&&i?e.triggerId=i:!e.triggerId&&n&&(e.triggerId=n()),si(()=>{r.id!==i&&(i=r.id,typeof i==`string`&&i&&(e.triggerId=i))});let a=()=>{let n=t.value?.id;n&&n!==e.triggerId&&(e.triggerId=n)};oi(a),ci(a)}function P_(e,t){N_({get triggerId(){return e.contentId},set triggerId(t){e.contentId=t}},t),F_(e,t)}function F_(e,t){I(t,t=>{t?.id&&t.id!==e.contentId&&(e.contentId=t.id)},{flush:`post`})}function I_(e,t){let n=j_(e),r=go(),i=!1,a=e=>{e!==i&&(i=e,n.value+=e?1:-1)},o=!1,s=()=>{let e=t.value;return!!e&&(o?e.isConnected:!!e.parentNode)},c,l,u=()=>{if(c??=new MutationObserver(()=>{s()?!o&&t.value.parentNode!==l&&u():(a(!1),o?c.disconnect():r.proxy?.$forceUpdate())}),c.disconnect(),o){i&&c.observe(t.value.getRootNode(),{childList:!0,subtree:!0});return}l=t.value?.parentNode;let e=r.vnode.el;for(let t of l?[l]:[e,e?.parentNode])t&&c.observe(t,{childList:!0})},d=()=>{a(s()),u()};ai(()=>{for(let e=r.parent;e&&!o;e=e.parent)o=!!e.isDeactivated;a(!o)}),oi(d),I(t,d,{flush:`post`}),$r(()=>{o=!1,d()}),ei(()=>{o=!0,d()}),li(()=>{c?.disconnect(),a(!1)})}function L_(e,t=e){let n=j_(t);return X(()=>n.value>0&&e.contentId||void 0)}function R_(e){return e.value?.textValue||e.ref.textContent?.trim()||``}function z_(e){let t=zf(``,1e3),n=(e,n,r)=>(t.value+=e,V_(n,t.value,r,R_));return{search:t,handleTypeaheadSearch:(r,i)=>{if(e){t.value+=r,e(r);return}let a=n(r,i,i.find(e=>e.ref===yf()));return a&&a.ref.focus(),a?.ref},findTypeaheadMatch:n,resetTypeahead:()=>{t.value=``}}}function B_(e,t){return e.map((n,r)=>e[(t+r)%e.length])}function V_(e,t,n,r=String){let i=t.length>1&&Array.from(t).every(e=>e===t[0])?t[0]:t,a=n?e.indexOf(n):-1,o=B_(e,Math.max(a,0));i.length===1&&(o=o.filter(e=>e!==n));let s=o.find(e=>r(e).toLowerCase().startsWith(i.toLowerCase()));return s===n?void 0:s}function H_(e,t){let n=N(),r=N(`none`),i=N(e),a=e.value?`mounted`:`unmounted`,o,s=t.value?.ownerDocument.defaultView??Uf,{state:c,dispatch:l}=O_(a,{mounted:{UNMOUNT:`unmounted`,ANIMATION_OUT:`unmountSuspended`},unmountSuspended:{MOUNT:`mounted`,ANIMATION_END:`unmounted`},unmounted:{MOUNT:`mounted`}}),u=e=>{if(Df){let n=new CustomEvent(e,{bubbles:!1,cancelable:!1});t.value?.dispatchEvent(n)}},d=!1,f=()=>{u(`enter`),U_(t.value)===`none`&&u(`after-enter`)};I(e,async(e,i)=>{let a=i!==e;if(await Bn(),a){d=!1;let a=r.value,o=U_(t.value);e?(l(`MOUNT`),t.value?f():d=!0):o===`none`||o===`undefined`||n.value?.display===`none`?(l(`UNMOUNT`),u(`leave`),u(`after-leave`)):i&&a!==o?(l(`ANIMATION_OUT`),u(`leave`)):(l(`UNMOUNT`),u(`after-leave`))}},{immediate:!0});let p=e=>{if(e.target!==t.value)return;let n=U_(t.value),r=n.includes(CSS.escape(e.animationName)),a=c.value===`mounted`?`enter`:`leave`;if(r&&(u(`after-${a}`),l(`ANIMATION_END`),!i.value)){let e=t.value.style.animationFillMode;t.value.style.animationFillMode=`forwards`,o=s?.setTimeout(()=>{t.value?.style.animationFillMode===`forwards`&&(t.value.style.animationFillMode=e)})}n===`none`&&l(`ANIMATION_END`)},m=e=>{e.target===t.value&&(r.value=U_(t.value))},h=I(t,(e,t,r)=>{e?(n.value=getComputedStyle(e),e.addEventListener(`animationstart`,m),e.addEventListener(`animationcancel`,p),e.addEventListener(`animationend`,p),r(()=>{n.value=void 0,o!==void 0&&s?.clearTimeout(o),e.removeEventListener(`animationstart`,m),e.removeEventListener(`animationcancel`,p),e.removeEventListener(`animationend`,p)}),d&&(d=!1,f())):l(`ANIMATION_END`)},{immediate:!0}),g=I(c,e=>{r.value=e===`mounted`?U_(t.value):`none`});return ui(()=>{h(),g(),o!==void 0&&s?.clearTimeout(o)}),{isPresent:X(()=>[`mounted`,`unmountSuspended`].includes(c.value))}}function U_(e){return e&&getComputedStyle(e).animationName||`none`}var W_=L({name:`Presence`,props:{present:{type:Boolean,required:!0},forceMount:{type:Boolean}},slots:{},setup(e,{slots:t,expose:n}){let{present:r,forceMount:i}=gn(e),a=N(),{isPresent:o}=H_(r,a);n({present:o});let s=t.default({present:o.value});s=$f(s||[]);let c=go();if(s&&s?.length>1){let e=c?.parent?.type.name?`<${c.parent.type.name} />`:`component`;throw Error([`Detected an invalid children for \`${e}\` for  \`Presence\` component.`,``,"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",`You can apply a few solutions:`,["Provide a single child element so that `presence` directive attach correctly.",`Ensure the first child is an actual element instead of a raw text node or comment node.`].map(e=>`  - ${e}`).join(`
`)].join(`
`))}return()=>i.value||r.value||o.value?Z(t.default({present:o.value})[0],{ref:e=>{let t=Wf(e);return t?(t?.hasAttribute===void 0||(t?.hasAttribute(`data-reka-popper-content-wrapper`)?a.value=t.firstElementChild:a.value=t),t):(a.value=void 0,t)}}):null}});function G_(e,t){if(!t.default)return null;let n=$f(t.default()),r=n.findIndex(e=>e.type!==Wa);if(r===-1)return n;let i=n[r],a=i.props?Y(e,i.props):e;a!==e&&delete a.ref;let o=io({...i,props:{}},a);o.props.disabled===!1&&hf(o.type)&&(o.props.disabled=void 0);let s=vf(o.type,o.props);return s&&(o.props[`aria-disabled`]=s),n.length===1?o:(n[r]=o,n)}var K_=L({name:`PrimitiveSlot`,inheritAttrs:!1,setup(){let{attrs:e,slots:t}=go();return()=>G_(e,t)}}),q_=[`area`,`img`,`input`];function J_(e){return!!e&&typeof e==`object`&&(!!e.template||J_(e.extends)||Array.isArray(e.mixins)&&e.mixins.some(J_))}function Y_(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.render==`function`||typeof t.ssrRender==`function`||typeof t.setup==`function`?!1:(t.__v_isVNode||t.__isTeleport||t.__isSuspense||t.__isKeepAlive||Object.hasOwn(t,`__v_raw`))&&!Object.values(t).some(e=>typeof e==`function`)?!0:J_(t)}var X_=/^[a-z][\w.-]*$/i,Z_=/^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i,Q_=/[_.]/;function $_(e){return!X_.test(e)||Z_.test(e)?!1:e.includes(`-`)||!Q_.test(e)}function e1(e){return typeof e==`string`?!$_(e):Y_(e)}var $=L({name:`Primitive`,inheritAttrs:!1,props:{asChild:{type:Boolean,default:!1},as:{type:[String,Object],default:`div`}},setup(e){let{attrs:t,slots:n}=go(),r=tn(e),i=r.asChild?`template`:r.as;return typeof i==`string`&&q_.includes(i)?()=>Z(i,t):i===`template`?()=>G_(t,n):()=>{let e=e1(r.as)?`div`:r.as,i=vf(e,t);return Z(e,i?{...t,"aria-disabled":i}:t,{default:n.default})}}});function t1(){let e=N();return{primitiveElement:e,currentElement:X(()=>Jg(e.value))}}var[n1,r1]=mf(`CollapsibleRoot`),i1=L({__name:`CollapsibleRoot`,props:{defaultOpen:{type:Boolean,required:!1,default:!1},open:{type:Boolean,required:!1,default:void 0},disabled:{type:Boolean,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`update:open`],setup(e,{expose:t,emit:n}){let r=e,i=Qf(r,`open`,n,{defaultValue:r.defaultOpen,passive:r.open===void 0}),{disabled:a,unmountOnHide:o}=gn(r);return t_(`collapsible`,r1(M_({contentId:``,disabled:a,open:i,unmountOnHide:o,onOpenToggle:()=>{a.value||(i.value=!i.value)}},[`contentId`])),r),t({open:i}),Yg(),(t,n)=>(H(),W(P($),{as:e.as,"as-child":r.asChild,"data-state":P(i)?`open`:`closed`,"data-disabled":P(a)?``:void 0},{default:F(()=>[B(t.$slots,`default`,{open:P(i)})]),_:3},8,[`as`,`as-child`,`data-state`,`data-disabled`]))}}),a1=L({inheritAttrs:!1,__name:`CollapsibleContent`,props:{forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`contentFound`],setup(e,{emit:t}){let n=e,r=t,i=n1();i.contentId||=p_(void 0,`reka-collapsible-content`);let a=N(),{forwardRef:o,currentElement:s}=Yg();P_(i,s);let c=N(0),l=N(0),u=X(()=>i.open.value),d=N(u.value),f=N(),p=!1;I(()=>[u.value,a.value?.present],async()=>{await Bn();let e=s.value;if(!e||(f.value=f.value||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},!p&&!a.value?.present))return;p=!0,e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();l.value=t.height,c.value=t.width,d.value||(e.style.transitionDuration=f.value.transitionDuration,e.style.animationName=f.value.animationName)},{immediate:!0});let m=X(()=>d.value&&i.open.value);oi(()=>{requestAnimationFrame(()=>{d.value=!1})});function h(e){let t=s.value;t&&e.target===t&&requestAnimationFrame(()=>{t.getAnimations?.().some(e=>`animationName`in e&&e.playState!==`finished`)||(t.style.animationName=`none`)})}function g(){requestAnimationFrame(()=>{i.onOpenToggle(),r(`contentFound`)})}let _;function v(e){e!==_&&(_?.removeEventListener(`animationend`,h),_?.removeEventListener(`beforematch`,g),_=e,e?.addEventListener(`animationend`,h),e?.addEventListener(`beforematch`,g))}return I(s,v,{immediate:!0,flush:`post`}),li(()=>v(void 0)),(t,r)=>(H(),W(P(W_),{ref_key:`presentRef`,ref:a,present:e.forceMount||P(i).open.value,"force-mount":!0},{default:F(({present:r})=>[K(P($),Y(t.$attrs,{id:P(i).contentId,ref:P(o),"as-child":n.asChild,as:e.as,hidden:r?void 0:P(i).unmountOnHide.value?``:`until-found`,"data-state":m.value?void 0:P(i).open.value?`open`:`closed`,"data-disabled":P(i).disabled?.value?``:void 0,style:{"--reka-collapsible-content-height":`${l.value}px`,"--reka-collapsible-content-width":`${c.value}px`}}),{default:F(()=>[!P(i).unmountOnHide.value||r?B(t.$slots,`default`,{},void 0,void 0,0):J(`v-if`,!0)]),_:2},1040,[`id`,`as-child`,`as`,`hidden`,`data-state`,`data-disabled`,`style`])]),_:3},8,[`present`]))}}),o1=L({__name:`CollapsibleTrigger`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e;Yg();let n=n1();return(r,i)=>(H(),W(P($),{type:e.as===`button`?`button`:void 0,as:e.as,"as-child":t.asChild,"aria-controls":P(n).contentId||void 0,"aria-expanded":P(n).open.value,"data-state":P(n).open.value?`open`:`closed`,"data-disabled":P(n).disabled?.value?``:void 0,disabled:P(gf)(P(n).disabled?.value,t.as,t.asChild),onClick:P(n).onOpenToggle},{default:F(()=>[B(r.$slots,`default`)]),_:3},8,[`type`,`as`,`as-child`,`aria-controls`,`aria-expanded`,`data-state`,`data-disabled`,`disabled`,`onClick`]))}});function s1(e){let t=Object.keys(e),n=je(),r=sn(0),i=!1;function a(){if(i=!0,!Df||n&&!n.active)return;let a=()=>I(t.map(t=>e[t]),()=>{r.value++},{flush:`sync`,once:!0});n?n.run(a):a()}return()=>{let n={};if(i){for(let r of t)n[r]=e[r]();return n}r.value;for(let r of t){let t=!1,o;Object.defineProperty(n,r,{enumerable:!0,configurable:!0,get(){return t||(t=!0,o=e[r](),i||a()),o}})}return n}}var c1=`kept`,l1=e=>e.arg===c1,u1=e=>({...e,transition:null}),d1=e=>e.transition?.persisted?e:u1(e),f1={name:`show`,beforeMount(e,t,n,r){l1(t)&&ps.beforeMount(e,t,d1(n),r)},mounted(e,t,n,r){l1(t)&&ps.mounted(e,t,d1(n),r)},updated(e,t,n,r){let i=r.dirs?.some(e=>e.dir===f1&&l1(e))??!1;l1(t)?i?ps.updated(e,t,n,r):ps.beforeMount(e,t,u1(n),null):i&&ps.updated(e,{...t,value:!0},n,r)},beforeUnmount(e,t,n,r){l1(t)&&ps.beforeUnmount(e,t,n,r)},getSSRProps(e){return l1(e)&&!e.value?{style:{display:`none`}}:{}}},p1=`focusScope.autoFocusOnMount`,m1=`focusScope.autoFocusOnUnmount`,h1={bubbles:!1,cancelable:!0},g1=new WeakMap;function _1(e){let t=e?.ownerDocument;if(!t)return!1;let n=g1.get(e);for(let e=n?.parent;e;e=e.parent)if(e.focusLeftAtUnmount!==void 0)return e.focusLeftAtUnmount;let r=t.activeElement;for(;r?.shadowRoot?.activeElement;)r=r.shadowRoot.activeElement;if(!r||r===t.body||r===t.documentElement)return!1;for(let t=r;t;t=t.parentElement??t.getRootNode().host??null){if(t===e)return!1;for(let e=g1.get(t);e;e=e.parent)if(e===n)return!1}return!0}function v1(e,t){let n=t;for(;n;){if(e.contains(n))return!0;n=n.getRootNode().host??null}return!1}function y1(e,{select:t=!1}={}){let n=yf();for(let r of e)if(A1(r,{select:t}),yf()!==n)return!0}function b1(e,t=x1(e)){return[D1(t,e),D1([...t].reverse(),e)]}function x1(e){let t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:e=>{let t=e.tagName===`INPUT`&&e.type===`hidden`;return S1(e)||e.hidden||t?NodeFilter.FILTER_SKIP:e.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});for(;n.nextNode();)t.push(n.currentNode);return T1(t,e).sort((e,t)=>e.tabIndex===t.tabIndex?0:e.tabIndex===0?1:t.tabIndex===0?-1:e.tabIndex-t.tabIndex)}function S1(e){return!!e.disabled||e.matches(`:disabled`)}function C1(e){return e?.tagName===`INPUT`&&e.type===`radio`}function w1(e,t){return C1(e)&&C1(t)&&e.name!==``&&e.name===t.name&&e.form===t.form&&e.getRootNode()===t.getRootNode()}function T1(e,t){let n=e.filter(e=>C1(e)&&e.checked&&e.name!==``&&!O1(e,{upTo:t}));if(!n.length)return e;let r=yf();return e.filter(e=>!C1(e)||e===r||n.includes(e)||!n.some(t=>w1(t,e)))}function E1(e,t){let n=e.indexOf(t);n===-1&&(n=e.findIndex(e=>w1(e,t)));let r=C1(t)?[t]:[];return e.filter((e,t)=>!C1(e)||e.name===``?t>n:O1(e,{})||!e.checked&&r.some(t=>w1(t,e))?!1:(r.push(e),t>n))}function D1(e,t){for(let n of e)if(!O1(n,{upTo:t}))return n}function O1(e,{upTo:t}){if(getComputedStyle(e).visibility===`hidden`)return!0;for(;e;){if(t!==void 0&&e===t)return!1;if(getComputedStyle(e).display===`none`)return!0;e=e.parentElement}return!1}function k1(e){return e instanceof HTMLInputElement&&`select`in e}function A1(e,{select:t=!1}={}){if(e&&e.focus){let n=yf();e.focus({preventScroll:!0}),e!==n&&k1(e)&&t&&e.select()}}var j1=Kt({layersRoot:new Set,layersWithOutsidePointerEventsDisabled:new Set,branches:new Set}),M1=`dismissableLayer.pointerDownOutside`,N1=`dismissableLayer.focusOutside`;function P1(e){if(typeof e!=`object`||!e)return!1;let t=e.ownerDocument?.defaultView;return typeof Element<`u`&&e instanceof Element||!!t&&e instanceof t.Element}function F1(e,t){if(!P1(t))return!1;if(e.contains(t))return!0;let n=t.closest(`[data-dismissable-layer]`),r=e.dataset.dismissableLayer===``?e:e.querySelector(`[data-dismissable-layer]`);if(r?.hasAttribute(`data-editable-root`)&&n?.hasAttribute(`data-editable-root`)&&![...j1.layersRoot].some(n=>n.contains(t)&&!n.contains(e)))return!1;let i=Array.from(e.ownerDocument.querySelectorAll(`[data-dismissable-layer]`));return!!(n&&(r===n||i.indexOf(r)<i.indexOf(n)))}function I1(e,t,n=!0,r=()=>!0){let i=N(!1),a=N(()=>{}),o=new WeakMap,s=!1,c=[],l=()=>{};function u(){s=!1,l();let e=c;c=[],e.forEach(e=>e())}function d(e){s?c.push(e):e()}return or(d=>{if(!Df||!dn(n))return;let f=t?.value?.ownerDocument??globalThis.document,p=()=>u(),m=e=>{s&&u(),o.set(e,r())},h=async n=>{let c=n.target;if(t?.value&&c){if(!(o.get(n)??r()))f.removeEventListener(`click`,a.value),i.value=!1;else if(F1(t.value,c))f.removeEventListener(`click`,a.value),i.value=!1;else{if(n.target&&!i.value){let t={originalEvent:n};function r(){bf(M1,e,t)}if(n.pointerType===`touch`){f.removeEventListener(`click`,a.value),a.value=()=>{r(),u()},f.addEventListener(`click`,a.value,{once:!0}),s=!0,l();let e,t=()=>{window.clearTimeout(e),e=window.setTimeout(u)};f.addEventListener(`click`,t,!0),l=()=>{window.clearTimeout(e),f.removeEventListener(`click`,t,!0),l=()=>{}}}else r()}else f.removeEventListener(`click`,a.value);i.value=!1}}},g=window.setTimeout(()=>{f.addEventListener(`pointerdown`,m,!0),f.addEventListener(`pointerdown`,h),f.addEventListener(`pointercancel`,p,!0)},0);d(()=>{window.clearTimeout(g),f.removeEventListener(`pointerdown`,m,!0),f.removeEventListener(`pointerdown`,h),f.removeEventListener(`pointercancel`,p,!0),f.removeEventListener(`click`,a.value),s=!1,c=[],l()})}),{onPointerDownCapture:()=>{dn(n)&&(i.value=!0)},runAfterTouchPress:d}}function L1(e,t,n=!0){let r=N(!1);return or(i=>{if(!Df||!dn(n))return;let a=t?.value?.ownerDocument??globalThis.document,o=async n=>{if(!t?.value)return;await Bn(),await Bn();let i=n.target;t.value&&i&&!F1(t.value,i)&&n.target&&!r.value&&bf(N1,e,{originalEvent:n})};a.addEventListener(`focusin`,o),i(()=>a.removeEventListener(`focusin`,o))}),{onFocusCapture:()=>{dn(n)&&(r.value=!0)},onBlurCapture:()=>{dn(n)&&(r.value=!1)}}}var R1=L({__name:`DismissableLayer`,props:{disableOutsidePointerEvents:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1},present:{type:Boolean,required:!1,default:!0},exiting:{type:Boolean,required:!1,default:!1}},emits:[`escapeKeyDown`,`pointerDownOutside`,`focusOutside`,`interactOutside`,`dismiss`],setup(e,{emit:t}){let n=e,r=t,i=X(()=>n.present&&!n.exiting),{forwardRef:a,currentElement:o}=Yg(),s=X(()=>o.value?.ownerDocument??globalThis.document),c=X(()=>j1.layersRoot),l=X(()=>o.value?Array.from(c.value).indexOf(o.value):-1),u=X(()=>j1.layersWithOutsidePointerEventsDisabled.size>0),d=X(()=>{let e=Array.from(c.value),[t]=e.filter(e=>j1.layersWithOutsidePointerEventsDisabled.has(e)).slice(-1),n=e.indexOf(t);return l.value>=n}),f=I1(async e=>{let t=[...j1.branches].some(t=>t?.contains(e.target));i.value&&!t&&(r(`pointerDownOutside`,e),r(`interactOutside`,e),await Bn(),e.defaultPrevented||r(`dismiss`))},o,()=>i.value,()=>d.value),p=L1(e=>f.runAfterTouchPress(()=>{let t=[...j1.branches].some(t=>t?.contains(e.target));i.value&&!t&&(r(`focusOutside`,e),r(`interactOutside`,e),e.defaultPrevented||r(`dismiss`))}),o);return Yf(`Escape`,e=>{i.value&&l.value===c.value.size-1&&(r(`escapeKeyDown`,e),e.defaultPrevented||r(`dismiss`))},{target:()=>s.value?.defaultView??globalThis.window}),I([o,()=>n.disableOutsidePointerEvents,()=>n.present],([e,t,n],r,i)=>{if(e&&n&&t){let t=e.ownerDocument;sp(t,e),j1.layersWithOutsidePointerEventsDisabled.add(e),i(()=>{j1.layersWithOutsidePointerEventsDisabled.delete(e),cp(t,e)})}},{immediate:!0}),I([o,i],([e,t],n,r)=>{e&&t&&(c.value.add(e),r(()=>{c.value.delete(e)}))},{immediate:!0}),or(e=>{e(()=>{o.value&&(c.value.delete(o.value),j1.layersWithOutsidePointerEventsDisabled.delete(o.value))})}),(t,n)=>(H(),W(P($),{ref:P(a),"as-child":e.asChild,as:e.as,"data-dismissable-layer":``,style:A({pointerEvents:u.value?d.value?`auto`:`none`:void 0}),onFocusCapture:P(p).onFocusCapture,onBlurCapture:P(p).onBlurCapture,onPointerdownCapture:P(f).onPointerDownCapture},{default:F(()=>[B(t.$slots,`default`)]),_:3},8,[`as-child`,`as`,`style`,`onFocusCapture`,`onBlurCapture`,`onPointerdownCapture`]))}}),z1=Ef(()=>N([]));function B1(){let e=z1();return{add(t){let n=e.value[0];t!==n&&n?.pause(),e.value=V1(e.value,t),e.value.unshift(t),t.resume()},remove(t){e.value=V1(e.value,t),e.value[0]?.resume()}}}function V1(e,t){let n=[...e],r=n.indexOf(t);return r!==-1&&n.splice(r,1),n}var H1=Symbol(`FocusScopeNode`),U1=L({__name:`FocusScope`,props:{loop:{type:Boolean,required:!1,default:!1},trapped:{type:Boolean,required:!1,default:!1},present:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`mountAutoFocus`,`unmountAutoFocus`],setup(e,{emit:t}){let n=e,r=t,{currentRef:i,currentElement:a}=Yg(),o=N(null),s=B1(),c={parent:rr(H1,void 0)};nr(H1,c),I(a,e=>{e&&g1.set(e,c)},{immediate:!0});let l=Kt({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1,u()}});function u(){let e=a.value,t=o.value;if(!n.trapped||l.paused||!e||t===null)return;let r=yf();r&&v1(e,r)?o.value=r:e.contains(t)||A1(e)}or(e=>{if(!Df)return;let t=a.value;if(!n.trapped)return;let r=t?.ownerDocument??document,i=t?t.getRootNode():r;function s(e){if(l.paused||!t)return;let n=e.target;t.contains(n)?o.value=n:A1(o.value,{select:!0})}function c(e){if(l.paused||!t)return;let n=e.relatedTarget;n!==null&&(t.contains(n)||A1(o.value,{select:!0}))}function d(e){e.some(e=>e.removedNodes.length>0)&&u()}function f(e){if(l.paused||!t)return;let n=e.composedPath()[0];v1(t,n)||A1(o.value,{select:!0})}i.addEventListener(`focusin`,s),i.addEventListener(`focusout`,c),i!==r&&r.addEventListener(`focusin`,f);let p=new MutationObserver(d);t&&p.observe(t,{childList:!0,subtree:!0}),e(()=>{i.removeEventListener(`focusin`,s),i.removeEventListener(`focusout`,c),i!==r&&r.removeEventListener(`focusin`,f),p.disconnect()})});function d(e,t){let n=new CustomEvent(p1,h1),i=e=>r(`mountAutoFocus`,e);e.addEventListener(p1,i),e.dispatchEvent(n),e.removeEventListener(p1,i),n.defaultPrevented||(y1(x1(e),{select:!0}),yf()===t&&A1(e))}or(async e=>{let t=a.value,i=!1;if(e(()=>{i=!0}),await Bn(),!t||i)return;n.present!==!1&&s.add(l);let o=yf();!t.contains(o)&&n.present!==!1&&d(t,o),e(()=>{let e=new CustomEvent(m1,h1),n=e=>{r(`unmountAutoFocus`,e)};t.addEventListener(m1,n),c.focusLeftAtUnmount=_1(t),t.dispatchEvent(e),t.setAttribute(`data-focus-scope-unmounting`,``),setTimeout(()=>{!e.defaultPrevented&&!_1(t)&&A1(o??document.body,{select:!0}),t.removeEventListener(m1,n),s.remove(l),t.removeAttribute(`data-focus-scope-unmounting`),c.focusLeftAtUnmount=void 0},0)})}),I(()=>n.present,async(e,t)=>{if(!Df)return;if(e===!1&&t===!0){s.remove(l);return}if(e!==!0||t!==!1)return;s.add(l),await Bn();let n=a.value;if(!n)return;let r=yf();n.contains(r)||d(n,r)});function f(e){if(!n.loop&&!n.trapped||l.paused)return;let t=e.key===`Tab`&&!e.altKey&&!e.ctrlKey&&!e.metaKey,r=yf();if(t&&r){let t=e.currentTarget,i=x1(t),[a,o]=b1(t,i);a&&o?D1(E1(e.shiftKey?[...i].reverse():i,r),t)||(e.preventDefault(),n.loop&&A1(e.shiftKey?o:a,{select:!0})):r===t&&e.preventDefault()}}return(t,n)=>(H(),W(P($),{ref_key:`currentRef`,ref:i,tabindex:`-1`,"as-child":e.asChild,as:e.as,onKeydown:f},{default:F(()=>[B(t.$slots,`default`)]),_:3},8,[`as-child`,`as`]))}}),W1=L({__name:`Teleport`,props:{to:{type:null,required:!1},disabled:{type:Boolean,required:!1},defer:{type:Boolean,required:!1},forceMount:{type:Boolean,required:!1}},setup(e){let t=e,n=ip({}),r=X(()=>t.to??n.teleportTo?.value??`body`),i=Kf();return t_(`portal`,t,t),(t,n)=>P(i)||e.forceMount?(H(),W(Cr,{key:0,to:r.value,disabled:e.disabled,defer:e.defer},[B(t.$slots,`default`)],8,[`to`,`disabled`,`defer`])):J(`v-if`,!0)}}),G1=`data-reka-collection-item`,K1=`[${G1}]`,q1=`data-disabled`;function J1(e){return e.getAttribute(q1)!==``}function Y1(e){for(let t=0;t<e.length;t++){let n=e[t];if(n.nodeType===1&&(n.hasAttribute(`data-reka-collection-item`)||n.querySelector(K1)))return!0}return!1}function X1(e){for(let t=0;t<e.length;t++)if(e[t].nodeType===1)return!0;return!1}var Z1,Q1=!1;function $1(e){let t=typeof MutationObserver>`u`?void 0:MutationObserver;if(t!==Z1&&(Z1=t,Q1=!1,t))try{let n=e.ownerDocument,r=n.createElement(`div`),i=new t(()=>{});i.observe(r,{childList:!0}),r.appendChild(n.createElement(`div`));let a=i.takeRecords();i.disconnect(),Q1=a.length===1&&a[0].addedNodes.length===1}catch{Q1=!1}return Q1?t:void 0}function e0(e,t){let n=null,r=[],i=null,a=!1,o=null,s,c=null;function l(){n=null,i=null,r=[]}function u(){if(l(),c){try{o.disconnect()}catch{}c=null}}function d(e){for(let t=0;t<e.length;t++){let n=e[t];if(n.type===`attributes`){if(n.attributeName===q1){i=null;continue}}else if(!Y1(n.addedNodes)&&!X1(n.removedNodes))continue;l();return}}function f(t){let o=tn(e.value),s=t.querySelectorAll(K1),c=[];for(let e=0;e<s.length;e++)o.has(s[e])&&c.push(s[e]);if(a=c.length===o.size,a)r=c;else{let e=new Set(c);r=[];for(let t of o.keys())e.has(t)||r.push(t);for(let e=0;e<c.length;e++)r.push(c[e])}n=r.map(e=>Kt(o.get(e))),i=null}function p(){let e=[];for(let t=0;t<r.length;t++)J1(r[t])&&e.push(n[t]);return e}function m(r=!1){let m=t.value;if(!m)return c&&u(),[];let h=e.value.size,g=$1(m);if(!g){c&&u(),f(m);let e=r?n:p();return l(),e}if(c!==m||s!==g)u(),s!==g&&(o=new g(d),s=g),o.observe(m,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[G1,q1]}),c=m;else{let e=o.takeRecords();e.length&&d(e)}return n&&n.length===h||f(m),r?n.slice():a?(i??=p()).slice():p()}return{getItems:m,invalidate:l,reset:u}}function t0(){let e=N(new Map),t=N(),n=e0(e,t),r=(n,r=!1)=>{if(!t.value)return;let i=e.value.get(n);return i&&(r||i.ref.dataset.disabled!==``)?i:void 0},i=L({name:`CollectionSlot`,inheritAttrs:!1,setup(e,{slots:r,attrs:i}){let{primitiveElement:a,currentElement:o}=t1();return I(o,()=>{t.value=o.value,n.reset()}),li(()=>{t.value===o.value&&(t.value=void 0,n.reset())}),()=>Z(K_,{ref:a,...i},r)}});function a(t,r){let i;function a(){i&&=(e.value.delete(i),n.invalidate(),void 0)}function o(){let o=t.value??void 0;o!==i&&(a(),o&&(i=nn(o),e.value.set(i,{ref:o,get value(){return r()}}),n.invalidate()))}oi(o),ci(o),li(a)}let o=L({name:`CollectionItem`,inheritAttrs:!1,props:{value:{validator:()=>!0}},setup(t,{slots:r,attrs:i}){let{primitiveElement:a,currentElement:o}=t1();return or(r=>{if(o.value){let i=nn(o.value);e.value.set(i,{ref:o.value,value:t.value}),n.invalidate(),r(()=>{e.value.delete(i),n.invalidate()})}}),()=>Z(K_,{...i,[G1]:``,ref:a},r)}}),s=X(()=>Array.from(e.value.values())),c=X(()=>e.value.size);return{collectionRef:t,itemMap:e,order:n,registerItem:a,api:{getItems:n.getItems,getItem:r,reactiveItems:s,itemMapSize:c,CollectionSlot:i,CollectionItem:o}}}function n0(e){return rr(`${e}CollectionProvider`)??t0()}function r0(e,t=()=>void 0,n={}){n0(n.key??``).registerItem(e,t)}function i0(e={}){let{key:t=``,isProvider:n=!1}=e,r=`${t}CollectionProvider`,i;if(n){i=t0(),nr(r,i);let{order:e}=i;Me(e.reset)}else i=n0(t);let{getItems:a,getItem:o,reactiveItems:s,itemMapSize:c,CollectionSlot:l,CollectionItem:u}=i.api;return{getItems:a,getItem:o,reactiveItems:s,itemMapSize:c,CollectionSlot:l,CollectionItem:u}}var a0=new Set,o0=class{strong=void 0;weak=void 0;current=void 0;currentRef=void 0;activeRef=void 0;pending=void 0;updating=!1;queued=void 0;constructor(e,t){this.multiple=e,arguments.length>1&&this.start(t)}start(e){this.current=e,this.currentRef=sn(e),this.activeRef=sn(this.isActive(e))}init(){let e=this.pending;e&&(this.pending=void 0,e())}isActive(e){return this.multiple?!!e&&e.size>0:e!=null}matches(e,t){return e==null?!1:this.multiple?e.has(t):e===t}cell(e){return typeof e==`object`||typeof e==`function`?this.weak?.get(e):this.strong?.get(e)}get active(){return this.init(),this.activeRef.value}is(e){if(e==null)return!1;this.init();let t=this.cell(e);return t?t.ref.value:this.matches(this.currentRef.value,e)}hold(e){this.init();let t=this.cell(e);if(t){t.holders++;return}let n={ref:sn(this.matches(this.current,e)),holders:1};typeof e==`object`||typeof e==`function`?(this.weak??=new WeakMap).set(e,n):(this.strong??=new Map).set(e,n)}release(e){let t=this.cell(e);!t||--t.holders>0||(typeof e==`object`||typeof e==`function`?this.weak.delete(e):this.strong.delete(e))}flip(e,t){if(e==null)return;let n=this.cell(e);n&&(n.ref.value=t)}update(e){if(this.queued={next:e},!this.updating){this.updating=!0;try{let e;for(;e=this.queued;)this.queued=void 0,this.apply(e.next)}finally{this.updating=!1,this.queued=void 0}}}apply(e){let t=this.current;if(this.current=e,this.multiple){let n=t??a0,r=e??a0;for(let e of n)r.has(e)||this.flip(e,!1);for(let e of r)n.has(e)||this.flip(e,!0)}else t!==e&&(this.flip(t,!1),this.flip(e,this.matches(e,e)));this.currentRef.value=e,this.activeRef.value=this.isActive(e)}};function s0(e){return c0(new o0(!1),e)}function c0(e,t,n){let r=je();return e.pending=()=>{let i=!1,a=()=>I(t,t=>{i?(e.update(t),n?.(e.current)):(i=!0,e.start(t))},{flush:`sync`,immediate:!0});r?r.run(a):a()},e}var l0=class{key=void 0;constructor(e){this.selector=e}read(e){return this.set(e),this.selector.is(e)}set(e){let t=this.key;e!==t&&(e!=null&&this.selector.hold(e),t!=null&&this.selector.release(t),this.key=e)}release(){this.set(void 0)}};function u0(e,t){let n=new l0(e);return je()&&Me(()=>n.release()),()=>n.key==null&&!e.active?!1:n.read(t()??null)}var d0=L({__name:`VisuallyHidden`,props:{feature:{type:String,required:!1,default:`focusable`},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`span`}},setup(e){let t=e;function n(e){let{name:n}=e;return(t.feature===`fully-hidden`||String(e[`aria-hidden`])===`true`)&&typeof n==`string`&&n?n:void 0}return(t,r)=>(H(),W(P($),{as:e.as,"as-child":e.asChild,"aria-label":n(t.$attrs),"aria-hidden":e.feature===`fully-hidden`?`true`:void 0,"data-hidden":e.feature===`fully-hidden`?``:void 0,tabindex:e.feature===`fully-hidden`?`-1`:void 0,style:{position:`absolute`,border:0,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`,wordWrap:`normal`,top:`-1px`,left:`-1px`}},{default:F(()=>[B(t.$slots,`default`)]),_:3},8,[`as`,`as-child`,`aria-label`,`aria-hidden`,`data-hidden`,`tabindex`]))}}),f0=L({inheritAttrs:!1,__name:`VisuallyHiddenInputBubble`,props:{name:{type:String,required:!0},value:{type:null,required:!0},checked:{type:Boolean,required:!1,default:void 0},required:{type:Boolean,required:!1},disabled:{type:Boolean,required:!1},feature:{type:String,required:!1,default:`fully-hidden`}},setup(e){let t=e,{primitiveElement:n,currentElement:r}=t1();return I(X(()=>t.checked??t.value),(e,n)=>{if(!r.value)return;let i=r.value,a=window.HTMLInputElement.prototype,o=t.checked===void 0?`value`:`checked`,s=Object.getOwnPropertyDescriptor(a,o).set;if(s&&e!==n){let t=new Event(`input`,{bubbles:!0}),n=new Event(`change`,{bubbles:!0});s.call(i,e??``),i.dispatchEvent(t),i.dispatchEvent(n)}},{flush:`post`}),(e,r)=>(H(),W(d0,Y({ref_key:`primitiveElement`,ref:n},{...t,...e.$attrs},{as:`input`}),null,16))}}),p0=L({inheritAttrs:!1,__name:`VisuallyHiddenInput`,props:{name:{type:String,required:!0},value:{type:null,required:!0},checked:{type:Boolean,required:!1,default:void 0},required:{type:Boolean,required:!1},disabled:{type:Boolean,required:!1},feature:{type:String,required:!1,default:`fully-hidden`}},setup(e){let t=e,n=X(()=>typeof t.value==`object`&&Array.isArray(t.value)&&t.value.length===0&&t.required),r=X(()=>typeof t.value==`string`||typeof t.value==`number`||typeof t.value==`boolean`||t.value===null||t.value===void 0?[{name:t.name,value:t.value}]:typeof t.value==`object`&&Array.isArray(t.value)?t.value.flatMap((e,n)=>typeof e==`object`&&e?Object.entries(e).map(([e,r])=>({name:`${t.name}[${n}][${e}]`,value:r})):{name:`${t.name}[${n}]`,value:e}):t.value!==null&&typeof t.value==`object`&&!Array.isArray(t.value)?Object.entries(t.value).map(([e,n])=>({name:`${t.name}[${e}]`,value:n})):[]);return(i,a)=>(H(),U(V,null,[J(` We render single input if it's required `),n.value?(H(),W(f0,Y({key:e.name},{...t,...i.$attrs},{name:e.name,value:e.value}),null,16,[`name`,`value`])):(H(!0),U(V,{key:1},z(r.value,e=>(H(),W(f0,Y({key:e.name},{ref_for:!0},{...t,...i.$attrs},{name:e.name,value:e.value}),null,16,[`name`,`value`]))),128))],2112))}}),m0=`rovingFocusGroup.onEntryFocus`,h0={bubbles:!1,cancelable:!0},g0={ArrowLeft:`prev`,ArrowUp:`prev`,ArrowRight:`next`,ArrowDown:`next`,PageUp:`first`,Home:`first`,PageDown:`last`,End:`last`};function _0(e,t){return t===`rtl`?e===`ArrowLeft`?`ArrowRight`:e===`ArrowRight`?`ArrowLeft`:e:e}function v0(e,t,n){let r=_0(e.key,n);if(!(t===`vertical`&&[`ArrowLeft`,`ArrowRight`].includes(r))&&!(t===`horizontal`&&[`ArrowUp`,`ArrowDown`].includes(r)))return g0[r]}function y0(e,t=!1){let n=yf();for(let r of e)if(r===n||(r.focus({preventScroll:t}),yf()!==n))return}function b0(e,t){return e.map((n,r)=>e[(t+r)%e.length])}var x0=mf(`PopperRoot`),S0=new Map;function C0(e){let t=S0.get(e);return t||(t=mf(`PopperRoot (${e})`),S0.set(e,t)),t}function w0(e){return(e?C0(e):x0)[0]()}function T0(e,t){x0[1](e),t&&C0(t)[1](e)}var E0=L({__name:`PopperAnchor`,props:{reference:{type:null,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1},scope:{type:String,required:!1}},setup(e){let t=e,{forwardRef:n,currentElement:r}=Yg(),i=w0(t.scope);return sr(()=>{i.onAnchorChange(t.reference??r.value)}),(t,r)=>(H(),W(P($),{ref:P(n),as:e.as,"as-child":e.asChild},{default:F(()=>[B(t.$slots,`default`)]),_:3},8,[`as`,`as-child`]))}}),D0={key:0,d:`M0 0L6 6L12 0`},O0={key:1,d:`M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0`},k0=L({__name:`Arrow`,props:{width:{type:Number,required:!1,default:10},height:{type:Number,required:!1,default:5},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`svg`}},setup(e){let t=e;return Yg(),(n,r)=>(H(),W(P($),Y(t,{width:e.width,height:e.height,viewBox:e.asChild?void 0:`0 0 12 6`,preserveAspectRatio:e.asChild?void 0:`none`}),{default:F(()=>[B(n.$slots,`default`,{},()=>[e.rounded?(H(),U(`path`,O0)):(H(),U(`path`,D0))])]),_:3},16,[`width`,`height`,`viewBox`,`preserveAspectRatio`]))}}),[A0,j0]=mf(`PopperContent`),M0={top:`bottom`,right:`left`,bottom:`top`,left:`right`},N0=L({inheritAttrs:!1,__name:`PopperArrow`,props:{width:{type:Number,required:!1},height:{type:Number,required:!1},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`svg`}},setup(e){let{forwardRef:t}=Yg(),n=A0(),r=X(()=>M0[n.placedSide.value]);return(i,a)=>(H(),U(`span`,{ref:e=>{P(n).onArrowChange(e??void 0)},style:A({position:`absolute`,left:P(n).arrowX?.value?`${P(n).arrowX?.value}px`:void 0,top:P(n).arrowY?.value?`${P(n).arrowY?.value}px`:void 0,[r.value]:0,transformOrigin:{top:``,right:`0 0`,bottom:`center 0`,left:`100% 0`}[P(n).placedSide.value],transform:{top:`translateY(100%)`,right:`translateY(50%) rotate(90deg) translateX(-50%)`,bottom:`rotate(180deg)`,left:`translateY(50%) rotate(-90deg) translateX(50%)`}[P(n).placedSide.value],visibility:P(n).shouldHideArrow.value?`hidden`:void 0})},[K(k0,Y(i.$attrs,{ref:P(t),style:{display:`block`},as:e.as,"as-child":e.asChild,rounded:e.rounded,width:e.width,height:e.height}),{default:F(()=>[B(i.$slots,`default`)]),_:3},16,[`as`,`as-child`,`rounded`,`width`,`height`])],4))}}),P0=L({inheritAttrs:!1,__name:`PopperRoot`,props:{scope:{type:String,required:!1}},setup(e){let t=e,n=N();return T0({anchor:n,onAnchorChange:e=>n.value=e},t.scope),(e,t)=>B(e.$slots,`default`)}});function F0(e){function t(t){return Array.isArray(e.date.value)?e.date.value.some(e=>Cp(e,t)):e.date.value?Cp(e.date.value,t):!1}return{isDateSelected:t,isInvalid:X(()=>{if(Array.isArray(e.date.value)){if(!e.date.value.length)return!1;for(let t of e.date.value)if(e.isDateDisabled?.(t)||e.isDateUnavailable?.(t))return!0}else{if(!e.date.value)return!1;if(e.isDateDisabled?.(e.date.value)||e.isDateUnavailable?.(e.date.value))return!0}return!1}),hasSelectedDate:X(()=>Array.isArray(e.date.value)?e.date.value.length>0:!!e.date.value),isSelectedDateDisabled:X(()=>Array.isArray(e.date.value)?e.date.value.length?e.date.value.some(t=>e.isDateDisabled?.(t)):!1:e.date.value?!!e.isDateDisabled?.(e.date.value):!1)}}function I0(e,t){let n=t(e),r=n.compare(e),i={};return r>=7&&(i.day=1),r>=dg(e)&&(i.month=1),n.set({...i})}function L0(e,t){let n=t(e),r=e.compare(n),i={};return r>=7&&(i.day=35),r>=dg(e)&&(i.month=13),n.set({...i})}function R0(e,t){return t(e)}function z0(e,t){return t(e)}function B0(e){let t=k_(),n=Wg(e.locale.value),r=X(()=>{let t={calendar:e.placeholder.value.calendar.identifier};return e.placeholder.value.calendar.identifier===`gregory`&&e.placeholder.value.era===`BC`&&(t.era=`short`),t}),i=N(Mg({dateObj:e.placeholder.value,weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value})),a=X(()=>i.value.map(e=>e.value));function o(e){return!a.value.some(t=>Ep(e,t))}let s=t=>{if(!e.maxValue.value||!i.value.length)return!1;if(e.disabled.value)return!0;let n=i.value.at(-1).value;return!t&&!e.nextPage.value?pg(n.add({months:1}).set({day:1}),e.maxValue.value):pg(I0(n,t||e.nextPage.value),e.maxValue.value)},c=t=>{if(!e.minValue.value||!i.value.length)return!1;if(e.disabled.value)return!0;let n=i.value[0].value;return!t&&!e.prevPage.value?fg(n.subtract({months:1}).set({day:35}),e.minValue.value):fg(L0(n,t||e.prevPage.value),e.minValue.value)};function l(t){return!!(e.isDateDisabled?.(t)||e.disabled.value||e.maxValue.value&&pg(t,e.maxValue.value)||e.minValue.value&&fg(t,e.minValue.value))}let u=t=>!!e.isDateUnavailable?.(t),d=X(()=>i.value.length?i.value[0].rows[0].map(t=>n.dayOfWeek(sg(t),e.weekdayFormat.value)):[]),f=t=>{let n=i.value[0].value;if(!t&&!e.nextPage.value){let t=Mg({dateObj:n.add({months:e.pagedNavigation.value?e.numberOfMonths.value:1}),weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value});i.value=t,e.placeholder.value=t[0].value.set({day:1});return}let r=Mg({dateObj:R0(n,t||e.nextPage.value),weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value});i.value=r;let a={};if(!t){let e=r[0].value.compare(n);e>=dg(n)&&(a.day=1),e>=365&&(a.month=1)}e.placeholder.value=r[0].value.set({...a})},p=t=>{let n=i.value[0].value;if(!t&&!e.prevPage.value){let t=Mg({dateObj:n.subtract({months:e.pagedNavigation.value?e.numberOfMonths.value:1}),weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value});i.value=t,e.placeholder.value=t[0].value.set({day:1});return}let r=Mg({dateObj:z0(n,t||e.prevPage.value),weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value});i.value=r;let a={};if(!t){let e=n.compare(r[0].value);e>=dg(n)&&(a.day=1),e>=365&&(a.month=1)}e.placeholder.value=r[0].value.set({...a})};I(e.placeholder,t=>{a.value.some(e=>Ep(e,t))||(i.value=Mg({dateObj:t,weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value}))}),I([e.locale,e.weekStartsOn,e.fixedWeeks,e.numberOfMonths],()=>{i.value=Mg({dateObj:e.placeholder.value,weekStartsOn:e.weekStartsOn.value,locale:e.locale.value,fixedWeeks:e.fixedWeeks.value,numberOfMonths:e.numberOfMonths.value})});let m=X(()=>{if(!i.value.length)return``;if(e.locale.value!==n.getLocale()&&n.setLocale(e.locale.value),i.value.length===1){let e=i.value[0].value;return`${n.fullMonthAndYear(sg(e),r.value)}`}let t=sg(i.value[0].value),a=sg(i.value.at(-1).value),o=n.fullMonth(t,r.value),s=n.fullMonth(a,r.value),c=n.fullYear(t,r.value),l=n.fullYear(a,r.value);return c===l?`${o} - ${s} ${l}`:`${o} ${c} - ${s} ${l}`});return{isDateDisabled:l,isDateUnavailable:u,isNextButtonDisabled:s,isPrevButtonDisabled:c,grid:i,weekdays:d,visibleView:a,isOutsideVisibleView:o,formatter:n,nextPage:f,prevPage:p,headingValue:m,fullCalendarLabel:X(()=>`${e.calendarLabel.value??t(`calendarLabel`)}, ${m.value}`),isPlaceholderFocusable:X(()=>!(l(e.placeholder.value)||u(e.placeholder.value)||o(e.placeholder.value))),firstFocusableDate:X(()=>{for(let t of i.value){if(e.minValue.value&&fg(t.value,e.minValue.value))continue;let n=dg(t.value),r=e.minValue.value&&wp(e.minValue.value,t.value)?e.minValue.value.day:1;for(let e=r;e<=n;e++){let n=t.value.set({day:e});if(!(l(n)||u(n)))return n}}})}}var V0={style:{border:`0px`,clip:`rect(0px, 0px, 0px, 0px)`,"clip-path":`inset(50%)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:`0px`,position:`absolute`,"white-space":`nowrap`,width:`1px`}},H0={role:`heading`,"aria-level":`2`},[U0,W0]=mf(`CalendarRoot`),G0=L({__name:`CalendarRoot`,props:{defaultValue:{type:null,required:!1,default:void 0},defaultPlaceholder:{type:null,required:!1},placeholder:{type:null,required:!1,default:void 0},pagedNavigation:{type:Boolean,required:!1,default:!1},preventDeselect:{type:Boolean,required:!1,default:!1},weekStartsOn:{type:Number,required:!1},weekdayFormat:{type:String,required:!1,default:`narrow`},calendarLabel:{type:String,required:!1},fixedWeeks:{type:Boolean,required:!1,default:!1},maxValue:{type:null,required:!1},minValue:{type:null,required:!1},locale:{type:String,required:!1},numberOfMonths:{type:Number,required:!1,default:1},disabled:{type:Boolean,required:!1,default:!1},readonly:{type:Boolean,required:!1,default:!1},initialFocus:{type:Boolean,required:!1,default:!1},isDateDisabled:{type:Function,required:!1,default:void 0},isDateUnavailable:{type:Function,required:!1,default:void 0},dir:{type:String,required:!1},nextPage:{type:Function,required:!1},prevPage:{type:Function,required:!1},modelValue:{type:null,required:!1},multiple:{type:Boolean,required:!1,default:!1},disableDaysOutsideCurrentView:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`div`}},emits:[`update:modelValue`,`update:placeholder`],setup(e,{emit:t}){let n=e,r=t,{disabled:i,readonly:a,initialFocus:o,pagedNavigation:s,weekdayFormat:c,fixedWeeks:l,multiple:u,minValue:d,maxValue:f,numberOfMonths:p,preventDeselect:m,isDateDisabled:h,isDateUnavailable:g,calendarLabel:_,defaultValue:v,nextPage:y,prevPage:b,dir:x,locale:S,disableDaysOutsideCurrentView:C}=gn(n),{primitiveElement:w,currentElement:T}=t1(),ee=h_(S),te=Gg(x),E=X(()=>n.weekStartsOn??Ng(ee.value)),D=Qf(n,`modelValue`,r,{defaultValue:v.value,passive:n.modelValue===void 0}),ne=Cg({defaultPlaceholder:n.placeholder,defaultValue:D.value,locale:n.locale}),O=Qf(n,`placeholder`,r,{defaultValue:n.defaultPlaceholder??ne.copy(),passive:n.placeholder===void 0});function re(e){O.value=e.copy()}let{fullCalendarLabel:ie,headingValue:k,isDateDisabled:ae,isDateUnavailable:oe,isNextButtonDisabled:se,isPrevButtonDisabled:ce,weekdays:le,isOutsideVisibleView:ue,nextPage:A,prevPage:de,formatter:fe,grid:pe,isPlaceholderFocusable:me,firstFocusableDate:j}=B0({locale:ee,placeholder:O,weekStartsOn:E,fixedWeeks:l,numberOfMonths:p,minValue:d,maxValue:f,disabled:i,weekdayFormat:c,pagedNavigation:s,isDateDisabled:h.value,isDateUnavailable:g.value,calendarLabel:_,nextPage:y,prevPage:b}),{isInvalid:he,isDateSelected:ge,hasSelectedDate:_e,isSelectedDateDisabled:ve}=F0({date:D,isDateDisabled:ae,isDateUnavailable:oe});I(D,(e,t)=>{if(bg(t,e,Tp))return;let n=xg(e);n&&!Tp(O.value,n)&&re(n)});function ye(e){if(!u.value){if(!D.value){D.value=e.copy();return}!m.value&&Tp(D.value,e)?(O.value=e.copy(),D.value=void 0):D.value=e.copy()}else if(!D.value)D.value=[e.copy()];else if(Array.isArray(D.value)){if(D.value.findIndex(t=>Cp(t,e))===-1)D.value=[...D.value,e];else if(!m.value){let t=D.value.filter(t=>!Cp(t,e));if(!t.length){O.value=e.copy(),D.value=void 0;return}D.value=t.map(e=>e.copy())}}}return oi(()=>{o.value&&kg(T.value)}),W0({isDateUnavailable:oe,dir:te,isDateDisabled:ae,locale:ee,formatter:fe,modelValue:D,placeholder:O,disabled:i,initialFocus:o,pagedNavigation:s,grid:pe,weekDays:le,weekStartsOn:E,weekdayFormat:c,fixedWeeks:l,multiple:u,numberOfMonths:p,readonly:a,preventDeselect:m,fullCalendarLabel:ie,headingValue:k,isInvalid:he,isDateSelected:ge,isNextButtonDisabled:se,isPrevButtonDisabled:ce,isOutsideVisibleView:ue,nextPage:A,prevPage:de,parentElement:T,onPlaceholderChange:re,onDateChange:ye,disableDaysOutsideCurrentView:C,minValue:d,maxValue:f,isPlaceholderFocusable:me,firstFocusableDate:j,hasSelectedDate:_e,isSelectedDateDisabled:ve}),(t,n)=>(H(),W(P($),{ref_key:`primitiveElement`,ref:w,as:e.as,"as-child":e.asChild,"aria-label":P(ie),"data-readonly":P(a)?``:void 0,"data-disabled":P(i)?``:void 0,"data-invalid":P(he)?``:void 0,dir:P(te)},{default:F(()=>[B(t.$slots,`default`,{date:P(O),grid:P(pe),weekDays:P(le),weekStartsOn:E.value,locale:P(ee),fixedWeeks:P(l),modelValue:P(D)}),G(`div`,V0,[G(`div`,H0,M(P(ie)),1)])]),_:3},8,[`as`,`as-child`,`aria-label`,`data-readonly`,`data-disabled`,`data-invalid`,`dir`]))}}),K0=L({__name:`CalendarCell`,props:{date:{type:null,required:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`td`}},setup(e){let t=U0();return(n,r)=>(H(),W(P($),{as:e.as,"as-child":e.asChild,role:`gridcell`,"aria-selected":P(t).isDateSelected(e.date)?!0:void 0,"aria-disabled":P(t).isDateDisabled(e.date)||P(t).isDateUnavailable?.(e.date)||P(t).disableDaysOutsideCurrentView.value,"data-disabled":P(t).isDateDisabled(e.date)||P(t).disableDaysOutsideCurrentView.value?``:void 0},{default:F(()=>[B(n.$slots,`default`)]),_:3},8,[`as`,`as-child`,`aria-selected`,`aria-disabled`,`data-disabled`]))}}),q0=L({__name:`CalendarCellTrigger`,props:{day:{type:null,required:!0},month:{type:null,required:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`div`}},setup(e){let t=e,n=m_(),r=U0(),{primitiveElement:i,currentElement:a}=t1(),o=X(()=>t.day.day.toLocaleString(r.locale.value)),s=X(()=>r.formatter.custom(sg(t.day),{weekday:`long`,month:`long`,day:`numeric`,year:`numeric`})),c=X(()=>r.isDateUnavailable?.(t.day)??!1),l=X(()=>Op(t.day,Rp())),u=X(()=>!wp(t.day,t.month)),d=X(()=>r.isOutsideVisibleView(t.day)),f=X(()=>r.isDateDisabled(t.day)||r.disableDaysOutsideCurrentView.value&&u.value),p=X(()=>u.value||f.value?!1:!r.disabled.value&&r.isPlaceholderFocusable.value&&Cp(t.day,r.placeholder.value)?!0:(!r.hasSelectedDate.value||r.isSelectedDateDisabled.value)&&!r.isPlaceholderFocusable.value?r.firstFocusableDate.value&&Cp(t.day,r.firstFocusableDate.value):!1),m=X(()=>r.isDateSelected(t.day));function h(e){r.readonly.value||r.isDateDisabled(e)||r.isDateUnavailable?.(e)||r.onDateChange(e)}function g(){f.value||h(t.day)}function _(e){if(f.value)return;let i=Ug(e);if((i===n.ENTER||i===n.SPACE_CODE)&&(e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault(),e.stopPropagation();let a=r.parentElement.value,o=r.dir.value===`rtl`?-1:1;switch(i){case n.ARROW_RIGHT:s(t.day,o);break;case n.ARROW_LEFT:s(t.day,-o);break;case n.ARROW_UP:s(t.day,-7);break;case n.ARROW_DOWN:s(t.day,7);break;case n.HOME:Fg({parentElement:a,baseDate:t.day,boundary:`start`,locale:r.locale.value,weekStartsOn:r.weekStartsOn.value,minValue:r.minValue.value,maxValue:r.maxValue.value,onPlaceholderChange:r.onPlaceholderChange});break;case n.END:Fg({parentElement:a,baseDate:t.day,boundary:`end`,locale:r.locale.value,weekStartsOn:r.weekStartsOn.value,minValue:r.minValue.value,maxValue:r.maxValue.value,onPlaceholderChange:r.onPlaceholderChange});break;case n.PAGE_UP:Ig({parentElement:a,baseDate:t.day,isNext:!1,isYear:e.shiftKey,minValue:r.minValue.value,maxValue:r.maxValue.value,isOutsideVisibleView:r.isOutsideVisibleView,isNextButtonDisabled:r.isNextButtonDisabled,isPrevButtonDisabled:r.isPrevButtonDisabled,nextPage:r.nextPage,prevPage:r.prevPage,onPlaceholderChange:r.onPlaceholderChange});break;case n.PAGE_DOWN:Ig({parentElement:a,baseDate:t.day,isNext:!0,isYear:e.shiftKey,minValue:r.minValue.value,maxValue:r.maxValue.value,isOutsideVisibleView:r.isOutsideVisibleView,isNextButtonDisabled:r.isNextButtonDisabled,isPrevButtonDisabled:r.isPrevButtonDisabled,nextPage:r.nextPage,prevPage:r.prevPage,onPlaceholderChange:r.onPlaceholderChange});break;case n.ENTER:case n.SPACE_CODE:h(t.day)}function s(e,t){let n=e.add({days:t});if(r.minValue.value&&n.compare(r.minValue.value)<0||r.maxValue.value&&n.compare(r.maxValue.value)>0)return;let i=a.querySelector(`[data-value='${n.toString()}']:not([data-outside-view])`);if(i){if(i&&i.hasAttribute(`data-disabled`))return s(n,t);r.onPlaceholderChange(n),i?.focus()}else{if(t>0){if(r.isNextButtonDisabled())return;r.nextPage()}else{if(r.isPrevButtonDisabled())return;r.prevPage()}Bn(()=>{s(e,t)})}}}return(n,r)=>(H(),W(P($),{ref_key:`primitiveElement`,ref:i,as:t.as,"as-child":t.asChild,role:`button`,"aria-label":s.value,"data-reka-calendar-cell-trigger":``,"aria-disabled":f.value||c.value?!0:void 0,"data-selected":m.value?!0:void 0,"data-value":e.day.toString(),"data-disabled":f.value?``:void 0,"data-unavailable":c.value?``:void 0,"data-today":l.value?``:void 0,"data-outside-view":u.value?``:void 0,"data-outside-visible-view":d.value?``:void 0,"data-focused":p.value?``:void 0,tabindex:P(Pg)(p.value,u.value||f.value,t),onClick:g,onKeydown:[$s(_,[`up`,`down`,`left`,`right`,`space`,`enter`,`home`,`end`,`page-up`,`page-down`]),r[0]||=$s(Zs(()=>{},[`prevent`]),[`enter`])]},{default:F(()=>[B(n.$slots,`default`,{dayValue:o.value,disabled:f.value,today:l.value,selected:m.value,outsideView:u.value,outsideVisibleView:d.value,unavailable:c.value},()=>[q(M(o.value),1)])]),_:3},8,[`as`,`as-child`,`aria-label`,`aria-disabled`,`data-selected`,`data-value`,`data-disabled`,`data-unavailable`,`data-today`,`data-outside-view`,`data-outside-visible-view`,`data-focused`,`tabindex`]))}}),J0=L({__name:`CalendarGrid`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`table`}},setup(e){let t=e,n=U0(),r=X(()=>n.disabled.value?!0:void 0),i=X(()=>n.readonly.value?!0:void 0);return(e,n)=>(H(),W(P($),Y(t,{tabindex:`-1`,role:`application`,"aria-readonly":i.value,"aria-disabled":r.value,"data-readonly":i.value&&``,"data-disabled":r.value&&``}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`aria-readonly`,`aria-disabled`,`data-readonly`,`data-disabled`]))}}),Y0=L({__name:`CalendarGridBody`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`tbody`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),X0=L({__name:`CalendarGridHead`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`thead`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),Y(t,{"aria-hidden":`true`}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Z0=L({__name:`CalendarGridRow`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`tr`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Q0=L({__name:`CalendarHeadCell`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`th`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),[$0,ev]=mf(`RovingFocusGroup`),tv=Symbol(`RovingFocusGroupNoActiveItem`);function nv(e){nr(tv,e)}var rv=L({__name:`RovingFocusGroup`,props:{orientation:{type:String,required:!1,default:void 0},dir:{type:String,required:!1},loop:{type:Boolean,required:!1,default:!1},currentTabStopId:{type:[String,null],required:!1},defaultCurrentTabStopId:{type:String,required:!1},preventScrollOnEntryFocus:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`entryFocus`,`update:currentTabStopId`],setup(e,{expose:t,emit:n}){let r=e,i=n,{loop:a,orientation:o,dir:s}=gn(r),c=Gg(s),l=Qf(r,`currentTabStopId`,i,{defaultValue:r.defaultCurrentTabStopId,passive:r.currentTabStopId===void 0}),u=N(!1),d=N(!1),f=N(0),{getItems:p,CollectionSlot:m}=i0({isProvider:!0});function h(e){let t=!d.value;if(e.currentTarget&&e.target===e.currentTarget&&t&&!u.value){let t=new CustomEvent(m0,h0);if(e.currentTarget.dispatchEvent(t),i(`entryFocus`,t),!t.defaultPrevented){let e=p().map(e=>e.ref).filter(e=>e.dataset.disabled!==``);y0([e.find(e=>e.getAttribute(`data-active`)===``),e.find(e=>e.getAttribute(`data-highlighted`)===``),e.find(e=>e.id===l.value),...e].filter(Boolean),r.preventScrollOnEntryFocus)}}d.value=!1}function g(){setTimeout(()=>{d.value=!1},1)}t({getItems:p});let _=rr(tv,void 0);nr(tv,void 0);let v;return ev({loop:a,dir:c,orientation:o,currentTabStopId:l,tabStop:s0(()=>l.value),getItems:p,onItemFocus:e=>{l.value=e},onItemShiftTab:()=>{u.value=!0},onFocusableItemAdd:()=>{f.value++},onFocusableItemRemove:()=>{f.value--},claimPreMountTabStop:(e,t)=>!t&&!_?.()?!1:(v??=e,v===e)}),(t,n)=>(H(),W(P(m),null,{default:F(()=>[K(P($),{tabindex:u.value||f.value===0?-1:0,"data-orientation":P(o),as:e.as,"as-child":e.asChild,dir:P(c),style:{outline:`none`},onMousedown:n[0]||=e=>d.value=!0,onMouseup:g,onFocus:h,onBlur:n[1]||=e=>u.value=!1},{default:F(()=>[B(t.$slots,`default`)]),_:3},8,[`tabindex`,`data-orientation`,`as`,`as-child`,`dir`])]),_:3}))}});function iv(e){let t=$0(),n=p_(),r=()=>e.tabStopId?.()||n,i=()=>e.focusable?.()??!0,a=sn(!1),o=i()&&t.claimPreMountTabStop(r(),!!e.active?.()),s=new l0(t.tabStop);Me(()=>s.release());let c=()=>s.read(r())||o&&!t.tabStop.active&&!a.value,l=!1,u=e=>{e!==l&&(l=e,e?t.onFocusableItemAdd():t.onFocusableItemRemove())};oi(()=>{a.value=!0,u(i())}),I(i,e=>{a.value&&u(e)}),ui(()=>u(!1));function d(n){if(n.defaultPrevented)return;if(n.key===`Tab`&&n.shiftKey){t.onItemShiftTab();return}if(n.target!==n.currentTarget)return;let r=v0(n,t.orientation.value,t.dir.value);if(r!==void 0){if(n.metaKey||n.ctrlKey||n.altKey||!e.allowShiftKey?.()&&n.shiftKey)return;n.preventDefault();let i=t.getItems().map(e=>e.ref);if(r===`last`)i.reverse();else if(r===`prev`||r===`next`){r===`prev`&&i.reverse();let e=i.indexOf(n.currentTarget);i=t.loop.value?b0(i,e+1):i.slice(e+1)}Bn(()=>y0(i))}}let f,p=e=>{e!==f&&(f?.removeEventListener(`keydown`,d),f=e,e?.addEventListener(`keydown`,d))};li(()=>p(void 0));let m=()=>p(e.element.value??void 0);oi(m),ci(m),r0(e.element,()=>e.value?.());function h(e){i()?t.onItemFocus(r()):e.preventDefault()}function g(){t.onItemFocus(r())}function _(e){p(e.currentTarget)}return{attrs:()=>({[G1]:``,tabindex:c()?0:-1,"data-orientation":t.orientation.value,"data-active":e.active?.()?``:void 0,"data-disabled":i()?void 0:``,onMousedown:h,onFocus:g,onFocusin:_})}}var av=L({inheritAttrs:!1,__name:`RovingFocusItem`,props:{tabStopId:{type:String,required:!1},focusable:{type:Boolean,required:!1,default:!0},active:{type:Boolean,required:!1},allowShiftKey:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`span`}},setup(e){let t=e,n=Di(),{forwardRef:r,currentElement:i}=Yg(),a=iv({element:i,tabStopId:()=>t.tabStopId,focusable:()=>t.focusable,active:()=>t.active,allowShiftKey:()=>t.allowShiftKey,value:()=>n.value});function o(){let e=n;if(`value`in e){let{value:t,...n}=e;e=n}return Y(e,a.attrs())}return(t,n)=>(H(),W(P($),Y(o(),{ref:P(r),as:e.as,"as-child":e.asChild}),{default:F(()=>[B(t.$slots,`default`)]),_:3},16,[`as`,`as-child`]))}}),[ov,sv]=mf(`CheckboxGroupRoot`),[cv,lv]=mf(`FieldRoot`);function uv(e){return e===`indeterminate`}function dv(e){return uv(e)?`indeterminate`:e?`checked`:`unchecked`}function fv(e,t){let n=0;for(let r of e)Cf(t,r)&&n++;return n===0?!1:n===e.length||`indeterminate`}function pv(e,t,n,r){let i=e.filter(e=>!n(e)),a=t.filter(e=>!Cf(i,e));if(fv(e,t)!==!0){let e=[...t];for(let t of i){if(!Sf(r)&&e.length>=r)break;Cf(e,t)||e.push(t)}if(e.length!==t.length)return e}return a}var[mv,hv]=mf(`CheckboxRoot`),gv=0,_v=L({inheritAttrs:!1,__name:`CheckboxRoot`,props:{defaultValue:{type:null,required:!1},modelValue:{type:null,required:!1,default:void 0},disabled:{type:Boolean,required:!1},parent:{type:Boolean,required:!1},value:{type:null,required:!1,default:`on`},id:{type:String,required:!1},trueValue:{type:null,required:!1,default:()=>!0},falseValue:{type:null,required:!1,default:()=>!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`},name:{type:String,required:!1},required:{type:Boolean,required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{forwardRef:i,currentElement:a}=Yg(),o=ov(null),s=X(()=>!!(o&&n.parent)),c=()=>!(!o?.allValues.value||n.parent),l=sn(c()?p_(void 0,`reka-checkbox`):void 0),u=cv(null),d=Qf(n,`modelValue`,r,{defaultValue:n.defaultValue??n.falseValue,passive:n.modelValue===void 0}),f=X(()=>{let e=o?.max.value;if(Sf(e)||s.value)return!1;let t=o.modelValue.value??[];return!Cf(t,n.value)&&t.length>=e}),p=X(()=>!!(o?.disabled.value||n.disabled||u?.disabled.value)),m=X(()=>p.value||f.value),h={value:!!u&&!o},g=X(()=>n.id??(h.value?u?.fieldId.value:l.value)),_=X(()=>n.name??u?.name.value),v=X(()=>u?n.required||u.required.value:n.required),y=X(()=>cf(d.value,n.trueValue)),b=X(()=>Sf(o?.modelValue.value)?d.value===`indeterminate`?`indeterminate`:y.value:s.value?fv(o.allValues.value??[],o.modelValue.value):Cf(o.modelValue.value,n.value));function x(e){if(m.value)return;let t=typeof e==`boolean`?e:void 0;if(t!==void 0&&b.value===t)return;let r=t??b.value!==!0;if(Sf(o?.modelValue.value))d.value===`indeterminate`?d.value=t===!1?n.falseValue:n.trueValue:d.value=y.value?n.falseValue:n.trueValue;else{let e=[...o.modelValue.value||[]];if(s.value){let n=ne().filter(e=>e.disabled()),r=e=>n.some(t=>cf(t.value(),e)),i=o.allValues.value??[],a=pv(i,e,r,o.max.value);if(t===!0&&a.length<=e.length)return;e=t===!1&&b.value!==!0?e.filter(e=>r(e)||!Cf(i,e)):a}else if(Cf(e,n.value)){let t=e.findIndex(e=>cf(e,n.value));e.splice(t,1)}else e.push(n.value);o.modelValue.value=e}h.value&&u?.handleControlInput({value:r})}h.value&&I(b,e=>{u?.reportControlState({filled:e===!0})});let S=qg(a),C=Qg(),w=Di(),T=X(()=>{if(!w[`aria-label`])return g.value&&a.value?document.querySelector(`[for="${g.value}"]`)?.innerText:void 0});function ee(){let e=(e,t)=>[e,t].filter(Boolean).join(` `)||void 0;return{"aria-labelledby":e(w[`aria-labelledby`],h.value?u?.labelId.value:void 0),"aria-describedby":e(w[`aria-describedby`],u?.describedBy.value),"aria-invalid":w[`aria-invalid`]??(u?.invalid.value||void 0)}}function te(){u?.handleControlFocus()}function E(){h.value?u?.handleControlBlur():u?.reportControlState({focused:!1,touched:!0})}let D;oi(()=>{h.value&&(D=u?.registerControl({id:()=>g.value,element:()=>a.value,getValue:()=>b.value,required:()=>n.required,isFilled:e=>e===!0}))}),li(()=>D?.());function ne(){let e=o.allValues.value??[];return[...o.items].filter(t=>Cf(e,t.value()))}let O=X(()=>s.value&&ne().map(e=>e.id()).filter(Boolean).join(` `)||void 0);if(o){let e=o.items,t={value:()=>n.value,disabled:()=>p.value,id:()=>g.value},r=l.value;oi(()=>{c()&&e.add(t)}),I(c,n=>{n?(r??=`reka-checkbox-late-${++gv}`,l.value=r,e.add(t)):(l.value=void 0,e.delete(t))}),li(()=>e.delete(t))}return t_(`checkbox`,hv({disabled:p,state:b}),n,a,x),(t,r)=>(H(),U(V,null,[(H(),W(R(P(o)?.rovingFocus.value?P(o).RovingFocusItem:P($)),Y({...P(u)?.dataAttributes.value,"aria-controls":O.value,...t.$attrs,...P(C),...ee()},{id:g.value,ref:P(i),role:`checkbox`,"as-child":e.asChild,as:e.as,type:e.as===`button`?`button`:void 0,"aria-checked":P(uv)(b.value)?`mixed`:b.value,"aria-required":v.value,"aria-label":t.$attrs[`aria-label`]||T.value,"data-state":P(dv)(b.value),"aria-disabled":m.value?`true`:void 0,"data-disabled":p.value?``:void 0,disabled:P(gf)(p.value,n.as,n.asChild),focusable:P(o)?.rovingFocus.value?!p.value:void 0,onKeydown:$s(Zs(()=>{},[`prevent`]),[`enter`]),onClick:x,onFocus:te,onBlur:E}),{default:F(()=>[B(t.$slots,`default`,{modelValue:P(d),state:b.value})]),_:3},16,[`id`,`as-child`,`as`,`type`,`aria-checked`,`aria-required`,`aria-label`,`data-state`,`aria-disabled`,`data-disabled`,`disabled`,`focusable`,`onKeydown`])),!P(o)&&_.value&&P(S)?(H(),W(P(p0),Y({key:0,type:`checkbox`,checked:!!b.value,name:_.value,value:e.value,disabled:p.value,required:v.value},P(C)),null,16,[`checked`,`name`,`value`,`disabled`,`required`])):J(`v-if`,!0)],64))}}),vv=L({__name:`CheckboxIndicator`,props:{forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`span`}},setup(e){let{forwardRef:t}=Yg(),n=mv();return(r,i)=>(H(),W(P(W_),{present:e.forceMount||P(uv)(P(n).state.value)||P(n).state.value===!0},{default:F(()=>[K(P($),Y({ref:P(t),"data-state":P(dv)(P(n).state.value),"data-disabled":P(n).disabled.value?``:void 0,style:{pointerEvents:`none`},"as-child":e.asChild,as:e.as},r.$attrs),{default:F(()=>[B(r.$slots,`default`)]),_:3},16,[`data-state`,`data-disabled`,`as-child`,`as`])]),_:3},8,[`present`]))}}),[yv,bv]=mf(`PopoverRoot`),xv=L({__name:`PopoverRoot`,props:{defaultOpen:{type:Boolean,required:!1,default:!1},open:{type:Boolean,required:!1,default:void 0},modal:{type:Boolean,required:!1,default:!1},unmountOnHide:{type:Boolean,required:!1,default:!0}},emits:[`update:open`],setup(e,{emit:t}){let n=e,r=t,{modal:i,unmountOnHide:a}=gn(n),o=Qf(n,`open`,r,{defaultValue:n.defaultOpen,passive:n.open===void 0});return t_(`popover`,bv(M_({contentId:``,triggerId:``,modal:i,open:o,unmountOnHide:a,onOpenChange:e=>{o.value=e},onOpenToggle:()=>{o.value=!o.value},triggerElement:N(),hasCustomAnchor:N(!1)},[`triggerId`,`contentId`])),n),(e,t)=>(H(),W(P(P0),{scope:`popover`},{default:F(()=>[B(e.$slots,`default`,{open:P(o),close:()=>o.value=!1})]),_:3}))}}),Sv=L({__name:`PopoverAnchor`,props:{reference:{type:null,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},setup(e){let t=e;Yg();let n=yv();return ai(()=>{n.hasCustomAnchor.value=!0}),ui(()=>{n.hasCustomAnchor.value=!1}),(e,n)=>(H(),W(P(E0),Y(t,{scope:`popover`}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Cv=L({__name:`PopoverArrow`,props:{width:{type:Number,required:!1,default:10},height:{type:Number,required:!1,default:5},rounded:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`svg`}},setup(e){let t=e;return Yg(),(e,n)=>(H(),W(P(N0),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),wv=`modulepreload`,Tv=function(e){return`/waypoint/pr-62/`+e},Ev={},Dv={},Ov=function(e){return e.pathname.endsWith(`.css`)},kv=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Av=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Tv(t,n);let r=s(t),i=Ov(r);return kv(Ev,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Dv[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:wv,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Dv[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Dv[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},jv=Xr({loader:()=>Av(()=>import(`./PopoverContentModal-CFwG_fCE.js`).then(e=>e.default),__vite__mapDeps([0,1,2])),suspensible:!1}),Mv=Xr({loader:()=>Av(()=>import(`./PopoverContentNonModal-CgLp1qgr.js`).then(e=>e.default),__vite__mapDeps([3,1,2])),suspensible:!1}),Nv=L({__name:`PopoverContent`,props:{forceMount:{type:Boolean,required:!1},memoDependencies:{type:Array,required:!1},side:{type:null,required:!1},sideOffset:{type:Number,required:!1},sideFlip:{type:Boolean,required:!1},fallbackAxisSideDirection:{type:String,required:!1},align:{type:null,required:!1},alignOffset:{type:Number,required:!1},alignFlip:{type:Boolean,required:!1},avoidCollisions:{type:Boolean,required:!1},collisionBoundary:{type:null,required:!1},collisionPadding:{type:[Number,Object],required:!1},arrowPadding:{type:Number,required:!1},hideShiftedArrow:{type:Boolean,required:!1},sticky:{type:String,required:!1},hideWhenDetached:{type:Boolean,required:!1},positionStrategy:{type:String,required:!1},updatePositionStrategy:{type:String,required:!1},disableUpdateOnLayoutShift:{type:Boolean,required:!1},prioritizePosition:{type:Boolean,required:!1},reference:{type:null,required:!1},dir:{type:String,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1},disableOutsidePointerEvents:{type:Boolean,required:!1}},emits:[`escapeKeyDown`,`pointerDownOutside`,`focusOutside`,`interactOutside`,`openAutoFocus`,`closeAutoFocus`],setup(e,{emit:t}){let n=e,r=t,i=yv(),a=Zg(n,r),{forwardRef:o}=Yg();i.contentId||=p_(void 0,`reka-popover-content`);let s=X(()=>n.forceMount||!i.unmountOnHide.value),c=X(()=>!n.forceMount&&!i.unmountOnHide.value),l=X(()=>c.value?`kept`:null),u=X(()=>i.modal.value?jv:Mv);return(e,t)=>(H(),W(P(W_),{present:P(i).open.value,"force-mount":s.value},{default:F(({present:t})=>[er((H(),W(R(u.value),Y(P(a),{ref:P(o),present:!s.value||t}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`present`])),[[P(f1),!c.value||t,l.value]])]),_:3},8,[`present`,`force-mount`]))}}),Pv=L({__name:`PopoverPortal`,props:{to:{type:null,required:!1},disabled:{type:Boolean,required:!1},defer:{type:Boolean,required:!1},forceMount:{type:Boolean,required:!1}},setup(e){let t=e;return(e,n)=>(H(),W(P(W1),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Fv=L({__name:`PopoverTrigger`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e,n=yv(),{forwardRef:r,currentElement:i}=Yg();N_(n,i,()=>p_(void 0,`reka-popover-trigger`)),n.contentId||=p_(void 0,`reka-popover-content`);let a=L_(n);return oi(()=>{n.triggerElement.value=i.value}),(i,o)=>(H(),W(R(P(n).hasCustomAnchor.value?P($):P(E0)),{scope:P(n).hasCustomAnchor.value?void 0:`popover`,"as-child":``},{default:F(()=>[K(P($),{id:P(n).triggerId,ref:P(r),type:e.as===`button`?`button`:void 0,"aria-haspopup":`dialog`,"aria-expanded":P(n).open.value,"aria-controls":P(n).open.value?P(a):void 0,"data-state":P(n).open.value?`open`:`closed`,as:e.as,"as-child":t.asChild,onClick:P(n).onOpenToggle},{default:F(()=>[B(i.$slots,`default`)]),_:3},8,[`id`,`type`,`aria-expanded`,`aria-controls`,`data-state`,`as`,`as-child`,`onClick`])]),_:3},8,[`scope`]))}});function Iv(e){let t=X(()=>e.start.value?!!e.isDateDisabled(e.start.value):!1),n=X(()=>e.end.value?!!e.isDateDisabled(e.end.value):!1),r=X(()=>!!(t.value||n.value||e.start.value&&e.end.value&&fg(e.end.value,e.start.value))),i=t=>e.start.value?Cp(e.start.value,t):!1,a=t=>e.end.value?Cp(e.end.value,t):!1,o=t=>e.start.value&&Cp(e.start.value,t)||e.end.value&&Cp(e.end.value,t)?!0:e.end.value&&e.start.value?_g(t,e.start.value,e.end.value):!1,s=t=>{if(e.isDateDisabled(t))return!0;if(e.maximumDays?.value){if(e.start.value&&e.end.value){if(e.fixedDate.value){let n=Ag(e.start.value,e.end.value).length;if(n<=e.maximumDays.value){let r=e.maximumDays.value-n-1;return!_g(t,e.start.value.subtract({days:r}),e.end.value.add({days:r}))}}return!1}if(e.start.value){let n=e.start.value.add({days:e.maximumDays.value});return!_g(t,e.start.value.subtract({days:e.maximumDays.value}),n)}}return!1},c=t=>!!e.isDateHighlightable?.(t),l=X(()=>{if(e.start.value&&e.end.value&&!e.fixedDate.value||!e.start.value||!e.focusedValue.value)return null;let t=fg(e.start.value,e.focusedValue.value),n=t?e.start.value:e.focusedValue.value,r=t?e.focusedValue.value:e.start.value;if(Cp(n,r))return{start:n,end:r};if(e.maximumDays?.value&&!e.end.value){let t=e.maximumDays.value,n=e.start.value;return fg(e.focusedValue.value,n)?{start:n.subtract({days:t-1}),end:n}:{start:n,end:n.add({days:t-1})}}return Sg(n,r,e.allowNonContiguousRanges.value?()=>!1:e.isDateUnavailable,s,e.isDateHighlightable)?{start:n,end:r}:null}),u=e=>!l.value||!l.value.start?!1:Cp(l.value.start,e),d=e=>!l.value||!l.value.end?!1:Cp(l.value.end,e),f=X(()=>!!(e.start.value||e.end.value)),p=X(()=>!!(e.start.value&&e.isDateDisabled(e.start.value))),m=X(()=>!!(e.end.value&&e.isDateDisabled(e.end.value)));return{isInvalid:r,isSelected:o,isDateHighlightable:c,highlightedRange:l,isSelectionStart:i,isSelectionEnd:a,isHighlightedStart:u,isHighlightedEnd:d,isDateDisabled:s,hasSelectedDate:f,isSelectedDisabled:X(()=>{let t=!!e.start.value,n=!!e.end.value;return!t&&!n?!1:t&&n?p.value&&m.value:t&&p.value||n&&m.value}),selectedFocusableDate:X(()=>{if(e.start.value&&!p.value)return e.start.value;if(e.end.value&&!m.value)return e.end.value})}}var Lv={style:{border:`0px`,clip:`rect(0px, 0px, 0px, 0px)`,"clip-path":`inset(50%)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:`0px`,position:`absolute`,"white-space":`nowrap`,width:`1px`}},Rv={role:`heading`,"aria-level":`2`},[zv,Bv]=mf(`RangeCalendarRoot`),Vv=L({__name:`RangeCalendarRoot`,props:{defaultPlaceholder:{type:null,required:!1},defaultValue:{type:Object,required:!1,default:()=>({start:void 0,end:void 0})},modelValue:{type:[Object,null],required:!1},placeholder:{type:null,required:!1,default:void 0},allowNonContiguousRanges:{type:Boolean,required:!1,default:!1},pagedNavigation:{type:Boolean,required:!1,default:!1},preventDeselect:{type:Boolean,required:!1,default:!1},maximumDays:{type:Number,required:!1,default:void 0},weekStartsOn:{type:Number,required:!1},weekdayFormat:{type:String,required:!1,default:`narrow`},calendarLabel:{type:String,required:!1},fixedWeeks:{type:Boolean,required:!1,default:!1},maxValue:{type:null,required:!1},minValue:{type:null,required:!1},locale:{type:String,required:!1},numberOfMonths:{type:Number,required:!1,default:1},disabled:{type:Boolean,required:!1,default:!1},readonly:{type:Boolean,required:!1,default:!1},initialFocus:{type:Boolean,required:!1,default:!1},isDateDisabled:{type:Function,required:!1,default:void 0},isDateUnavailable:{type:Function,required:!1,default:void 0},isDateHighlightable:{type:Function,required:!1,default:void 0},dir:{type:String,required:!1},nextPage:{type:Function,required:!1},prevPage:{type:Function,required:!1},disableDaysOutsideCurrentView:{type:Boolean,required:!1,default:!1},fixedDate:{type:String,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`div`}},emits:[`update:modelValue`,`update:validModelValue`,`update:placeholder`,`update:startValue`],setup(e,{emit:t}){let n=e,r=t,{disabled:i,readonly:a,initialFocus:o,pagedNavigation:s,weekdayFormat:c,fixedWeeks:l,numberOfMonths:u,preventDeselect:d,isDateUnavailable:f,isDateHighlightable:p,isDateDisabled:m,calendarLabel:h,maxValue:g,minValue:_,dir:v,locale:y,nextPage:b,prevPage:x,allowNonContiguousRanges:S,disableDaysOutsideCurrentView:C,fixedDate:w,maximumDays:T}=gn(n),{primitiveElement:ee,currentElement:te}=t1(),E=Gg(v),D=h_(y),ne=X(()=>n.weekStartsOn??Ng(D.value)),O=N(),re=N(),ie=N(!1),k=Qf(n,`modelValue`,r,{defaultValue:n.defaultValue??{start:void 0,end:void 0},passive:n.modelValue===void 0}),ae=e=>e??{start:void 0,end:void 0},oe=X(()=>ae(k.value)),se=N(ae(k.value));I(se,e=>{r(`update:validModelValue`,e)});let ce=Cg({defaultPlaceholder:n.placeholder,defaultValue:ae(k.value).start,locale:n.locale}),le=N(ae(k.value).start),ue=N(ae(k.value).end),A=Qf(n,`placeholder`,r,{defaultValue:n.defaultPlaceholder??ce.copy(),passive:n.placeholder===void 0});function de(e){A.value=e.copy()}let{fullCalendarLabel:fe,headingValue:pe,isDateDisabled:me,isDateUnavailable:j,isNextButtonDisabled:he,isPrevButtonDisabled:ge,grid:_e,weekdays:ve,isOutsideVisibleView:ye,nextPage:be,prevPage:xe,formatter:Se,isPlaceholderFocusable:Ce,firstFocusableDate:we}=B0({locale:D,placeholder:A,weekStartsOn:ne,fixedWeeks:l,numberOfMonths:u,minValue:_,maxValue:g,disabled:i,weekdayFormat:c,pagedNavigation:s,isDateDisabled:m.value,isDateUnavailable:f.value,calendarLabel:h,nextPage:b,prevPage:x}),{isInvalid:Te,isSelected:Ee,isDateHighlightable:De,highlightedRange:Oe,isSelectionStart:ke,isSelectionEnd:Ae,isHighlightedStart:je,isHighlightedEnd:Me,isDateDisabled:Ne,hasSelectedDate:Pe,isSelectedDisabled:Fe,selectedFocusableDate:Ie}=Iv({start:le,end:ue,isDateDisabled:me,isDateUnavailable:j,isDateHighlightable:p.value,focusedValue:re,allowNonContiguousRanges:S,fixedDate:w,maximumDays:T});I(k,e=>{let t=ae(e);!t.start&&!le.value||t.start&&le.value&&Tp(t.start,le.value)||(le.value=t.start?.copy?.()),!t.end&&!ue.value||t.end&&ue.value&&Tp(t.end,ue.value)||(ue.value=t.end?.copy?.())}),I(le,e=>{e&&!Tp(e,A.value)&&de(e),r(`update:startValue`,e)}),I([le,ue],([e,t])=>{let n=k.value;if(!(n&&n.start&&n.end&&e&&t&&Tp(n.start,e)&&Tp(n.end,t))){if(ie.value=!0,t&&e){let n=fg(t,e)?{start:t.copy(),end:e.copy()}:{start:e.copy(),end:t.copy()};k.value={start:n.start,end:n.end},ie.value=!1,se.value={start:n.start.copy(),end:n.end.copy()}}else k.value=e?{start:e.copy(),end:void 0}:{start:t?.copy(),end:void 0}}});let Le=m_();return Gf(te,`keydown`,e=>{e.key===Le.ESCAPE&&ie.value&&(le.value=se.value.start?.copy(),ue.value=se.value.end?.copy())}),Bv({isDateUnavailable:j,isDateHighlightable:De,startValue:le,endValue:ue,formatter:Se,modelValue:oe,placeholder:A,disabled:i,initialFocus:o,pagedNavigation:s,grid:_e,weekDays:ve,weekStartsOn:ne,weekdayFormat:c,fixedWeeks:l,numberOfMonths:u,readonly:a,preventDeselect:d,fullCalendarLabel:fe,headingValue:pe,isInvalid:Te,isDateDisabled:Ne,allowNonContiguousRanges:S,highlightedRange:Oe,focusedValue:re,lastPressedDateValue:O,isSelected:Ee,isSelectionEnd:Ae,isSelectionStart:ke,isNextButtonDisabled:he,isPrevButtonDisabled:ge,isOutsideVisibleView:ye,nextPage:be,prevPage:xe,parentElement:te,onPlaceholderChange:de,locale:D,dir:E,isHighlightedStart:je,isHighlightedEnd:Me,disableDaysOutsideCurrentView:C,fixedDate:w,maximumDays:T,minValue:_,maxValue:g,isPlaceholderFocusable:Ce,firstFocusableDate:we,hasSelectedDate:Pe,isSelectedDisabled:Fe,selectedFocusableDate:Ie}),oi(()=>{o.value&&kg(te.value)}),(t,n)=>(H(),W(P($),{ref_key:`primitiveElement`,ref:ee,as:e.as,"as-child":e.asChild,"aria-label":P(fe),"data-readonly":P(a)?``:void 0,"data-disabled":P(i)?``:void 0,"data-invalid":P(Te)?``:void 0,dir:P(E)},{default:F(()=>[G(`div`,Lv,[G(`div`,Rv,M(P(fe)),1)]),B(t.$slots,`default`,{date:P(A),grid:P(_e),weekDays:P(ve),weekStartsOn:ne.value,locale:P(D),fixedWeeks:P(l),modelValue:oe.value})]),_:3},8,[`as`,`as-child`,`aria-label`,`data-readonly`,`data-disabled`,`data-invalid`,`dir`]))}}),Hv=L({__name:`RangeCalendarCell`,props:{date:{type:null,required:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`td`}},setup(e){let t=zv();return(n,r)=>(H(),W(P($),{as:e.as,"as-child":e.asChild,role:`gridcell`,"aria-selected":P(t).isSelected(e.date)?!0:void 0,"aria-disabled":P(t).isDateDisabled(e.date)||P(t).isDateUnavailable?.(e.date)||P(t).disableDaysOutsideCurrentView.value,"data-disabled":P(t).isDateDisabled(e.date)||P(t).disableDaysOutsideCurrentView.value?``:void 0},{default:F(()=>[B(n.$slots,`default`)]),_:3},8,[`as`,`as-child`,`aria-selected`,`aria-disabled`,`data-disabled`]))}}),Uv=L({__name:`RangeCalendarCellTrigger`,props:{day:{type:null,required:!0},month:{type:null,required:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`div`}},setup(e){let t=e,n=zv(),r=m_(),{primitiveElement:i,currentElement:a}=t1(),o=X(()=>n.formatter.custom(sg(t.day),{weekday:`long`,month:`long`,day:`numeric`,year:`numeric`})),s=X(()=>n.isDateUnavailable?.(t.day)??!1),c=X(()=>n.isSelected(t.day)),l=X(()=>n.isSelectionStart(t.day)),u=X(()=>n.isSelectionEnd(t.day)),d=X(()=>n.isHighlightedStart(t.day)),f=X(()=>n.isHighlightedEnd(t.day)),p=X(()=>n.highlightedRange.value?gg(t.day,n.highlightedRange.value.start,n.highlightedRange.value.end):!1),m=X(()=>n.allowNonContiguousRanges.value),h=X(()=>Op(t.day,Rp())),g=X(()=>!wp(t.day,t.month)),_=X(()=>n.isOutsideVisibleView(t.day)),v=X(()=>n.isDateDisabled(t.day)||n.disableDaysOutsideCurrentView.value&&g.value),y=X(()=>t.day.day.toLocaleString(n.locale.value)),b=X(()=>g.value||v.value?!1:!n.disabled.value&&n.isPlaceholderFocusable.value&&Cp(t.day,n.placeholder.value)?!0:!n.disabled.value&&n.selectedFocusableDate.value&&!n.isPlaceholderFocusable.value?Cp(t.day,n.selectedFocusableDate.value):!n.disabled.value&&(!n.hasSelectedDate.value||n.isSelectedDisabled.value)&&!n.isPlaceholderFocusable.value?n.firstFocusableDate.value&&Cp(t.day,n.firstFocusableDate.value):!1);function x(e,t){if(!n.readonly.value&&!(n.isDateDisabled(t)||n.isDateUnavailable?.(t))){if(n.startValue.value&&n.highlightedRange.value===null){if(Cp(t,n.startValue.value)&&!n.preventDeselect.value&&!n.endValue.value){n.startValue.value=void 0,n.onPlaceholderChange(t),n.lastPressedDateValue.value=t.copy();return}if(!n.endValue.value){e.preventDefault(),n.lastPressedDateValue.value&&Cp(n.lastPressedDateValue.value,t)&&(n.startValue.value=t.copy()),n.lastPressedDateValue.value=t.copy();return}}n.lastPressedDateValue.value=t.copy(),n.startValue.value&&n.endValue.value&&Cp(n.startValue.value,n.endValue.value)&&Cp(n.startValue.value,t)&&!n.preventDeselect.value?(n.startValue.value=void 0,n.endValue.value=void 0,n.onPlaceholderChange(t)):n.startValue.value?n.endValue.value?n.endValue.value&&n.startValue.value&&(n.fixedDate.value?n.fixedDate.value===`start`?t.compare(n.startValue.value)<0?n.startValue.value=t.copy():n.endValue.value=t.copy():n.fixedDate.value===`end`&&(t.compare(n.endValue.value)>0?n.endValue.value=t.copy():n.startValue.value=t.copy()):(n.endValue.value=void 0,n.startValue.value=t.copy())):n.endValue.value=t.copy():n.startValue.value=t.copy()}}function S(e){v.value||x(e,t.day)}function C(){v.value||n.isDateUnavailable?.(t.day)||(n.focusedValue.value=t.day.copy())}function w(e){if(v.value)return;let i=Ug(e);if((i===r.ENTER||i===r.SPACE_CODE)&&(e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault(),e.stopPropagation();let a=n.parentElement.value,o=n.dir.value===`rtl`?-1:1;switch(i){case r.ARROW_RIGHT:s(t.day,o);break;case r.ARROW_LEFT:s(t.day,-o);break;case r.ARROW_UP:s(t.day,-7);break;case r.ARROW_DOWN:s(t.day,7);break;case r.HOME:Fg({parentElement:a,baseDate:t.day,boundary:`start`,locale:n.locale.value,weekStartsOn:n.weekStartsOn.value,minValue:n.minValue.value,maxValue:n.maxValue.value,onPlaceholderChange:n.onPlaceholderChange});break;case r.END:Fg({parentElement:a,baseDate:t.day,boundary:`end`,locale:n.locale.value,weekStartsOn:n.weekStartsOn.value,minValue:n.minValue.value,maxValue:n.maxValue.value,onPlaceholderChange:n.onPlaceholderChange});break;case r.PAGE_UP:Ig({parentElement:a,baseDate:t.day,isNext:!1,isYear:e.shiftKey,minValue:n.minValue.value,maxValue:n.maxValue.value,isOutsideVisibleView:n.isOutsideVisibleView,isNextButtonDisabled:n.isNextButtonDisabled,isPrevButtonDisabled:n.isPrevButtonDisabled,nextPage:n.nextPage,prevPage:n.prevPage,onPlaceholderChange:n.onPlaceholderChange});break;case r.PAGE_DOWN:Ig({parentElement:a,baseDate:t.day,isNext:!0,isYear:e.shiftKey,minValue:n.minValue.value,maxValue:n.maxValue.value,isOutsideVisibleView:n.isOutsideVisibleView,isNextButtonDisabled:n.isNextButtonDisabled,isPrevButtonDisabled:n.isPrevButtonDisabled,nextPage:n.nextPage,prevPage:n.prevPage,onPlaceholderChange:n.onPlaceholderChange});break;case r.ENTER:case r.SPACE_CODE:x(e,t.day)}function s(e,t){let r=e.add({days:t});if(n.minValue.value&&r.compare(n.minValue.value)<0||n.maxValue.value&&r.compare(n.maxValue.value)>0)return;let i=a.querySelector(`[data-value='${r.toString()}']:not([data-outside-view])`);if(i){if(i&&i.hasAttribute(`data-disabled`))return s(r,t);n.onPlaceholderChange(r),i?.focus()}else{if(t>0){if(n.isNextButtonDisabled())return;n.nextPage()}else{if(n.isPrevButtonDisabled())return;n.prevPage()}Bn(()=>{s(e,t)})}}}return(n,r)=>(H(),W(P($),{ref_key:`primitiveElement`,ref:i,as:e.as,"as-child":e.asChild,role:`button`,"aria-label":o.value,"data-reka-calendar-cell-trigger":``,"aria-pressed":c.value&&(m.value||!s.value)?!0:void 0,"aria-disabled":v.value||s.value?!0:void 0,"data-highlighted":p.value&&(m.value||!s.value)?``:void 0,"data-selection-start":l.value?!0:void 0,"data-selection-end":u.value?!0:void 0,"data-highlighted-start":d.value?!0:void 0,"data-highlighted-end":f.value?!0:void 0,"data-selected":c.value&&(m.value||!s.value)?!0:void 0,"data-outside-visible-view":_.value?``:void 0,"data-value":e.day.toString(),"data-disabled":v.value?``:void 0,"data-unavailable":s.value?``:void 0,"data-today":h.value?``:void 0,"data-outside-view":g.value?``:void 0,"data-focused":b.value?``:void 0,tabindex:P(Pg)(b.value,g.value||v.value,t),onClick:S,onFocusin:C,onMouseenter:C,onKeydown:$s(w,[`up`,`down`,`left`,`right`,`enter`,`space`,`home`,`end`,`page-up`,`page-down`])},{default:F(()=>[B(n.$slots,`default`,{dayValue:y.value,disabled:v.value,today:h.value,selected:c.value,outsideView:g.value,outsideVisibleView:_.value,unavailable:s.value,highlighted:p.value&&(m.value||!s.value),highlightedStart:d.value,highlightedEnd:f.value,selectionStart:l.value,selectionEnd:u.value},()=>[q(M(y.value),1)])]),_:3},8,[`as`,`as-child`,`aria-label`,`aria-pressed`,`aria-disabled`,`data-highlighted`,`data-selection-start`,`data-selection-end`,`data-highlighted-start`,`data-highlighted-end`,`data-selected`,`data-outside-visible-view`,`data-value`,`data-disabled`,`data-unavailable`,`data-today`,`data-outside-view`,`data-focused`,`tabindex`]))}}),Wv=L({__name:`RangeCalendarGrid`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`table`}},setup(e){let t=e,n=zv(),r=X(()=>n.disabled.value?!0:void 0),i=X(()=>n.readonly.value?!0:void 0);return(e,a)=>(H(),W(P($),Y(t,{tabindex:`-1`,role:`application`,"aria-readonly":i.value,"aria-disabled":r.value,"data-readonly":i.value&&``,"data-disabled":r.value&&``,onMouseleave:a[0]||=e=>P(n).focusedValue.value=void 0}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`aria-readonly`,`aria-disabled`,`data-readonly`,`data-disabled`]))}}),Gv=L({__name:`RangeCalendarGridBody`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`tbody`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Kv=L({__name:`RangeCalendarGridHead`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`thead`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),Y(t,{"aria-hidden":`true`}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),qv=L({__name:`RangeCalendarGridRow`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`tr`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Jv=L({__name:`RangeCalendarHeadCell`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`th`}},setup(e){let t=e;return(e,n)=>(H(),W(P($),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),[Yv,Xv]=mf(`DrawerProvider`),Zv={swipeMovementX:`--drawer-swipe-movement-x`,swipeMovementY:`--drawer-swipe-movement-y`,snapPointOffset:`--drawer-snap-point-offset`,height:`--drawer-height`,frontmostHeight:`--drawer-frontmost-height`,swipeProgress:`--drawer-swipe-progress`,swipeStrength:`--drawer-swipe-strength`,keyboardInset:`--drawer-keyboard-inset`,nestedDrawers:`--nested-drawers`};function Qv(){let e=0,t=new Set;return{getSnapshot:()=>e,subscribe(e){return t.add(e),()=>t.delete(e)},set(n){n!==e&&(e=n,t.forEach(e=>e()))}}}function $v(e,t,n){switch(e){case`up`:return-n;case`down`:return n;case`left`:return-t;case`right`:return t;default:return 0}}var ey=.2,ty=4,ny=80,ry=360,iy=.1,ay=1;function oy(e,t,n){return Math.max(t,Math.min(n,e))}function sy(e){let{direction:t,size:n,axisDelta:r,snapPointOffset:i,releaseVelocity:a}=e;if(!Number.isFinite(n)||n<=0)return null;let o=0;t===`down`||t===`right`?o=i:(t===`up`||t===`left`)&&(o=-i);let s=o+r,c=t===`left`||t===`up`?-s:s,l=Math.max(0,n-c);if(!Number.isFinite(l)||l<=0)return null;let u=t===`left`||t===`up`?-a:a;if(!Number.isFinite(u)||u<=ey)return null;let d=oy(l/oy(u,ey,ty),ny,ry);if(!Number.isFinite(d))return null;let f=oy(iy+(d-ny)/280*.9,iy,ay);return!Number.isFinite(f)||f<=0?null:f}var cy=/matrix(?:3d)?\(([^)]+)\)/;function ly(e){let t=window.getComputedStyle(e).transform,n=0,r=0,i=1;if(t&&t!==`none`){let e=t.match(cy);if(e){let t=e[1].split(`, `).map(Number);t.length===6?(n=t[4],r=t[5],i=Math.sqrt(t[0]*t[0]+t[1]*t[1])):t.length===16&&(n=t[12],r=t[13],i=t[0])}}return{x:n,y:r,scale:i}}var uy=!1;function dy(){if(uy||typeof CSS>`u`||!CSS.registerProperty)return;let e=[Zv.swipeMovementX,Zv.swipeMovementY,Zv.snapPointOffset];for(let t of e)try{CSS.registerProperty({name:t,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}let t=[{name:Zv.swipeProgress,initialValue:`0`},{name:Zv.swipeStrength,initialValue:`1`}];for(let{name:e,initialValue:n}of t)try{CSS.registerProperty({name:e,syntax:`<number>`,inherits:!1,initialValue:n})}catch{}uy=!0}function fy(e){let t=e.effect?.getTiming();return t?.duration!==1/0&&t?.iterations!==1/0}function py(e,t){if(typeof e.getAnimations!=`function`)return t(),()=>{};let n=!1,r=()=>{Promise.all(e.getAnimations().filter(fy).map(e=>e.finished)).then(()=>{n||t()},()=>{n||r()})},i=requestAnimationFrame(r);return()=>{n=!0,cancelAnimationFrame(i)}}var[my,hy]=mf(`DrawerRoot`),gy=L({__name:`DrawerRoot`,props:{open:{type:Boolean,required:!1,default:void 0},defaultOpen:{type:Boolean,required:!1,default:!1},modal:{type:[Boolean,String],required:!1,default:!0},swipeDirection:{type:String,required:!1,default:`down`},snapPoints:{type:Array,required:!1,default:void 0},snapPoint:{type:[Number,String,null],required:!1,default:void 0},defaultSnapPoint:{type:[Number,String,null],required:!1,default:void 0},snapToSequentialPoints:{type:Boolean,required:!1,default:!1}},emits:[`update:open`,`update:openComplete`,`update:snapPoint`],setup(e,{emit:t}){let n=e,r=t,i=N(n.defaultOpen),a=X({get:()=>n.open??i.value,set:e=>{i.value=e}}),o=Qf(n,`snapPoint`,r,{defaultValue:n.defaultSnapPoint??null,passive:n.snapPoint===void 0,eventName:`update:snapPoint`}),{modal:s,swipeDirection:c,snapPoints:l,snapToSequentialPoints:u}=gn(n),d=N(),f=N(),p=N(),m=N(0),h=N(0),g=N(!1),_=N(0),v=N(!1),y=N(!1),b=Qv(),x=!1,S=!1,C=my(null),w=Yv(null),T=p_(void 0,`reka-drawer-content`),ee=p_(void 0,`reka-drawer-title`),te=p_(void 0,`reka-drawer-description`);hy(M_({open:a,modal:s,swipeDirection:c,snapPoints:l,activeSnapPoint:o,snapToSequentialPoints:u,popupHeight:m,frontmostHeight:h,hasNestedDrawer:g,nestedOpenDrawerCount:_,nestedSwiping:v,isSwiping:y,nestedSwipeProgressStore:b,onOpenChange:D,onOpenToggle:ne,notifyOpenComplete(e){S||r(`update:openComplete`,e)},setActiveSnapPoint(e){o.value=e},onPopupHeightChange(e){m.value=e,!x&&e>0&&(h.value=e),w?.visualStateStore.set({frontmostHeight:e})},onNestedFrontmostHeightChange(e){e>0?(x=!0,h.value=e):(x=!1,m.value>0&&(h.value=m.value))},onNestedDrawerPresenceChange(e){e?_.value++:_.value=Math.max(0,_.value-1),g.value=_.value>0,C?.notifyParentHasNestedDrawer?.(e)},onNestedSwipingChange(e){v.value=e,C?.notifyParentSwipingChange?.(e)},onNestedSwipeProgressChange(e){b.set(e),C?.notifyParentSwipeProgressChange?.(e),w?.visualStateStore.set({swipeProgress:e})},onSwipingChange(e){y.value=e},notifyParentFrontmostHeight:C?.onNestedFrontmostHeightChange,notifyParentSwipingChange:C?.onNestedSwipingChange,notifyParentSwipeProgressChange:C?.onNestedSwipeProgressChange,notifyParentHasNestedDrawer:C?.onNestedDrawerPresenceChange,triggerElement:d,contentElement:f,viewportElement:p,contentId:T,titleId:ee,descriptionId:te},[`contentId`]));function E(){D(!1,`close-press`)}function D(e,t){if(a.value===e)return!0;let n=!1;return r(`update:open`,e,{reason:t,cancel(){n=!0},get isCanceled(){return n}}),!n&&(i.value=e,!0)}function ne(){D(!a.value,`trigger-press`)}return I(a,e=>{e?w?.setDrawerOpen(T,!0):w?.setDrawerOpen(T,!1)},{immediate:!0}),li(()=>{S=!0}),ui(()=>{w?.removeDrawer(T)}),(e,t)=>B(e.$slots,`default`,{open:a.value,close:E})}}),_y=L({__name:`DrawerClose`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e;Yg();let n=my();return(r,i)=>(H(),W(P($),Y(t,{type:e.as===`button`?`button`:void 0,onClick:i[0]||=e=>P(n).onOpenChange(!1,`close-press`)}),{default:F(()=>[B(r.$slots,`default`)]),_:3},16,[`type`]))}}),vy=.5,yy=300,by=4,xy=.5;function Sy(e,t,n){let r=null;return typeof e==`number`?r=e>=0&&e<=1?e*t:e:e.endsWith(`rem`)?r=Number.parseFloat(e)*n:e.endsWith(`px`)&&(r=Number.parseFloat(e)),r==null||!Number.isFinite(r)||r<0?null:Math.round(r)}function Cy(e){let{snapPoints:t,activeSnapPoint:n,popupHeight:r,viewportRef:i,onSnapPointChange:a}=e,o=N(typeof window<`u`?window.innerHeight:0),s=N(typeof document<`u`&&Number.parseFloat(getComputedStyle(document.documentElement).fontSize)||16);typeof window<`u`&&Gf(window,`resize`,()=>{o.value=window.innerHeight});let c=X(()=>{let e=t.value;if(!e||e.length===0)return[];let n=o.value,i=s.value,a=r.value,c=[];for(let t of e){let e=Sy(t,n,i);if(e==null||c.some(t=>Math.abs(t.height-e)<=1))continue;let r=Math.min(e,Math.min(a,n));c.push({value:t,height:r,offset:Math.max(0,a-r)})}return c.sort((e,t)=>e.height-t.height)});function l(){if(!n.value||c.value.length===0)return;let e=Sy(n.value,o.value,s.value);return c.value.find(t=>t.value===n.value||e!=null&&Math.abs(t.height-e)<=1)}let u=X(()=>l()?.offset??null);function d(e,t,i,o){let s=c.value;if(s.length===0)return;let u=r.value,d=i===`up`||i===`down`?t.y:t.x,f=i===`up`||i===`left`?-d:d,p=l(),m=p?.offset??0,h=Math.max(0,Math.min(u,m+e)),g=h;Math.abs(f)>=vy&&(g=h+Math.max(-4,Math.min(by,f))*yy);let _=s[0],v=Math.abs(g-_.offset);for(let e of s){let t=Math.abs(g-e.offset);t<v&&(_=e,v=t)}if(Math.abs(g-u)<v)a(null);else if(o){let t=[...s].sort((e,t)=>e.offset-t.offset),r=p?t.indexOf(p):-1;if(r<0){a(_.value);return}let i=Math.sign(e),o=Math.sign(f)===i&&Math.abs(f)>=xy,c=t[Math.max(0,Math.min(t.length-1,r+i))];if(o){a(c.value);return}let l=i>0?g>c.offset:g<c.offset;a(l?c.value:n.value??_.value)}else a(_.value)}return{resolvedSnapPoints:c,activeSnapPointOffset:u,viewportHeight:o,snapToNearest:d}}var wy=40,Ty=10,Ey=1,Dy=6,Oy=2,ky=50,Ay=16,jy=80,My=`button,a,input,select,textarea,label,[role="button"]`,Ny=`[data-reka-swipe-ignore]`;function Py(e){return e.tagName===`INPUT`&&e.type===`range`}function Fy(e,t){if(!e||e===document.body)return null;let n=window.getComputedStyle(e),r=t===`vertical`?n.overflowY:n.overflowX;return(r===`auto`||r===`scroll`)&&(t===`vertical`?e.scrollHeight>e.clientHeight:e.scrollWidth>e.clientWidth)?e:Fy(e.parentElement,t)}function Iy(e,t,n,r){let i=Math.abs(t),a=Math.abs(n);if(r.hasVertical&&n!==0&&(!r.hasHorizontal||a>=i)){let t=Math.max(0,e.scrollHeight-e.clientHeight),i=e.scrollTop<=0,a=e.scrollTop>=t,o=n>0,s=n<0,c=o&&i&&r.allowDown,l=s&&a&&r.allowUp;return c||l}if(r.hasHorizontal&&t!==0&&(!r.hasVertical||i>a)){let n=Math.max(0,e.scrollWidth-e.clientWidth),i=e.scrollLeft<=0,a=e.scrollLeft>=n,o=t>0,s=t<0,c=o&&i&&r.allowRight,l=s&&a&&r.allowLeft;return c||l}return null}function Ly(e){let{elementRef:t,directions:n,movementCssVars:r,swipeThreshold:i,canStart:a,ignoreSelectorWhenTouch:o=!0,onDismiss:s,onProgress:c,onCancel:l,onSwipeStart:u,onRelease:d,onSwipingChange:f}=e,p=X(()=>dn(n).includes(`up`)||dn(n).includes(`down`)),m=X(()=>dn(n).includes(`left`)||dn(n).includes(`right`)),h=X(()=>dn(n).includes(`up`)),g=X(()=>dn(n).includes(`down`)),_=X(()=>dn(n).includes(`left`)),v=X(()=>dn(n).includes(`right`)),y=X(()=>p.value===m.value?null:p.value?`vertical`:`horizontal`),b=N(!1),x=N(void 0),S=N({x:0,y:0}),C={x:0,y:0},w,T=0,ee=!1,te=!1,E=!1,D=null,ne=!1,O=null,re=null,ie=!1,k=!1,ae={width:0,height:0},oe=0,se=null,ce={x:0,y:0},le=null,ue=null,A=null,de=!1;function fe(e,t){return typeof i==`function`?Math.max(0,i({element:e,direction:t})):typeof i==`number`?i:wy}function pe(e){b.value!==e&&(b.value=e,f?.(e))}function me(e,t){if(se&&t>se.time){let n=Math.max(t-se.time,Ay);ce={x:(e.x-se.x)/n,y:(e.y-se.y)/n}}se={x:e.x,y:e.y,time:t}}function j(e,t,n){e.style.setProperty(r.x,`${t}px`),e.style.setProperty(r.y,`${n}px`)}function he(e){e.style.setProperty(r.x,`0px`),e.style.setProperty(r.y,`0px`)}function ge(){pe(!1),x.value=void 0,S.value={x:0,y:0},C={x:0,y:0},w=void 0,T=0,ee=!1,te=!1,E=!1,D=null,ae={width:0,height:0},oe=0,se=null,ce={x:0,y:0},le=null,ue=null}function _e(){ge(),ne=!1,O=null,re=null,ie=!1,k=!1,A=null,de=!1}function ve(e,t){ge(),ly(e),C=t,D=t,ae={width:e.offsetWidth,height:e.offsetHeight},te=!0,E=!0}function ye(e,t){let n=e=>e>=0?e**.5:-(Math.abs(e)**.5),r=(e,t,r)=>!t&&e<0||!r&&e>0?n(e):e;return{x:m.value?r(e,_.value,v.value):n(e),y:p.value?r(t,h.value,g.value):n(t)}}function be(e,t){if(k)return!0;if(ie||!re||!y.value)return!1;if(!e.cancelable)return k=!0,!0;let n=y.value===`vertical`,r=n?t.y-C.y:t.x-C.x,i=n?t.x-C.x:t.y-C.y,a=Math.abs(r),o=Math.abs(i);return o>=Dy&&o>a+Oy?(k=!0,!0):a>=Dy?(ie=!0,!1):!0}function xe(e,r,i){let a=r.x-C.x,o=r.y-C.y;if(te){te=!1,le=Number.isFinite(i)&&i>0?i:null;let e=Math.abs(a),t=Math.abs(o);ue=p.value&&m.value?e>t?`horizontal`:`vertical`:p.value?`vertical`:`horizontal`}let s=ue===`vertical`?0:a,l=ue===`horizontal`?0:o,d=dn(n).find(e=>$v(e,s,l)>0);if(E&&D){if(Math.max(Math.abs(s),Math.abs(l))<Ey)return;E=!1,pe(!0),u?.()}if(!b.value)return;!w&&d&&(w=d,x.value=d,T=$v(d,s,l));let f=w;if(f&&!ee){let e=$v(f,s,l);T=Math.max(T,e),T>wy/2&&T-e>Ty&&(ee=!0)}let h=ye(s,l);S.value={x:h.x,y:h.y},j(e,h.x,h.y),me({x:h.x,y:h.y},i);let g=t.value,_=f??dn(n)[0];if(g&&_){let e=_===`up`||_===`down`?ae.height||g.offsetHeight:ae.width||g.offsetWidth,t=fe(g,_),n=Math.min(1,Math.max(0,$v(_,s,l)/(e+t)));n!==oe&&(oe=n,c?.(n,{deltaX:h.x,deltaY:h.y,direction:f}))}}function Se(e){if(!b.value){_e();return}let t=$v(w??dn(n)[0],S.value.x,S.value.y),r=fe(e,w??dn(n)[0]),i=performance.now(),a=(se?i-se.time:1/0)>jy?{x:0,y:0}:ce,o=le!==null&&i>le?i-le:0,u=o>0?Math.max(o,ky):0,f=d?.(a,{direction:w,deltaX:S.value.x,deltaY:S.value.y,velocityX:u>0?S.value.x/u:0,velocityY:u>0?S.value.y/u:0}),p=f===!0,m=typeof f==`object`?f.dismiss:void 0,h=!1;if(!p){let i=$v(w??dn(n)[0],a.x,a.y);(m??(!ee&&(t>=r||i>.3)))&&s?.()!==!1?(e.setAttribute(`data-swipe-dismissed`,``),h=!0):(he(e),l?.())}h||c?.(0),_e()}function Ce(n){if(!dn(e.enabled)||n.pointerType===`touch`||n.button!==0||a&&!a()||n.target?.closest(`${My},${Ny}`))return;let r=t.value;if(r){ve(r,{x:n.clientX,y:n.clientY}),A=n.pointerId,de=!0;try{r.setPointerCapture(n.pointerId)}catch{}}}function we(e){if(!de||e.pointerId!==A)return;let n=t.value;n&&(e.buttons&1?xe(n,{x:e.clientX,y:e.clientY},e.timeStamp):Se(n))}function Te(e){if(!de||e.pointerId!==A)return;let n=t.value;n?Se(n):_e()}function M(){if(!de)return;let e=t.value;e?Se(e):_e()}function Ee(n){if(!dn(e.enabled)||a&&!a())return;let r=n.target;if(r?.closest(Ny)||(o?r?.closest(My):n.composedPath().some(Py)))return;let i=t.value;if(!i)return;if(re=null,ie=!1,k=!1,!e.ignoreScrollableAncestors){let e=Fy(r,p.value?`vertical`:`horizontal`);e&&(ne=!0,O=e)}y.value&&(re=Fy(r,y.value===`vertical`?`horizontal`:`vertical`));let s=n.touches[0];s&&ve(i,{x:s.clientX,y:s.clientY})}function De(e){let n=t.value;if(!n||!E&&!b.value)return;let r=e.touches[0];if(!r)return;let i={x:r.clientX,y:r.clientY};if(be(e,i))return;if(ne&&E&&O){let e=i.x-C.x,t=i.y-C.y,n=Iy(O,e,t,{hasVertical:p.value,hasHorizontal:m.value,allowUp:h.value,allowDown:g.value,allowLeft:_.value,allowRight:v.value});if(n===!1){_e();return}n===!0&&(ne=!1,O=null)}let a=b.value;xe(n,i,e.timeStamp),(a||b.value)&&e.preventDefault()}function Oe(){let e=t.value;e&&Se(e)}let ke=[];I(()=>t.value,e=>{if(ke.forEach(e=>e()),ke.length=0,!e)return;let t=e.ownerDocument,n=t.defaultView;ke.push(Gf(e,`pointerdown`,Ce),Gf(e,`pointermove`,we),Gf(e,`pointerup`,Te),Gf(e,`pointercancel`,Te),Gf(e,`lostpointercapture`,M),Gf(t,`pointerup`,Te),Gf(t,`pointercancel`,Te),Gf(e,`touchstart`,Ee,{passive:!0}),Gf(e,`touchmove`,De,{passive:!1}),Gf(e,`touchend`,Oe),Gf(e,`touchcancel`,Oe)),n&&ke.push(Gf(n,`blur`,M))},{immediate:!0}),ui(()=>{ke.forEach(e=>e()),ke.length=0,_e()});function Ae(){let e=t.value;e?.hasAttribute(`data-swipe-dismissed`)&&(e.removeAttribute(`data-swipe-dismissed`),he(e),c?.(0),l?.())}return{isSwiping:b,swipeDirection:x,dragOffset:S,restore:Ae}}var Ry=L({__name:`DrawerContentImpl`,props:{trapFocus:{type:Boolean,required:!1},initialFocus:{type:[Boolean,null],required:!1,skipCheck:!0,default:!0},finalFocus:{type:[Boolean,null],required:!1,skipCheck:!0,default:!0},disableOutsidePointerEvents:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1},present:{type:Boolean,required:!1,default:!0}},emits:[`escapeKeyDown`,`pointerDownOutside`,`focusOutside`,`interactOutside`,`openAutoFocus`,`closeAutoFocus`],setup(e,{emit:t}){let n=e,r=t,i=my(),{forwardRef:a,currentElement:o}=Yg();P_(i,o),I_(i,o),dy();let{activeSnapPointOffset:s,snapToNearest:c}=Cy({snapPoints:i.snapPoints,activeSnapPoint:i.activeSnapPoint,popupHeight:i.popupHeight,viewportRef:o,onSnapPointChange:e=>{e===null?i.onOpenChange(!1,`swipe`):i.setActiveSnapPoint(e)}});function l(){let e=o.value;if(!e)return;let t=s.value;if(t!=null){let n=i.swipeDirection.value,r=n===`up`||n===`left`?-t:t;e.style.setProperty(Zv.snapPointOffset,`${r}px`)}else e.style.setProperty(Zv.snapPointOffset,`0px`)}I(s,l),Zf(o,([e])=>{if(!e||i.hasNestedDrawer.value&&i.popupHeight.value>0)return;let t=o.value?.offsetHeight||e.contentRect.height;i.onPopupHeightChange(t),o.value?.style.setProperty(Zv.height,`${t}px`)}),I(()=>i.frontmostHeight.value,e=>{o.value?.style.setProperty(Zv.frontmostHeight,`${e}px`)});let u=!1;function d(){u&&(u=!1,i.notifyParentFrontmostHeight?.(0))}I([()=>i.open.value,()=>i.frontmostHeight.value],([e,t])=>{e?(u=!0,i.notifyParentFrontmostHeight?.(t)):d()},{immediate:!0});let f=X(()=>(i.snapPoints.value?.length??0)>0),p=X(()=>{let e=i.swipeDirection.value;return f.value?[e,{up:`down`,down:`up`,left:`right`,right:`left`}[e]]:[e]}),m={x:0,y:0},{isSwiping:h,dragOffset:g,restore:_}=Ly({enabled:X(()=>i.open.value),elementRef:o,directions:p,movementCssVars:{x:Zv.swipeMovementX,y:Zv.swipeMovementY},ignoreSelectorWhenTouch:!1,canStart:()=>!i.nestedSwiping.value,onDismiss(){if(!f.value){if(!i.onOpenChange(!1,`swipe`))return!1;Bn(()=>{i.open.value&&_()})}},onRelease(e,t){let n=o.value;if(n){let t=i.swipeDirection.value,r=t===`left`||t===`right`?n.offsetWidth:n.offsetHeight,a=t===`left`||t===`right`?m.x:m.y,o=t===`left`||t===`right`?e.x:e.y,c=sy({direction:t,size:r,axisDelta:a,snapPointOffset:s.value??0,releaseVelocity:o});c==null?n.style.setProperty(Zv.swipeStrength,`1`):n.style.setProperty(Zv.swipeStrength,`${c}`)}if(f.value){let t=i.swipeDirection.value,r=$v(t,m.x,m.y);c(r,e,t,i.snapToSequentialPoints.value),n&&(l(),n.style.setProperty(Zv.swipeMovementX,`0px`),n.style.setProperty(Zv.swipeMovementY,`0px`))}if(f.value)return!0;let{direction:r}=t;if(!n||!r)return{dismiss:!1};let a=$v(r,t.deltaX,t.deltaY);if(a<=0)return{dismiss:!1};if($v(r,t.velocityX,t.velocityY)>=.5)return{dismiss:!0};let u=r===`left`||r===`right`?n.offsetWidth:n.offsetHeight;return{dismiss:a>Math.max(u*.5,10)}},onSwipingChange(e){i.onSwipingChange(e),i.onNestedSwipingChange(e)},onProgress(e,t){t&&(m={x:t.deltaX,y:t.deltaY}),i.onNestedSwipeProgressChange(e)}}),v;function y(){h.value||(i.onOpenChange(!1,v??`outside-press`),v=void 0)}function b(e){v=`escape-key`,r(`escapeKeyDown`,e)}function x(e){h.value?e.preventDefault():(v=`outside-press`,r(`pointerDownOutside`,e))}function S(e){h.value?e.preventDefault():r(`focusOutside`,e)}function C(e){h.value?e.preventDefault():r(`interactOutside`,e)}function w(e){r(`openAutoFocus`,e),e.defaultPrevented||(n.initialFocus===!1?e.preventDefault():xf(n.initialFocus)&&(e.preventDefault(),A1(n.initialFocus,{select:!0})))}let T,ee=!1;function te(e){T=void 0,ee=!1,i.notifyOpenComplete(e)}function E(e){T?.(),T=void 0,ee=!e;let t=o.value;t&&(T=py(t,()=>te(e)))}I(()=>i.open.value,E);let D=X(()=>{let e={"data-state":i.open.value?`open`:`closed`,"data-swipe-direction":i.swipeDirection.value};return h.value&&(e[`data-swiping`]=``),i.hasNestedDrawer.value&&(e[`data-nested-drawer-open`]=``),e});I(()=>i.nestedOpenDrawerCount.value,e=>{o.value?.style.setProperty(Zv.nestedDrawers,`${e}`)});let ne,O;return oi(()=>{O=o.value,i.contentElement.value=O,i.notifyParentHasNestedDrawer?.(!0),i.open.value&&E(!0),i.frontmostHeight.value>0&&o.value?.style.setProperty(Zv.frontmostHeight,`${i.frontmostHeight.value}px`),o.value?.style.setProperty(Zv.nestedDrawers,`${i.nestedOpenDrawerCount.value}`),l(),ne=i.nestedSwipeProgressStore.subscribe(()=>{let e=i.nestedSwipeProgressStore.getSnapshot();o.value?.style.setProperty(Zv.swipeProgress,`${e}`)})}),ui(()=>{i.contentElement.value===O&&(i.contentElement.value=void 0),O=void 0,i.notifyParentHasNestedDrawer?.(!1),d(),ne?.(),T?.(),ee&&!i.open.value&&te(!1)}),(t,o)=>(H(),W(P(U1),{"as-child":``,loop:``,trapped:n.trapFocus,present:n.present,onMountAutoFocus:w,onUnmountAutoFocus:o[0]||=e=>r(`closeAutoFocus`,e)},{default:F(()=>[K(P(R1),Y({id:P(i).contentId,ref:P(a),as:e.as,"as-child":e.asChild,present:n.present,exiting:!P(i).open.value,"disable-outside-pointer-events":e.disableOutsidePointerEvents,role:`dialog`,"aria-describedby":P(i).descriptionId,"aria-labelledby":P(i).titleId},{...D.value,...t.$attrs},{onDismiss:y,onEscapeKeyDown:b,onFocusOutside:S,onInteractOutside:C,onPointerDownOutside:x}),{default:F(()=>[B(t.$slots,`default`)]),_:3},16,[`id`,`as`,`as-child`,`present`,`exiting`,`disable-outside-pointer-events`,`aria-describedby`,`aria-labelledby`])]),_:3},8,[`trapped`,`present`]))}}),zy=L({__name:`DrawerContent`,props:{forceMount:{type:Boolean,required:!1},initialFocus:{type:[Boolean,null],required:!1,skipCheck:!0,default:!0},finalFocus:{type:[Boolean,null],required:!1,skipCheck:!0,default:!0},disableOutsidePointerEvents:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`escapeKeyDown`,`pointerDownOutside`,`focusOutside`,`interactOutside`,`openAutoFocus`,`closeAutoFocus`],setup(e,{emit:t}){let n=e,r=t,i=my(),a=Kg(r),{forwardRef:o,currentElement:s}=Yg(),c=N(!1),l=N(!1),u=N(),d=X(()=>!n.forceMount||!!u.value?.present),f=X(()=>{let{forceMount:e,...t}=n;return t}),p=X(()=>i.modal.value===!0),m=X(()=>i.modal.value===`trap-focus`),h=X(()=>(p.value||m.value)&&i.open.value);f_(X(()=>p.value&&d.value?s.value:void 0));function g(){if(n.finalFocus!==!1)return xf(n.finalFocus)?n.finalFocus:i.triggerElement.value}let _=d.value;I(d,(e,t)=>{_=e,!e&&t&&(!p.value&&c.value||_1(s.value??null)||g()?.focus(),c.value=!1,l.value=!1)});function v(e){e.defaultPrevented||(!c.value&&_&&g()?.focus(),e.preventDefault()),c.value=!1,l.value=!1}function y(e){e.defaultPrevented||(c.value=!0,e.detail.originalEvent.type===`pointerdown`&&(l.value=!0));let t=e.target;i.triggerElement.value?.contains(t)&&e.preventDefault(),e.detail.originalEvent.type===`focusin`&&l.value&&e.preventDefault()}return(t,n)=>(H(),W(P(W_),{ref_key:`presenceRef`,ref:u,present:P(i).open.value,"force-mount":e.forceMount},{default:F(({present:r})=>[p.value?(H(),W(Ry,Y({key:0,ref:P(o)},{...f.value,...P(a),...t.$attrs},{present:!e.forceMount||r,"trap-focus":h.value,"disable-outside-pointer-events":!0,onCloseAutoFocus:n[0]||=e=>{e.defaultPrevented||(e.preventDefault(),P(_)&&g()?.focus())},onPointerDownOutside:n[1]||=e=>{let t=e.detail.originalEvent;(t.button===2||t.button===0&&t.ctrlKey)&&e.preventDefault()},onFocusOutside:n[2]||=e=>e.preventDefault()}),{default:F(()=>[B(t.$slots,`default`)]),_:3},16,[`present`,`trap-focus`])):(H(),W(Ry,Y({key:1,ref:P(o)},{...f.value,...P(a),...t.$attrs},{present:!e.forceMount||r,"trap-focus":h.value,"disable-outside-pointer-events":!1,onCloseAutoFocus:v,onInteractOutside:y}),{default:F(()=>[B(t.$slots,`default`)]),_:3},16,[`present`,`trap-focus`]))]),_:3},8,[`present`,`force-mount`]))}}),By=L({__name:`DrawerDescription`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`p`}},setup(e){let t=e;Yg();let n=my();return E_(n,`descriptionId`),(e,r)=>(H(),W(P($),Y(t,{id:P(n).descriptionId}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`id`]))}}),Vy=L({__name:`DrawerHandle`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`div`}},setup(e){let t=e;Yg();let n=my();return(e,r)=>(H(),W(P($),Y(t,{"aria-hidden":`true`,"data-state":P(n).open.value?`open`:`closed`}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`data-state`]))}}),Hy=L({__name:`DrawerOverlayImpl`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},setup(e){let t=my(),n=dp(t.open.value);I(()=>t.open.value,e=>{n.value=e},{immediate:!0}),Yg();let r=X(()=>{let e={"data-state":t.open.value?`open`:`closed`,"data-swipe-direction":t.swipeDirection.value};return t.isSwiping.value&&(e[`data-swiping`]=``),e});return(t,n)=>(H(),W(P($),Y({as:e.as,"as-child":e.asChild},r.value,{style:{pointerEvents:`auto`,userSelect:`none`,[P(Zv).swipeProgress]:`0`,[P(Zv).swipeStrength]:`1`}}),{default:F(()=>[B(t.$slots,`default`)]),_:3},16,[`as`,`as-child`,`style`]))}}),Uy=L({__name:`DrawerOverlay`,props:{forceMount:{type:Boolean,required:!1,default:!1},forceRender:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},setup(e){let t=my(),n=!!t.notifyParentHasNestedDrawer,{forwardRef:r}=Yg();return(i,a)=>P(t).modal.value&&(!n||e.forceRender)?(H(),W(P(W_),{key:0,present:e.forceMount||P(t).open.value},{default:F(()=>[K(Hy,Y(i.$attrs,{ref:P(r),as:e.as,"as-child":e.asChild}),{default:F(()=>[B(i.$slots,`default`)]),_:3},16,[`as`,`as-child`])]),_:3},8,[`present`])):J(`v-if`,!0)}}),Wy=L({__name:`DrawerPortal`,props:{to:{type:null,required:!1},disabled:{type:Boolean,required:!1},defer:{type:Boolean,required:!1},forceMount:{type:Boolean,required:!1}},setup(e){return(e,t)=>(H(),W(P(W1),he(ro(e.$props)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),Gy=L({__name:`DrawerTitle`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`h2`}},setup(e){let t=e,n=my();return E_(n,`titleId`),Yg(),(e,r)=>(H(),W(P($),Y(t,{id:P(n).titleId}),{default:F(()=>[B(e.$slots,`default`)]),_:3},16,[`id`]))}}),Ky=L({__name:`DrawerTrigger`,props:{asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e,n=my(),{forwardRef:r,currentElement:i}=Yg(),a=L_(n);return I(i,e=>{n.triggerElement.value=e},{immediate:!0}),ui(()=>{n.triggerElement.value===i.value&&(n.triggerElement.value=void 0)}),(i,o)=>(H(),W(P($),Y(t,{ref:P(r),type:e.as===`button`?`button`:void 0,"aria-haspopup":`dialog`,"aria-expanded":P(n).open.value,"aria-controls":P(n).open.value?P(a):void 0,"data-state":P(n).open.value?`open`:`closed`,onClick:P(n).onOpenToggle}),{default:F(()=>[B(i.$slots,`default`)]),_:3},16,[`type`,`aria-expanded`,`aria-controls`,`data-state`,`onClick`]))}}),[qy,Jy]=mf(`TabsRoot`),Yy=L({__name:`TabsRoot`,props:{defaultValue:{type:null,required:!1},orientation:{type:String,required:!1,default:`horizontal`},dir:{type:String,required:!1},activationMode:{type:String,required:!1,default:`automatic`},modelValue:{type:null,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{orientation:i,unmountOnHide:a,dir:o}=gn(n),s=Gg(o);Yg();let c=Qf(n,`modelValue`,r,{defaultValue:n.defaultValue,passive:n.modelValue===void 0}),l=N(),u=sn(new Set),d=N(new Map),f=N(new Map);t_(`tabs`,Jy({modelValue:c,selection:s0(()=>c.value),changeModelValue:e=>{c.value=e},orientation:i,dir:s,unmountOnHide:a,activationMode:n.activationMode,baseId:p_(void 0,`reka-tabs`),tabsList:l,contentIds:u,registerContent:e=>{u.value=new Set([...u.value,e])},unregisterContent:e=>{let t=new Set(u.value);t.delete(e),u.value=t},triggerIds:d,renderedContentIds:f}),n);let p=s1({modelValue:()=>c.value});return(t,n)=>(H(),W(P($),{dir:P(s),"data-orientation":P(i),"as-child":e.asChild,as:e.as},{default:F(()=>[B(t.$slots,`default`,he(ro(P(p)())))]),_:3},8,[`dir`,`data-orientation`,`as-child`,`as`]))}});function Xy(e,t){return`${e}-trigger-${t}`}function Zy(e,t){return`${e}-content-${t}`}function Qy(e,t,n,r){let i=X(()=>e.value.get(t.value)??r()),a;return N_({get triggerId(){return i.value},set triggerId(n){a!==void 0&&a!==t.value&&e.value.delete(a),a=t.value,e.value.set(t.value,n)}},n),I(()=>t.value,t=>{if(a===void 0||a===t)return;let n=e.value.get(a);e.value.delete(a),a=t,n&&e.value.set(t,n)},{flush:`sync`}),li(()=>{a!==void 0&&e.value.delete(a)}),i}function $y(e,t){let n=u0(e.selection,t);return()=>{let r=t(),i=n();return r==null?r===e.modelValue.value:r===r&&i}}var e2=L({__name:`TabsList`,props:{loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1}},setup(e){let{loop:t}=gn(e),{forwardRef:n,currentElement:r}=Yg(),i=qy();return i.tabsList=r,nv(()=>i.modelValue.value===void 0),(r,a)=>(H(),W(P(rv),{"as-child":``,orientation:P(i).orientation.value,dir:P(i).dir.value,loop:P(t)},{default:F(()=>[K(P($),{ref:P(n),role:`tablist`,"as-child":e.asChild,as:e.as,"aria-orientation":P(i).orientation.value},{default:F(()=>[B(r.$slots,`default`)]),_:3},8,[`as-child`,`as`,`aria-orientation`])]),_:3},8,[`orientation`,`dir`,`loop`]))}}),t2=L({inheritAttrs:!1,__name:`TabsTrigger`,props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e,{forwardRef:n,currentElement:r}=Yg(),i=qy();n_(i,t,r);let a=Qy(i.triggerIds,t,r,()=>Xy(i.baseId,t.value)),o=X(()=>i.contentIds.value.has(t.value)?i.renderedContentIds.value.get(t.value)??Zy(i.baseId,t.value):void 0),s=$y(i,()=>t.value),c=iv({element:r,focusable:()=>!t.disabled,active:s});return(r,l)=>(H(),W(P($),Y(Y(r.$attrs,P(c).attrs()),{id:P(a),ref:P(n),role:`tab`,type:e.as===`button`?`button`:void 0,as:e.as,"as-child":e.asChild,"aria-selected":P(s)()?`true`:`false`,"aria-controls":o.value,"data-state":P(s)()?`active`:`inactive`,disabled:P(gf)(e.disabled,t.as,t.asChild),"data-disabled":e.disabled?``:void 0,"data-orientation":P(i).orientation.value,onMousedown:l[0]||=t=>{t.defaultPrevented||(!e.disabled&&t.button===0&&t.ctrlKey===!1?P(i).changeModelValue(e.value):t.preventDefault())},onKeydown:l[1]||=$s(t=>{t.defaultPrevented||P(i).changeModelValue(e.value)},[`enter`,`space`]),onFocus:l[2]||=()=>{let t=P(i).activationMode!==`manual`;!P(s)()&&!e.disabled&&t&&P(i).changeModelValue(e.value)}}),{default:F(()=>[B(r.$slots,`default`)]),_:3},16,[`id`,`type`,`as`,`as-child`,`aria-selected`,`aria-controls`,`data-state`,`disabled`,`data-disabled`,`data-orientation`]))}}),n2=L({__name:`TooltipArrow`,props:{width:{type:Number,required:!1,default:10},height:{type:Number,required:!1,default:5},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`svg`}},setup(e){let t=e;return Yg(),(e,n)=>(H(),W(P(N0),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),[r2,i2]=mf(`TooltipProvider`),a2=L({inheritAttrs:!1,__name:`TooltipProvider`,props:{delayDuration:{type:Number,required:!1,default:700},skipDelayDuration:{type:Number,required:!1,default:300},disableHoverableContent:{type:Boolean,required:!1,default:!1},disableClosingTrigger:{type:Boolean,required:!1},disabled:{type:Boolean,required:!1},ignoreNonKeyboardFocus:{type:Boolean,required:!1,default:!1},content:{type:Object,required:!1}},setup(e){let{delayDuration:t,skipDelayDuration:n,disableHoverableContent:r,disableClosingTrigger:i,ignoreNonKeyboardFocus:a,disabled:o,content:s}=gn(e);Yg();let c=N(!0),l=N(!1),{start:u,stop:d}=Vf(()=>{c.value=!0},n,{immediate:!1});return i2({isOpenDelayed:c,delayDuration:t,onOpen(){d(),c.value=!1},onClose(){u()},isPointerInTransitRef:l,disableHoverableContent:r,disableClosingTrigger:i,disabled:o,ignoreNonKeyboardFocus:a,content:s}),(e,t)=>B(e.$slots,`default`)}}),o2=`tooltip.open`,[s2,c2]=mf(`TooltipRoot`),l2=L({__name:`TooltipRoot`,props:{defaultOpen:{type:Boolean,required:!1,default:!1},open:{type:Boolean,required:!1,default:void 0},delayDuration:{type:Number,required:!1,default:void 0},disableHoverableContent:{type:Boolean,required:!1,default:void 0},disableClosingTrigger:{type:Boolean,required:!1,default:void 0},disabled:{type:Boolean,required:!1,default:void 0},ignoreNonKeyboardFocus:{type:Boolean,required:!1,default:void 0}},emits:[`update:open`],setup(e,{emit:t}){let n=e,r=t;Yg();let i=r2(),a=X(()=>n.disableHoverableContent??i.disableHoverableContent.value),o=X(()=>n.disableClosingTrigger??i.disableClosingTrigger.value),s=X(()=>n.disabled??i.disabled.value),c=X(()=>n.delayDuration??i.delayDuration.value),l=X(()=>n.ignoreNonKeyboardFocus??i.ignoreNonKeyboardFocus.value),u=Qf(n,`open`,r,{defaultValue:n.defaultOpen,passive:n.open===void 0});I(u,e=>{i.onClose&&(e?(i.onOpen(),document.dispatchEvent(new CustomEvent(o2))):i.onClose())});let d=N(!1),f=N(),p=X(()=>u.value?d.value?`delayed-open`:`instant-open`:`closed`),{start:m,stop:h}=Vf(()=>{d.value=!0,u.value=!0},c,{immediate:!1});function g(){h(),d.value=!1,u.value=!0}function _(){h(),u.value=!1}function v(){m()}return ei(h),c2(M_({contentId:``,open:u,stateAttribute:p,trigger:f,onTriggerChange(e){f.value=e},onTriggerEnter(){i.isOpenDelayed.value?v():g()},onTriggerLeave(){a.value?_():h()},onOpen:g,onClose:_,disableHoverableContent:a,disableClosingTrigger:o,disabled:s,ignoreNonKeyboardFocus:l},[`contentId`])),(e,t)=>(H(),W(P(P0),{scope:`tooltip`},{default:F(()=>[B(e.$slots,`default`,{open:P(u)})]),_:3}))}}),u2=Xr({loader:()=>Av(()=>import(`./TooltipContentImpl-BXW0_wT6.js`).then(e=>e.default),__vite__mapDeps([4,5,2])),suspensible:!1}),d2=Xr({loader:()=>Av(()=>import(`./TooltipContentHoverable-CdV8c6Pv.js`).then(e=>e.default),__vite__mapDeps([6,5,2])),suspensible:!1}),f2=L({__name:`TooltipContent`,props:{forceMount:{type:Boolean,required:!1},ariaLabel:{type:String,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1},side:{type:null,required:!1},sideOffset:{type:Number,required:!1},fallbackAxisSideDirection:{type:String,required:!1},align:{type:null,required:!1},alignOffset:{type:Number,required:!1},avoidCollisions:{type:Boolean,required:!1},collisionBoundary:{type:null,required:!1},collisionPadding:{type:[Number,Object],required:!1},arrowPadding:{type:Number,required:!1},sticky:{type:String,required:!1},hideWhenDetached:{type:Boolean,required:!1},positionStrategy:{type:String,required:!1},updatePositionStrategy:{type:String,required:!1}},emits:[`escapeKeyDown`,`pointerDownOutside`],setup(e,{emit:t}){let n=e,r=t,i=s2(),a=Zg(n,r),{forwardRef:o}=Yg();return(t,n)=>(H(),W(P(W_),{present:e.forceMount||P(i).open.value},{default:F(()=>[(H(),W(R(P(i).disableHoverableContent.value?P(u2):P(d2)),Y({ref:P(o)},P(a)),{default:F(()=>[B(t.$slots,`default`)]),_:3},16))]),_:3},8,[`present`]))}}),p2=L({__name:`TooltipPortal`,props:{to:{type:null,required:!1},disabled:{type:Boolean,required:!1},defer:{type:Boolean,required:!1},forceMount:{type:Boolean,required:!1}},setup(e){let t=e;return(e,n)=>(H(),W(P(W1),he(ro(t)),{default:F(()=>[B(e.$slots,`default`)]),_:3},16))}}),m2=L({__name:`TooltipTrigger`,props:{reference:{type:null,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`button`}},setup(e){let t=e,n=s2(),r=r2();n.contentId||=p_(void 0,`reka-tooltip-content`);let i=L_(n),{forwardRef:a,currentElement:o}=Yg(),s=N(!1),c=N(!1),l=X(()=>n.disabled.value?{}:{click:_,focus:h,pointermove:p,pointerleave:m,pointerdown:f,blur:g});I(o,e=>{n.onTriggerChange(e)},{immediate:!0});let u;function d(){u=setTimeout(()=>{s.value=!1},1)}li(()=>{document.removeEventListener(`pointerup`,d),clearTimeout(u)});function f(){n.open.value&&!n.disableClosingTrigger.value&&n.onClose(),s.value=!0,document.addEventListener(`pointerup`,d,{once:!0})}function p(e){e.pointerType!==`touch`&&!c.value&&!r.isPointerInTransitRef.value&&(n.onTriggerEnter(),c.value=!0)}function m(){n.onTriggerLeave(),c.value=!1}function h(e){s.value||(!n.ignoreNonKeyboardFocus.value||e.target.matches?.(`:focus-visible`))&&n.onOpen()}function g(){n.onClose()}function _(){n.disableClosingTrigger.value||n.onClose()}return(r,s)=>(H(),W(P(E0),{scope:`tooltip`,"as-child":``,reference:e.reference??P(o)},{default:F(()=>[K(P($),Y({ref:P(a),"aria-describedby":P(n).open.value?P(i):void 0,"data-state":P(n).stateAttribute.value,as:e.as,"as-child":t.asChild,type:r.$attrs.type??(!t.asChild&&e.as===`button`?`button`:void 0),"data-grace-area-trigger":``},xi(l.value)),{default:F(()=>[B(r.$slots,`default`)]),_:3},16,[`aria-describedby`,`data-state`,`as`,`as-child`,`type`])]),_:3},8,[`reference`]))}});function h2(e,t){let n=[];for(let r of t(e)??[])n.push(r,...h2(r,t));return n}var[g2,_2]=mf(`TreeRoot`),v2=L({__name:`TreeRoot`,props:{modelValue:{type:null,required:!1},defaultValue:{type:null,required:!1},items:{type:Array,required:!1},expanded:{type:Array,required:!1},defaultExpanded:{type:Array,required:!1},getKey:{type:Function,required:!0},getChildren:{type:Function,required:!1,default:e=>e.children},selectionBehavior:{type:String,required:!1,default:`toggle`},multiple:{type:Boolean,required:!1,skipCheck:!0},dir:{type:String,required:!1},disabled:{type:Boolean,required:!1},propagateSelect:{type:Boolean,required:!1},bubbleSelect:{type:Boolean,required:!1},loop:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`ul`}},emits:[`update:modelValue`,`update:expanded`],setup(e,{emit:t}){let n=e,r=t,{items:i,multiple:a,disabled:o,propagateSelect:s,dir:c,bubbleSelect:l,loop:u}=gn(n),{handleTypeaheadSearch:d}=z_(),f=Gg(c),p=N(),m=N(!1),h=Tf(),g=Qf(n,`modelValue`,r,{defaultValue:n.defaultValue??(a.value?[]:void 0),passive:!0,deep:a.value?2:1}),_=Qf(n,`expanded`,r,{defaultValue:n.defaultExpanded??[],passive:n.expanded===void 0,deep:!0}),{onSelectItem:v,handleMultipleReplace:y}=D_(g,n),b=X(()=>a.value&&Array.isArray(g.value)?g.value.map(e=>n.getKey(e)):[n.getKey(g.value??{})]),x=X(()=>new Set(b.value));function S(e,t,r=1,i){return e.reduce((a,o,s)=>{let c=n.getKey(o),l=n.getChildren(o),u=t.has(c),d={_id:c,value:o,index:s,level:r,parentItem:i,hasChildren:!!l,bind:{value:o,level:r,"aria-setsize":e.length,"aria-posinset":s+1}};return a.push(d),l&&u&&a.push(...S(l,t,r+1,o)),a},[])}let C=X(()=>new Set(_.value)),w=X(()=>S(n.items??[],C.value)),T=[`input`,`textarea`,`select`];function ee(e){let t=e.target;return t?T.includes(t.tagName.toLowerCase())||t.isContentEditable:!1}function te(e){if(!ee(e)){if(m.value)h.trigger(e);else if(e.key.length===1){let t=p.value?.getItems()??[];d(e.key,t)}}}function E(e){if(m.value||ee(e))return;let t=g0[e.key];Bn(()=>{y(t,yf(),p.value?.getItems,w.value.map(e=>e.value))})}function D(e){if(e.parentItem!=null&&Array.isArray(g.value)&&n.multiple){let t=w.value.find(t=>e.parentItem!=null&&n.getKey(t.value)===n.getKey(e.parentItem));t!=null&&(n.getChildren(t.value)?.every(e=>g.value.find(t=>n.getKey(t)===n.getKey(e)))?g.value=[...g.value,t.value]:g.value=g.value.filter(e=>n.getKey(e)!==n.getKey(t.value)),D(t))}}return _2({modelValue:g,selectedKeys:b,selectedKeySet:x,onSelect:e=>{let t=t=>n.getKey(t??{})===n.getKey(e),r=n.multiple&&Array.isArray(g.value)?g.value?.findIndex(t)!==-1:void 0;if(v(e,t),n.bubbleSelect&&n.multiple&&Array.isArray(g.value)){let t=w.value.find(t=>n.getKey(t.value)===n.getKey(e));t!=null&&D(t)}if(n.propagateSelect&&n.multiple&&Array.isArray(g.value)){let t=h2(e,n.getChildren);r?g.value=[...g.value].filter(e=>!t.some(t=>n.getKey(e??{})===n.getKey(t))):g.value=[...g.value,...t]}},expanded:_,expandedKeys:C,onToggle(e){if(!(e&&n.getChildren(e)))return;let t=n.getKey(e)??e;_.value.includes(t)?_.value=_.value.filter(e=>e!==t):_.value=[..._.value,t]},getKey:n.getKey,getChildren:n.getChildren,items:i,expandedItems:w,disabled:o,multiple:a,dir:f,propagateSelect:s,bubbleSelect:l,loop:u,isVirtual:m,virtualKeydownHook:h,handleMultipleReplace:y}),nv(()=>!0),(t,n)=>(H(),W(P(rv),{ref_key:`rovingFocusGroupRef`,ref:p,"as-child":``,orientation:`vertical`,dir:P(f),loop:P(u)&&!m.value},{default:F(()=>[K(P($),{role:`tree`,as:e.as,"as-child":e.asChild,"aria-multiselectable":P(a)?!0:void 0,onKeydown:[te,$s(Zs(E,[`shift`]),[`up`,`down`])]},{default:F(()=>[B(t.$slots,`default`,{flattenItems:w.value,modelValue:P(g),expanded:P(_)})]),_:3},8,[`as`,`as-child`,`aria-multiselectable`,`onKeydown`])]),_:3},8,[`dir`,`loop`]))}}),y2=`tree.select`,b2=`tree.toggle`,x2=L({inheritAttrs:!1,__name:`TreeItem`,props:{value:{type:null,required:!0},level:{type:Number,required:!0},disabled:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:[String,Object,Function],required:!1,default:`li`}},emits:[`select`,`toggle`],setup(e,{expose:t,emit:n}){let r=e,i=n,a=g2(),{getItems:o}=i0(),s=X(()=>!!a.getChildren(r.value)),c=X(()=>{let e=a.getKey(r.value);return a.expandedKeys.value.has(e)}),l=X(()=>{let e=a.getKey(r.value);return a.selectedKeySet.value.has(e)});function u(e){let t=a.getKey(e);return a.multiple.value?a.selectedKeySet.value.has(t):a.modelValue.value.some(e=>a.getKey(e)===t)}let d=X(()=>{if(a.bubbleSelect.value&&s.value&&Array.isArray(a.modelValue.value)){let e=h2(r.value,a.getChildren);return e.some(u)&&!e.every(u)}if(a.propagateSelect.value&&l.value&&s.value&&Array.isArray(a.modelValue.value))return!h2(r.value,a.getChildren).every(u)}),f=X(()=>a.disabled.value||r.disabled);function p(e){if(!f.value&&s.value){if(c.value){let e=o().map(e=>e.ref),t=yf(),n=e.indexOf(t),i=[...e].slice(n).find(e=>Number(e.getAttribute(`data-indent`))===r.level+1);i&&i.focus()}else v(e)}}function m(e){if(!f.value){if(c.value)v(e);else{let e=o().map(e=>e.ref),t=yf(),n=e.indexOf(t),i=[...e].slice(0,n).reverse().find(e=>Number(e.getAttribute(`data-indent`))===r.level-1);i&&i.focus()}}}async function h(e){f.value||(i(`select`,e),e?.defaultPrevented||a.onSelect(r.value))}async function g(e){f.value||(i(`toggle`,e),e?.defaultPrevented||a.onToggle(r.value))}async function _(e){e&&bf(y2,h,{originalEvent:e,value:r.value,isExpanded:c.value,isSelected:l.value})}async function v(e){e&&bf(b2,g,{originalEvent:e,value:r.value,isExpanded:c.value,isSelected:l.value})}return t({isExpanded:c,isSelected:l,isIndeterminate:d,isDisabled:f,handleToggle:()=>a.onToggle(r.value),handleSelect:()=>a.onSelect(r.value)}),(t,n)=>(H(),W(P(av),{"as-child":``,value:e.value,"allow-shift-key":``,focusable:!f.value},{default:F(()=>[K(P($),Y(t.$attrs,{role:`treeitem`,as:e.as,"as-child":e.asChild,"aria-selected":l.value,"aria-expanded":s.value?c.value:void 0,"aria-level":e.level,"aria-disabled":f.value?!0:void 0,"data-indent":e.level,"data-selected":l.value?``:void 0,"data-expanded":c.value?``:void 0,"data-disabled":f.value?``:void 0,onKeydown:[$s(Zs(_,[`self`,`prevent`]),[`enter`,`space`]),n[0]||=$s(Zs(e=>P(a).dir.value===`ltr`?p(e):m(e),[`self`,`prevent`]),[`right`]),n[1]||=$s(Zs(e=>P(a).dir.value===`ltr`?m(e):p(e),[`self`,`prevent`]),[`left`])],onClick:n[2]||=Zs(e=>{_(e),v(e)},[`stop`])}),{default:F(()=>[B(t.$slots,`default`,{isExpanded:c.value,isSelected:l.value,isIndeterminate:d.value,isDisabled:f.value,handleSelect:()=>P(a).onSelect(e.value),handleToggle:()=>P(a).onToggle(e.value)})]),_:3},16,[`as`,`as-child`,`aria-selected`,`aria-expanded`,`aria-level`,`aria-disabled`,`data-indent`,`data-selected`,`data-expanded`,`data-disabled`,`onKeydown`])]),_:3},8,[`value`,`focusable`]))}}),S2={class:`rt-accordion__text`},C2={class:`rt-accordion__label`},w2={key:0,class:`rt-accordion__description`},T2={class:`rt-accordion__panel-inner`},E2={key:0,class:`rt-accordion__divider`},D2={class:`rt-accordion__body`},O2=L({__name:`Accordion`,props:{variant:{default:`outlined`},size:{default:`sm`},expanded:{type:Boolean,default:!1},showDivider:{type:Boolean,default:!1},tintedBody:{type:Boolean,default:!1},label:{},description:{},leadingIcon:{}},emits:[`update:expanded`],setup(e,{emit:t}){let n=t;return(t,r)=>(H(),W(P(i1),{class:j([`rt-accordion`,[`rt-accordion--${e.variant}`,`rt-accordion--${e.size}`,{"rt-accordion--tinted":e.tintedBody}]]),open:e.expanded,"onUpdate:open":r[0]||=e=>n(`update:expanded`,e)},{default:F(()=>[K(P(o1),{class:`rt-accordion__header`},{default:F(()=>[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-accordion__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,S2,[G(`span`,C2,M(e.label),1),e.description?(H(),U(`span`,w2,M(e.description),1)):J(``,!0)]),r[1]||=G(`svg`,{class:`rt-accordion__chevron`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[G(`path`,{d:`M6 9l6 6 6-6`})],-1)]),_:1}),K(P(a1),{"force-mount":``,class:j([`rt-accordion__panel`,{"rt-accordion__panel--open":e.expanded}]),inert:!e.expanded||void 0},{default:F(()=>[G(`div`,T2,[e.showDivider?(H(),U(`div`,E2)):J(``,!0),G(`div`,D2,[B(t.$slots,`default`)])])]),_:3},8,[`class`,`inert`])]),_:3},8,[`class`,`open`]))}}),k2={class:`accordion-list`},A2=L({__name:`Accordion.context`,props:{bound:{}},setup(e){let t=e,n=X(()=>Object.fromEntries(Object.entries(t.bound).filter(([e])=>e!==`expanded`&&e!==`onUpdate:expanded`))),r=N([{label:`Comment modifier ma réservation ?`,description:`Gestion des réservations`,answer:`Rendez-vous dans « Mon agenda », ouvrez l’événement puis choisissez « Modifier ». Les changements sont pris en compte immédiatement.`,open:!0},{label:`Puis-je annuler gratuitement ?`,description:`Conditions d’annulation`,answer:`L’annulation est gratuite jusqu’à 24 h avant le début de l’événement.`,open:!1},{label:`Où trouver mes factures ?`,description:`Paiement et facturation`,answer:`Vos factures sont disponibles dans « Profil », rubrique « Paiements ».`,open:!1},{label:`Comment contacter le support ?`,description:`Aide et contact`,answer:`Écrivez-nous depuis l’onglet « Aide ». Notre équipe vous répond généralement en moins de 24 h.`,open:!1}]);return(t,i)=>(H(),W(tf,{"active-tab":`Profil`,section:`Aide`,title:`Questions fréquentes`,subtitle:`Trouvez rapidement une réponse.`},{content:F(()=>[G(`div`,k2,[K(O2,Y(e.bound,{label:r.value[0].label,description:e.bound.description?r.value[0].description:void 0}),{default:F(()=>[q(M(r.value[0].answer),1)]),_:1},16,[`label`,`description`]),(H(!0),U(V,null,z(r.value.slice(1),t=>(H(),W(O2,Y({key:t.label},{ref_for:!0},n.value,{expanded:t.open,"onUpdate:expanded":e=>t.open=e,label:t.label,description:e.bound.description?t.description:void 0}),{default:F(()=>[q(M(t.answer),1)]),_:2},1040,[`expanded`,`onUpdate:expanded`,`label`,`description`]))),128))])]),_:1}))}}),j2=[`role`],M2={key:0,class:`rt-alert__reveal`},N2={class:`rt-alert__clip`},P2={class:`rt-alert__content`},F2={class:`rt-alert__text`},I2={key:0,class:`rt-alert__title`},L2={key:1,class:`rt-alert__description`},R2={key:0,class:`rt-alert__actions`},z2=[`aria-label`],B2=`M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z`,V2=L({__name:`Alert`,props:{intent:{default:`default`},bordered:{type:Boolean,default:!0},showClose:{type:Boolean,default:!1},title:{},description:{},leadingIcon:{},open:{type:Boolean,default:void 0},closeLabel:{default:`Fermer`}},emits:[`update:open`],setup(e,{emit:t}){let n=e,r=t,i=e=>()=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},e.map(e=>Z(`path`,{d:e,pathLength:1}))),a={default:i([B2,`M12 11.5v5`,`M12 7.75v.01`]),info:i([B2,`M12 11.5v5`,`M12 7.75v.01`]),success:i([B2,`m8 12.5 2.75 2.75L16 9.5`]),warning:i([`M12 3.5 2.5 20h19L12 3.5Z`,`M12 10v4.5`,`M12 17.25v.01`]),danger:i([B2,`M12 7.5v5`,`M12 16.25v.01`])},o=i([`M18 6 6 18`,`m6 6 12 12`]),s=X(()=>n.leadingIcon??a[n.intent]),c=N(n.open??!0);I(()=>n.open,e=>{e!==void 0&&(c.value=e)});let l=()=>{c.value=!1,r(`update:open`,!1)};return(t,n)=>(H(),U(`div`,{class:`rt-alert`,role:e.intent===`danger`?`alert`:`status`},[K(Yo,{name:`rt-alert__motion`},{default:F(()=>[c.value?(H(),U(`div`,M2,[G(`div`,N2,[G(`div`,{class:j([`rt-alert__box`,[`rt-alert__box--${e.intent}`,{"rt-alert__box--bordered":e.bordered}]])},[(H(),W(R(s.value),{class:`rt-alert__icon`,"aria-hidden":`true`})),G(`div`,P2,[G(`div`,F2,[e.title?(H(),U(`p`,I2,M(e.title),1)):J(``,!0),e.description?(H(),U(`p`,L2,M(e.description),1)):J(``,!0)]),t.$slots.actions?(H(),U(`div`,R2,[B(t.$slots,`actions`)])):J(``,!0)]),e.showClose?(H(),U(`button`,{key:0,type:`button`,class:`rt-alert__close`,"aria-label":e.closeLabel,onClick:l},[K(P(o))],8,z2)):J(``,!0)],2)])])):J(``,!0)]),_:3})],8,j2))}}),H2=L({__name:`Alert.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{section:`Atelier`,title:`Cet après-midi`,subtitle:`Cinq ponts, une voiture en attente.`},{content:F(()=>[K(V2,he(ro(e.bound)),{actions:F(()=>[K(Id,{size:`sm`,variant:`outlined`,label:`Placer au pont\xA03`})]),_:1},16),n[0]||=G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`Pont 2`),G(`span`,null,`2 voitures`)],-1),n[1]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`13:00`),G(`div`,null,[G(`strong`,null,`Renault Clio`),G(`small`,null,`4 pneus · Inès`)])],-1),n[2]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`14:15`),G(`div`,null,[G(`strong`,null,`Dacia Sandero`),G(`small`,null,`Freins · Karim`)])],-1)]),_:1}))}}),U2={class:`mobile-section-title`},W2=L({__name:`AppBar.context`,props:{bound:{}},setup(e){let t=N(0);return(n,r)=>(H(),W(tf,{title:`Vidange et filtres`,subtitle:`Jeudi 10 décembre, 9 h 30, Norauto Lille–Englos`},{appbar:F(()=>[K(zd,Y(e.bound,{title:String(e.bound.title??``),onBack:r[0]||=e=>t.value++}),{actions:F(()=>[K(Id,{variant:`ghost`,"icon-only":``,"leading-icon":P(Gc),label:`Rechercher`},null,8,[`leading-icon`])]),_:1},16,[`title`])]),content:F(()=>[G(`div`,U2,[r[1]||=G(`strong`,null,`Votre rendez-vous`,-1),G(`span`,null,M(t.value)+` retour`+M(t.value>1?`s`:``),1)]),(H(),U(V,null,z([[`09:30`,`Dépôt du véhicule`],[`10:15`,`Vidange et filtres`],[`11:00`,`Restitution`]],([e,t])=>G(`div`,{key:e,class:`agenda-row`},[G(`span`,null,M(e),1),G(`div`,null,[G(`strong`,null,M(t),1),r[2]||=G(`small`,null,`Atelier 2`,-1)])])),64))]),_:1}))}}),G2={class:`count-list`},K2={class:`count-row`},q2=L({__name:`Badge.context`,props:{bound:{}},setup(e){let t=[{label:`Devis en attente`,hint:`À relancer cette semaine`,count:12,intent:`default`},{label:`Bons en retard`,hint:`Créneau dépassé`,count:2,intent:`danger`},{label:`Bons terminés`,hint:`Aujourd'hui`,count:128,intent:`success`}];return(n,r)=>(H(),W(tf,{"active-tab":`Activité`,section:`Atelier`,title:`À traiter`,subtitle:`Ce qui attend une action de votre part.`},{content:F(()=>[G(`div`,G2,[G(`div`,K2,[r[0]||=G(`div`,null,[G(`strong`,null,`Bons à affecter`),G(`small`,null,`Sans technicien`)],-1),K(Vd,Y(e.bound,{count:e.bound.count??4}),null,16,[`count`])]),(H(),U(V,null,z(t,t=>G(`div`,{key:t.label,class:`count-row`},[G(`div`,null,[G(`strong`,null,M(t.label),1),G(`small`,null,M(t.hint),1)]),K(Vd,{variant:e.bound.variant,size:e.bound.size,intent:t.intent,count:t.count},null,8,[`variant`,`size`,`intent`,`count`])])),64))])]),_:1}))}}),J2={class:`rt-day-strip__text`},Y2={key:0,class:`rt-day-strip__sublabel`},X2={class:`rt-day-strip__date`},Z2={key:0,"aria-hidden":`true`},Q2={key:0,class:`rt-day-strip__badge`},$2=L({__name:`DayStrip`,props:{modelValue:{},format:{default:`day/month/year`},numeric:{type:Boolean,default:!1},fill:{type:Boolean,default:!1},showDayName:{type:Boolean,default:!0},showSublabel:{type:Boolean,default:!0},showBadge:{type:Boolean,default:!1},start:{},count:{default:5},today:{},items:{},locale:{default:`fr-FR`},ariaLabel:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=e=>{let[t=1970,n=1,r=1]=e.split(`-`).map(Number);return new Date(Date.UTC(t,n-1,r))},a=e=>e.toISOString().slice(0,10),o=(e,t)=>new Intl.DateTimeFormat(n.locale,{...t,timeZone:`UTC`}).format(e),s=e=>e.charAt(0).toLocaleUpperCase(n.locale)+e.slice(1),c=X(()=>n.format===`year`?`year`:n.format===`month/year`?`month`:`day`),l=e=>new Date(Date.UTC(e.getUTCFullYear(),c.value===`year`?0:e.getUTCMonth(),c.value===`day`?e.getUTCDate():1)),u=(e,t)=>{let n=new Date(e);return c.value===`day`?n.setUTCDate(n.getUTCDate()+t):c.value===`month`?n.setUTCMonth(n.getUTCMonth()+t):n.setUTCFullYear(n.getUTCFullYear()+t),n},d=(e,t)=>{let n=t.getUTCFullYear()-e.getUTCFullYear();return c.value===`year`?n:c.value===`month`?n*12+t.getUTCMonth()-e.getUTCMonth():Math.round((t.getTime()-e.getTime())/864e5)},f=X(()=>l(n.today?i(n.today):new Date)),p=X(()=>new Intl.RelativeTimeFormat(n.locale,{numeric:`auto`})),m=e=>a(l(i(e))),h=X(()=>{let e=l(i(n.start)),t=new Map((n.items??[]).map(e=>[m(e.date),e])),r=c.value===`day`,h=n.format!==`day/month`;return Array.from({length:n.count},(i,l)=>{let m=u(e,l),g=a(m);return{value:g,parts:(n.numeric?[r&&o(m,{day:`2-digit`}),c.value!==`year`&&o(m,{month:`2-digit`}),h&&o(m,{year:`numeric`})]:[r&&n.showDayName&&s(o(m,{weekday:`long`})),r&&o(m,{day:`numeric`}),c.value!==`year`&&s(o(m,{month:`long`})),h&&o(m,{year:`numeric`})]).filter(e=>!!e),sublabel:s(p.value.format(d(f.value,m),c.value)),badge:t.get(g)?.badge,disabled:t.get(g)?.disabled}})}),g=X(()=>n.modelValue?m(n.modelValue):void 0),_=N(),v=N({left:0,width:0,ready:!1}),y=()=>{let e=_.value?.$el,t=e?.querySelector(`[role="tab"][data-state="active"]`);!e||!t?v.value={...v.value,width:0}:(v.value={left:t.offsetLeft,width:t.offsetWidth,ready:!0},e.scrollWidth>e.clientWidth&&typeof e.scrollTo==`function`&&e.scrollTo({left:t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,behavior:window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}))},b;return oi(async()=>{await Bn(),y(),typeof ResizeObserver<`u`&&_.value&&(b=new ResizeObserver(y),b.observe(_.value.$el))}),li(()=>b?.disconnect()),I(()=>[g.value,h.value,n.showSublabel,n.showBadge,n.fill],async()=>{await Bn(),y()},{deep:!0}),(t,n)=>(H(),W(P(Yy),{"as-child":``,"model-value":g.value,"onUpdate:modelValue":n[0]||=e=>r(`update:modelValue`,String(e))},{default:F(()=>[K(P(e2),{ref_key:`list`,ref:_,class:j([`rt-day-strip`,{"rt-day-strip--numeric":e.numeric,"rt-day-strip--fill":e.fill,"rt-day-strip--ready":v.value.ready}]),"aria-label":e.ariaLabel},{default:F(()=>[G(`span`,{class:`rt-day-strip__indicator`,"aria-hidden":`true`,style:A({width:`${v.value.width}px`,transform:`translateX(${v.value.left}px)`})},null,4),(H(!0),U(V,null,z(h.value,t=>(H(),W(P(t2),{key:t.value,class:`rt-day-strip__item`,value:t.value,disabled:t.disabled},{default:F(()=>[G(`span`,J2,[e.showSublabel?(H(),U(`span`,Y2,M(t.sublabel),1)):J(``,!0),G(`span`,X2,[(H(!0),U(V,null,z(t.parts,(n,r)=>(H(),U(V,{key:r},[e.numeric&&r>0?(H(),U(`span`,Z2,`/`)):J(``,!0),G(`span`,null,M(n),1),q(M(e.numeric||r===t.parts.length-1?``:` `),1)],64))),128))])]),e.showBadge&&t.badge!==void 0?(H(),U(`span`,Q2,M(t.badge),1)):J(``,!0)]),_:2},1032,[`value`,`disabled`]))),128))]),_:1},8,[`class`,`aria-label`])]),_:1},8,[`model-value`]))}}),e4=[`aria-checked`,`aria-label`,`disabled`],t4={class:`rt-switch__knob`},n4={key:0,class:`rt-switch__icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},r4=[`d`],i4={key:0,class:`rt-switch__label`},a4=`M5 12.5l5 5L19 7`,o4=`M6 6l12 12M18 6L6 18`,s4=L({__name:`Switch`,props:{size:{default:`sm`},modelValue:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},labelPosition:{default:`end`},boldLabel:{type:Boolean,default:!1},fill:{type:Boolean,default:!1},label:{},showLabel:{type:Boolean,default:!0},showIcon:{type:Boolean,default:!0}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=()=>r(`update:modelValue`,!n.modelValue);return(t,n)=>(H(),U(`label`,{class:j([`rt-switch`,[`rt-switch--${e.size}`,`rt-switch--${e.labelPosition}`,{"rt-switch--bold":e.boldLabel,"rt-switch--fill":e.fill,"rt-switch--disabled":e.disabled}]])},[G(`button`,{type:`button`,role:`switch`,class:`rt-switch__control`,"aria-checked":e.modelValue,"aria-label":e.showLabel?void 0:e.label,disabled:e.disabled,onClick:i},[G(`span`,t4,[e.showIcon?(H(),U(`svg`,n4,[G(`path`,{d:e.modelValue?a4:o4},null,8,r4)])):J(``,!0)])],8,e4),e.showLabel?(H(),U(`span`,i4,M(e.label),1)):J(``,!0)],2))}}),c4={class:`rt-tab-bar__text`},l4={class:`rt-tab-bar__label`},u4={key:0,class:`rt-tab-bar__sublabel`},d4={key:1,class:`rt-tab-bar__badge`},f4=L({__name:`TabBar`,props:{variant:{default:`primary`},modelValue:{},showIcon:{type:Boolean,default:!1},showBadge:{type:Boolean,default:!1},showSublabel:{type:Boolean,default:!1},fill:{type:Boolean,default:!1},items:{},ariaLabel:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=N(),a=N({left:0,width:0,ready:!1}),o=()=>{let e=i.value?.$el.querySelector(`[role="tab"][data-state="active"]`);a.value=e?{left:e.offsetLeft,width:e.offsetWidth,ready:!0}:{...a.value,width:0};let t=i.value?.$el;t&&e&&t.scrollWidth>t.clientWidth&&typeof t.scrollTo==`function`&&t.scrollTo({left:e.offsetLeft-(t.clientWidth-e.offsetWidth)/2,behavior:window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})},s;return oi(async()=>{await Bn(),o(),typeof ResizeObserver<`u`&&i.value&&(s=new ResizeObserver(o),s.observe(i.value.$el))}),li(()=>s?.disconnect()),I(()=>[n.modelValue,n.items,n.showIcon,n.showBadge,n.showSublabel,n.fill],async()=>{await Bn(),o()},{deep:!0}),(t,n)=>(H(),W(P(Yy),{"as-child":``,"model-value":e.modelValue,"onUpdate:modelValue":n[0]||=e=>r(`update:modelValue`,String(e))},{default:F(()=>[K(P(e2),{ref_key:`list`,ref:i,class:j([`rt-tab-bar`,[`rt-tab-bar--${e.variant}`,{"rt-tab-bar--fill":e.fill,"rt-tab-bar--ready":a.value.ready}]]),"aria-label":e.ariaLabel},{default:F(()=>[G(`span`,{class:`rt-tab-bar__indicator`,"aria-hidden":`true`,style:A({width:`${a.value.width}px`,transform:`translateX(${a.value.left}px)`})},null,4),(H(!0),U(V,null,z(e.items,t=>(H(),W(P(t2),{key:t.value,class:`rt-tab-bar__item`,value:t.value,disabled:t.disabled},{default:F(()=>[e.showIcon&&t.icon?(H(),W(R(t.icon),{key:0,class:`rt-tab-bar__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,c4,[G(`span`,l4,M(t.label),1),e.showSublabel&&t.sublabel?(H(),U(`span`,u4,M(t.sublabel),1)):J(``,!0)]),e.showBadge&&t.badge!==void 0?(H(),U(`span`,d4,M(t.badge),1)):J(``,!0)]),_:2},1032,[`value`,`disabled`]))),128))]),_:1},8,[`class`,`aria-label`])]),_:1},8,[`model-value`]))}}),p4=L({__name:`Tag`,props:{intent:{default:`default`},variant:{default:`soft`},size:{default:`xs`},label:{},leadingIcon:{}},setup(e){return(t,n)=>(H(),U(`span`,{class:j([`rt-tag`,[`rt-tag--${e.intent}`,`rt-tag--${e.variant}`,`rt-tag--${e.size}`]])},[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-tag__icon`,"aria-hidden":`true`})):J(``,!0),q(` `+M(e.label),1)],2))}}),m4={key:`accueil`,class:`app-page`},h4={class:`app-card`},g4={class:`app-card__top`},_4={class:`app-row`},v4={class:`app-row__text`},y4={class:`rt-text-caption-400-caption-medium app-meta app-muted`},b4={class:`app-actions`},x4={class:`app-card`},S4={class:`app-row`},C4={class:`app-icon`},w4={class:`app-stats`},T4={class:`rt-text-caption-400-caption-medium app-muted`},E4={class:`rt-text-caption-400-caption-medium app-muted`},D4={class:`app-shortcuts`},O4={class:`app-icon`},k4={class:`rt-text-caption-500-caption-medium`},A4={class:`app-section`},j4={class:`rt-text-caption-400-caption-medium app-muted`},M4={class:`rt-text-body-700-body-small app-time`},N4={class:`app-row__text`},P4={class:`rt-text-body-700-body-small`},F4={class:`rt-text-caption-400-caption-medium app-muted`},I4={key:0,class:`app-empty`},L4={class:`app-icon`},R4={class:`app-row__text`},z4={class:`rt-text-body-700-body-small`},B4={class:`rt-text-caption-400-caption-medium app-muted`},V4={class:`app-amount`},H4={key:0,class:`rt-text-body-700-body-small`},U4={key:`profil`,class:`app-page`},W4={class:`app-card app-card--row`},G4={class:`app-card`},K4={class:`app-card app-card--row`},q4={class:`app-icon`},J4=L({__name:`BottomNav.context`,props:{bound:{}},setup(e){let t=[{value:`accueil`,label:`Accueil`,icon:Ic,title:`Bonjour, Camille`,subtitle:`Votre Peugeot 208 est à jour.`},{value:`agenda`,label:`Agenda`,icon:bc,badge:3,title:`Votre agenda`,subtitle:`Trois rendez-vous cette semaine.`},{value:`activite`,label:`Activité`,icon:hc,title:`Votre activité`,subtitle:`Factures, devis et entretiens.`},{value:`profil`,label:`Profil`,icon:Qc,title:`Votre profil`,subtitle:`Vos véhicules et vos préférences.`}],n=N(`agenda`),r=X(()=>t.find(e=>e.value===n.value)??t[0]),i=[{label:`Rendez-vous`,icon:xc},{label:`Devis`,icon:Pc},{label:`Pneus`,icon:Oc}],a={"2026-12-07":[{time:`09:30`,title:`Révision constructeur`,place:`Norauto Lille-Englos`,status:`confirmed`}],"2026-12-08":[],"2026-12-09":[{time:`14:00`,title:`Montage de 4 pneus`,place:`Norauto Lomme`,status:`confirmed`},{time:`16:30`,title:`Géométrie`,place:`Norauto Lomme`,status:`pending`}],"2026-12-10":[],"2026-12-11":[]},o=Object.entries(a).map(([e,t])=>({date:e,badge:t.length})),s=N(`2026-12-09`),c=X(()=>a[s.value]??[]),l=[{value:`factures`,label:`Factures`,badge:1},{value:`devis`,label:`Devis`},{value:`entretiens`,label:`Entretiens`}],u=N(`factures`),d={factures:[{title:`Montage de 4 pneus`,meta:`2 déc. 2026`,amount:`412,00 €`,tag:`À régler`,intent:`warning`},{title:`Vidange et filtres`,meta:`14 oct. 2026`,amount:`89,90 €`,tag:`Payée`,intent:`success`},{title:`Plaquettes avant`,meta:`3 juin 2026`,amount:`129,00 €`,tag:`Payée`,intent:`success`}],devis:[{title:`Distribution`,meta:`Valable jusqu'au 20 déc.`,amount:`640,00 €`,tag:`En attente`,intent:`info`},{title:`Climatisation`,meta:`Expiré le 1er nov.`,amount:`79,00 €`,tag:`Expiré`,intent:`default`}],entretiens:[{title:`Révision constructeur`,meta:`48 200 km · 14 oct. 2026`,tag:`Fait`,intent:`success`},{title:`Contrôle technique`,meta:`À passer avant mars 2027`,tag:`À prévoir`,intent:`warning`}]},f=N(!0),p=N(!1);return(a,m)=>(H(),W(tf,{"solid-header":n.value===`agenda`||n.value===`activite`,title:r.value.title,subtitle:r.value.subtitle},yi({appbar:F(()=>[m[5]||=G(`span`,{hidden:``},null,-1)]),header:F(()=>[K(Xd,{title:r.value.title,subtitle:r.value.subtitle,level:2},{actions:F(()=>[K(Id,{variant:`ghost`,"icon-only":``,"leading-icon":P(yc),label:`Notifications`},null,8,[`leading-icon`])]),_:1},8,[`title`,`subtitle`])]),content:F(()=>[K(Yo,{name:`app-page`,mode:`out-in`},{default:F(()=>[n.value===`accueil`?(H(),U(`div`,m4,[G(`section`,h4,[G(`div`,g4,[m[6]||=G(`span`,{class:`rt-text-overline-overline app-muted`},`Prochain rendez-vous`,-1),K(p4,{intent:`success`,label:`Confirmé`})]),G(`div`,_4,[m[10]||=G(`span`,{class:`app-date`,"aria-hidden":`true`},[G(`strong`,{class:`rt-text-body-700-body-large`},`9`),G(`span`,{class:`rt-text-caption-500-caption-medium`},`déc.`)],-1),G(`div`,v4,[m[8]||=G(`strong`,{class:`rt-text-body-700-body-medium`},`Montage de 4 pneus`,-1),m[9]||=G(`span`,{class:`rt-text-body-400-body-small app-muted`},`Mercredi 9 décembre, 14:00`,-1),G(`span`,y4,[K(P(Rc),{"aria-hidden":`true`}),m[7]||=q(`Norauto Lomme `,-1)])])]),G(`div`,b4,[K(Id,{variant:`outlined`,size:`sm`,label:`Déplacer`}),K(Id,{size:`sm`,label:`Voir le détail`,"trailing-icon":P(Ec)},null,8,[`trailing-icon`])])]),G(`section`,x4,[G(`div`,S4,[G(`span`,C4,[K(P(Cc),{"aria-hidden":`true`})]),m[11]||=G(`div`,{class:`app-row__text`},[G(`strong`,{class:`rt-text-body-700-body-small`},`Peugeot 208`),G(`span`,{class:`rt-text-caption-400-caption-medium app-muted`},`AB-123-CD`)],-1),K(p4,{intent:`info`,variant:`outlined`,label:`À jour`})]),G(`dl`,w4,[G(`div`,null,[G(`dt`,T4,[K(P(Fc),{"aria-hidden":`true`}),m[12]||=q(`Kilométrage `,-1)]),m[13]||=G(`dd`,{class:`rt-text-body-700-body-small`},`48 200 km`,-1)]),G(`div`,null,[G(`dt`,E4,[K(P(qc),{"aria-hidden":`true`}),m[14]||=q(`Contrôle technique `,-1)]),m[15]||=G(`dd`,{class:`rt-text-body-700-body-small`},`Mars 2027`,-1)])])]),G(`div`,D4,[(H(),U(V,null,z(i,e=>G(`button`,{key:e.label,type:`button`,class:`app-shortcut`},[G(`span`,O4,[(H(),W(R(e.icon),{"aria-hidden":`true`}))]),G(`span`,k4,M(e.label),1)])),64))])])):n.value===`agenda`?(H(),U(`div`,{key:`agenda-${s.value}`,class:`app-page`},[G(`div`,A4,[m[16]||=G(`strong`,{class:`rt-text-body-700-body-small`},`Ce jour-là`,-1),G(`span`,j4,M(c.value.length)+` rendez-vous `,1)]),(H(!0),U(V,null,z(c.value,e=>(H(),U(`article`,{key:e.time,class:`app-card app-card--row`},[G(`span`,M4,M(e.time),1),G(`div`,N4,[G(`strong`,P4,M(e.title),1),G(`span`,F4,M(e.place),1)]),K(p4,{intent:e.status===`confirmed`?`success`:`warning`,label:e.status===`confirmed`?`Confirmé`:`En attente`},null,8,[`intent`,`label`])]))),128)),c.value.length===0?(H(),U(`div`,I4,[G(`span`,L4,[K(P($c),{"aria-hidden":`true`})]),m[17]||=G(`strong`,{class:`rt-text-body-700-body-small`},`Rien de prévu ce jour-là`,-1),m[18]||=G(`span`,{class:`rt-text-caption-400-caption-medium app-muted`},` Un créneau se réserve en deux minutes. `,-1),K(Id,{variant:`outlined`,size:`sm`,label:`Prendre rendez-vous`})])):J(``,!0)])):n.value===`activite`?(H(),U(`div`,{key:`activite-${u.value}`,class:`app-page`},[(H(!0),U(V,null,z(d[u.value],e=>(H(),U(`article`,{key:e.title,class:`app-card app-card--row`},[G(`div`,R4,[G(`strong`,z4,M(e.title),1),G(`span`,B4,M(e.meta),1)]),G(`div`,V4,[e.amount?(H(),U(`strong`,H4,M(e.amount),1)):J(``,!0),K(p4,{intent:e.intent,label:e.tag},null,8,[`intent`,`label`])])]))),128))])):(H(),U(`div`,U4,[G(`section`,W4,[m[19]||=G(`span`,{class:`app-avatar rt-text-body-700-body-small`,"aria-hidden":`true`},`CM`,-1),m[20]||=G(`div`,{class:`app-row__text`},[G(`strong`,{class:`rt-text-body-700-body-small`},`Camille Martin`),G(`span`,{class:`rt-text-caption-400-caption-medium app-muted`},` camille.martin@exemple.fr `)],-1),K(Id,{variant:`ghost`,size:`sm`,label:`Modifier`})]),G(`section`,G4,[m[21]||=G(`strong`,{class:`rt-text-body-700-body-small`},`Préférences`,-1),K(s4,{modelValue:f.value,"onUpdate:modelValue":m[2]||=e=>f.value=e,fill:``,"label-position":`start`,label:`Rappels par SMS`},null,8,[`modelValue`]),K(s4,{modelValue:p.value,"onUpdate:modelValue":m[3]||=e=>p.value=e,fill:``,"label-position":`start`,label:`Offres par e-mail`},null,8,[`modelValue`])]),G(`section`,K4,[G(`span`,q4,[K(P(Cc),{"aria-hidden":`true`})]),m[22]||=G(`div`,{class:`app-row__text`},[G(`strong`,{class:`rt-text-body-700-body-small`},`Peugeot 208`),G(`span`,{class:`rt-text-caption-400-caption-medium app-muted`},` AB-123-CD · véhicule principal `)],-1),K(P(Ec),{class:`app-chevron`,"aria-hidden":`true`})])]))]),_:1})]),nav:F(()=>[K(Kd,Y(e.bound,{modelValue:n.value,"onUpdate:modelValue":m[4]||=e=>n.value=e,items:t}),null,16,[`modelValue`])]),_:2},[n.value===`agenda`||n.value===`activite`?{name:`default`,fn:F(()=>[n.value===`agenda`?(H(),W($2,{key:0,modelValue:s.value,"onUpdate:modelValue":m[0]||=e=>s.value=e,fill:``,"show-badge":``,"show-sublabel":!1,format:`day/month`,numeric:``,start:`2026-12-07`,today:`2026-12-07`,items:P(o),"aria-label":`Jour`},null,8,[`modelValue`,`items`])):(H(),W(f4,{key:1,modelValue:u.value,"onUpdate:modelValue":m[1]||=e=>u.value=e,fill:``,"show-badge":``,items:l,"aria-label":`Type de document`},null,8,[`modelValue`]))]),key:`0`}:void 0]),1032,[`solid-header`,`title`,`subtitle`]))}}),Y4={class:`button-actions`},X4=L({__name:`Button.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Réservation`,title:`Atelier planification`,subtitle:`Confirmez votre place pour cet événement.`},{content:F(()=>[n[0]||=G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`Récapitulatif`),G(`span`,null,`Étape 2 sur 3`)],-1),n[1]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`14:30`),G(`div`,null,[G(`strong`,null,`Atelier planification`),G(`small`,null,`Paris · 45 min`)])],-1),n[2]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`1 place`),G(`div`,null,[G(`strong`,null,`Camille Martin`),G(`small`,null,`Tarif standard · Gratuit`)])],-1),G(`div`,Y4,[K(Id,Y(e.bound,{label:e.bound.label??`Label`}),null,16,[`label`]),K(Id,{variant:`ghost`,size:e.bound.size,label:`Retour`},null,8,[`size`])])]),_:1}))}}),Z4=[`aria-label`],Q4=[`placeholder`,`aria-label`,`value`],$4={key:1,class:`rt-date-nav__value`,"aria-live":`polite`},e3={key:2,class:`rt-date-nav__badge`},t3=L({__name:`DateNav`,props:{variant:{default:`outlined`},bordered:{type:Boolean,default:!1},active:{type:Boolean,default:!1},granularity:{default:`day`},numeric:{type:Boolean,default:!1},editable:{type:Boolean,default:!1},fill:{type:Boolean,default:!1},modelValue:{},end:{},badge:{},tag:{},calendar:{type:Boolean,default:!0},min:{},max:{},locale:{default:`fr-FR`},previousLabel:{default:`Période précédente`},nextLabel:{default:`Période suivante`},ariaLabel:{}},emits:[`update:modelValue`,`update:end`,`open`],setup(e,{emit:t}){let n=e=>t=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,...t},[Z(`path`,{d:e})]),r=n(`m15 18-6-6 6-6`),i=n(`m9 18 6-6-6-6`),a=e,o=t,s=e=>{let[t=1970,n=1,r=1]=e.split(`-`).map(Number);return new Date(Date.UTC(t,n-1,r))},c=e=>e.toISOString().slice(0,10),l=(e,t)=>new Intl.DateTimeFormat(a.locale,{...t,timeZone:`UTC`}).format(e),u=e=>e.charAt(0).toLocaleUpperCase(a.locale)+e.slice(1),d=(e,t=!1)=>a.granularity===`year`?l(e,{year:`numeric`}):a.granularity===`month`?a.numeric?l(e,{month:`2-digit`,year:`numeric`}):u(l(e,t?{month:`long`}:{month:`long`,year:`numeric`})):a.numeric?l(e,{day:`2-digit`,month:`2-digit`,year:`2-digit`}):l(e,t?{day:`numeric`,month:`long`}:{day:`numeric`,month:`long`,year:`numeric`}),f=X(()=>{let e=s(a.modelValue);if(!a.end)return d(e);let t=s(a.end),n=e.getUTCFullYear()===t.getUTCFullYear();return`${d(e,n&&!a.numeric)} - ${d(t)}`}),p=X(()=>{if(!a.end)return 1;let e=s(a.modelValue),t=s(a.end),n=t.getUTCFullYear()-e.getUTCFullYear();return a.granularity===`year`?n+1:a.granularity===`month`?n*12+t.getUTCMonth()-e.getUTCMonth()+1:Math.round((t.getTime()-e.getTime())/864e5)+1}),m=(e,t)=>{let n=s(e);if(a.granularity===`day`)n.setUTCDate(n.getUTCDate()+t);else{let e=n.getUTCDate();n.setUTCDate(1),a.granularity===`month`?n.setUTCMonth(n.getUTCMonth()+t):n.setUTCFullYear(n.getUTCFullYear()+t);let r=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+1,0)).getUTCDate();n.setUTCDate(Math.min(e,r))}return c(n)},h=e=>({start:m(a.modelValue,e*p.value),end:a.end?m(a.end,e*p.value):void 0}),g=X(()=>!a.min||h(-1).start>=a.min),_=X(()=>{let e=h(1);return!a.max||(e.end??e.start)<=a.max}),v=e=>{let t=h(e);o(`update:modelValue`,t.start),t.end&&o(`update:end`,t.end)},y=X(()=>a.editable&&a.numeric&&a.granularity===`day`&&a.end===void 0),b=X(()=>{let e=new Intl.DateTimeFormat(a.locale,{day:`2-digit`,month:`2-digit`,year:`2-digit`,timeZone:`UTC`}).formatToParts(s(`2026-08-13`));return{order:e.filter(e=>e.type!==`literal`).map(e=>e.type),separator:e.find(e=>e.type===`literal`)?.value??`/`}}),x={day:`jj`,month:`mm`,year:`aa`},S=X(()=>b.value.order.map(e=>x[e]).join(b.value.separator)),C=N(f.value);I(f,e=>C.value=e);let w=e=>{let t=e.target,n=t.value.replace(/\D/g,``).slice(0,6);C.value=[n.slice(0,2),n.slice(2,4),n.slice(4,6)].filter(Boolean).join(b.value.separator),t.value=C.value},T=()=>{let e=C.value.replace(/\D/g,``);if(e.length!==6)return;let t=Object.fromEntries(b.value.order.map((t,n)=>[t,Number(e.slice(n*2,n*2+2))])),n=new Date(Date.UTC(2e3+(t.year??0),(t.month??1)-1,t.day??1));if(n.getUTCMonth()!==(t.month??1)-1||n.getUTCDate()!==t.day)return;let r=c(n);return a.min&&r<a.min||a.max&&r>a.max?void 0:r},ee=()=>{let e=T();e&&e!==a.modelValue?o(`update:modelValue`,e):C.value=f.value},te=e=>{if(e.key===`Enter`)ee(),E.value=!1;else if(e.key===`Escape`)C.value=f.value,E.value=!1;else if(e.key===`ArrowUp`||e.key===`ArrowDown`){e.preventDefault();let t=e.key===`ArrowUp`?1:-1;(t>0?_.value:g.value)&&v(t)}},E=N(!1),D=N(),ne=()=>D.value?.querySelector(`.rt-date-nav__display`),O=()=>{o(`open`),a.calendar&&(E.value=!E.value)},re=e=>{let t=e.detail?.originalEvent?.target;t instanceof Node&&ne()?.contains(t)&&e.preventDefault()},ie=e=>{e.preventDefault();let t=ne();(t?.querySelector(`input`)??t)?.focus()},k=N({});I(E,e=>{e&&(k.value={start:a.modelValue,end:a.end})});let ae=e=>{a.end===void 0?(o(`update:modelValue`,e),E.value=!1):k.value={...k.value,start:e}},oe=e=>{k.value={...k.value,end:e},e&&k.value.start&&(o(`update:modelValue`,k.value.start),o(`update:end`,e),E.value=!1)};return(t,n)=>(H(),U(`div`,{ref_key:`root`,ref:D,class:j([`rt-date-nav`,[`rt-date-nav--${e.variant}`,{"rt-date-nav--bordered":e.bordered,"rt-date-nav--active":e.active,"rt-date-nav--fill":e.fill}]]),role:`group`,"aria-label":e.ariaLabel},[K(Id,{class:`rt-date-nav__button`,variant:e.variant,size:`sm`,"icon-only":``,"leading-icon":P(r),disabled:!g.value,label:e.previousLabel,onClick:n[0]||=e=>v(-1)},null,8,[`variant`,`leading-icon`,`disabled`,`label`]),K(P(xv),{open:E.value,"onUpdate:open":n[5]||=e=>E.value=e},{default:F(()=>[K(P(Sv),{as:!y.value&&e.active?`button`:`div`,class:j([`rt-date-nav__display`,{"rt-date-nav__display--editable":y.value,"rt-date-nav__display--badge":e.badge!==void 0&&e.badge!==``,"rt-date-nav__display--tag":e.tag&&(e.badge===void 0||e.badge===``)}]),type:!y.value&&e.active?`button`:void 0,"aria-haspopup":!y.value&&e.active&&e.calendar?`dialog`:void 0,"aria-expanded":!y.value&&e.active&&e.calendar?E.value:void 0,onClick:n[3]||=t=>!y.value&&e.active&&O()},{default:F(()=>[y.value?(H(),U(`input`,{key:0,class:`rt-date-nav__value rt-date-nav__input`,type:`text`,inputmode:`numeric`,autocomplete:`off`,placeholder:S.value,"aria-label":`Date (${S.value})`,value:C.value,onInput:w,onFocus:n[1]||=t=>e.active&&e.calendar&&(E.value=!0),onClick:n[2]||=t=>e.active&&e.calendar&&(E.value=!0),onBlur:ee,onKeydown:te},null,40,Q4)):(H(),U(`span`,$4,M(f.value),1)),e.badge!==void 0&&e.badge!==``?(H(),U(`span`,e3,M(e.badge),1)):e.tag?(H(),W(p4,{key:3,intent:`info`,variant:e.active?`ghost`:`soft`,size:`sm`,label:e.tag},null,8,[`variant`,`label`])):J(``,!0)]),_:1},8,[`as`,`class`,`type`,`aria-haspopup`,`aria-expanded`]),e.active&&e.calendar?(H(),W(P(Pv),{key:0},{default:F(()=>[K(P(Nv),{class:`rt-date-nav__calendar`,"side-offset":8,"aria-label":`Choisir une date`,onOpenAutoFocus:n[4]||=e=>y.value&&e.preventDefault(),onCloseAutoFocus:ie,onInteractOutside:re},{default:F(()=>[K(c3,{size:`sm`,selection:e.end===void 0?`single`:`range`,granularity:e.granularity,"model-value":k.value.start,end:k.value.end,min:e.min,max:e.max,locale:e.locale,"onUpdate:modelValue":ae,"onUpdate:end":oe},null,8,[`selection`,`granularity`,`model-value`,`end`,`min`,`max`,`locale`])]),_:1})]),_:1})):J(``,!0)]),_:1},8,[`open`]),K(Id,{class:`rt-date-nav__button`,variant:e.variant,size:`sm`,"icon-only":``,"leading-icon":P(i),disabled:!_.value,label:e.nextLabel,onClick:n[6]||=e=>v(1)},null,8,[`variant`,`leading-icon`,`disabled`,`label`])],10,Z4))}}),n3={key:0,class:`rt-calendar__today`,"aria-hidden":`true`},r3=[`aria-label`],i3=[`aria-label`,`aria-pressed`,`aria-current`,`disabled`,`tabindex`,`onClick`,`onKeydown`],a3={key:0,class:`rt-calendar__today`,"aria-hidden":`true`},o3=12,s3=3,c3=L({__name:`Calendar`,props:{size:{default:`md`},selection:{default:`single`},granularity:{default:`day`},modelValue:{},end:{},today:{},min:{},max:{},locale:{default:`fr-FR`},ariaLabel:{default:`Calendrier`}},emits:[`update:modelValue`,`update:end`],setup(e,{emit:t}){let n=e,r=t,i=e=>e.toISOString().slice(0,10),a=(e,t=0,n=1)=>i(new Date(Date.UTC(e,t,n))),o=(e,t)=>new Intl.DateTimeFormat(n.locale,{...t,timeZone:`UTC`}).format(e),s=e=>e.charAt(0).toLocaleUpperCase(n.locale)+e.slice(1),c=(e,t)=>t===`day`?e:t===`month`?`${e.slice(0,7)}-01`:`${e.slice(0,4)}-01-01`,l=e=>Math.floor(e/o3)*o3,u=X(()=>n.today??i(new Date)),d=N(n.granularity);I(()=>n.granularity,e=>d.value=e);let f=N(c(n.modelValue??u.value,`month`));I(()=>n.modelValue,e=>e&&(f.value=c(e,`month`)));let p=X(()=>Number(f.value.slice(0,4))),m=X(()=>Number(f.value.slice(5,7))-1),h=X(()=>l(p.value)),g=(e,t)=>!!(n.min&&e<c(n.min,t)||n.max&&e>c(n.max,t)),_=(e,t)=>{let r=n.modelValue&&c(n.modelValue,t),i=n.selection===`range`&&n.end?c(n.end,t):r;return!r||!i?`default`:e===r||e===i?`selected`:e>r&&e<i?`in-range`:`default`},v=(e,t,n,r,i=!1)=>({value:e,label:n,name:r,outside:i,state:_(e,t),today:e===c(u.value,t),disabled:g(e,t)}),y=X(()=>d.value===`year`?Array.from({length:o3},(e,t)=>{let n=a(h.value+t);return v(n,`year`,n.slice(0,4),n.slice(0,4))}):d.value===`month`?Array.from({length:12},(e,t)=>{let n=new Date(Date.UTC(p.value,t,1));return v(i(n),`month`,s(o(n,{month:`short`})),s(o(n,{month:`long`,year:`numeric`})))}):[]),b=X(()=>n.selection===`range`?{Root:Vv,Grid:Wv,Head:Kv,Body:Gv,Row:qv,HeadCell:Jv,Cell:Hv,Trigger:Uv}:{Root:G0,Grid:J0,Head:X0,Body:Y0,Row:Z0,HeadCell:Q0,Cell:K0,Trigger:q0}),x=e=>e?Nm(e):void 0,S=X(()=>n.selection===`range`?{start:x(n.modelValue),end:x(n.end)}:x(n.modelValue)),C=e=>s(e.slice(0,2)),w=e=>e&&(f.value=c(e.toString(),`month`)),T=N(!1),ee=!1,te=()=>{T.value=!0,ee=!1,window.setTimeout(()=>T.value=!1)},E=e=>{if(n.selection===`single`){e&&r(`update:modelValue`,String(e));return}let t=e;t?.start&&t.end&&(ee=!0,r(`update:modelValue`,t.start.toString()),r(`update:end`,t.end.toString()))},D=e=>{e&&T.value&&window.setTimeout(()=>{ee||(r(`update:modelValue`,e.toString()),r(`update:end`,void 0))})},ne=e=>{if(!e.disabled){if(d.value!==n.granularity)f.value=d.value===`year`?a(Number(e.value.slice(0,4)),m.value):c(e.value,`month`),d.value=d.value===`year`&&n.granularity===`day`?`month`:n.granularity;else{if(n.selection===`single`)return r(`update:modelValue`,e.value);!n.modelValue||n.end?(r(`update:modelValue`,e.value),r(`update:end`,void 0)):e.value<n.modelValue?(r(`update:end`,n.modelValue),r(`update:modelValue`,e.value)):r(`update:end`,e.value)}}},O=X(()=>d.value===`day`?{granularity:`month`,value:f.value,end:void 0,labels:[`Mois précédent`,`Mois suivant`]}:d.value===`month`?{granularity:`year`,value:a(p.value),end:void 0,labels:[`Année précédente`,`Année suivante`]}:{granularity:`year`,value:a(h.value),end:a(h.value+o3-1),labels:[`Période précédente`,`Période suivante`]}),re=(e,t=!1)=>{if(!e)return;let n=Number(e.slice(0,4));return d.value===`day`?c(e,`month`):d.value===`month`?a(n):a(t?l(n)+o3-1:l(n))},ie=e=>f.value=a(Number(e.slice(0,4)),d.value===`day`?Number(e.slice(5,7))-1:m.value),k=()=>d.value=d.value===`day`?`month`:`year`,ae=N(),oe=X(()=>{let e=y.value,t=t=>e.findIndex(e=>t(e)&&!e.disabled),n=t(e=>e.state===`selected`&&!e.outside);if(n>=0)return n;let r=t(e=>e.today&&!e.outside);return r>=0?r:t(e=>!e.outside)}),se=async(e,t)=>{let n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:s3}[e.key];if(!n)return;e.preventDefault();let r=t+n;r<0||r>=y.value.length||(await Bn(),ae.value?.querySelectorAll(`button`)[r]?.focus())};return(t,n)=>(H(),U(`div`,{class:j([`rt-calendar`,[`rt-calendar--${e.size}`,`rt-calendar--${d.value}`]])},[K(t3,{variant:`ghost`,fill:``,active:d.value!==`year`,calendar:!1,granularity:O.value.granularity,"model-value":O.value.value,end:O.value.end,min:re(e.min),max:re(e.max,!0),locale:e.locale,"previous-label":O.value.labels[0],"next-label":O.value.labels[1],"onUpdate:modelValue":ie,onOpen:k},null,8,[`active`,`granularity`,`model-value`,`end`,`min`,`max`,`locale`,`previous-label`,`next-label`]),d.value===`day`?(H(),W(R(b.value.Root),{key:0,class:`rt-calendar__days`,"model-value":S.value,placeholder:x(f.value),"min-value":x(e.min),"max-value":x(e.max),locale:e.locale,"week-starts-on":1,"weekday-format":`short`,"prevent-deselect":``,"calendar-label":e.ariaLabel,onClickCapture:te,onKeydownCapture:te,"onUpdate:modelValue":E,"onUpdate:startValue":D,"onUpdate:placeholder":w},{default:F(({grid:e,weekDays:t})=>[(H(!0),U(V,null,z(e,e=>(H(),W(R(b.value.Grid),{key:e.value.toString(),class:`rt-calendar__table`},{default:F(()=>[(H(),W(R(b.value.Head),null,{default:F(()=>[(H(),W(R(b.value.Row),null,{default:F(()=>[(H(!0),U(V,null,z(t,e=>(H(),W(R(b.value.HeadCell),{key:e,class:`rt-calendar__weekday`},{default:F(()=>[q(M(C(e)),1)]),_:2},1024))),128))]),_:2},1024))]),_:2},1024)),(H(),W(R(b.value.Body),null,{default:F(()=>[(H(!0),U(V,null,z(e.rows,(t,n)=>(H(),W(R(b.value.Row),{key:n},{default:F(()=>[(H(!0),U(V,null,z(t,t=>(H(),W(R(b.value.Cell),{key:t.toString(),date:t},{default:F(()=>[(H(),W(R(b.value.Trigger),{class:j([`rt-calendar__cell`,{"rt-calendar__cell--selected":_(t.toString(),`day`)===`selected`,"rt-calendar__cell--in-range":_(t.toString(),`day`)===`in-range`,"rt-calendar__cell--outside":t.month!==e.value.month}]),day:t,month:e.value,"aria-pressed":_(t.toString(),`day`)===`selected`,"aria-current":t.toString()===u.value?`date`:void 0},{default:F(()=>[q(M(t.day)+` `,1),t.toString()===u.value?(H(),U(`span`,n3)):J(``,!0)]),_:2},1032,[`class`,`day`,`month`,`aria-pressed`,`aria-current`]))]),_:2},1032,[`date`]))),128))]),_:2},1024))),128))]),_:2},1024))]),_:2},1024))),128))]),_:1},40,[`model-value`,`placeholder`,`min-value`,`max-value`,`locale`,`calendar-label`])):(H(),U(`div`,{key:1,ref_key:`grid`,ref:ae,class:`rt-calendar__grid`,role:`group`,"aria-label":e.ariaLabel},[(H(!0),U(V,null,z(y.value,(e,t)=>(H(),U(`button`,{key:e.value,type:`button`,class:j([`rt-calendar__cell`,{"rt-calendar__cell--selected":e.state===`selected`,"rt-calendar__cell--in-range":e.state===`in-range`}]),"aria-label":e.name,"aria-pressed":e.state===`selected`,"aria-current":e.today?`date`:void 0,disabled:e.disabled,tabindex:t===oe.value?0:-1,onClick:t=>ne(e),onKeydown:e=>se(e,t)},[q(M(e.label)+` `,1),e.today?(H(),U(`span`,a3)):J(``,!0)],42,i3))),128))],8,r3))],2))}}),l3={class:`calendar-scene`},u3={class:`calendar-scene__summary`},d3=L({__name:`Calendar.context`,props:{bound:{}},setup(e){let t=e,n=N(`2026-08-18`),r=N(t.bound.selection===`range`?`2026-08-21`:void 0),i=e=>new Intl.DateTimeFormat(`fr-FR`,{dateStyle:`full`,timeZone:`UTC`}).format(new Date(`${e}T00:00:00Z`)),a=X(()=>t.bound.selection===`range`?r.value?`Du ${i(n.value)} au ${i(r.value)}`:`Choisissez la date de fin.`:i(n.value));return(t,i)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Réservation`,title:`Choisir une date`,subtitle:`Norauto Lille–Englos · Révision constructeur`},{content:F(()=>[G(`div`,l3,[K(c3,Y(e.bound,{modelValue:n.value,"onUpdate:modelValue":i[0]||=e=>n.value=e,end:r.value,"onUpdate:end":i[1]||=e=>r.value=e,today:`2026-08-13`}),null,16,[`modelValue`,`end`]),G(`p`,u3,M(a.value),1)])]),_:1}))}}),f3={key:0,class:`rt-card__header`},p3={key:0,class:`rt-card__icon`,"aria-hidden":`true`},m3={key:1,class:`rt-card__text`},h3=[`href`],g3={key:0,class:`rt-card__subtitle`},_3={key:2,class:`rt-card__actions`},v3={key:1,class:`rt-card__body`},y3={key:2,class:`rt-card__footer`},b3=L({__name:`Card`,props:{size:{default:`lg`},bordered:{type:Boolean,default:!1},showDivider:{type:Boolean,default:!1},title:{},subtitle:{},leadingIcon:{},href:{},level:{default:2}},setup(e){return(t,n)=>(H(),U(`div`,{class:j([`rt-card`,[`rt-card--${e.size}`,{"rt-card--bordered":e.bordered,"rt-card--divided":e.showDivider,"rt-card--link":e.href&&e.title}]])},[e.title||t.$slots.actions?(H(),U(`div`,f3,[e.leadingIcon?(H(),U(`span`,p3,[(H(),W(R(e.leadingIcon)))])):J(``,!0),e.title?(H(),U(`div`,m3,[(H(),W(R(`h${e.level}`),{class:`rt-card__title`},{default:F(()=>[e.href?(H(),U(`a`,{key:0,href:e.href,class:`rt-card__link`},M(e.title),9,h3)):(H(),U(V,{key:1},[q(M(e.title),1)],64))]),_:1})),e.subtitle?(H(),U(`p`,g3,M(e.subtitle),1)):J(``,!0)])):J(``,!0),t.$slots.actions?(H(),U(`div`,_3,[B(t.$slots,`actions`)])):J(``,!0)])):J(``,!0),t.$slots.default?(H(),U(`div`,v3,[B(t.$slots,`default`)])):J(``,!0),t.$slots.footer?(H(),U(`div`,y3,[B(t.$slots,`footer`)])):J(``,!0)],2))}}),x3=L({__name:`Card.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{section:`Mon garage`,title:`Peugeot 208`,subtitle:`AB-123-CD, 48\xA0200\xA0km`},{content:F(()=>[K(b3,Y(e.bound,{href:`#/card`}),{actions:F(()=>[K(p4,{label:`Confirmé`,intent:`success`})]),default:F(()=>[n[0]||=G(`p`,null,`Prête vers 11\xA0h\xA030. 89,90\xA0€ à régler au retrait.`,-1)]),_:1},16),n[1]||=G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`Entretien passé`)],-1),n[2]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`Mars`),G(`div`,null,[G(`strong`,null,`Deux pneus avant`),G(`small`,null,`Norauto Lomme · 244,80\xA0€`)])],-1)]),_:1}))}}),S3={key:0,class:`rt-checkbox__body`},C3={class:`rt-checkbox__text`},w3={class:`rt-checkbox__label`},T3=[`id`],E3=[`id`],D3={key:0,class:`rt-checkbox__count`},O3=L({__name:`Checkbox`,props:{variant:{default:`card`},size:{default:`md`},modelValue:{type:Boolean,default:!1},indeterminate:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},invalid:{type:Boolean,default:!1},labelPosition:{default:`end`},fill:{type:Boolean,default:!1},required:{type:Boolean,default:!1},label:{},description:{},count:{},errorMessage:{},ariaLabel:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=e=>()=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Z(`path`,{d:e,pathLength:1})),a=i(`M20 6 9 17l-5-5`),o=i(`M5 12h14`),s=X(()=>[`rt-checkbox--${n.variant}`,`rt-checkbox--${n.size}`,{"rt-checkbox--start":n.labelPosition===`start`,"rt-checkbox--fill":n.fill,"rt-checkbox--invalid":n.invalid,"rt-checkbox--disabled":n.disabled}]),c=Vr(),l=X(()=>[n.label&&n.description?`${c}-description`:``,n.label&&n.invalid&&n.errorMessage?`${c}-error`:``].filter(Boolean).join(` `)||void 0);return(t,n)=>(H(),U(`label`,{class:j([`rt-checkbox`,s.value])},[K(P(_v),{class:`rt-checkbox__control`,"model-value":e.indeterminate?`indeterminate`:e.modelValue,disabled:e.disabled,required:e.required,"aria-label":e.label?void 0:e.ariaLabel,"aria-invalid":e.invalid||void 0,"aria-describedby":l.value,"onUpdate:modelValue":n[0]||=e=>r(`update:modelValue`,e===!0)},{default:F(()=>[K(P(vv),{class:`rt-checkbox__mark`},{default:F(()=>[e.indeterminate?(H(),W(P(o),{key:0})):(H(),W(P(a),{key:1}))]),_:1})]),_:1},8,[`model-value`,`disabled`,`required`,`aria-label`,`aria-invalid`,`aria-describedby`]),e.label?(H(),U(`span`,S3,[G(`span`,C3,[G(`span`,w3,M(e.label),1),e.description?(H(),U(`span`,{key:0,id:`${P(c)}-description`,class:`rt-checkbox__description`},M(e.description),9,T3)):J(``,!0),e.invalid&&e.errorMessage?(H(),U(`span`,{key:1,id:`${P(c)}-error`,class:`rt-checkbox__error`},M(e.errorMessage),9,E3)):J(``,!0)]),e.count===void 0?J(``,!0):(H(),U(`span`,D3,M(e.count),1))])):J(``,!0)],2))}}),k3={class:`question-card`},A3={class:`choice-list`},j3=L({__name:`Checkbox.context`,props:{bound:{}},setup(e){let t=e,n=X(()=>Object.fromEntries(Object.entries(t.bound).filter(([e])=>[`variant`,`size`,`labelPosition`,`fill`].includes(e)))),r=N([{label:`Garder un véhicule de courtoisie`,description:`Selon disponibilité du centre.`,on:!1},{label:`Recevoir la facture par e-mail`,description:`À l’adresse de votre compte.`,on:!0}]);return(t,i)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Rendez-vous`,title:`Options du rendez-vous`,subtitle:`Vidange et filtres, jeudi 10 décembre`},{content:F(()=>[G(`section`,k3,[i[0]||=G(`div`,{class:`question-card__head`},[G(`strong`,null,`Que souhaitez-vous en plus ?`),G(`span`,null,`Plusieurs choix possibles, sans supplément.`)],-1),G(`div`,A3,[K(O3,he(ro(e.bound)),null,16),(H(!0),U(V,null,z(r.value,e=>(H(),W(O3,Y({key:e.label},{ref_for:!0},n.value,{modelValue:e.on,"onUpdate:modelValue":t=>e.on=t,label:e.label,description:e.description}),null,16,[`modelValue`,`onUpdate:modelValue`,`label`,`description`]))),128))])])]),_:1}))}}),M3=[`data-state`,`data-disabled`],N3={key:0,class:`rt-checkbox__mark`},P3=L({__name:`CheckboxMark`,props:{size:{default:`md`},checked:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(e){return(t,n)=>(H(),U(`span`,{class:j([`rt-checkbox rt-checkbox--mark`,`rt-checkbox--${e.size}`]),"aria-hidden":`true`},[G(`span`,{class:`rt-checkbox__control`,"data-state":e.checked?`checked`:`unchecked`,"data-disabled":e.disabled?``:void 0},[e.checked?(H(),U(`span`,N3,[...n[0]||=[G(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[G(`path`,{d:`M20 6 9 17l-5-5`,pathLength:`1`})],-1)]])):J(``,!0)],8,M3)],2))}}),F3={class:`mobile-section-title`},I3={key:0,class:`mobile-empty`},L3=`2026-08-13`,R3=L({__name:`DateNav.context`,props:{bound:{}},setup(e){let t=e,n=N(L3),r=X(()=>n.value===L3?t.bound.tag:void 0),i={"2026-08-12":[[`10:00`,`Contrôle technique`,`Norauto Lomme`],[`16:15`,`Pose d’attelage`,`Norauto Lille–Englos`]],"2026-08-13":[[`09:30`,`Révision constructeur`,`Norauto Lille–Englos`],[`11:00`,`Montage de pneus`,`Norauto Lomme`],[`14:30`,`Contrôle des freins`,`Norauto Lille–Englos`]],"2026-08-14":[[`08:45`,`Vidange`,`Norauto Lomme`]]},a=X(()=>i[n.value]??[]);return(t,i)=>(H(),W(tf,{"active-tab":`Agenda`,"solid-header":``,section:`Atelier`,title:`Mes rendez-vous`,subtitle:`Passez d’un jour à l’autre avec les flèches.`},{content:F(()=>[G(`div`,F3,[i[1]||=G(`strong`,null,`Ce jour`,-1),G(`span`,null,M(a.value.length)+` rendez-vous`,1)]),(H(!0),U(V,null,z(a.value,([e,t,n])=>(H(),U(`div`,{key:t,class:`agenda-row`},[G(`span`,null,M(e),1),G(`div`,null,[G(`strong`,null,M(t),1),G(`small`,null,M(n),1)])]))),128)),a.value.length?J(``,!0):(H(),U(`p`,I3,`Aucun rendez-vous ce jour-là.`))]),default:F(()=>[K(t3,Y(e.bound,{modelValue:n.value,"onUpdate:modelValue":i[0]||=e=>n.value=e,end:void 0,tag:r.value,min:`2026-08-10`}),null,16,[`modelValue`,`tag`])]),_:1}))}}),z3={class:`mobile-section-title`},B3=L({__name:`DayStrip.context`,props:{bound:{}},setup(e){let t={"2026-10-12":[`09:30`,`11:00`,`14:30`,`16:00`],"2026-10-13":[`08:45`,`10:15`],"2026-10-14":[],"2026-10-15":[`09:00`,`13:30`,`17:15`],"2026-10-16":[`11:45`]},n=Object.entries(t).map(([e,t])=>({date:e,badge:t.length,disabled:t.length===0})),r=N(`2026-10-12`),i=X(()=>t[r.value]??[]);return(t,a)=>(H(),W(tf,{"active-tab":`Agenda`,"solid-header":``,section:`Réservation`,title:`Choisir un créneau`,subtitle:`Norauto Lille–Englos · Révision constructeur`},{content:F(()=>[G(`div`,z3,[a[1]||=G(`strong`,null,`Créneaux libres`,-1),G(`span`,null,M(i.value.length)+` disponibles`,1)]),(H(!0),U(V,null,z(i.value,e=>(H(),U(`div`,{key:e,class:`agenda-row`},[G(`span`,null,M(e),1),a[2]||=G(`div`,null,[G(`strong`,null,`Révision constructeur`),G(`small`,null,`Environ 1 h 30`)],-1)]))),128))]),default:F(()=>[K($2,Y(e.bound,{modelValue:r.value,"onUpdate:modelValue":a[0]||=e=>r.value=e,start:`2026-10-12`,today:`2026-10-12`,items:P(n),"aria-label":`Jour du rendez-vous`}),null,16,[`modelValue`,`items`])]),_:1}))}}),V3={class:`rt-drawer__header`},H3=[`aria-label`],U3={class:`rt-drawer__heading`},W3={key:1,class:`rt-drawer__footer`},G3=768,K3=`[role="option"],[role="menuitem"],[role="menuitemradio"],[role="menuitemcheckbox"],[role="tab"],[role="checkbox"],[role="radio"],[role="switch"],[role="link"],[role="treeitem"],[tabindex]:not([tabindex="-1"])`,q3=L({inheritAttrs:!1,__name:`Drawer`,props:{side:{default:`auto`},open:{type:Boolean,default:void 0},showHandle:{type:Boolean,default:!0},showBack:{type:Boolean,default:!1},showClose:{type:Boolean,default:!0},title:{},description:{},backLabel:{default:`Retour`},closeLabel:{default:`Fermer`}},emits:[`update:open`,`back`],setup(e,{emit:t}){let n=e,r=t,i=e=>t=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,...t},e.map(e=>Z(`path`,{d:e}))),a=i([`M18 6 6 18`,`m6 6 12 12`]),o=i([`m15 18-6-6 6-6`]),s=N(n.open??!1);I(()=>n.open,e=>{e!==void 0&&(s.value=e)});let c=N(s.value),l=e=>{c.value=!1,s.value=e,r(`update:open`,e)},u=Ei(),d=sn();I(s,e=>{if(!e||u.trigger)return;let t=document.activeElement;d.value=t instanceof HTMLElement&&t!==document.body?t:void 0});let f=N(),p=N(),m=N(!1),h=N(!0),g=()=>{h.value=(p.value?.clientWidth??window.innerWidth)>=G3};oi(()=>{p.value=f.value?.closest(`[data-rt-boundary]`)??void 0,g(),m.value=!0,window.addEventListener(`resize`,g)}),li(()=>window.removeEventListener(`resize`,g));let _=e=>{let t=e.detail?.originalEvent?.target;p.value&&!(t instanceof Node&&p.value.contains(t))&&e.preventDefault()},v=e=>{e.target?.closest(K3)&&e.stopPropagation()},y=X(()=>n.side===`auto`?h.value?`right`:`bottom`:n.side);return(t,n)=>(H(),U(V,null,[G(`span`,{ref_key:`anchor`,ref:f,hidden:``},null,512),m.value?(H(),W(P(gy),{key:0,open:s.value,modal:!p.value,"swipe-direction":y.value===`bottom`?`down`:`right`,"onUpdate:open":l},{default:F(()=>[t.$slots.trigger?(H(),W(P(Ky),{key:0,"as-child":``},{default:F(()=>[B(t.$slots,`trigger`)]),_:3})):J(``,!0),K(P(Wy),{to:p.value},{default:F(()=>[p.value?s.value?(H(),U(`div`,{key:1,class:`rt-drawer__overlay rt-drawer__overlay--contained`,"data-state":`open`,"aria-hidden":`true`,onClick:n[0]||=e=>l(!1)})):J(``,!0):(H(),W(P(Uy),{key:0,class:`rt-drawer__overlay`})),K(P(zy),Y({class:[`rt-drawer`,[`rt-drawer--${y.value}`,{"rt-drawer--contained":p.value}]],"initial-focus":!c.value&&void 0,"final-focus":d.value,onInteractOutside:_},{...e.description?{}:{"aria-describedby":void 0},...t.$attrs}),{default:F(()=>[e.showHandle&&y.value===`bottom`?(H(),W(P(Vy),{key:0,class:`rt-drawer__handle`})):J(``,!0),G(`header`,V3,[e.showBack?(H(),U(`button`,{key:0,type:`button`,class:`rt-drawer__action`,"aria-label":e.backLabel,onClick:n[1]||=e=>r(`back`)},[K(P(o))],8,H3)):J(``,!0),G(`div`,U3,[K(P(Gy),{class:`rt-drawer__title`},{default:F(()=>[q(M(e.title),1)]),_:1}),e.description?(H(),W(P(By),{key:0,class:`rt-drawer__description`},{default:F(()=>[q(M(e.description),1)]),_:1})):J(``,!0)]),e.showClose?(H(),W(P(_y),{key:1,class:`rt-drawer__action`,"aria-label":e.closeLabel},{default:F(()=>[K(P(a))]),_:1},8,[`aria-label`])):J(``,!0)]),G(`div`,{class:`rt-drawer__body`,onPointerdown:v},[B(t.$slots,`default`)],32),t.$slots.footer?(H(),U(`footer`,W3,[B(t.$slots,`footer`)])):J(``,!0)]),_:3},16,[`initial-focus`,`final-focus`,`class`])]),_:3},8,[`to`])]),_:3},8,[`open`,`modal`,`swipe-direction`])):J(``,!0)],64))}}),J3={class:`filter-bar`},Y3=L({__name:`Drawer.context`,props:{bound:{},slots:{}},setup(e){let t=N(!0);return(n,r)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Atelier`,title:`Bons de travaux`,subtitle:`12 bons à traiter aujourd'hui`},{content:F(()=>[G(`div`,J3,[K(Id,{label:`Trier`,variant:`outlined`,size:`sm`,onClick:r[0]||=e=>t.value=!0})]),r[2]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`08:30`),G(`div`,null,[G(`strong`,null,`Vidange et filtres`),G(`small`,null,`Clio V · AB-123-CD`)])],-1),r[3]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`09:15`),G(`div`,null,[G(`strong`,null,`Plaquettes avant`),G(`small`,null,`308 · EF-456-GH`)])],-1),r[4]||=G(`div`,{class:`agenda-row`},[G(`span`,null,`10:00`),G(`div`,null,[G(`strong`,null,`Pneus hiver`),G(`small`,null,`Kangoo · JK-789-LM`)])],-1),K(q3,{open:t.value,"onUpdate:open":r[1]||=e=>t.value=e,side:e.bound.side,"show-handle":e.bound.showHandle,"show-back":e.bound.showBack,"show-close":e.bound.showClose,title:e.bound.title,description:e.bound.description},yi({default:F(()=>[(H(),W(R(e.slots.default)))]),_:2},[e.slots.footer?{name:`footer`,fn:F(()=>[(H(),W(R(e.slots.footer)))]),key:`0`}:void 0]),1032,[`open`,`side`,`show-handle`,`show-back`,`show-close`,`title`,`description`])]),_:1}))}}),X3={key:0,class:`rt-empty-state__media`},Z3={class:`rt-empty-state__text`},Q3={key:0,class:`rt-empty-state__description`},$3={key:1,class:`rt-empty-state__actions`},e6=L({__name:`EmptyState`,props:{size:{default:`lg`},title:{},description:{},leadingIcon:{},level:{default:2}},setup(e){return(t,n)=>(H(),U(`div`,{class:j([`rt-empty-state`,`rt-empty-state--${e.size}`])},[t.$slots.media||e.leadingIcon?(H(),U(`div`,X3,[B(t.$slots,`media`,{},()=>[(H(),W(R(e.leadingIcon),{class:`rt-empty-state__icon`,"aria-hidden":`true`}))])])):J(``,!0),G(`div`,Z3,[(H(),W(R(`h${e.level}`),{class:`rt-empty-state__title`},{default:F(()=>[q(M(e.title),1)]),_:1})),e.description?(H(),U(`p`,Q3,M(e.description),1)):J(``,!0)]),t.$slots.actions?(H(),U(`div`,$3,[B(t.$slots,`actions`)])):J(``,!0)],2))}}),t6={class:`empty-day`,viewBox:`0 0 240 96`,fill:`none`,"aria-hidden":`true`},n6=[`y`],r6=[`d`],i6=L({__name:`EmptyState.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{section:`Agenda`,title:`Jeudi 31 décembre`,subtitle:`Norauto Lomme`},{content:F(()=>[K(e6,Y(e.bound,{title:String(e.bound.title??``)}),{media:F(()=>[(H(),U(`svg`,t6,[(H(),U(V,null,z([`9\xA0h`,`10\xA0h`,`11\xA0h`],(e,t)=>G(`g`,{key:e},[G(`text`,{x:`0`,y:19+t*36},M(e),9,n6),G(`path`,{d:`M44 ${14+t*36}H240`},null,8,r6)])),64)),n[0]||=G(`rect`,{x:`52`,y:`55`,width:`180`,height:`26`,rx:`8`,pathLength:`24`},null,-1),n[1]||=G(`path`,{class:`empty-day__plus`,d:`M142 62v12M136 68h12`},null,-1)]))]),actions:F(()=>[K(Id,{label:`Ajouter un rendez-vous`}),K(Id,{variant:`ghost`,label:`Voir demain`})]),_:1},16,[`title`])]),_:1}))}}),a6=[`aria-label`,`aria-invalid`],o6={class:`rt-radio__box`},s6=[`name`,`checked`,`disabled`,`onChange`],c6=[`data-state`,`data-disabled`],l6={key:0,class:`rt-radio__dot`},u6={class:`rt-radio__body`},d6={class:`rt-radio__text`},f6={class:`rt-radio__label`},p6={key:0,class:`rt-radio__description`},m6={key:0,class:`rt-radio__count`},h6=L({__name:`Radio`,props:{variant:{default:`card`},size:{default:`md`},modelValue:{default:void 0},disabled:{type:Boolean,default:!1},invalid:{type:Boolean,default:!1},labelPosition:{default:`end`},fill:{type:Boolean,default:!1},items:{default:()=>[]},ariaLabel:{default:`Choix`}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=Vr(),a=X(()=>[`rt-radio--${n.variant}`,`rt-radio--${n.size}`,{"rt-radio--start":n.labelPosition===`start`,"rt-radio--fill":n.fill,"rt-radio--invalid":n.invalid}]);return(t,n)=>(H(),U(`div`,{class:j([`rt-radio`,a.value]),role:`radiogroup`,"aria-label":e.ariaLabel,"aria-invalid":e.invalid||void 0},[(H(!0),U(V,null,z(e.items,t=>(H(),U(`label`,{key:t.value,class:j([`rt-radio__item`,{"rt-radio--disabled":e.disabled||t.disabled}])},[G(`span`,o6,[G(`input`,{class:`rt-radio__input`,type:`radio`,name:P(i),checked:e.modelValue===t.value,disabled:e.disabled||t.disabled,onChange:e=>r(`update:modelValue`,t.value)},null,40,s6),G(`span`,{class:`rt-radio__control`,"data-state":e.modelValue===t.value?`checked`:`unchecked`,"data-disabled":e.disabled||t.disabled?``:void 0},[e.modelValue===t.value?(H(),U(`span`,l6)):J(``,!0)],8,c6)]),G(`span`,u6,[G(`span`,d6,[G(`span`,f6,M(t.label),1),t.description?(H(),U(`span`,p6,M(t.description),1)):J(``,!0)]),t.count===void 0?J(``,!0):(H(),U(`span`,m6,M(t.count),1))])],2))),128))],10,a6))}}),g6=[`disabled`,`aria-pressed`],_6={class:`rt-filter-select__value`},v6={key:2,class:`rt-filter-select__chevron`,"aria-hidden":`true`},y6={class:`rt-filter-select__value`},b6={key:1,class:`rt-filter-select__badge`,"aria-hidden":`true`},x6={class:`rt-filter-select__chevron`,"aria-hidden":`true`},S6=[`aria-label`],C6={key:0,class:`rt-filter-select__header`},w6={class:`rt-filter-select__title`},T6={key:0,class:`rt-filter-select__total`},E6=[`aria-label`],D6=[`aria-label`],O6=4,k6=768,A6=8,j6=L({inheritAttrs:!1,__name:`FilterSelect`,props:{size:{default:`sm`},multiple:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},dismissible:{type:Boolean,default:!1},showHeader:{type:Boolean,default:!1},panel:{default:`auto`},modelValue:{type:[String,Array,Boolean]},open:{type:Boolean,default:void 0},label:{},leadingIcon:{},badge:{},badgeIntent:{default:`info`},items:{default:()=>[]},clearLabel:{default:`Effacer le filtre`},closeLabel:{default:`Fermer`},resetLabel:{default:`Réinitialiser`},applyLabel:{default:`Appliquer`}},emits:[`update:modelValue`,`update:open`],setup(e,{emit:t}){let n=L({inheritAttrs:!1,setup(e,{attrs:t,slots:n}){return()=>Z(Pv,null,()=>Z(Nv,t,()=>[n.default?.(),n.footer&&Z(`div`,{class:`rt-filter-select__footer`},n.footer())]))}}),r=e,i=t,a=e=>t=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,...t},e.map(e=>Z(`path`,{d:e}))),o=a([`m6 9 6 6 6-6`]),s=a([`M18 6 6 18`,`m6 6 12 12`]),c=X(()=>r.modelValue===void 0||r.modelValue===``||typeof r.modelValue==`boolean`?[]:Array.isArray(r.modelValue)?r.modelValue:[r.modelValue]),l=X(()=>r.items.filter(e=>c.value.includes(e.value))),u=X(()=>r.items.length<=1),d=X(()=>u.value&&!r.items.length?r.modelValue===!0:l.value.length>0),f=()=>{let e=r.items[0];e?r.multiple?i(`update:modelValue`,d.value?[]:[e.value]):i(`update:modelValue`,d.value?void 0:e.value):i(`update:modelValue`,!d.value)},p=X(()=>!u.value&&!r.multiple&&l.value[0]?l.value[0].label:r.label),m=X(()=>d.value&&!u.value?`${r.label} : ${l.value.map(e=>e.label).join(`, `)}`:r.label),h=X(()=>r.items.some(e=>e.count!==void 0)?r.items.reduce((e,t)=>e+(t.count??0),0):void 0),g=N(),_=N(),v={sm:`md`,md:`lg`,lg:`xl`},y=X(()=>r.multiple&&d.value&&!u.value?void 0:r.badge??(u.value?r.items[0]?.count:void 0)),b=N(r.open??!1);I(()=>r.open,e=>{e!==void 0&&(b.value=e)});let x=e=>{b.value=e,i(`update:open`,e)},S=N([]),C=N(),w=N(!1),T=N(!1);I(b,e=>{e&&(S.value=[...c.value],C.value=void 0,_.value=g.value?.closest(`[data-rt-boundary]`)??void 0,T.value=typeof window<`u`&&(_.value?.clientWidth??window.innerWidth)<k6)},{immediate:!0});let ee=[`ArrowDown`,`ArrowUp`,`ArrowLeft`,`ArrowRight`],te=e=>{w.value?C.value=e:(i(`update:modelValue`,e),x(!1))},E=e=>{if(w.value=ee.includes(e.key),e.key!==`Enter`)return;let t=e.target;if(r.multiple){let n=t.closest(`[role="checkbox"]`);if(!n)return;e.preventDefault(),n.click()}else if(t.matches(`input[type="radio"]`)){e.preventDefault();let n=[...e.currentTarget.querySelectorAll(`input[type=radio]`)],i=C.value??r.items?.[n.indexOf(t)]?.value;w.value=!1,i&&te(i)}},D=(e,t)=>{S.value=t?[...S.value,e]:S.value.filter(t=>t!==e)},ne=()=>{i(`update:modelValue`,[...S.value]),x(!1)},O=()=>i(`update:modelValue`,r.multiple?[]:void 0),re=X(()=>r.panel===`drawer`||r.panel===`auto`&&T.value),ie=X(()=>re.value?{open:b.value,title:r.label,closeLabel:r.closeLabel,"onUpdate:open":x}:{class:[`rt-filter-select__panel`,`rt-filter-select__panel--${r.size}`],align:`start`,sideOffset:O6,collisionBoundary:_.value,collisionPadding:A6,"aria-label":r.label}),k=X(()=>re.value?`lg`:r.size),ae=X(()=>re.value||r.size===`lg`?`md`:`sm`);return(t,r)=>u.value?(H(),U(`span`,Y({key:0,class:[`rt-filter-select rt-filter-select--toggle`,{[`rt-filter-select--${e.size}`]:!0,"rt-filter-select--selected":d.value,"rt-filter-select--dismissible":e.dismissible,"rt-filter-select--disabled":e.disabled}]},t.$attrs),[G(`button`,{type:`button`,class:`rt-filter-select__trigger`,disabled:e.disabled,"aria-pressed":d.value,onClick:f},[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-filter-select__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,_6,M(e.label),1),y.value===void 0?J(``,!0):(H(),W(Vd,{key:1,count:y.value,intent:e.badgeIntent,size:v[e.size]},null,8,[`count`,`intent`,`size`])),d.value&&e.dismissible?(H(),U(`span`,v6,[K(P(s))])):J(``,!0)],8,g6)],16)):(H(),W(P(xv),{key:1,open:b.value,"onUpdate:open":x},{default:F(()=>[K(P(Sv),{"as-child":``},{default:F(()=>[G(`span`,Y({ref_key:`root`,ref:g,class:[`rt-filter-select`,{[`rt-filter-select--${e.size}`]:!0,"rt-filter-select--selected":d.value,"rt-filter-select--dismissible":e.dismissible,"rt-filter-select--open":b.value,"rt-filter-select--disabled":e.disabled}]},t.$attrs),[K(P(Fv),{class:`rt-filter-select__trigger`,disabled:e.disabled,"aria-label":m.value},{default:F(()=>[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-filter-select__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,y6,M(p.value),1),e.multiple&&d.value?(H(),U(`span`,b6,M(l.value.length),1)):y.value===void 0?J(``,!0):(H(),W(Vd,{key:2,count:y.value,intent:e.badgeIntent,size:v[e.size]},null,8,[`count`,`intent`,`size`])),G(`span`,x6,[K(P(o))])]),_:1},8,[`disabled`,`aria-label`]),d.value&&e.dismissible&&!e.disabled?(H(),U(`button`,{key:0,type:`button`,class:`rt-filter-select__clear`,"aria-label":`${e.clearLabel} : ${e.label}`,onClick:O},[K(P(s),{"aria-hidden":`true`})],8,S6)):J(``,!0)],16)]),_:1}),(H(),W(R(re.value?q3:P(n)),he(ro(ie.value)),yi({default:F(()=>[e.showHeader&&!re.value?(H(),U(`div`,C6,[G(`span`,w6,[q(M(e.label)+` `,1),h.value===void 0?J(``,!0):(H(),U(`span`,T6,`(`+M(h.value)+`)`,1))]),G(`button`,{type:`button`,class:`rt-filter-select__close`,"aria-label":e.closeLabel,onClick:r[0]||=e=>x(!1)},[K(P(s),{"aria-hidden":`true`})],8,E6)])):J(``,!0),G(`div`,{class:j([`rt-filter-select__list`,{"rt-filter-select__list--touch":re.value}])},[G(`div`,{class:`rt-filter-select__options`,onKeydownCapture:E,onKeyupCapture:r[1]||=e=>w.value=!1,onPointerdownCapture:r[2]||=e=>w.value=!1},[e.multiple?(H(),U(`div`,{key:0,class:`rt-filter-select__group`,role:`group`,"aria-label":e.label},[(H(!0),U(V,null,z(e.items,e=>(H(),W(O3,{key:e.value,variant:`row`,fill:``,size:k.value,label:e.label,count:e.count,disabled:e.disabled,"model-value":S.value.includes(e.value),"onUpdate:modelValue":t=>D(e.value,t)},null,8,[`size`,`label`,`count`,`disabled`,`model-value`,`onUpdate:modelValue`]))),128))],8,D6)):(H(),W(h6,{key:1,variant:`row`,fill:``,size:k.value,items:e.items,"model-value":C.value??c.value[0],"aria-label":e.label,"onUpdate:modelValue":te},null,8,[`size`,`items`,`model-value`,`aria-label`]))],32)],2)]),_:2},[e.multiple?{name:`footer`,fn:F(()=>[K(Id,{variant:re.value?`outlined`:`ghost`,size:ae.value,label:e.resetLabel,disabled:S.value.length===0,onClick:r[3]||=e=>S.value=[]},null,8,[`variant`,`size`,`label`,`disabled`]),K(Id,{size:ae.value,label:e.applyLabel,onClick:ne},null,8,[`size`,`label`])]),key:`0`}:void 0]),1040))]),_:1},8,[`open`]))}}),M6={class:`filter-bar`},N6={class:`mobile-section-title`},P6={class:`bt-card__head`},F6={class:`bt-card__keys`},I6={class:`bt-card__slot`},L6={class:`bt-card__body`},R6={class:`bt-card__vehicle`},z6={class:`bt-card__customer`},B6={class:`bt-card__tags`},V6={key:0,class:`mobile-empty`},H6=L({__name:`FilterSelect.context`,props:{bound:{}},setup(e){let t=e,n=[{id:`BT 1124`,urgent:!0,center:`englos`,keys:`01`,slot:`10:00 – 12:00`,vehicle:`Mercedes-Benz Classe A`,plate:`AB-123-CD`,customer:`Timothée CHAVET`,status:`en-attente`,work:`BT en cours`},{id:`BT 3213`,center:`lomme`,keys:`03`,slot:`11:00 – 13:00`,vehicle:`Peugeot 208 PureTech`,plate:`CA-34E-EZ`,customer:`Raphaël NADAL`,status:`ok`,work:`BT en pause`},{id:`BT 2038`,urgent:!0,center:`englos`,keys:`02`,slot:`14:00 – 15:30`,vehicle:`Renault Clio`,plate:`FT-119-ZA`,customer:`Inès MOREAU`,status:`ok`,work:`BT en cours`},{id:`BT 2031`,center:`seclin`,keys:`01`,slot:`15:30 – 17:00`,vehicle:`Toyota Yaris`,plate:`FX-905-RB`,customer:`Hugo LEFEBVRE`,status:`refuse`,work:`BT en pause`},{id:`BT 2027`,center:`lomme`,keys:`01`,slot:`16:00 – 18:00`,vehicle:`Dacia Sandero`,plate:`GK-274-TD`,customer:`Camille DESCHAMPS`,status:`non-envoyee`,work:`BT en cours`}],r={"non-envoyee":`default`,"en-attente":`warning`,ok:`success`,refuse:`danger`},i={"non-envoyee":`Demande non envoyée`,"en-attente":`En attente d’accord`,ok:`BT flotte OK`,refuse:`BT flotte refusé`},a=Object.entries(i).map(([e,t])=>({value:e,label:t,count:n.filter(t=>t.status===e).length})),o=[{value:`englos`,label:`Lille–Englos`},{value:`lomme`,label:`Lomme`},{value:`seclin`,label:`Seclin`}].map(e=>({...e,count:n.filter(t=>t.center===e.value).length})),s=N([`ok`]),c=N(),l=N(!1),u=X(()=>s.value===void 0?[]:Array.isArray(s.value)?s.value:[s.value]),d=X(()=>n.filter(e=>(!u.value.length||u.value.includes(e.status))&&(!c.value||e.center===c.value)&&(!l.value||e.urgent===!0))),f=X(()=>Object.fromEntries(Object.entries(t.bound).filter(([e])=>![`modelValue`,`onUpdate:modelValue`,`open`,`onUpdate:open`].includes(e))));return(e,t)=>(H(),W(tf,{"active-tab":`Activité`,section:`Flotte`,title:`Bons de travaux`,subtitle:`Suivez les demandes d’accord de vos clients flotte.`},{content:F(()=>[G(`div`,M6,[K(j6,Y(f.value,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,label:f.value.label??`Statut`,items:P(a)}),null,16,[`modelValue`,`label`,`items`]),K(j6,{modelValue:c.value,"onUpdate:modelValue":t[1]||=e=>c.value=e,size:f.value.size,panel:f.value.panel,disabled:f.value.disabled,dismissible:f.value.dismissible,label:`Centre`,items:P(o)},null,8,[`modelValue`,`size`,`panel`,`disabled`,`dismissible`,`items`]),K(j6,{modelValue:l.value,"onUpdate:modelValue":t[2]||=e=>l.value=e,size:f.value.size,panel:f.value.panel,disabled:f.value.disabled,dismissible:f.value.dismissible,label:`Urgent`},null,8,[`modelValue`,`size`,`panel`,`disabled`,`dismissible`])]),G(`div`,N6,[t[3]||=G(`strong`,null,`Demandes`,-1),G(`span`,null,M(d.value.length)+` sur `+M(n.length),1)]),(H(!0),U(V,null,z(d.value,e=>(H(),U(`article`,{key:e.id,class:`bt-card`},[G(`header`,P6,[G(`strong`,null,M(e.id),1),G(`span`,F6,[t[4]||=G(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.75`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[G(`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`}),G(`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`})],-1),q(` `+M(e.keys),1)]),G(`span`,I6,M(e.slot),1)]),G(`div`,L6,[G(`div`,R6,[G(`strong`,null,M(e.vehicle),1),G(`span`,null,M(e.plate),1)]),G(`p`,z6,M(e.customer),1),G(`div`,B6,[K(p4,{size:`sm`,intent:r[e.status],label:i[e.status]??``},null,8,[`intent`,`label`]),K(p4,{size:`sm`,intent:`info`,label:e.work},null,8,[`label`])])])]))),128)),d.value.length?J(``,!0):(H(),U(`p`,V6,`Aucune demande pour ce filtre.`))]),_:1}))}}),U6=L({__name:`PageHeader.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{section:`Mon espace`},{header:F(()=>[K(Xd,Y(e.bound,{title:String(e.bound.title??``)}),null,16,[`title`])]),_:1}))}}),W6={class:`rt-popover__content`},G6=[`role`,`aria-label`],K6={class:`rt-popover__content`},q6=8,J6=L({inheritAttrs:!1,__name:`Popover`,props:{side:{default:`top`},align:{default:`center`},open:{type:Boolean,default:void 0},ariaLabel:{}},emits:[`update:open`],setup(e,{emit:t}){let n={top:`bottom`,right:`left`,bottom:`top`,left:`right`},r=t;return(t,i)=>t.$slots.trigger?(H(),W(P(xv),{key:0,open:e.open,"onUpdate:open":i[0]||=e=>r(`update:open`,e)},{default:F(()=>[K(P(Fv),{"as-child":``},{default:F(()=>[B(t.$slots,`trigger`)]),_:3}),K(P(Pv),null,{default:F(()=>[K(P(Nv),Y({class:`rt-popover`,side:n[e.side],align:e.align,"side-offset":12,"arrow-padding":16,"aria-label":e.ariaLabel},t.$attrs),{default:F(()=>[G(`div`,W6,[B(t.$slots,`default`)]),K(P(Cv),{"as-child":``,width:16,height:q6},{default:F(()=>[...i[1]||=[G(`span`,{class:`rt-popover__pointer`},null,-1)]]),_:1},8,[`width`])]),_:3},16,[`side`,`align`,`side-offset`,`arrow-padding`,`aria-label`])]),_:3})]),_:3},8,[`open`])):(H(),U(`div`,Y({key:1,class:[`rt-popover`,[`rt-popover--${e.side}`,`rt-popover--${e.align}`]],role:e.ariaLabel?`group`:void 0,"aria-label":e.ariaLabel},t.$attrs),[G(`div`,K6,[B(t.$slots,`default`)]),i[2]||=G(`span`,{class:`rt-popover__tip`,"aria-hidden":`true`},null,-1)],16,G6))}}),Y6=L({__name:`Popover.context`,props:{bound:{},slots:{}},setup(e){let t=N(!0);return(n,r)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Mes événements`,title:`Atelier planification`,subtitle:`Jeudi 13 août · 14:30, Paris`},{action:F(()=>[K(J6,{open:t.value,"onUpdate:open":r[0]||=e=>t.value=e,side:e.bound.side,align:e.bound.align,"aria-label":`Actions sur l’événement`},{trigger:F(()=>[G(`button`,{type:`button`,class:j([`pop-header__more`,{"is-open":t.value}]),"aria-label":`Plus d’actions`},[...r[1]||=[G(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[G(`circle`,{cx:`12`,cy:`12`,r:`1`}),G(`circle`,{cx:`19`,cy:`12`,r:`1`}),G(`circle`,{cx:`5`,cy:`12`,r:`1`})],-1)]],2)]),default:F(()=>[(H(),W(R(e.slots.default)))]),_:1},8,[`open`,`side`,`align`])]),content:F(()=>[...r[2]||=[G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`Programme`),G(`span`,null,`3 étapes`)],-1),G(`div`,{class:`agenda-row`},[G(`span`,null,`14:30`),G(`div`,null,[G(`strong`,null,`Accueil des participants`),G(`small`,null,`15 min`)])],-1),G(`div`,{class:`agenda-row`},[G(`span`,null,`14:45`),G(`div`,null,[G(`strong`,null,`Atelier en sous-groupes`),G(`small`,null,`45 min`)])],-1),G(`div`,{class:`agenda-row`},[G(`span`,null,`15:30`),G(`div`,null,[G(`strong`,null,`Restitution`),G(`small`,null,`20 min`)])],-1)]]),_:1}))}}),X6={class:`question-card`},Z6=L({__name:`Radio.context`,props:{bound:{}},setup(e){return(t,n)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Rendez-vous`,title:`Lieu de l’intervention`,subtitle:`Vidange et filtres, jeudi 10 décembre`},{content:F(()=>[G(`section`,X6,[n[0]||=G(`div`,{class:`question-card__head`},[G(`strong`,null,`Où faire la vidange ?`),G(`span`,null,`Un seul choix. Vous pourrez le modifier jusqu’à la veille.`)],-1),K(h6,he(ro(e.bound)),null,16)])]),_:1}))}}),Q6=[`data-state`,`data-disabled`],$6={key:0,class:`rt-radio__dot`},eb=L({__name:`RadioMark`,props:{size:{default:`md`},checked:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1}},setup(e){return(t,n)=>(H(),U(`span`,{class:j([`rt-radio rt-radio--mark`,`rt-radio--${e.size}`]),"aria-hidden":`true`},[G(`span`,{class:`rt-radio__control`,"data-state":e.checked?`checked`:`unchecked`,"data-disabled":e.disabled?``:void 0},[e.checked?(H(),U(`span`,$6)):J(``,!0)],8,Q6)],2))}}),tb={class:`mobile-section-title`},nb={class:`settings-list`},rb={class:`settings-row`},ib=L({__name:`Switch.context`,props:{bound:{}},setup(e){let t=e,n=X(()=>Object.fromEntries(Object.entries(t.bound).filter(([e])=>e!==`modelValue`&&e!==`onUpdate:modelValue`))),r=N([{label:`Notifications`,active:!0},{label:`Mode avion`,active:!1},{label:`Localisation`,active:!0}]);return(t,i)=>(H(),W(tf,{"active-tab":`Profil`,section:`Profil`,title:`Réglages`,subtitle:`Gérez vos préférences de l’application.`},{content:F(()=>[G(`div`,tb,[i[0]||=G(`strong`,null,`Préférences`,-1),G(`span`,null,M(r.value.length+1)+` options`,1)]),G(`div`,nb,[G(`div`,rb,[K(s4,Y(e.bound,{label:`Switch configuré`}),null,16)]),(H(!0),U(V,null,z(r.value,e=>(H(),U(`div`,{key:e.label,class:`settings-row`},[K(s4,Y({ref_for:!0},n.value,{modelValue:e.active,"onUpdate:modelValue":t=>e.active=t,label:e.label}),null,16,[`modelValue`,`onUpdate:modelValue`,`label`])]))),128))])]),_:1}))}}),ab={class:`mobile-section-title`},ob=L({__name:`TabBar.context`,props:{bound:{}},setup(e){let t=[{value:`recus`,label:`Reçus`,sublabel:`Non lus`,icon:Sx,badge:8},{value:`envoyes`,label:`Envoyés`,sublabel:`Cette semaine`,icon:Sx,badge:3},{value:`archives`,label:`Archivés`,sublabel:`Ce mois`,icon:Sx,badge:21}],n={recus:[[`Camille`,`Maquettes validées`],[`Hugo`,`Planning de la semaine`],[`Inès`,`Nouvelle version disponible`]],envoyes:[[`Vous`,`Re : Budget du trimestre`],[`Vous`,`Compte rendu de réunion`],[`Vous`,`Demande d’accès`]],archives:[[`Léa`,`Facture de juillet`],[`Marc`,`Invitation séminaire`],[`Sofia`,`Retour sur l’atelier`]]},r=N(`recus`),i=X(()=>t.find(e=>e.value===r.value)??t[0]);return(a,o)=>(H(),W(tf,{"active-tab":`Activité`,"solid-header":``,section:`Messagerie`,title:`Boîte de réception`,subtitle:`Vous avez ${t[0]?.badge} messages non lus.`},{content:F(()=>[G(`div`,ab,[G(`strong`,null,M(i.value.label),1),G(`span`,null,M(i.value.badge)+` messages`,1)]),(H(!0),U(V,null,z(n[r.value],([e,t])=>(H(),U(`div`,{key:t,class:`agenda-row`},[G(`span`,null,M(e),1),G(`div`,null,[G(`strong`,null,M(t),1),o[1]||=G(`small`,null,`Il y a 2 h`,-1)])]))),128))]),default:F(()=>[K(f4,Y(e.bound,{modelValue:r.value,"onUpdate:modelValue":o[0]||=e=>r.value=e,items:t,"aria-label":`Dossiers`}),null,16,[`modelValue`])]),_:1},8,[`subtitle`]))}}),sb={class:`tag-list`},cb={class:`tag-list__row`},lb={class:`tag-list__time`},ub={class:`tag-list__text`},db=L({__name:`Tag.context`,props:{bound:{}},setup(e){let t=[{time:`09:30`,title:`Révision constructeur`,place:`Norauto Lille–Englos`,label:`Confirmé`,intent:`success`},{time:`11:00`,title:`Montage de pneus`,place:`Norauto Lomme`,label:`En attente`,intent:`warning`},{time:`14:30`,title:`Contrôle des freins`,place:`Norauto Lille–Englos`,label:`Annulé`,intent:`danger`}];return(n,r)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Mes rendez-vous`,title:`Cette semaine`,subtitle:`Le tag configuré est sur la première ligne.`},{content:F(()=>[r[2]||=G(`div`,{class:`mobile-section-title`},[G(`strong`,null,`À venir`),G(`span`,null,`4 rendez-vous`)],-1),G(`ul`,sb,[G(`li`,cb,[r[0]||=G(`span`,{class:`tag-list__time`},`08:00`,-1),r[1]||=G(`span`,{class:`tag-list__text`},[G(`strong`,null,`Vidange`),G(`small`,null,`Norauto Lomme`)],-1),K(p4,Y(e.bound,{label:e.bound.label??`Label`}),null,16,[`label`])]),(H(),U(V,null,z(t,t=>G(`li`,{key:t.title,class:`tag-list__row`},[G(`span`,lb,M(t.time),1),G(`span`,ub,[G(`strong`,null,M(t.title),1),G(`small`,null,M(t.place),1)]),K(p4,{variant:e.bound.variant,size:e.bound.size,intent:t.intent,label:t.label},null,8,[`variant`,`size`,`intent`,`label`])])),64))])]),_:1}))}}),fb=[`for`],pb=[`id`],mb=[`id`,`type`,`value`,`placeholder`,`disabled`,`readonly`,`required`,`aria-label`,`aria-invalid`,`aria-describedby`],hb=[`id`],gb=[`aria-label`,`aria-pressed`,`disabled`],_b={class:`rt-text-field__live`,"aria-live":`polite`},vb={key:0,class:`rt-text-field__reveal-error`},yb=[`id`],bb={class:`rt-text-field__error-text`},xb=`M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z`,Sb=L({inheritAttrs:!1,__name:`TextField`,props:{size:{default:`lg`},modelValue:{default:``},disabled:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},invalid:{type:Boolean,default:!1},required:{type:Boolean,default:!1},label:{},description:{},errorMessage:{},placeholder:{},leadingIcon:{},suffix:{},type:{default:`text`},ariaLabel:{},revealLabel:{default:`Afficher le mot de passe`}},emits:[`update:modelValue`],setup(e,{expose:t,emit:n}){let r=e,i=n,a=()=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[Z(`path`,{d:xb}),Z(`circle`,{cx:12,cy:12,r:2.75}),Z(`path`,{d:`M4 4l16 16`,pathLength:1,class:`rt-text-field__slash`})]),o=Vr(),s=N(),c=N(!1),l=X(()=>!!(r.invalid&&r.errorMessage)),u=X(()=>[r.description?`${o}-description`:``,r.suffix?`${o}-suffix`:``,l.value?`${o}-error`:``].filter(Boolean).join(` `)||void 0),d=N(r.modelValue);I(()=>r.modelValue,e=>d.value=e);let f=e=>{d.value=e.target.value,i(`update:modelValue`,d.value)},p=e=>{e.target.closest(`input, button`)||(e.preventDefault(),s.value?.focus())};return t({focus:()=>s.value?.focus()}),(t,n)=>(H(),U(`div`,{class:j([`rt-text-field`,[`rt-text-field--${e.size}`,{"rt-text-field--invalid":e.invalid,"rt-text-field--disabled":e.disabled,"rt-text-field--readonly":e.readonly}]])},[e.label?(H(),U(`label`,{key:0,class:`rt-text-field__label`,for:P(o)},M(e.label),9,fb)):J(``,!0),e.description?(H(),U(`p`,{key:1,id:`${P(o)}-description`,class:`rt-text-field__description`},M(e.description),9,pb)):J(``,!0),G(`div`,{class:`rt-text-field__control`,onMousedown:p},[e.leadingIcon?(H(),W(R(e.leadingIcon),{key:0,class:`rt-text-field__icon`,"aria-hidden":`true`})):J(``,!0),G(`input`,Y(t.$attrs,{id:P(o),ref_key:`input`,ref:s,class:`rt-text-field__input`,type:e.type===`password`&&c.value?`text`:e.type,value:d.value,placeholder:e.placeholder,disabled:e.disabled,readonly:e.readonly,required:e.required,"aria-label":e.label?void 0:e.ariaLabel,"aria-invalid":e.invalid||void 0,"aria-describedby":u.value,onInput:f}),null,16,mb),e.suffix?(H(),U(`span`,{key:1,id:`${P(o)}-suffix`,class:`rt-text-field__suffix`},M(e.suffix),9,hb)):J(``,!0),e.type===`password`?(H(),U(`button`,{key:2,type:`button`,class:j([`rt-text-field__reveal`,{"rt-text-field__reveal--on":c.value}]),"aria-label":e.revealLabel,"aria-pressed":c.value,disabled:e.disabled,onClick:n[0]||=e=>c.value=!c.value},[K(a)],10,gb)):J(``,!0)],32),G(`div`,_b,[K(Yo,{name:`rt-text-field__motion`},{default:F(()=>[l.value?(H(),U(`div`,vb,[G(`p`,{id:`${P(o)}-error`,class:`rt-text-field__error`},[G(`span`,bb,M(e.errorMessage),1)],8,yb)])):J(``,!0)]),_:1})])],2))}}),Cb={class:`question-card`},wb=L({__name:`TextField.context`,props:{bound:{}},setup(e){let t=N(`48 2OO`),n=N(!1),r=X(()=>n.value&&!/^[\d\s]+$/.test(t.value)),i=N(``);return(a,o)=>(H(),W(tf,{section:`Mon garage`,title:`Ajouter un véhicule`,subtitle:`Deux informations suffisent.`},{content:F(()=>[G(`section`,Cb,[K(Sb,Y(e.bound,{modelValue:i.value,"onUpdate:modelValue":o[0]||=e=>i.value=e}),null,16,[`modelValue`]),K(Sb,{modelValue:t.value,"onUpdate:modelValue":o[1]||=e=>t.value=e,size:e.bound.size,label:`Kilométrage`,suffix:`km`,inputmode:`numeric`,invalid:r.value,"error-message":`Des chiffres seulement, par exemple 48\xA0200.`,onBlur:o[2]||=e=>n.value=!0},null,8,[`modelValue`,`size`,`invalid`]),K(Id,{size:`lg`,label:`Ajouter`})])]),_:1}))}}),Tb=8,Eb=L({inheritAttrs:!1,__name:`Tooltip`,props:{side:{default:`bottom`},align:{default:`center`},open:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1},label:{},delayDuration:{default:300}},emits:[`update:open`],setup(e,{emit:t}){let n={top:`bottom`,right:`left`,bottom:`top`,left:`right`},r=t;return(t,i)=>t.$slots.trigger?(H(),W(P(a2),{key:0,"delay-duration":e.delayDuration,disabled:e.disabled},{default:F(()=>[K(P(l2),{open:e.open,"onUpdate:open":i[0]||=e=>r(`update:open`,e)},{default:F(()=>[K(P(m2),{"as-child":``},{default:F(()=>[B(t.$slots,`trigger`)]),_:3}),K(P(p2),null,{default:F(()=>[K(P(f2),Y({class:`rt-tooltip`,side:n[e.side],align:e.align,"side-offset":12,"arrow-padding":Tb},t.$attrs),{default:F(()=>[B(t.$slots,`default`,{},()=>[q(M(e.label),1)]),K(P(n2),{"as-child":``,width:16,height:Tb},{default:F(()=>[...i[1]||=[G(`span`,{class:`rt-tooltip__pointer`},null,-1)]]),_:1},8,[`width`])]),_:3},16,[`side`,`align`,`side-offset`])]),_:3})]),_:3},8,[`open`])]),_:3},8,[`delay-duration`,`disabled`])):(H(),U(`div`,Y({key:1,class:[`rt-tooltip`,[`rt-tooltip--${e.side}`,`rt-tooltip--${e.align}`]],role:`tooltip`},t.$attrs),[B(t.$slots,`default`,{},()=>[q(M(e.label),1)]),i[2]||=G(`span`,{class:`rt-tooltip__tip`,"aria-hidden":`true`},null,-1)],16))}}),Db={class:`tooltip-form`},Ob={class:`tooltip-form__name`},kb=[`aria-label`],Ab=L({__name:`Tooltip.context`,props:{bound:{}},setup(e){let t=N(!0),n=[{name:`Visibilité`,value:`Privé`,tip:`Seules les personnes invitées peuvent voir l’événement.`},{name:`Rappel`,value:`30 min avant`,tip:`Une notification est envoyée avant le début.`},{name:`Participants`,value:`4 invités`,tip:`Les invités reçoivent un e-mail de confirmation.`}];return(r,i)=>(H(),W(tf,{"active-tab":`Agenda`,section:`Nouvel événement`,title:`Atelier planification`,subtitle:`Survolez ou touchez l’icône d’aide.`},{content:F(()=>[G(`div`,Db,[(H(),U(V,null,z(n,(n,r)=>G(`div`,{key:n.name,class:`tooltip-form__row`},[G(`span`,Ob,[q(M(n.name)+` `,1),K(Eb,{side:e.bound.side,align:e.bound.align,label:n.tip,open:r===0&&t.value?!0:void 0,"onUpdate:open":i[0]||=e=>t.value=!1},{trigger:F(()=>[G(`button`,{type:`button`,class:`tooltip-form__info`,"aria-label":`Aide : ${n.name}`},[...i[1]||=[G(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[G(`circle`,{cx:`12`,cy:`12`,r:`10`}),G(`path`,{d:`M12 16v-4M12 8h.01`})],-1)]],8,kb)]),_:2},1032,[`side`,`align`,`label`,`open`])]),G(`strong`,null,M(n.value),1)])),64))])]),_:1}))}}),jb={class:`rt-tree-view__text`},Mb={class:`rt-tree-view__label`},Nb={key:0,class:`rt-tree-view__description`},Pb=L({__name:`TreeView`,props:{outlined:{type:Boolean,default:!0},expanded:{type:Boolean,default:!1},level:{default:`1`},modelValue:{},showIcon:{type:Boolean,default:!0},showChevron:{type:Boolean,default:!0},showDescription:{type:Boolean,default:!1},items:{},ariaLabel:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=e=>Z(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,...e},[Z(`path`,{d:`m6 9 6 6 6-6`})]),a=X(()=>{let e=new Map,t=new Map,r=(n,i)=>n.forEach((a,o)=>{let s=o===n.length-1;e.set(a.id,a);let c=i.length;t.set(a.id,c===0?[]:[...i.slice(1).map((e,t)=>({tone:Math.min(t+1,3),line:!e,elbow:!1})),{tone:Math.min(c,3),line:!s,elbow:!0}]),a.children&&r(a.children,[...i,s])});return r(n.items,[]),{nodes:e,guides:t}}),o=N([]);I(()=>[n.expanded,n.level],()=>{let e=[],t=(r,i,a)=>r.forEach((r,o)=>{if(!r.children?.length)return;let s=i===1||a&&o===0;i<Number(n.level)&&s&&e.push(r.id),t(r.children,i+1,s)});n.expanded&&t(n.items,1,!0),o.value=e},{immediate:!0});let s=e=>{e.disabled||(o.value=o.value.includes(e.id)?o.value.filter(t=>t!==e.id):[...o.value,e.id])},c=X(()=>n.modelValue===void 0?void 0:a.value.nodes.get(n.modelValue)),l=(e,t)=>{t.children?.length&&e.preventDefault()},u=e=>{e&&!Array.isArray(e)&&r(`update:modelValue`,e.id)},d=(e,t)=>{t.children?.length&&(e.preventDefault(),s(t))},f=N(!1);return oi(()=>f.value=!0),(t,n)=>(H(),W(P(v2),{class:j([`rt-tree-view`,{"rt-tree-view--outlined":e.outlined,"rt-tree-view--ready":f.value}]),items:e.items,"get-key":e=>e.id,"get-children":e=>e.children?.length?e.children:void 0,"model-value":c.value,expanded:o.value,"aria-label":e.ariaLabel,"onUpdate:modelValue":u,"onUpdate:expanded":n[0]||=e=>o.value=e},{default:F(({flattenItems:t})=>[(H(!0),U(V,null,z(t,t=>(H(),W(P(x2),Y({key:t._id},{ref_for:!0},t.bind,{class:`rt-tree-view__node`,disabled:t.value.disabled,onSelect:e=>l(e,t.value),onClick:e=>t.hasChildren&&s(t.value),onKeydown:[$s(Zs(e=>d(e,t.value),[`self`]),[`enter`]),$s(Zs(e=>d(e,t.value),[`self`]),[`space`])]}),{default:F(({isExpanded:n,isSelected:r})=>[(H(!0),U(V,null,z(a.value.guides.get(t.value.id),(e,t)=>(H(),U(`span`,{key:t,class:j([`rt-tree-view__guide`,[`rt-tree-view__guide--${e.tone}`,{"rt-tree-view__guide--line":e.line,"rt-tree-view__guide--elbow":e.elbow}]]),"aria-hidden":`true`},null,2))),128)),G(`span`,{class:j([`rt-tree-view__row`,{"rt-tree-view__row--selected":r||n&&t.level===1,"rt-tree-view__row--expanded":n}])},[e.showIcon&&t.value.icon?(H(),W(R(t.value.icon),{key:0,class:`rt-tree-view__icon`,"aria-hidden":`true`})):J(``,!0),G(`span`,jb,[G(`span`,Mb,M(t.value.label),1),e.showDescription&&t.value.description?(H(),U(`span`,Nb,M(t.value.description),1)):J(``,!0)]),e.showChevron&&t.hasChildren?(H(),W(i,{key:1,class:`rt-tree-view__chevron`,"aria-hidden":`true`})):J(``,!0)],2)]),_:2},1040,[`disabled`,`onSelect`,`onClick`,`onKeydown`]))),128))]),_:1},8,[`class`,`items`,`get-key`,`get-children`,`model-value`,`expanded`,`aria-label`]))}}),Fb=L({__name:`TreeView.context`,props:{bound:{}},setup(e){let t=(e,t)=>({id:e,label:t,description:`Fichier`,icon:Sx}),n=(e,t,n,r)=>({id:e,label:t,description:`${n} éléments`,icon:Sx,children:r}),r=[n(`roadtrip`,`Roadtrip`,12,[n(`maquettes`,`Maquettes`,5,[n(`ecrans`,`Écrans mobiles`,3,[t(`accueil`,`Accueil`),t(`agenda`,`Agenda`),t(`profil`,`Profil`)]),n(`composants`,`Composants`,2,[t(`boutons`,`Boutons`),t(`onglets`,`Onglets`)])]),n(`documentation`,`Documentation`,4,[t(`guide`,`Guide de style`),t(`ton`,`Ton éditorial`)]),n(`livrables`,`Livrables`,3,[t(`v1`,`Version 1.0`)])])];return(t,n)=>(H(),W(tf,{"active-tab":`Accueil`,"solid-header":``,section:`Mes fichiers`,title:`Documents`,subtitle:`Parcourez vos dossiers de projet.`},{content:F(()=>[K(Pb,Y(e.bound,{items:r,"aria-label":`Documents`}),null,16)]),_:1}))}}),Ib=`# Accordion

L'accordéon replie un contenu secondaire sous un titre cliquable : l'utilisateur ne déplie que ce qui le concerne.

## Quand l'utiliser

Pour un contenu utile à certains et pas à tous : le détail d'une garantie, les conditions d'une offre, une FAQ, les options avancées d'un formulaire.

Avant, les conditions d'une prestation affichées en entier sous le prix : la page double de longueur et le bouton de réservation sort de l'écran.

Après, un accordéon « Conditions de la prestation » replié : le prix et le bouton restent visibles, le détail est à un clic.

## Quand ne pas l'utiliser

Un contenu que tout le monde doit lire ne se replie pas : un prix, une mention légale obligatoire, une erreur. Pour basculer entre des vues de même niveau, prendre une TabBar. Pour une hiérarchie à plusieurs niveaux, prendre un TreeView.

## Le titre et la description

Le titre annonce le contenu sans le déplier : « Conditions de garantie », pas « En savoir plus ». La description ajoute une précision courte sous le titre ; elle ne répète pas le contenu.

## La variante

\`outlined\` est le bloc par défaut, avec contour. \`secondary\` teinte l'en-tête, pour un accordéon qui porte une information à ne pas manquer. \`ghost\` retire le contour : il sert dans une liste d'accordéons empilés, où des contours répétés alourdiraient la page.

## La taille

\`sm\` pour une liste dense ou un panneau latéral, \`lg\` pour un bloc isolé dans une page de contenu.

## Le contenu

Le slot reçoit le contenu. \`showDivider\` trace un filet sous l'en-tête quand le contenu commence par un texte qui se confondrait avec le titre. \`tintedBody\` teinte le fond du contenu quand l'accordéon est posé sur une page blanche et que le contenu doit se lire comme un bloc.

## L'ouverture

\`v-model:expanded\` pilote l'ouverture. Un accordéon s'ouvre replié, sauf si son contenu est la raison de la visite.
`,Lb=`# Alert

L'Alert pose un message dans la page, là où il s'applique. Elle dit ce qui se passe et ce que la personne peut faire.

## Quand l'utiliser

Pour un problème, un risque ou un résultat qui doit rester visible tant qu'il compte : un pont en retard, un paiement refusé, une pièce non livrée.

Avant, un texte rouge sous un titre : on ne sait ni si c'est grave, ni quoi faire.

Après, une alerte au-dessus du bloc concerné : le fait en titre, la solution dessous, l'action à côté.

## Quand ne pas l'utiliser

Pour un statut en un mot, prendre un Tag. Pour l'erreur d'un champ, prendre le message d'erreur du champ. Jamais plus de deux alertes à la fois : au-delà, plus aucune ne se lit.

## Le sens

\`warning\` prévient d'un risque encore évitable, \`danger\` dit qu'il faut agir. Une bonne nouvelle passagère n'a pas besoin d'une alerte.

## L'action

L'emplacement \`actions\` reçoit l'action qui règle le problème : « Placer au pont 3 », pas « OK ». Un bouton \`outlined\` ou \`tertiary\` garde l'action principale de l'écran devant.

## La fermeture

\`showClose\` convient à un message qu'on peut ignorer. Un problème toujours là ne se ferme pas : l'alerte part quand il est réglé. Piloter l'arrivée avec \`v-model:open\` : elle s'anime et s'annonce.
`,Rb=`# AppBar

La barre d'application coiffe un écran : elle dit où l'on est, permet de revenir en arrière, et porte les actions secondaires de l'écran.

## Quand l'utiliser

En haut de chaque écran d'une application mobile, et d'un panneau qui se parcourt en plusieurs étapes.

Avant, un écran de détail sans barre : on ne sait ni dans quelle rubrique on est, ni comment revenir.

Après, une barre avec le retour, le nom de la rubrique et une action : le repère est toujours au même endroit.

## Quand ne pas l'utiliser

Pour le titre d'un tiroir, le Drawer a déjà son en-tête. Pour le grand titre d'un écran et son sous-titre, prendre un PageHeader sous la barre. Pour passer d'une rubrique à l'autre, prendre une BottomNav.

## Le retour et le logo

Un écran racine (l'accueil d'une rubrique) montre le \`logo\`. Un écran de niveau inférieur montre le retour (\`showBack\`), qui prend la place du logo. Le retour émet \`back\` : c'est l'écran qui décide où il mène.

## Le titre

Un à trois mots, sur une ligne : le nom de la rubrique, pas une phrase. Le détail va dans le PageHeader. Quand l'écran n'a pas de PageHeader, \`heading\` fait du titre de la barre le titre de niveau 1.

## Les actions

L'emplacement \`actions\` reçoit une ou deux actions secondaires : un bouton en icône, un avatar, un menu. L'action principale de l'écran n'y va pas, elle reste dans le contenu.

## Le filet

\`bordered\` trace un filet sous la barre. À activer quand le contenu défile dessous, pour que la barre reste lisible.
`,zb=`# Badge

Le badge affiche un nombre à côté d'un libellé : des éléments à traiter, des résultats, des choix posés. Il ne se clique pas et ne s'utilise jamais seul.

## Quand l'utiliser

Pour donner une quantité sans allonger le libellé : le nombre de bons affectés à un technicien, de demandes en attente dans une entrée de menu, de résultats derrière un filtre.

Avant, une entrée de menu « Bons à affecter (4 nouveaux) » : le libellé change de longueur à chaque mise à jour.

Après, « Bons à affecter » suivi d'un badge \`4\` : le libellé reste stable, le nombre se lit d'un coup d'œil.

## Quand ne pas l'utiliser

Pour un statut écrit (« En cours », « Validé »), prendre un Tag : un badge ne porte qu'un nombre. Pour un compteur à zéro, ne rien afficher : un \`0\` attire l'œil sur rien.

## La couleur

Par défaut le badge est neutre, pour une simple quantité. \`info\` le détache du texte sans alerter. \`success\`, \`warning\` et \`danger\` portent un jugement : on les réserve aux nombres qui demandent une réaction, des retards ou des refus par exemple. \`special\`, en violet, n'est pas un statut : il distingue ce qui sort du lot, une nouveauté ou un contenu généré, et se garde rare pour le rester. Le sens ne repose jamais sur la couleur seule : le libellé voisin dit ce que le nombre compte.

## Le poids

\`soft\`, un fond pâle, convient presque partout. \`solid\`, un fond plein, sert quand le compteur doit se voir de loin. \`inverted\`, un fond de surface, se pose sur un élément déjà teinté, où un fond pâle disparaîtrait.

## La taille et le plafond

Quatre tailles, de 16 à 28 px : le badge suit la taille du composant qui le porte. Au-delà de \`max\` (99 par défaut), il affiche « 99+ » : passé ce seuil, le nombre exact n'aide plus à décider.
`,Bb=`# BottomNav

La BottomNav est la barre de navigation du bas d'un écran mobile : elle donne accès aux rubriques principales de l'application, d'un pouce.

## Quand l'utiliser

Pour passer d'une rubrique principale à l'autre, sur mobile, quand l'application en compte trois à cinq.

Avant, les rubriques rangées dans un menu en haut de l'écran : il faut l'ouvrir pour savoir où l'on peut aller.

Après, les rubriques toujours visibles en bas : on voit où l'on est, et on change de rubrique en un geste.

## Quand ne pas l'utiliser

Pour basculer entre les vues d'un même écran, prendre une TabBar : la BottomNav change d'écran, la TabBar change de vue. Avec deux rubriques ou moins, ou plus de cinq, prendre un autre schéma de navigation. Sur grand écran, la navigation passe dans une barre latérale.

## Les destinations

Trois à cinq, dans un ordre qui ne change pas d'un écran à l'autre. Chaque destination a une icône et un libellé d'un mot. La destination active se reconnaît à son repère, à sa couleur et à sa graisse. Le repère glisse d'une destination à l'autre : on voit d'où l'on vient.

## La barre flottante

\`floating\` détache la barre des bords : une pilule portée par une ombre, sous laquelle le contenu défile. À prendre quand l'écran est une surface continue (une carte, un fil, une galerie). La barre pleine reste le cas général : elle sépare nettement le contenu de la navigation.

## Le libellé

Le libellé reste affiché : une icône seule se devine mal. \`showLabel\` à \`false\` est réservé aux barres dont les icônes sont évidentes ; le libellé reste alors le nom lu par un lecteur d'écran.

## Le compteur

\`badge\` accroche un compteur à l'icône : les messages non lus, les rendez-vous à venir. À garder pour ce qui demande une action, pas pour décorer.
`,Vb=`## Quand l'utiliser

Pour déclencher une action dans la page (enregistrer, valider, supprimer) ou pour une navigation qui doit ressortir comme un appel à l'action. Pour un simple lien dans un texte, utiliser un lien. Pour une action sans libellé visible (fermer, flèche précédente), passer \`iconOnly\` : le libellé reste obligatoire, il sert de nom accessible.

## Ergonomie

Le bouton principal se place à droite d'un groupe d'actions, l'action d'annulation à sa gauche. Dans un formulaire, le bouton d'envoi utilise \`type="submit"\`. Quand le bouton mène à une autre page, lui donner un \`href\` plutôt qu'une redirection en JavaScript. Un bouton \`disabled\` s'accompagne d'une explication visible : l'utilisateur doit savoir pourquoi il ne peut pas agir. Un libellé tient sur une ligne : au-delà de trois mots, reformuler.
`,Hb=`# Calendar

Le calendrier fait choisir une date ou une période dans une grille. Il s'utilise seul, posé dans une page, ou s'ouvre depuis le date nav.

## Quand l'utiliser

Pour choisir une date qu'on veut situer dans son mois : un rendez-vous en atelier, une date de livraison, les deux bornes d'un rapport.

Avant, trois listes déroulantes jour, mois, année : rien ne montre que le 15 tombe un samedi, ni quels jours sont fermés.

Après, un calendrier : le jour de la semaine se lit dans la colonne, les dates indisponibles sont grisées.

## Quand ne pas l'utiliser

Pour une date connue par cœur et lointaine (une date de naissance), un champ de saisie va plus vite. Pour choisir parmi trois à cinq jours proches, prendre le day strip. Pour avancer d'un jour à la fois, prendre le date nav, qui ouvre ce calendrier quand il faut sauter loin.

## La valeur

\`v-model\` porte la date au format ISO (\`2026-08-18\`). En \`selection="range"\`, \`v-model\` porte le début et \`v-model:end\` la fin : le premier clic pose le début, le second la fin, dans l'ordre du calendrier quel que soit l'ordre des clics. Un troisième clic recommence.

\`granularity\` dit ce qu'on choisit. En \`month\` ou en \`year\`, la valeur rendue est le premier jour du mois ou de l'année.

## Se déplacer

Les flèches de l'en-tête changent de mois. Le titre remonte : un clic sur « Août 2026 » affiche les douze mois, un clic sur « 2026 » affiche douze années. On redescend en choisissant.

## Les bornes

\`min\` et \`max\` désactivent les dates hors plage et bloquent la navigation au-delà. Pour interdire le passé, \`min\` reçoit la date du jour. Une date désactivée reste visible : on comprend qu'elle existe et qu'elle n'est pas disponible.

\`today\` marque la date du jour d'un point. Elle ne limite rien : c'est un repère.

## La taille

\`md\` est la taille par défaut, pour un calendrier posé dans une page. \`sm\` resserre le cadre autour de la grille, pour un calque ou un panneau étroit : les dates gardent la même taille et les mêmes cibles, seul le retrait diminue.
`,Ub=`# Card

La Card regroupe sur une surface ce qui se choisit, s'ouvre ou se déplace d'un bloc.

## Quand l'utiliser

Pour un objet qu'on manipule en entier : un rendez-vous à ouvrir, un véhicule, un devis. Elle porte un titre, un contenu libre et des actions.

Avant, quatre cartes blanches identiques empilées : véhicule, rendez-vous, travaux, total. Rien ne ressort.

Après, une carte pour l'objet qu'on ouvre, et le reste en lignes sur le fond de la page.

## Quand ne pas l'utiliser

Pour découper une page en sections, un titre et de l'espace suffisent. Jamais une carte dans une carte. Pour un choix, prendre Radio ou Checkbox, qui ont leur propre carte.

## La taille

\`md\` pour une liste dense, \`lg\` par défaut, \`xl\` pour une carte seule qui porte l'écran.

## La carte cliquable

Avec \`href\`, toute la carte s'ouvre et se soulève au survol. Un bouton reste possible dans \`actions\`. Le contenu libre est alors du texte ou une image : un contrôle y serait couvert par le lien.
`,Wb=`## Quand l'utiliser

Pour une option qui s'active ou non, indépendamment des autres : accepter un rappel, garder une prestation dans un devis. Plusieurs cases se cumulent, chacune avec sa réponse.

## Quand ne pas l'utiliser

Pour un seul choix parmi plusieurs, prendre un Radio. Pour un réglage qui s'applique tout de suite, sans bouton de validation, prendre un Switch.

## Les états

Cochée, non cochée, et « en partie » (\`indeterminate\`) pour une case qui résume des choix dont certains seulement sont cochés, comme « Tout sélectionner » au-dessus d'une liste.

## Le texte

Le libellé dit ce qui est accepté, à l'affirmative. La description précise, en une ligne. Le texte se place après la case, ou avant elle (\`labelPosition="start"\`) dans une liste de réglages où les cases s'alignent à droite.

## La forme

\`card\` est la forme de base : la case est dans une carte, toute la surface se clique, la cible est large, et la carte se teinte une fois cochée. \`row\` est une ligne légère de liste : elle se teinte au survol et une fois cochée, et peut porter un compteur (\`count\`) en bout de ligne. C'est la forme des choix d'un filtre. \`plain\` ne garde que la case et son texte, pour un tableau ou un formulaire dense. \`fill\` étire la case sur la largeur de son parent.

## L'erreur

\`invalid\` passe la case en rouge tant qu'elle n'est pas cochée, et \`errorMessage\` dit quoi faire. Le message porte le sens, pas la couleur seule.

## La taille

\`md\` (20 px) par défaut. \`sm\` (16 px) dans une liste dense ou un filtre, \`lg\` (24 px) quand la case est le sujet de l'écran.
`,Gb="# DateNav\n\nLe date nav fait défiler une date ou une période, un pas à la fois : deux flèches autour de la date affichée.\n\n## Quand l'utiliser\n\nPour parcourir un contenu daté dans l'ordre : l'agenda d'un atelier jour après jour, un rapport mois par mois, un planning semaine par semaine.\n\nAvant, un champ de date qu'il faut rouvrir à chaque fois pour passer au lendemain : trois clics pour un pas.\n\nAprès, un date nav : une flèche avance d'un jour, la date reste lisible entre les deux.\n\n## Quand ne pas l'utiliser\n\nPour saisir une date précise dans un formulaire, prendre un champ de date. Pour choisir parmi quelques jours proches et visibles ensemble, prendre le day strip : il montre les jours, le date nav n'en montre qu'un. Pour sauter loin dans le temps, activer la date (`active`) : un clic dessus ouvre le calendrier.\n\n## La valeur\n\n`v-model` porte la date au format ISO (`2026-08-13`). Le composant formate lui-même selon `locale` : on ne lui passe jamais un texte déjà écrit. Pour une période, `v-model` porte le début et `v-model:end` la fin ; les flèches décalent alors la période entière de sa longueur, une semaine pour une semaine.\n\n`granularity` règle à la fois le format et le pas : `day` avance d'un jour, `month` d'un mois, `year` d'une année. Un 31 janvier avancé d'un mois se pose sur le dernier jour de février.\n\n## Le calendrier\n\nAvec `active`, la date devient un bouton qui ouvre le calendrier du design system, à la bonne granularité et entre les mêmes bornes. Une date choisie ferme le calendrier ; une période ne sort qu'avec ses deux bornes. Pour brancher un autre sélecteur, `calendar` passe à `false` et l'événement `open` suffit.\n\n## La saisie\n\nAvec `editable`, la date se tape : `13/08/26`, les séparateurs se posent seuls, Entrée valide. C'est le plus rapide pour qui connaît sa date. La saisie n'existe qu'en chiffres (`numeric`) et sur un jour seul. Une date incomplète, inexistante ou hors bornes n'est pas retenue : le champ reprend la date en cours. Dans le champ, les flèches haut et bas avancent ou reculent d'un jour.\n\n## Les bornes\n\n`min` et `max` ferment la navigation : à la borne, la flèche se désactive d'elle-même. Une flèche active qui ne mène nulle part est un clic perdu.\n\n## Les détails\n\n`tag` situe la date (« Aujourd'hui », « Férié »), `badge` compte ce qu'elle contient (4 rendez-vous). Un seul des deux à la fois : le compteur l'emporte. L'étiquette ne répète pas la date.\n\n## La largeur\n\nEn espace étroit, `numeric` écrit la date en chiffres (13/08/26) plutôt que de la laisser se couper. `fill` étire la barre sur toute la largeur, flèches aux bords : c'est le réglage du mobile. `bordered` l'entoure d'un cadre quand elle est posée seule sur un fond, hors d'une barre d'outils.\n",Kb="# DayStrip\n\nLe day strip propose quelques dates voisines côte à côte : on en choisit une, les autres restent visibles.\n\n## Quand l'utiliser\n\nPour choisir un jour proche parmi ceux qui comptent : le jour d'un rendez-vous en atelier dans la semaine, le mois d'un relevé, l'année d'un bilan.\n\nAvant, une liste déroulante de dates : il faut l'ouvrir pour savoir ce qui existe, et rien ne dit que demain est libre.\n\nAprès, un day strip : aujourd'hui, demain et les jours suivants sont lisibles d'un coup d'œil, avec le nombre de créneaux de chacun.\n\n## Quand ne pas l'utiliser\n\nPour une date lointaine ou quelconque, prendre un champ de date. Pour avancer jour après jour sans voir les voisins, prendre le date nav : il tient en une ligne courte. Pour basculer entre des vues qui ne sont pas des dates, prendre la tab bar.\n\n## Les dates\n\nLe composant calcule tout depuis des dates ISO : `start` donne la première, `count` leur nombre, `v-model` la date active. On ne lui passe ni libellés ni jours déjà écrits : `locale` règle la langue.\n\nTrois à cinq dates tiennent à l'aise. Au-delà, la bande défile à l'horizontale et la date active revient au centre.\n\n`format` règle à la fois ce qu'on lit et le pas : des jours (`day/month/year`, ou `day/month` quand l'année est évidente), des mois (`month/year`) ou des années (`year`). En mois ou en années, le `v-model` renvoie le premier jour de la période.\n\n## Les repères\n\nLe sous-libellé situe chaque date par rapport à `today` : « Aujourd'hui », « Demain », « Dans 3 jours ». Il aide tant que les dates sont proches ; sur un historique long, on le masque (`showSublabel`).\n\nLe compteur (`showBadge`, avec `items`) annonce ce que la date contient : un nombre de créneaux, de rendez-vous. C'est un nombre court, pas un texte. Une date sans rien de disponible se déclare `disabled` dans `items` : elle reste visible et grisée.\n\n## La largeur\n\nEn espace étroit, `numeric` écrit les dates en chiffres et retire le jour de la semaine. `fill` partage la largeur entre les dates : c'est le réglage du mobile, sous un en-tête.\n",qb=`## Quand l'utiliser

Le tiroir porte un contenu qui complète l'écran sans le quitter : des filtres, le détail d'une ligne, un court parcours. Sur mobile il sort du bas, à portée de pouce, et prend la hauteur de son contenu ; sur grand écran il sort du bord droit et prend toute la hauteur. Pour une confirmation en une phrase, une boîte de dialogue suffit ; pour quelques actions accrochées à un bouton, un Popover.

## Ergonomie

Le titre dit ce que le tiroir contient, en quelques mots. La poignée montre que le tiroir du bas se referme en le tirant, mais le geste n'est jamais le seul moyen : le bouton de fermeture, le voile et la touche Échap font la même chose.

Les actions vivent dans le pied du tiroir, qui reste visible quand le contenu défile. Une action principale, au plus une action secondaire placée avant elle : « Réinitialiser » puis « Appliquer », « Annuler » puis « Valider ». En bas d'écran elles se partagent la largeur ; à droite elles se rangent en fin de ligne.

Dans un parcours, le bouton de retour ramène à l'étape précédente et le titre change avec l'étape. Un tiroir n'en ouvre pas un autre : l'étape suivante remplace son contenu.

Le tiroir du bas laisse toujours un peu de page visible au-dessus de lui : on sait d'où l'on vient.
`,Jb=`# EmptyState

L'EmptyState remplit une zone où il n'y a rien à montrer. Il dit pourquoi, et propose la suite.

## Quand l'utiliser

Pour une journée sans rendez-vous, une recherche sans résultat, un premier usage.

Avant, un tableau avec ses en-têtes et zéro ligne : on se demande si la page est cassée.

Après, une phrase qui explique et un bouton qui remplit la zone.

## Quand ne pas l'utiliser

Pour une erreur, prendre une Alert. Pendant un chargement, ne rien annoncer de vide.

## La taille

\`lg\` pour un écran entier, \`md\` dans une partie d'écran.

## Le dessin

L'emplacement \`media\` reçoit un dessin qui apprend quelque chose : à quoi ressemblera la zone une fois remplie. Une illustration d'ambiance n'aide personne.
`,Yb=`# FilterSelect

Le filter select filtre une liste sur un critère. C'est une puce qui porte le nom du critère et ouvre un panneau de choix ; une fois le filtre posé, la puce se teinte et dit ce qui est choisi.

## Quand l'utiliser

Au-dessus d'une liste ou d'un tableau, pour réduire ce qu'on voit sur un critère qui a plusieurs valeurs : le statut d'une demande, une compagnie, une classe de voyage. Plusieurs filtres se posent côte à côte, un par critère.

Avant, quatre cases à cocher permanentes au-dessus du tableau pour le statut, puis six autres pour la compagnie : la barre de filtres prend plus de place que la liste.

Après, deux puces « Statut » et « Compagnie » : chacune ouvre ses choix, et se réduit à « Statut 2 » une fois posée.

## Quand ne pas l'utiliser

Pour un critère à deux états (afficher les archivés), prendre un switch. Pour choisir une valeur dans un formulaire, prendre un champ de sélection : un filtre réduit une liste, il ne remplit pas un champ. Pour passer d'une vue à une autre, prendre une tab bar.

## Un choix ou plusieurs

Sans rien préciser, le filtre n'accepte qu'un choix : le clic l'applique et referme le panneau, et la puce affiche le choix à la place du nom du critère (« Économique »). Cliquer de nouveau sur le choix le retire.

Avec \`multiple\`, les choix se cumulent. Les cases se cochent dans le panneau sans rien changer à la liste, puis « Appliquer » pose le filtre d'un coup : la liste ne se recharge pas à chaque case. « Réinitialiser » décoche tout. Fermer le panneau sans appliquer ne change rien. La puce garde le nom du critère et compte les choix posés (« Statut 2 »).

## Un filtre sans panneau

Quand le critère n'a qu'un choix (« Urgent », « Mes bons »), il n'y a rien à dérouler : sans \`items\`, la puce perd son chevron et s'allume ou s'éteint au clic, et \`v-model\` porte un booléen. Elle garde l'apparence des autres filtres de la barre, posée ou non. Avec un seul élément dans \`items\`, le comportement est le même et \`v-model\` porte sa \`value\`.

## Retirer un filtre

Un filtre se retire toujours depuis son panneau, ou en recliquant sur une puce sans panneau. \`dismissible\` ajoute un raccourci : une croix sur le filtre posé. Sur un filtre à panneau, elle prend la place du chevron au survol et au clavier, et retire le filtre sans ouvrir le panneau. Sur un filtre sans panneau, elle reste affichée tant qu'il est allumé. On l'active quand retirer un filtre est un geste fréquent, dans une barre où plusieurs filtres se cumulent par exemple.

## Les choix

Chaque choix a un libellé court. Le compteur à droite annonce le nombre de résultats pour ce choix : il aide à ne pas poser un filtre qui vide la liste. S'il est renseigné sur un choix, il l'est sur tous. Un choix indisponible reste visible et grisé.

## Un nombre dans la puce

\`badge\` affiche un nombre dans la puce, posée ou non : le nombre de bons affectés derrière « Mes bons », de résultats derrière un critère. Il ne s'active que là où ce nombre aide à décider, pas sur tous les filtres d'une barre. \`badgeIntent\` règle sa couleur, bleue par défaut. En choix multiple, une fois le filtre posé, le compteur des choix cochés prend sa place : la puce ne porte jamais deux nombres.

## L'en-tête du panneau

\`showHeader\` ajoute le nom du critère, le total des compteurs et un bouton de fermeture. On le pose quand le panneau s'ouvre loin de sa puce ou la recouvre, sur mobile par exemple.

## La taille

Trois hauteurs : \`sm\` (28 px) par défaut, puis \`md\` (36 px) et \`lg\` (44 px) quand la cible doit être plus large, sur un écran tactile par exemple. L'icône, le chevron et la croix grandissent avec la puce, pour garder les mêmes proportions. Les choix du panneau suivent. Tous les filtres d'une même barre ont la même taille.

## Mobile et grand écran

La règle par défaut : sous 768 px de large, les choix s'ouvrent dans un tiroir en bas de l'écran ; au-delà, dans un panneau ancré au filtre. Sur mobile, un panneau ancré à une petite puce est étroit et loin du pouce, alors que le tiroir prend toute la largeur, donne des lignes de 44 px de haut et se referme en le tirant vers le bas. Il n'y a rien à écrire pour l'obtenir : \`panel\` vaut \`auto\`.

La largeur mesurée est celle de la fenêtre, ou celle de la zone qu'un parent borne avec \`data-rt-boundary\`. Le seuil de 768 px est provisoire, en attendant le point de rupture du design system.

Le développeur garde la main quand l'écran le demande : \`panel="popover"\` garde le panneau ancré partout, par exemple dans une barre de filtres d'un tableau dense affiché sur tablette ; \`panel="drawer"\` impose le tiroir partout, en bas sur mobile et à droite sur grand écran, par exemple pour un filtre aux choix nombreux.
`,Xb=`# PageHeader

Le PageHeader est le bloc de titre d'un écran : il dit ce qu'on y fait, donne une phrase de contexte, et porte les actions de l'écran.

## Quand l'utiliser

En tête de chaque écran, sous la barre d'application sur mobile, en haut de la zone de contenu sur grand écran.

Avant, un titre posé à la main sur chaque écran : la taille, la marge et la place du sous-titre changent d'un écran à l'autre.

Après, le même bloc partout : le titre, son sous-titre et ses actions tombent toujours au même endroit.

## Quand ne pas l'utiliser

Pour le nom de la rubrique dans la barre du haut, prendre une AppBar. Pour le titre d'une carte ou d'un bloc dans la page, un simple titre suffit : le PageHeader est celui de l'écran.

## Le texte

Le \`title\` dit ce qu'on fait sur l'écran. Le \`subtitle\` ajoute une phrase de contexte, pas une consigne longue. L'\`overline\` situe l'écran : la rubrique, ou l'étape d'un parcours (« Étape 2 sur 4 »).

## La taille

\`md\` est la forme mobile : titre de 24 px, marges serrées. \`lg\` est la forme des grands écrans : titre de 32 px, marges larges, et les actions s'alignent à droite du titre. Le choix suit la largeur de la zone de contenu.

## Les actions

L'emplacement \`actions\` reçoit l'action principale de l'écran et, au plus, une action secondaire. Sur une zone étroite, elles passent sous le texte.

## Le niveau

\`level\` vaut 1 : c'est le titre de l'écran. Pour le titre d'une grande section à l'intérieur d'un écran, descendre d'un niveau.
`,Zb=`# Popover

Le popover ouvre au clic un panneau flottant de contenu libre, ancré à son déclencheur.

## Quand l'utiliser

Pour un contenu secondaire qu'on consulte ou qu'on règle sans quitter la page : des filtres, un sélecteur de date, le détail d'une ligne, un court formulaire.

Avant, des filtres toujours affichés qui repoussent la liste sous la ligne de flottaison.

Après, un bouton « Filtrer » qui ouvre les filtres dans un popover : la liste garde sa place.

## Quand ne pas l'utiliser

Pour une précision d'une phrase, prendre un Tooltip. Pour une décision qui bloque la suite (confirmer une suppression), prendre une fenêtre modale : un popover se ferme au premier clic en dehors, la décision serait perdue. Pour un contenu long ou qui demande de la concentration, prendre une page ou un panneau latéral.

## Seul ou ancré

Le composant est le panneau, comme dans Figma. Avec un bouton dans le slot \`trigger\`, le panneau s'ancre à lui et s'ouvre au clic : c'est l'usage courant. Le libellé du bouton dit ce qui va s'ouvrir, « Filtrer », « Changer la date », et le panneau ne s'ouvre jamais au survol.

\`\`\`vue
<Popover aria-label="Actions sur l'événement">
  <template #trigger><Button label="Actions" variant="tertiary" /></template>
  <MenuActions />
</Popover>
\`\`\`

Sans \`trigger\`, le panneau est rendu seul, là où on le pose : pour une maquette, une capture ou un placement géré à la main.

## Le contenu

Le slot par défaut reçoit le contenu : un menu d'actions (cinq entrées au plus, l'action destructive en dernier, séparée par un filet) ou quelques réglages appliqués tout de suite. Au-delà d'une dizaine de lignes ou de quatre champs, le panneau déborde sur mobile : prendre une page ou une fenêtre modale. Un titre en tête du contenu nomme le panneau ; sans titre, renseigner \`ariaLabel\`.

## Le placement

\`side\` nomme le côté du panneau qui porte le pointeur, comme dans Figma. Le pointeur fait face au déclencheur : \`side="top"\`, le réglage par défaut, place le pointeur en haut du panneau, donc le panneau sous le déclencheur. Il bascule seul quand la place manque. \`align="start"\` cale le pointeur au début du panneau : c'est le bon réglage sous un bouton placé en début de ligne. \`align="end"\` sert sous un bouton placé en fin de ligne, pour que le panneau ne sorte pas de l'écran.
`,Qb=`## Quand l'utiliser

Pour un seul choix parmi deux à cinq, quand tous gagnent à rester visibles : le lieu d'une prestation, un mode de paiement. Le groupe a toujours une question, visible au-dessus ou portée par \`ariaLabel\`.

## Quand ne pas l'utiliser

Au-delà de cinq choix, prendre une liste déroulante. Pour des choix qui se cumulent, prendre des Checkbox. Pour filtrer une liste, prendre un FilterSelect.

## Le texte

Chaque choix a un libellé court, et au besoin une description d'une ligne. Le texte se place après le bouton, ou avant lui (\`labelPosition="start"\`) dans une liste de réglages.

## La forme

\`card\` est la forme de base : chaque choix est une carte, toute la surface se clique, la cible est large, et la carte du choix fait se teinte. \`row\` est une ligne légère de liste : elle se teinte au survol et quand le choix est fait, et peut porter un compteur (\`count\`) en bout de ligne. C'est la forme des choix d'un filtre. \`plain\` ne garde que le bouton et son texte, pour un formulaire dense. \`fill\` étire le groupe sur la largeur de son parent.

## L'erreur

\`invalid\` passe les boutons en rouge tant qu'aucun choix n'est fait. Le message qui explique l'erreur s'écrit à côté du groupe.

## La taille

\`md\` (20 px) par défaut. \`sm\` (16 px) dans une liste dense ou un filtre, \`lg\` (24 px) quand le choix est le sujet de l'écran.
`,$b=`# Switch

Le switch active ou désactive un réglage, et l'effet est immédiat : pas de bouton « Enregistrer » derrière.

## Quand l'utiliser

Pour un réglage binaire qui s'applique tout de suite : activer les notifications, afficher les prix TTC, passer une liste en vue compacte.

Avant, une case à cocher dont l'effet est immédiat : l'utilisateur cherche le bouton de validation.

Après, un switch : la position du curseur dit l'état, le changement se voit aussitôt.

## Quand ne pas l'utiliser

Dans un formulaire qui se valide à la fin, prendre une case à cocher : le switch promet un effet immédiat qu'il ne tiendrait pas. Pour choisir entre plus de deux options, prendre des boutons radio. Pour déclencher une action, prendre un bouton.

## Le libellé

Le libellé nomme le réglage, pas l'action : « Notifications par e-mail », pas « Activer les notifications ». Il reste vrai dans les deux positions. Il se place après le contrôle par défaut ; avant (\`labelPosition="start"\`) quand les switches s'alignent à droite d'une liste de réglages. \`boldLabel\` sert quand le switch est le titre de sa ligne et qu'une description suit.

Le libellé peut être masqué (\`showLabel="false"\`) si un texte voisin nomme déjà le réglage, par exemple dans une ligne de tableau. Il reste obligatoire : c'est lui que lit le lecteur d'écran.

## La taille

La taille suit la densité de l'interface. \`sm\` (32 px) est la taille par défaut, dans une page de réglages. \`xs\` (28 px) et \`xxs\` (24 px) servent dans les listes denses, les barres d'outils et les cellules de tableau.

## L'icône

La coche et la croix doublent la couleur : l'état reste lisible pour une personne qui ne distingue pas le bleu du gris. Ne la masquer (\`showIcon="false"\`) que si la place manque vraiment.
`,e8=`# TabBar

La tab bar bascule entre des vues de même niveau : une seule est visible à la fois, et changer d'onglet ne quitte pas la page.

## Quand l'utiliser

Pour découper un même objet en vues parallèles : les périodes d'un planning (Jour, Semaine, Mois), les volets d'une fiche véhicule (Entretien, Historique, Documents).

Avant, trois boutons côte à côte dont l'un semble sélectionné : rien ne dit que ce sont des vues du même contenu.

Après, une tab bar : le soulignement épais marque la vue active, les flèches du clavier passent de l'une à l'autre.

## Quand ne pas l'utiliser

Pour aller vers une autre page, prendre la navigation principale. Pour filtrer une liste, prendre des chips de filtre : un onglet remplace toute la vue, un filtre la réduit. Au-delà de six onglets, ou quand les libellés ne tiennent plus sur une ligne, prendre une liste déroulante.

## Les onglets

Chaque onglet a un libellé d'un ou deux mots, de même nature grammaticale que ses voisins. Le sous-libellé donne une précision qui change (« Aujourd'hui », « S. 49 ») ; s'il est présent sur un onglet, il l'est sur tous, sinon la barre danse. Le compteur annonce un nombre d'éléments à voir dans la vue, pas un total décoratif. L'icône double le libellé, elle ne le remplace pas.

Un onglet indisponible reste visible et grisé quand l'utilisateur doit savoir que la vue existe. Si elle n'a aucun sens pour lui, on retire l'élément de la liste.

## La variante

\`primary\` souligne l'onglet actif en couleur de marque : c'est la barre principale d'une page. \`secondary\` le souligne en neutre foncé, pour une barre de second niveau placée sous une barre \`primary\` ou dans un panneau.

## La valeur

\`v-model\` porte la \`value\` de l'onglet actif. Un onglet est toujours actif : on initialise le \`v-model\` avec la première vue utile, pas avec une valeur vide.
`,t8=`# Tag

Le tag est une étiquette courte qui qualifie un élément : un statut, une catégorie, un attribut. Il se lit, il ne se clique pas.

## Quand l'utiliser

Pour qualifier une ligne, une carte ou un titre : « En stock », « Promotion », « Rendez-vous confirmé ».

Avant, le statut d'un rendez-vous écrit en gris dans la ligne : il se perd parmi les autres textes.

Après, un tag \`success\` « Confirmé » en fin de ligne : le statut se repère d'un coup d'œil, et se lit sans la couleur.

## Quand ne pas l'utiliser

Pour filtrer une liste ou retirer un critère, prendre un Chip : le tag n'est pas interactif. Pour un compteur, prendre un Badge. Pour un message qui demande une action, prendre une Alert.

## Le sens

\`intent\` porte le sens, jamais la décoration : \`success\` pour ce qui est fait ou disponible, \`warning\` pour ce qui demande de l'attention, \`danger\` pour ce qui bloque ou échoue, \`info\` pour une information neutre mise en avant, \`default\` pour une catégorie sans jugement. Le texte dit toujours le statut : la couleur le double, elle ne le remplace pas.

## L'emphase

\`soft\` est le réglage par défaut, lisible sans crier. \`solid\` attire l'œil : un seul par zone, pour le statut qui compte. \`outlined\` convient sur un fond déjà teinté, où \`soft\` se confondrait. \`ghost\` retire le fond, pour une étiquette dans un tableau dense.

## Le texte

Un à trois mots, sans point, avec une majuscule initiale. Un tag qui a besoin d'une phrase n'est pas un tag.

## La taille

\`xs\` (20 px) dans les tableaux et les listes denses, \`sm\` (24 px) dans les cartes, \`md\` (28 px) à côté d'un titre.
`,n8=`# TextField

Le TextField recueille une valeur courte sur une ligne : une plaque, un e-mail, un kilométrage.

## Quand l'utiliser

Quand la réponse ne peut pas se choisir dans une liste.

Avant, un champ avec « Immatriculation » en gris dedans : le nom disparaît dès la première lettre.

Après, le libellé au-dessus, l'aide qui dit où trouver la valeur, le champ dessous.

## Quand ne pas l'utiliser

Pour quelques réponses connues, prendre Radio. Pour une date, prendre DateNav ou Calendar.

## La taille

\`lg\` est la taille de base, au doigt. \`md\` va aux outils denses.

## L'erreur

Elle apparaît quand la personne quitte le champ, pas pendant qu'elle tape, et disparaît dès que la valeur est bonne. Elle dit comment corriger. Le composant ne valide rien : l'application pose \`invalid\` et \`errorMessage\`.

## Les attributs du navigateur

\`autocomplete\`, \`inputmode\`, \`name\` et \`maxlength\` se posent sur le composant et vont à l'\`input\`. \`autocomplete="email"\` évite une saisie entière.
`,r8=`# Tooltip

Le tooltip donne le nom ou une précision courte sur un élément, au survol et au focus clavier.

## Quand l'utiliser

Pour nommer un bouton qui n'a qu'une icône, donner un raccourci clavier, ou afficher en entier un texte tronqué.

Avant, un bouton icône seul dans une barre d'outils : l'utilisateur devine.

Après, le même bouton avec un tooltip « Dupliquer la ligne » : le nom apparaît au survol et au focus.

## Quand ne pas l'utiliser

Le tooltip ne porte jamais une information nécessaire pour agir : il est invisible sur un écran tactile et tant qu'on ne survole rien. Une consigne de saisie va sous le champ, une erreur va dans le message d'erreur. Un contenu avec un lien ou un bouton relève du Popover : on ne peut pas cliquer dans un tooltip.

## Seule ou ancrée

Le composant est la bulle, comme dans Figma. Avec un élément dans le slot \`trigger\`, la bulle s'ancre à lui et s'ouvre au survol et au focus : c'est l'usage courant.

\`\`\`vue
<Tooltip label="Dupliquer la ligne">
  <template #trigger><Button icon-only :leading-icon="Copy" label="Dupliquer" /></template>
</Tooltip>
\`\`\`

Sans \`trigger\`, la bulle est rendue seule, là où on la pose : pour une maquette, une capture ou un placement géré à la main.

## Le texte

Une phrase courte, sans point final, qui ne répète pas le libellé visible. Avant : un bouton « Enregistrer » avec le tooltip « Enregistrer ». Après : pas de tooltip, ou « Enregistre le brouillon sans l'envoyer ».

Le slot par défaut sert à mettre en forme ce texte (un raccourci en gras, deux lignes), pas à y loger une interface.

## Le placement

\`side\` nomme le côté de la bulle qui porte le pointeur, comme dans Figma. Le pointeur fait face au déclencheur : \`side="bottom"\`, le réglage par défaut, place le pointeur en bas de la bulle, donc la bulle au-dessus du déclencheur. La bulle bascule seule quand la place manque. On change \`side\` quand la bulle masquerait ce que l'utilisateur regarde : dans une liste verticale, \`side="left"\` l'ouvre à droite de la ligne plutôt qu'au-dessus de la ligne précédente. \`align\` place le pointeur au début, au centre ou à la fin de ce côté, pour un déclencheur proche d'un bord.

## Le délai

La bulle attend 300 ms avant de s'ouvrir au survol, pour ne pas clignoter quand le pointeur traverse l'écran. Au focus clavier elle s'ouvre tout de suite.
`,i8=`# TreeView

Le tree view présente une arborescence : chaque nœud se déplie pour montrer ses enfants, et les traits de liaison disent qui dépend de qui.

## Quand l'utiliser

Pour un contenu réellement hiérarchique que l'utilisateur parcourt par branches : un catalogue de prestations par famille, une structure de dossiers, les rubriques d'une aide.

Avant, une liste plate de quarante prestations triées par ordre alphabétique : il faut tout lire pour trouver « Vidange ».

Après, un tree view à trois racines (Entretien, Pneus, Batterie) : on ouvre la famille, on choisit la prestation.

## Quand ne pas l'utiliser

Pour une navigation à un seul niveau, prendre une liste ou une tab bar. Pour replier un bloc de texte, prendre un accordion : un accordion cache du contenu, un tree view range des éléments de même nature. Au-delà de trois niveaux, chercher à aplatir ou à segmenter l'arbre : l'indentation écrase les libellés contre le bord.

## Les nœuds

Chaque nœud a un \`id\` unique dans tout l'arbre et un libellé de quelques mots. \`showDescription\` affiche la description sous le libellé : elle précise le libellé quand il ne suffit pas, et rend les lignes plus hautes, donc on la réserve aux contenus qui en ont besoin. L'icône (\`showIcon\`) double le libellé, elle ne le remplace pas.

Une ligne qui a des enfants se déplie au clic et porte un chevron : sans lui (\`showChevron\` à faux), rien n'indique qu'on peut déplier. Une ligne indisponible reste visible et grisée quand l'utilisateur doit savoir qu'elle existe.

## L'ouverture de départ

Sans rien préciser, l'arbre arrive replié sur ses racines. \`expanded\` le déplie à l'affichage, jusqu'au nombre de niveaux donné par \`level\` : \`level="2"\` montre les racines et leurs enfants, \`level="3"\` ouvre en plus la première branche. L'utilisateur ouvre et ferme ensuite chaque nœud à sa guise. Une racine dépliée se teinte, pour qu'on voie d'un coup d'œil quelle branche est ouverte.

## Choisir une ligne

Quand l'arbre sert à choisir (une prestation, un dossier de destination), \`v-model\` reçoit l'\`id\` de la ligne sans enfant sur laquelle on clique, et cette ligne se teinte. Sans \`v-model\`, l'arbre ne fait que se déplier.

## Le contour

\`outlined\` entoure chaque ligne : c'est le réglage d'un arbre posé sur une page. Sans contour, l'arbre convient à une colonne latérale ou à un panneau déjà bordé.
`,a8=`@layer rt.components {
  .rt-accordion {
    --_surface: var(--rt-accordion-outlined-default-surface);
    --_surface-hover: var(--rt-accordion-outlined-hover-surface);
    --_on-surface: var(--rt-accordion-outlined-on-surface);
    --_border: var(--rt-accordion-outlined-border);

    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    width: 100%;
    overflow: hidden;
    border: var(--rt-accordion-control-border-width-default) solid var(--_border);
    border-radius: var(--_radius);
    font-family: var(--rt-typography-font-family-base), sans-serif;
  }

  /* L'en-tête est le bouton qui déplie. */
  .rt-accordion__header {
    display: flex;
    align-items: center;
    gap: var(--_gap);
    width: 100%;
    margin: 0;
    padding: 0 var(--_px);
    border: 0;
    background-color: var(--_surface);
    color: var(--_on-surface);
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition: background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-accordion__icon {
    flex: none;
    width: var(--_icon-size);
    height: var(--_icon-size);
    stroke-width: var(--rt-icon-stroke-md);
  }

  .rt-accordion__text {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--rt-accordion-control-gap-label);
    min-width: 0;
    padding: var(--_label-py) 0;
  }

  .rt-accordion__label {
    font-size: var(--_font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--_line-height);
  }

  .rt-accordion__description {
    color: var(--rt-color-scene-ambient-on-surface-subtle);
    font-size: var(--rt-typography-caption-md-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-caption-md-line-height);
  }

  .rt-accordion__chevron {
    flex: none;
    width: var(--rt-accordion-control-icon-size-chevron);
    height: var(--rt-accordion-control-icon-size-chevron);
    stroke-width: var(--rt-icon-stroke-md);
    transition: rotate var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-accordion__header[aria-expanded="true"] .rt-accordion__chevron {
    rotate: 180deg;
  }

  /* Ouverture fluide : la hauteur passe de 0 à celle du contenu par grid-template-rows. */
  .rt-accordion__panel {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition:
      grid-template-rows var(--rt-motion-duration-300) var(--rt-motion-easing-standard),
      visibility var(--rt-motion-duration-300);
  }

  .rt-accordion__panel--open {
    grid-template-rows: 1fr;
    visibility: visible;
  }

  .rt-accordion__panel-inner {
    min-height: 0;
    overflow: hidden;
  }

  .rt-accordion__divider {
    height: var(--rt-accordion-control-border-width-divider);
    background-color: var(--rt-color-scene-ambient-border-subtle);
  }

  .rt-accordion__body {
    padding: var(--_body-py) var(--_body-px);
    background-color: var(--rt-color-scene-default-surface);
    color: var(--rt-color-scene-default-on-surface);
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
  }

  .rt-accordion--tinted .rt-accordion__body {
    background-color: var(--rt-color-scene-ambient-surface-alt);
  }

  /* Tailles. */
  .rt-accordion--sm {
    --_radius: var(--rt-accordion-control-radius-sm);
    --_gap: var(--rt-accordion-control-gap-header-sm);
    --_px: var(--rt-accordion-control-padding-header-px-sm);
    --_label-py: var(--rt-accordion-control-padding-label-py-sm);
    --_icon-size: var(--rt-accordion-control-icon-size-leading-sm);
    --_body-px: var(--rt-accordion-control-padding-body-px-sm);
    --_body-py: var(--rt-accordion-control-padding-body-py-sm);
    --_font-size: var(--rt-typography-body-sm-font-size);
    --_line-height: var(--rt-typography-body-sm-line-height);
  }

  .rt-accordion--lg {
    --_radius: var(--rt-accordion-control-radius-lg);
    --_gap: var(--rt-accordion-control-gap-header-lg);
    --_px: var(--rt-accordion-control-padding-header-px-lg);
    --_label-py: var(--rt-accordion-control-padding-label-py-lg);
    --_icon-size: var(--rt-accordion-control-icon-size-leading-lg);
    --_body-px: var(--rt-accordion-control-padding-body-px-lg);
    --_body-py: var(--rt-accordion-control-padding-body-py-lg);
    --_font-size: var(--rt-typography-body-lg-font-size);
    --_line-height: var(--rt-typography-body-lg-line-height);
  }

  /* Variantes. */
  .rt-accordion--secondary {
    --_surface: var(--rt-accordion-secondary-default-surface);
    --_surface-hover: var(--rt-accordion-secondary-hover-surface);
    --_on-surface: var(--rt-accordion-secondary-on-surface);
    --_border: var(--rt-accordion-secondary-border);
  }

  .rt-accordion--ghost {
    --_surface: var(--rt-accordion-ghost-default-surface);
    --_surface-hover: var(--rt-accordion-ghost-hover-surface);
    --_on-surface: var(--rt-accordion-ghost-on-surface);
    --_border: transparent;
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle. */
  .rt-accordion__header:hover,
  .rt-accordion[data-rt-state="hover"] .rt-accordion__header {
    background-color: var(--_surface-hover);
  }

  .rt-accordion__header:focus-visible {
    outline: none;
  }

  .rt-accordion:has(.rt-accordion__header:focus-visible),
  .rt-accordion[data-rt-state="focus"] {
    /* L'anneau de focus est détaché : entre lui et le composant, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-accordion__header,
    .rt-accordion__panel,
    .rt-accordion__chevron {
      transition: none;
    }
  }
}
`,o8=`@layer rt.components {
  /* Un message dans la page. La racine est la zone d'annonce, \`__reveal\` déplie la hauteur, \`__box\`
     porte la couleur. */
  .rt-alert {
    width: 100%;
  }

  .rt-alert__reveal {
    display: grid;
    grid-template-rows: 1fr;
  }

  /* Sans marge ni bord : c'est elle qui se réduit à zéro, sans saut à la fin. */
  .rt-alert__clip {
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .rt-alert__box {
    --_accent: var(--rt-color-scene-default-on-surface-subtle);
    --_surface: var(--rt-color-scene-default-surface-inverse);

    display: flex;
    box-sizing: border-box;
    align-items: flex-start;
    gap: var(--rt-dimension-gap-12);
    padding: var(--rt-dimension-padding-y-12) var(--rt-dimension-padding-x-12);
    border: var(--rt-dimension-stroke-1) solid transparent;
    border-radius: var(--rt-dimension-radius-16);
    background-color: var(--_surface);
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-alert__box--info {
    --_accent: var(--rt-color-feedback-blue-on-surface);
    --_surface: var(--rt-color-feedback-blue-surface);
  }

  .rt-alert__box--success {
    --_accent: var(--rt-color-feedback-green-on-surface);
    --_surface: var(--rt-color-feedback-green-surface);
  }

  .rt-alert__box--warning {
    --_accent: var(--rt-color-feedback-orange-on-surface);
    --_surface: var(--rt-color-feedback-orange-surface);
  }

  .rt-alert__box--danger {
    --_accent: var(--rt-color-feedback-red-on-surface);
    --_surface: var(--rt-color-feedback-red-surface);
  }

  .rt-alert__box--bordered {
    border-color: color-mix(in srgb, var(--_accent) 32%, var(--_surface));
  }

  .rt-alert__icon {
    flex: none;
    width: var(--rt-dimension-height-content-h-24);
    height: var(--rt-dimension-height-content-h-24);
    color: var(--_accent);
    stroke-width: var(--rt-dimension-stroke-2);
  }

  .rt-alert__content {
    display: flex;
    flex: 1 1 auto;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--rt-dimension-gap-12);
    min-width: 0;
  }

  /* Sur une ligne assez large, l'action se place en regard du texte ; sinon elle passe dessous. */
  .rt-alert__text {
    display: grid;
    flex: 1 1 36ch;
    gap: var(--rt-dimension-gap-2);
    min-width: 0;
  }

  .rt-alert__title,
  .rt-alert__description {
    margin: 0;
    font: var(--rt-text-body-400-body-medium);
    overflow-wrap: anywhere;
  }

  .rt-alert__description {
    text-wrap: pretty;
  }

  .rt-alert__title {
    font: var(--rt-text-body-700-body-medium);
  }

  .rt-alert__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--rt-dimension-gap-8);
  }

  .rt-alert__close {
    display: inline-flex;
    flex: none;
    width: var(--rt-dimension-height-content-h-24);
    height: var(--rt-dimension-height-content-h-24);
    padding: var(--rt-dimension-padding-x-2);
    border: 0;
    border-radius: var(--rt-dimension-radius-8);
    outline: none;
    background: none;
    color: inherit;
    cursor: pointer;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-alert__close svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-dimension-stroke-2);
  }

  .rt-alert__close:hover {
    background-color: color-mix(in srgb, var(--_accent) 16%, transparent);
  }

  .rt-alert__close:active {
    transform: scale(var(--rt-motion-scale-press));
  }

  .rt-alert__close:focus-visible {
    /* L'ombre disparaît en couleurs forcées : ce contour y prend le relais. */
    outline: var(--rt-dimension-stroke-2) solid transparent;
    box-shadow: var(--rt-effect-focus-md);
  }

  /* L'alerte prend sa place en se dépliant, puis son pictogramme se trace. */
  .rt-alert__motion-enter-active,
  .rt-alert__motion-leave-active {
    transition:
      grid-template-rows var(--rt-motion-duration-300) var(--rt-motion-easing-standard),
      opacity var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  .rt-alert__motion-enter-from,
  .rt-alert__motion-leave-to {
    grid-template-rows: 0fr;
    opacity: 0;
  }

  .rt-alert__motion-enter-active .rt-alert__icon path {
    stroke-dasharray: 1;
    animation: rt-alert-draw var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
  }

  @keyframes rt-alert-draw {
    from {
      stroke-dashoffset: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-alert__motion-enter-active,
    .rt-alert__motion-leave-active,
    .rt-alert__close {
      transition: none;
    }

    .rt-alert__motion-enter-active .rt-alert__icon path {
      animation: none;
    }
  }
}
`,s8=`@layer rt.components {
  /* La barre d'application : trois zones, le titre toujours au centre de la barre, quelle que
     soit la largeur des deux autres. */
  .rt-app-bar {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    grid-template-columns: minmax(0, 1fr) minmax(0, auto) minmax(0, 1fr);
    align-items: center;
    gap: var(--rt-dimension-gap-8);
    min-height: var(--rt-dimension-height-content-h-56);
    padding: 0 var(--rt-dimension-padding-x-8);
    border-bottom: var(--rt-dimension-stroke-1) solid transparent;
    background-color: var(--rt-color-scene-default-surface);
    color: var(--rt-color-scene-default-on-surface);
    transition: border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Le filet du bas sépare la barre d'un contenu qui défile dessous. */
  .rt-app-bar--bordered {
    border-bottom-color: var(--rt-color-scene-default-border-subtle);
  }

  .rt-app-bar__leading,
  .rt-app-bar__actions {
    display: flex;
    align-items: center;
    gap: var(--rt-dimension-gap-4);
    min-width: 0;
  }

  .rt-app-bar__actions {
    justify-content: flex-end;
  }

  .rt-app-bar__logo {
    flex: none;
    height: var(--rt-dimension-icon-size-28);
    margin-inline-start: var(--rt-dimension-padding-x-8);
  }

  /* Le titre tient sur une ligne et se coupe proprement. Il arrive en glissant quand l'écran change. */
  .rt-app-bar__title {
    overflow: hidden;
    margin: 0;
    font: var(--rt-text-body-700-body-medium);
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
    animation: rt-app-bar-title var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  @keyframes rt-app-bar-title {
    from {
      opacity: 0;
      transform: translateY(var(--rt-dimension-gap-4));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-app-bar {
      transition: none;
    }

    .rt-app-bar__title {
      animation: none;
    }
  }
}
`,c8=`@layer rt.components {
  .rt-badge {
    --_size: var(--rt-badge-control-size-md);
    --_font: var(--rt-typography-body-sm-font-size);

    display: inline-block;
    box-sizing: border-box;
    flex: none;
    min-width: var(--_size);
    height: var(--_size);
    padding: 0 var(--rt-badge-control-padding-px);
    border-radius: var(--rt-badge-control-radius);
    background-color: var(--_surface);
    color: var(--_on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--_font);
    font-weight: var(--rt-typography-font-weight-bold);
    font-variant-numeric: tabular-nums;
    line-height: var(--_size);
    text-align: center;
    white-space: nowrap;
  }

  /* Tailles : 16, 20, 24 et 28 px de côté. */
  .rt-badge--sm {
    --_size: var(--rt-badge-control-size-sm);
    --_font: var(--rt-typography-caption-md-font-size);
  }

  .rt-badge--lg {
    --_size: var(--rt-badge-control-size-lg);
  }

  .rt-badge--xl {
    --_size: var(--rt-badge-control-size-xl);
    --_font: var(--rt-typography-body-md-font-size);
  }

  /* Couleurs : une paire fond / nombre par couleur et par poids. \`soft\` : fond pâle. \`solid\` :
     fond plein. \`inverted\` : fond de surface, à poser sur un élément déjà teinté. */
  .rt-badge--default.rt-badge--soft {
    --_surface: var(--rt-badge-default-soft-surface);
    --_on-surface: var(--rt-badge-default-soft-on-surface);
  }

  .rt-badge--default.rt-badge--solid {
    --_surface: var(--rt-badge-default-solid-surface);
    --_on-surface: var(--rt-badge-default-solid-on-surface);
  }

  .rt-badge--default.rt-badge--inverted {
    --_surface: var(--rt-badge-default-inverted-surface);
    --_on-surface: var(--rt-badge-default-inverted-on-surface);
  }

  .rt-badge--info.rt-badge--soft {
    --_surface: var(--rt-badge-info-soft-surface);
    --_on-surface: var(--rt-badge-info-soft-on-surface);
  }

  .rt-badge--info.rt-badge--solid {
    --_surface: var(--rt-badge-info-solid-surface);
    --_on-surface: var(--rt-badge-info-solid-on-surface);
  }

  .rt-badge--info.rt-badge--inverted {
    --_surface: var(--rt-badge-info-inverted-surface);
    --_on-surface: var(--rt-badge-info-inverted-on-surface);
  }

  .rt-badge--success.rt-badge--soft {
    --_surface: var(--rt-badge-success-soft-surface);
    --_on-surface: var(--rt-badge-success-soft-on-surface);
  }

  .rt-badge--success.rt-badge--solid {
    --_surface: var(--rt-badge-success-solid-surface);
    --_on-surface: var(--rt-badge-success-solid-on-surface);
  }

  .rt-badge--success.rt-badge--inverted {
    --_surface: var(--rt-badge-success-inverted-surface);
    --_on-surface: var(--rt-badge-success-inverted-on-surface);
  }

  .rt-badge--warning.rt-badge--soft {
    --_surface: var(--rt-badge-warning-soft-surface);
    --_on-surface: var(--rt-badge-warning-soft-on-surface);
  }

  .rt-badge--warning.rt-badge--solid {
    --_surface: var(--rt-badge-warning-solid-surface);
    --_on-surface: var(--rt-badge-warning-solid-on-surface);
  }

  .rt-badge--warning.rt-badge--inverted {
    --_surface: var(--rt-badge-warning-inverted-surface);
    --_on-surface: var(--rt-badge-warning-inverted-on-surface);
  }

  .rt-badge--danger.rt-badge--soft {
    --_surface: var(--rt-badge-danger-soft-surface);
    --_on-surface: var(--rt-badge-danger-soft-on-surface);
  }

  .rt-badge--danger.rt-badge--solid {
    --_surface: var(--rt-badge-danger-solid-surface);
    --_on-surface: var(--rt-badge-danger-solid-on-surface);
  }

  .rt-badge--danger.rt-badge--inverted {
    --_surface: var(--rt-badge-danger-inverted-surface);
    --_on-surface: var(--rt-badge-danger-inverted-on-surface);
  }

  .rt-badge--special.rt-badge--soft {
    --_surface: var(--rt-badge-special-soft-surface);
    --_on-surface: var(--rt-badge-special-soft-on-surface);
  }

  .rt-badge--special.rt-badge--solid {
    --_surface: var(--rt-badge-special-solid-surface);
    --_on-surface: var(--rt-badge-special-solid-on-surface);
  }

  .rt-badge--special.rt-badge--inverted {
    --_surface: var(--rt-badge-special-inverted-surface);
    --_on-surface: var(--rt-badge-special-inverted-on-surface);
  }
}
`,l8=`@layer rt.components {
  /* La barre de navigation du bas : une colonne par destination, à parts égales. */
  .rt-bottom-nav {
    --_pad-x: var(--rt-dimension-padding-x-8);
    --_pad-y: var(--rt-dimension-padding-y-8);
    --_gap: var(--rt-dimension-gap-4);
    --_radius: var(--rt-dimension-radius-12);
    /* L'encoche du bas d'un téléphone s'ajoute au retrait. */
    --_safe: env(safe-area-inset-bottom, 0px);

    position: relative;
    display: grid;
    box-sizing: border-box;
    width: 100%;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: var(--_gap);
    padding: var(--_pad-y) var(--_pad-x) calc(var(--_pad-y) + var(--_safe));
    border-top: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
    background-color: var(--rt-color-scene-default-surface);
  }

  /* Barre flottante : une pilule détachée des bords, portée par une ombre. */
  .rt-bottom-nav--floating {
    --_pad-x: var(--rt-dimension-padding-x-6);
    --_pad-y: var(--rt-dimension-padding-y-6);
    --_radius: var(--rt-dimension-radius-full);

    width: auto;
    margin: 0 var(--rt-dimension-padding-x-16) calc(var(--rt-dimension-padding-y-12) + var(--_safe));
    padding-bottom: var(--_pad-y);
    border: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-default-border-subtle);
    border-radius: var(--_radius);
    box-shadow: var(--rt-effect-elevation-lg);
  }

  /* Le repère de la destination active : un seul fond teinté, de la taille d'une colonne, qui
     glisse d'une destination à l'autre avec un léger rebond. */
  .rt-bottom-nav__indicator {
    position: absolute;
    top: var(--_pad-y);
    bottom: calc(var(--_pad-y) + var(--_safe));
    left: var(--_pad-x);
    width: calc((100% - 2 * var(--_pad-x) - (var(--_count) - 1) * var(--_gap)) / var(--_count));
    border-radius: var(--_radius);
    background-color: var(--rt-color-action-secondary-surface);
    pointer-events: none;
    transform: translateX(calc(var(--_index) * (100% + var(--_gap))));
    transition:
      transform var(--rt-motion-duration-450) var(--rt-motion-easing-bounce),
      opacity var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-bottom-nav--floating .rt-bottom-nav__indicator {
    bottom: var(--_pad-y);
  }

  .rt-bottom-nav__indicator[data-state="hidden"] {
    opacity: 0;
  }

  .rt-bottom-nav__item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--rt-dimension-gap-2);
    min-width: 0;
    min-height: var(--rt-dimension-height-content-h-48);
    padding: var(--rt-dimension-padding-y-4) 0;
    border: 0;
    border-radius: var(--_radius);
    background: none;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--rt-text-caption-500-caption-medium);
    text-decoration: none;
    cursor: pointer;
    transition:
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* La marque : l'icône, le compteur accroché à son coin. */
  .rt-bottom-nav__mark {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .rt-bottom-nav__icon {
    width: var(--rt-dimension-icon-size-24);
    height: var(--rt-dimension-icon-size-24);
  }

  .rt-bottom-nav__badge {
    position: absolute;
    top: calc(-1 * var(--rt-dimension-gap-4));
    left: 50%;
    margin-inline-start: var(--rt-dimension-gap-4);
  }

  .rt-bottom-nav__label {
    overflow: hidden;
    max-width: 100%;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Survol d'une destination au repos : son fond se devine. */
  .rt-bottom-nav__item:hover:not([aria-disabled="true"], [data-state="active"]),
  .rt-bottom-nav[data-rt-state="hover"]
    .rt-bottom-nav__item:not([aria-disabled="true"], [data-state="active"]) {
    background-color: var(--rt-color-scene-ambient-surface-alt);
    color: var(--rt-color-scene-default-on-surface);
  }

  /* Destination active : texte et icône en couleur d'action, sur le repère. */
  .rt-bottom-nav__item[data-state="active"] {
    color: var(--rt-color-action-secondary-on-surface);
    font: var(--rt-text-caption-700-caption-medium);
  }

  /* L'icône de la destination atteinte remonte et reprend sa taille. */
  .rt-bottom-nav__item[data-state="active"] .rt-bottom-nav__icon {
    animation: rt-bottom-nav-arrive var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
  }

  @keyframes rt-bottom-nav-arrive {
    from {
      transform: translateY(var(--rt-motion-shift-press)) scale(var(--rt-motion-scale-press));
    }
  }

  /* Pression : la destination se comprime vite, puis revient en ressort (transition de la règle
     de base). */
  .rt-bottom-nav__item:active:not([aria-disabled="true"]) {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  /* L'anneau de focus reste à l'intérieur de la barre, qui touche le bord de l'écran. */
  .rt-bottom-nav__item:focus-visible,
  .rt-bottom-nav[data-rt-state="focus"] .rt-bottom-nav__item {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: calc(-1 * var(--rt-dimension-stroke-2));
  }

  .rt-bottom-nav__item[aria-disabled="true"],
  .rt-bottom-nav[data-rt-state="disabled"] .rt-bottom-nav__item {
    color: var(--rt-color-scene-default-on-surface-disabled);
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-bottom-nav__item,
    .rt-bottom-nav__indicator {
      transition: none;
    }

    .rt-bottom-nav__item[data-state="active"] .rt-bottom-nav__icon {
      animation: none;
    }

    .rt-bottom-nav__item:active:not([aria-disabled="true"]) {
      transform: none;
    }
  }
}
`,u8=`@layer rt.components {
  .rt-button {
    /* Variables privées, réglées par les classes de variante, d'intent et de taille. */
    --_surface: var(--rt-button-primary-surface);
    --_surface-hover: var(--rt-button-primary-surface-hover);
    --_surface-active: var(--rt-button-primary-surface-active);
    --_on-surface: var(--rt-button-primary-on-surface);
    --_relief: linear-gradient(to bottom, var(--rt-button-primary-border), transparent);
    --_border: var(--_relief);
    --_border-pressed: var(--_relief);
    --_border-width: var(--rt-button-control-border-size-style-md);
    --_border-width-pressed: var(--rt-button-control-border-size-pressed-md);
    --_effect: var(--rt-effect-utilities-style-button);
    --_effect-pressed: var(--_effect);

    position: relative;
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    gap: var(--_gap);
    min-height: var(--_min-height);
    padding: var(--_py) var(--_px);
    border: 0;
    border-radius: var(--_radius);
    background-color: var(--_surface);
    box-shadow: var(--_effect);
    color: var(--_on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--_font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--_line-height);
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* Contour intérieur : un anneau de l'épaisseur du contour, peint par --_border. L'anneau est une
     vraie bordure : le navigateur l'arrondit au pixel sur ses quatre côtés, là où une épaisseur à
     virgule (1,5 px au survol) donnait un trait plus épais en bas et à droite qu'en haut. */
  .rt-button::before {
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border: var(--_border-width) solid transparent;
    border-radius: inherit;
    background: var(--_border) border-box;
    content: "";
    mask:
      linear-gradient(black, black) padding-box exclude,
      linear-gradient(black, black);
    pointer-events: none;
  }

  .rt-button__icon {
    flex: none;
    width: var(--_icon-size);
    height: var(--_icon-size);
    stroke-width: var(--_icon-stroke);
    transition: transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle,
     comme la prop \`state\` du composant Figma. */
  .rt-button:hover,
  .rt-button[data-rt-state="hover"] {
    --_border-width: var(--_border-width-pressed);
    background-color: var(--_surface-hover);
  }

  .rt-button:active,
  .rt-button:focus-visible,
  .rt-button[data-rt-state="active"],
  .rt-button[data-rt-state="focus"] {
    --_border: var(--_border-pressed);
    --_border-width: var(--_border-width-pressed);
    background-color: var(--_surface-active);
    box-shadow: var(--_effect-pressed);
  }

  /* Pression : le bouton se comprime vite, puis revient en ressort au relâchement
     (la transition de retour est celle de la règle de base). */
  .rt-button:active:not(:disabled),
  .rt-button[data-rt-state="active"] {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  .rt-button:active:not(:disabled) .rt-button__label + .rt-button__icon,
  .rt-button[data-rt-state="active"] .rt-button__label + .rt-button__icon {
    transform: translateX(var(--rt-motion-shift-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  .rt-button:focus-visible,
  .rt-button[data-rt-state="focus"] {
    /* L'anneau de focus est détaché : entre lui et le composant, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-3) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-3);
  }

  .rt-button:disabled,
  .rt-button[data-rt-state="disabled"] {
    --_border: transparent;
    background-color: var(--rt-color-scene-default-surface-disabled);
    box-shadow: none;
    color: var(--rt-color-scene-default-on-surface-disabled);
    cursor: not-allowed;
  }

  /* Variantes, intent default. */
  .rt-button--secondary {
    --_surface: var(--rt-button-secondary-surface);
    --_surface-hover: var(--rt-button-secondary-surface-hover);
    --_surface-active: var(--rt-button-secondary-surface-hover);
    --_on-surface: var(--rt-button-secondary-on-surface);
    --_border: transparent;
    --_border-pressed: var(--rt-button-secondary-border-pressed);
    --_effect: none;
  }

  .rt-button--tertiary {
    --_surface: var(--rt-button-tertiary-surface);
    --_surface-hover: var(--rt-button-tertiary-surface-hover);
    --_surface-active: var(--rt-button-tertiary-surface-hover);
    --_on-surface: var(--rt-button-tertiary-on-surface);
    --_border: transparent;
    --_border-pressed: var(--rt-button-tertiary-border-pressed);
    --_effect: none;
  }

  .rt-button--outlined {
    --_surface: var(--rt-button-outlined-surface);
    --_surface-hover: var(--rt-button-outlined-surface-hover);
    --_surface-active: var(--rt-button-outlined-surface-hover);
    --_on-surface: var(--rt-button-outlined-on-surface);
    --_border: var(--rt-button-outlined-border);
    --_border-pressed: var(--rt-button-outlined-border);
    --_effect: none;
  }

  .rt-button--outlined:not(:hover, :active, :focus-visible, [data-rt-state]) {
    --_border-width: var(--rt-button-control-border-size-default-md);
  }

  .rt-button--ghost {
    --_surface: var(--rt-button-ghost-surface);
    --_surface-hover: var(--rt-button-ghost-surface-hover);
    --_surface-active: var(--rt-button-ghost-surface-hover);
    --_on-surface: var(--rt-button-ghost-on-surface);
    --_border: transparent;
    --_border-pressed: var(--rt-button-ghost-border-pressed);
    --_effect: none;
  }

  .rt-button--inverted {
    --_surface: var(--rt-button-inverted-surface);
    --_surface-hover: var(--rt-button-inverted-surface-hover);
    --_surface-active: var(--rt-button-inverted-surface-hover);
    --_on-surface: var(--rt-button-inverted-on-surface);
    --_border-pressed: var(--rt-button-inverted-border-active);
    --_effect-pressed: none;
  }

  /* Intent destructive : primary et secondary. */
  .rt-button--destructive.rt-button--primary {
    --_surface: var(--rt-button-destructive-primary-surface);
    --_surface-hover: var(--rt-button-destructive-primary-surface-hover);
    --_surface-active: var(--rt-button-destructive-primary-surface-active);
    --_on-surface: var(--rt-button-destructive-primary-on-surface);
  }

  .rt-button--destructive.rt-button--secondary {
    --_surface: var(--rt-button-destructive-secondary-surface);
    --_surface-hover: var(--rt-button-destructive-secondary-surface-hover);
    --_surface-active: var(--rt-button-destructive-secondary-surface-hover);
    --_on-surface: var(--rt-button-destructive-secondary-on-surface);
    --_border-pressed: var(--rt-button-destructive-secondary-border-active);
  }

  /* Intent alternative : primary, secondary et tertiary. */
  .rt-button--alternative.rt-button--primary {
    --_surface: var(--rt-button-alternative-primary-surface);
    --_on-surface: var(--rt-button-alternative-primary-on-surface);
  }

  .rt-button--alternative.rt-button--secondary {
    --_surface: var(--rt-button-alternative-secondary-surface);
    --_surface-hover: var(--rt-button-alternative-secondary-surface-hover);
    --_surface-active: var(--rt-button-alternative-secondary-surface-hover);
    --_on-surface: var(--rt-button-alternative-secondary-on-surface);
    --_border-pressed: var(--rt-button-alternative-secondary-border-active);
  }

  .rt-button--alternative.rt-button--tertiary {
    --_surface: var(--rt-button-alternative-brand-surface);
    --_surface-hover: var(--rt-button-alternative-brand-surface-hover);
    --_surface-active: var(--rt-button-alternative-brand-surface-hover);
    --_on-surface: var(--rt-button-alternative-brand-on-surface);
    --_border: var(--_relief);
    --_border-pressed: var(--rt-button-alternative-brand-border-active);
  }

  /* Tailles. */
  /* Sans libellé : le retrait est celui de l'icône seule, le bouton reste carré. */
  .rt-button--icon-only {
    padding: var(--_icon-py) var(--_icon-px);
  }

  .rt-button--sm {
    --_px: var(--rt-button-control-padding-default-px-sm);
    --_py: var(--rt-button-control-padding-default-py-sm);
    --_gap: var(--rt-button-control-space-between-sm);
    --_icon-px: var(--rt-button-control-padding-icon-only-px-sm);
    --_icon-py: var(--rt-button-control-padding-icon-only-py-sm);
    --_radius: var(--rt-button-control-radius-sm);
    --_min-height: var(--rt-button-control-min-height-sm);
    --_border-width: var(--rt-button-control-border-size-style-sm);
    --_border-width-pressed: var(--rt-button-control-border-size-pressed-sm);
    --_icon-size: var(--rt-button-control-icon-number-sm);
    --_icon-stroke: var(--rt-icon-stroke-sm);
    --_font-size: var(--rt-typography-button-sm-font-size);
    --_line-height: var(--rt-typography-button-sm-line-height);
  }

  .rt-button--md {
    --_px: var(--rt-button-control-padding-default-px-md);
    --_py: var(--rt-button-control-padding-default-py-md);
    --_gap: var(--rt-button-control-space-between-md);
    --_icon-px: var(--rt-button-control-padding-icon-only-px-md);
    --_icon-py: var(--rt-button-control-padding-icon-only-py-md);
    --_radius: var(--rt-button-control-radius-md);
    --_min-height: var(--rt-button-control-min-height-md);
    --_icon-size: var(--rt-button-control-icon-number-md);
    --_icon-stroke: var(--rt-icon-stroke-md);
    --_font-size: var(--rt-typography-button-md-font-size);
    --_line-height: var(--rt-typography-button-md-line-height);
  }

  .rt-button--lg {
    --_px: var(--rt-button-control-padding-default-px-lg);
    --_py: var(--rt-button-control-padding-default-py-lg);
    --_gap: var(--rt-button-control-space-between-lg);
    --_icon-px: var(--rt-button-control-padding-icon-only-px-lg);
    --_icon-py: var(--rt-button-control-padding-icon-only-py-lg);
    --_radius: var(--rt-button-control-radius-lg);
    --_min-height: var(--rt-button-control-min-height-lg);
    --_border-width: var(--rt-button-control-border-size-style-lg);
    --_border-width-pressed: var(--rt-button-control-border-size-pressed-lg);
    --_icon-size: var(--rt-button-control-icon-number-lg);
    --_icon-stroke: var(--rt-icon-stroke-lg);
    --_font-size: var(--rt-typography-button-lg-font-size);
    --_line-height: var(--rt-typography-button-lg-line-height);
  }

  .rt-button--xl {
    --_px: var(--rt-button-control-padding-default-px-xl);
    --_py: var(--rt-button-control-padding-default-py-xl);
    --_gap: var(--rt-button-control-space-between-xl);
    --_icon-px: var(--rt-button-control-padding-icon-only-px-xl);
    --_icon-py: var(--rt-button-control-padding-icon-only-py-xl);
    --_radius: var(--rt-button-control-radius-xl);
    --_min-height: var(--rt-button-control-min-height-xl);
    --_border-width: var(--rt-button-control-border-size-style-xl);
    --_border-width-pressed: var(--rt-button-control-border-size-pressed-xl);
    --_icon-size: var(--rt-button-control-icon-number-xl);
    --_icon-stroke: var(--rt-icon-stroke-xl);
    --_font-size: var(--rt-typography-button-xl-font-size);
    --_line-height: var(--rt-typography-button-xl-line-height);
  }

  .rt-button--xxl {
    --_px: var(--rt-button-control-padding-default-px-xxl);
    --_py: var(--rt-button-control-padding-default-py-xxl);
    --_gap: var(--rt-button-control-space-between-xxl);
    --_icon-px: var(--rt-button-control-padding-icon-only-px-xxl);
    --_icon-py: var(--rt-button-control-padding-icon-only-py-xxl);
    --_radius: var(--rt-button-control-radius-xxl);
    --_min-height: var(--rt-button-control-min-height-xxl);
    --_border-width: var(--rt-button-control-border-size-style-xxl);
    --_border-width-pressed: var(--rt-button-control-border-size-pressed-xxl);
    --_icon-size: var(--rt-button-control-icon-number-xxl);
    --_icon-stroke: var(--rt-icon-stroke-xxl);
    --_font-size: var(--rt-typography-button-xxl-font-size);
    --_line-height: var(--rt-typography-button-xxl-line-height);
  }

  /* L'intent alternative a la forme pilule, à toutes les tailles. Placé après les tailles. */
  .rt-button--alternative {
    --_radius: var(--rt-button-control-radius-rounded);
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-button,
    .rt-button__icon {
      transition: none;
    }

    .rt-button:active:not(:disabled),
    .rt-button[data-rt-state="active"],
    .rt-button:active:not(:disabled) .rt-button__label + .rt-button__icon,
    .rt-button[data-rt-state="active"] .rt-button__label + .rt-button__icon {
      transform: none;
    }
  }
}
`,d8=`@layer rt.components {
  .rt-calendar {
    --_cell: var(--rt-calendar-control-size-cell);
    --_gap: var(--rt-calendar-control-gap-default-md);
    --_grid-gap: var(--rt-calendar-control-gap-grid-md);

    display: inline-flex;
    box-sizing: border-box;
    flex-direction: column;
    gap: var(--_gap);
    padding: var(--rt-calendar-control-padding-py-md) var(--rt-calendar-control-padding-px-md);
    border: var(--rt-calendar-control-border-width) solid var(--rt-calendar-default-border);
    border-radius: var(--rt-calendar-control-radius-default);
    background-color: var(--rt-calendar-default-surface);
    box-shadow: var(--rt-effect-elevation-md);
    font-family: var(--rt-typography-font-family-base), sans-serif;
  }

  /* Taille compacte : le même calendrier, serré dans son cadre. */
  .rt-calendar--sm {
    --_gap: var(--rt-calendar-control-gap-default-sm);
    --_grid-gap: var(--rt-calendar-control-gap-grid-sm);

    padding: var(--rt-calendar-control-padding-py-sm) var(--rt-calendar-control-padding-px-sm);
  }

  /* Vue jour : un tableau de sept colonnes de la taille d'une cellule, qui fixe la largeur. */
  .rt-calendar__table {
    margin: calc(-1 * var(--_grid-gap));
    border-collapse: separate;
    border-spacing: var(--_grid-gap);
  }

  .rt-calendar__table td,
  .rt-calendar__table th {
    padding: 0;
  }

  .rt-calendar__weekday {
    width: var(--_cell);
    height: var(--_cell);
    color: var(--rt-calendar-weekday-on-surface);
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    text-align: center;
  }

  .rt-calendar__table .rt-calendar__cell {
    width: var(--_cell);
  }

  /* Mois et années : douze cellules larges sur trois colonnes, dans la même largeur. */
  .rt-calendar__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--rt-calendar-control-gap-period);
    width: calc(7 * var(--_cell) + 6 * var(--_grid-gap));
    padding: var(--rt-dimension-padding-y-8) 0;
  }

  .rt-calendar__cell {
    --_surface: transparent;
    --_surface-hover: var(--rt-calendar-cell-hover-surface);
    --_on-surface: var(--rt-calendar-cell-default-on-surface);
    position: relative;
    display: flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    min-width: 0;
    height: var(--_cell);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--rt-calendar-control-radius-cell);
    background-color: var(--_surface);
    color: var(--_on-surface);
    font: inherit;
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-medium);
    font-variant-numeric: tabular-nums;
    line-height: var(--rt-typography-body-md-line-height);
    cursor: pointer;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-calendar__grid .rt-calendar__cell {
    height: var(--rt-calendar-control-height-period);
  }

  /* Jour d'un mois voisin : atténué, toujours cliquable. */
  .rt-calendar__cell--outside {
    --_on-surface: var(--rt-calendar-cell-outside-on-surface);
  }

  /* Entre les deux bornes d'une période. */
  .rt-calendar__cell--in-range,
  .rt-calendar__cell[data-highlighted]:not(.rt-calendar__cell--selected) {
    --_surface: var(--rt-calendar-cell-in-range-surface);
    --_surface-hover: var(--rt-calendar-cell-in-range-hover-surface);
    --_on-surface: var(--rt-calendar-cell-in-range-on-surface);

    font-weight: var(--rt-typography-font-weight-bold);
  }

  /* Date choisie, ou borne d'une période. */
  .rt-calendar__cell--selected {
    --_surface: var(--rt-calendar-cell-selected-surface);
    --_surface-hover: var(--rt-calendar-cell-selected-hover-surface);
    --_on-surface: var(--rt-calendar-cell-selected-on-surface);

    font-weight: var(--rt-typography-font-weight-bold);
  }

  /* Repère d'aujourd'hui : un point dans le coin de la cellule. */
  .rt-calendar__today {
    position: absolute;
    top: var(--rt-dimension-gap-4);
    right: var(--rt-dimension-gap-4);
    width: var(--rt-dimension-stroke-3);
    height: var(--rt-dimension-stroke-3);
    border-radius: var(--rt-dimension-radius-full);
    background-color: var(--rt-calendar-cell-today-surface);
  }

  .rt-calendar__cell--selected .rt-calendar__today {
    background-color: var(--rt-calendar-cell-selected-on-surface);
  }

  .rt-calendar__cell:hover:not(:disabled, [data-disabled]),
  .rt-calendar[data-rt-state="hover"] .rt-calendar__cell:not(:disabled, [data-disabled]) {
    background-color: var(--_surface-hover);
  }

  .rt-calendar__cell:active:not(:disabled, [data-disabled]) {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  .rt-calendar__cell:focus-visible,
  .rt-calendar[data-rt-state="focus"] .rt-calendar__cell--selected {
    z-index: 1;
    /* L'anneau de focus est détaché : entre lui et la date, on voit le fond du calendrier. */
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-calendar__cell:disabled,
  .rt-calendar__cell[data-disabled],
  .rt-calendar[data-rt-state="disabled"] .rt-calendar__cell {
    --_surface: var(--rt-calendar-cell-disabled-surface);
    --_on-surface: var(--rt-calendar-cell-disabled-on-surface);

    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-calendar__cell {
      transition: none;
    }

    .rt-calendar__cell:active:not(:disabled, [data-disabled]) {
      transform: none;
    }
  }
}
`,f8=`@layer rt.components {
  /* Une surface qui regroupe ce qui se choisit, s'ouvre ou se déplace d'un bloc. */
  .rt-card {
    --_pad: var(--rt-dimension-padding-x-16);
    --_gap: var(--rt-dimension-gap-16);
    --_radius: var(--rt-dimension-radius-24);
    --_icon: var(--rt-dimension-height-content-h-32);
    --_title: var(--rt-text-fluid-sub-heading-sm-700-sub-heading-large);
    --_subtitle: var(--rt-text-body-250-body-medium);
    --_body: var(--rt-text-body-400-body-medium);

    position: relative;
    display: flex;
    box-sizing: border-box;
    width: 100%;
    flex-direction: column;
    gap: var(--_gap);
    padding: var(--_pad);
    border: var(--rt-dimension-stroke-1) solid transparent;
    border-radius: var(--_radius);
    background-color: var(--rt-color-scene-default-surface);
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-card--md {
    --_pad: var(--rt-dimension-padding-x-12);
    --_gap: var(--rt-dimension-gap-12);
    --_radius: var(--rt-dimension-radius-16);
    --_icon: var(--rt-dimension-height-content-h-28);
    --_title: var(--rt-text-body-700-body-large);
    --_subtitle: var(--rt-text-body-250-body-small);
    --_body: var(--rt-text-body-400-body-small);
  }

  .rt-card--xl {
    --_pad: var(--rt-dimension-padding-x-24);
  }

  .rt-card--bordered {
    border-color: var(--rt-color-scene-ambient-border);
  }

  .rt-card__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--rt-dimension-gap-12);
  }

  .rt-card--divided .rt-card__header {
    padding-bottom: var(--_gap);
    border-bottom: var(--rt-dimension-stroke-1) solid var(--rt-color-scene-ambient-border-subtle);
  }

  .rt-card__icon {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--_icon);
    height: var(--_icon);
    padding: var(--rt-dimension-padding-x-6);
    border-radius: var(--rt-dimension-radius-8);
    background-color: var(--rt-color-scene-default-surface-alt);
    color: var(--rt-color-action-secondary-on-surface);
  }

  .rt-card__icon > * {
    width: 100%;
    height: 100%;
  }

  /* Trop étroit pour le titre et l'action côte à côte : l'action passe dessous. */
  .rt-card__text {
    display: grid;
    flex: 1 1 16ch;
    gap: var(--rt-dimension-gap-4);
    min-width: 0;
  }

  .rt-card__title {
    margin: 0;
    font: var(--_title);
    overflow-wrap: break-word;
  }

  .rt-card__subtitle {
    margin: 0;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--_subtitle);
  }

  .rt-card__body {
    font: var(--_body);
  }

  /* Au-dessus du lien qui couvre la carte : une action reste cliquable à part. */
  .rt-card__actions,
  .rt-card__footer {
    position: relative;
    z-index: 1;
  }

  .rt-card__actions {
    display: flex;
    flex: none;
    gap: var(--rt-dimension-gap-8);
  }

  .rt-card__actions:first-child {
    margin-inline-start: auto;
  }

  .rt-card__footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--rt-dimension-gap-8);
  }

  .rt-card__link {
    color: inherit;
    outline: none;
    text-decoration: none;
  }

  .rt-card__link::after {
    position: absolute;
    border-radius: var(--_radius);
    content: "";
    inset: 0;
  }

  .rt-card--link {
    transition:
      box-shadow var(--rt-motion-duration-300) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-card--link:hover,
  .rt-card[data-rt-state="hover"] {
    box-shadow: var(--rt-effect-elevation-md);
    transform: translateY(calc(var(--rt-dimension-gap-4) * -1));
  }

  .rt-card--link:has(.rt-card__link:active),
  .rt-card[data-rt-state="active"] {
    box-shadow: var(--rt-effect-elevation-sm);
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
  }

  .rt-card--link:has(.rt-card__link:focus-visible),
  .rt-card[data-rt-state="focus"] {
    /* L'ombre disparaît en couleurs forcées : ce contour y prend le relais. */
    outline: var(--rt-dimension-stroke-2) solid transparent;
    box-shadow: var(--rt-effect-focus-lg);
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-card--link,
    .rt-card--link:hover,
    .rt-card--link:has(.rt-card__link:active) {
      transform: none;
      transition: none;
    }
  }
}
`,p8=`@layer rt.components {
  .rt-checkbox {
    --_size: var(--rt-checkbox-control-size-control-md);
    --_gap: var(--rt-checkbox-control-gap-md);
    --_py: var(--rt-checkbox-control-padding-container-py-md);
    --_radius: var(--rt-checkbox-control-radius-control-md);
    --_label: var(--rt-text-body-700-body-small);
    --_description: var(--rt-text-body-250-body-small);
    --_error: var(--rt-text-body-400-body-small);
  }

  .rt-checkbox--sm {
    --_size: var(--rt-checkbox-control-size-control-sm);
    --_gap: var(--rt-checkbox-control-gap-sm);
    --_py: var(--rt-checkbox-control-padding-container-py-sm);
    --_radius: var(--rt-checkbox-control-radius-control-sm);
    --_description: var(--rt-text-caption-500-caption-medium);
  }

  .rt-checkbox--lg {
    --_size: var(--rt-checkbox-control-size-control-lg);
    --_gap: var(--rt-checkbox-control-gap-lg);
    --_py: var(--rt-checkbox-control-padding-container-py-lg);
    --_radius: var(--rt-checkbox-control-radius-control-lg);
    --_label: var(--rt-text-body-700-body-medium);
    --_description: var(--rt-text-body-250-body-medium);
    --_error: var(--rt-text-body-400-body-medium);
  }

  /* En ligne légère, le contrôle est d'un cran plus petit : la ligne porte la taille. */
  .rt-checkbox--row {
    --_size: var(--rt-checkbox-control-size-control-sm);
    --_radius: var(--rt-checkbox-control-radius-control-sm);
    --_gap: var(--rt-checkbox-control-gap-row);
    --_row: var(--rt-checkbox-control-height-row-md);
    --_row-label: var(--rt-text-body-500-body-small);
    --_label: var(--rt-text-body-700-body-small);
    --_description: var(--rt-text-body-250-body-small);
    --_error: var(--rt-text-body-400-body-small);
  }

  .rt-checkbox--row.rt-checkbox--sm {
    --_row: var(--rt-checkbox-control-height-row-sm);
  }

  .rt-checkbox--row.rt-checkbox--lg {
    --_size: var(--rt-checkbox-control-size-control-md);
    --_radius: var(--rt-checkbox-control-radius-control-md);
    --_row: var(--rt-checkbox-control-height-row-lg);
    --_row-label: var(--rt-text-body-500-body-medium);
    --_label: var(--rt-text-body-700-body-medium);
    --_description: var(--rt-text-body-250-body-medium);
    --_error: var(--rt-text-body-400-body-medium);
  }

  /* Une ligne : le contrôle, puis son texte. Tout est cliquable. */
  .rt-checkbox {
    display: inline-flex;
    box-sizing: border-box;
    align-items: flex-start;
    gap: var(--_gap);
    color: var(--rt-checkbox-default-on-surface);
    font: var(--_label);
    cursor: pointer;
  }

  /* Pleine largeur : la ligne, ou la carte, prend la place de son parent. */
  .rt-checkbox--fill {
    display: flex;
    width: 100%;
  }

  /* Le texte avant le contrôle : le contrôle se cale en bout de ligne. */
  .rt-checkbox--start {
    flex-direction: row-reverse;
    justify-content: space-between;
  }

  .rt-checkbox__control {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--_size);
    height: var(--_size);
    margin: calc((1lh - var(--_size)) / 2) 0;
    padding: var(--rt-dimension-padding-x-2);
    border: var(--rt-checkbox-control-border-width) solid var(--rt-checkbox-control-default-border);
    border-radius: var(--_radius);
    outline: none;
    background-color: var(--rt-checkbox-control-default-surface);
    color: var(--rt-checkbox-control-selected-on-surface);
    cursor: inherit;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-checkbox__mark {
    display: flex;
    width: 100%;
    height: 100%;
  }

  .rt-checkbox__mark svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-dimension-stroke-3);
  }

  /* La coche se trace d'un trait : le tracé a une longueur de 1 (\`pathLength\`). */
  .rt-checkbox__mark path {
    stroke-dasharray: 1;
    animation: rt-checkbox-draw var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  @keyframes rt-checkbox-draw {
    from {
      stroke-dashoffset: 1;
    }
  }

  /* Le texte, puis le compteur s'il y en a un, calé en bout de ligne. */
  .rt-checkbox__body {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--_gap);
    min-width: 0;
  }

  .rt-checkbox__text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  .rt-checkbox__count {
    flex: none;
    color: var(--rt-checkbox-count-on-surface);
    font: var(--rt-text-caption-400-caption-medium);
  }

  .rt-checkbox__description {
    color: var(--rt-checkbox-description-on-surface);
    font: var(--_description);
  }

  .rt-checkbox__error {
    color: var(--rt-checkbox-error-on-surface);
    font: var(--_error);
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle. */
  .rt-checkbox:hover .rt-checkbox__control,
  .rt-checkbox[data-rt-state="hover"] .rt-checkbox__control {
    background-color: var(--rt-checkbox-control-hover-surface);
  }

  .rt-checkbox__control[data-state="checked"],
  .rt-checkbox__control[data-state="indeterminate"] {
    border-color: var(--rt-checkbox-control-selected-surface);
    background-color: var(--rt-checkbox-control-selected-surface);
    box-shadow: var(--rt-effect-utilities-style-button);
  }

  .rt-checkbox:hover .rt-checkbox__control[data-state="checked"],
  .rt-checkbox:hover .rt-checkbox__control[data-state="indeterminate"],
  .rt-checkbox[data-rt-state="hover"] .rt-checkbox__control[data-state="checked"],
  .rt-checkbox[data-rt-state="hover"] .rt-checkbox__control[data-state="indeterminate"] {
    border-color: var(--rt-checkbox-control-selected-hover-surface);
    background-color: var(--rt-checkbox-control-selected-hover-surface);
  }

  /* Pression : le contrôle se comprime vite, puis revient en ressort au relâchement (la transition
     de retour est celle de la règle de base). */
  .rt-checkbox:active .rt-checkbox__control:not([data-disabled]) {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  /* L'anneau de focus est détaché : entre lui et le contrôle, on voit le fond de la page. */
  .rt-checkbox__control:focus-visible,
  .rt-checkbox[data-rt-state="focus"] .rt-checkbox__control {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-checkbox--invalid
    .rt-checkbox__control:not([data-state="checked"], [data-state="indeterminate"]) {
    border-color: var(--rt-checkbox-control-invalid-border);
    background-color: var(--rt-checkbox-control-invalid-surface);
  }

  /* Indisponible : le contrôle et son texte s'éteignent ensemble. */
  .rt-checkbox:has(.rt-checkbox__control[data-disabled]),
  .rt-checkbox.rt-checkbox--disabled,
  .rt-checkbox[data-rt-state="disabled"] {
    color: var(--rt-checkbox-disabled-on-surface);
    cursor: not-allowed;
  }

  .rt-checkbox:has(.rt-checkbox__control[data-disabled]) .rt-checkbox__description,
  .rt-checkbox[data-rt-state="disabled"] .rt-checkbox__description {
    color: var(--rt-checkbox-disabled-on-surface);
  }

  .rt-checkbox .rt-checkbox__control[data-disabled],
  .rt-checkbox:hover .rt-checkbox__control[data-disabled],
  .rt-checkbox[data-rt-state="disabled"] .rt-checkbox__control {
    border-color: var(--rt-checkbox-control-disabled-border);
    background-color: var(--rt-checkbox-control-disabled-surface);
    box-shadow: none;
    color: var(--rt-checkbox-control-disabled-on-surface);
  }

  /* Avec un cadre : toute la ligne devient une carte, teintée quand le choix est fait. */
  .rt-checkbox--card {
    padding: var(--_py) var(--rt-checkbox-control-padding-container-px);
    border: var(--rt-checkbox-control-border-width) solid
      var(--rt-checkbox-container-default-border);
    border-radius: var(--rt-checkbox-control-radius-container);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* La carte réagit en entier : le survol sur son fond et son contour, le focus autour d'elle. */
  .rt-checkbox--card:hover:not(:has(.rt-checkbox__control[data-disabled])),
  .rt-checkbox--card[data-rt-state="hover"] {
    border-color: var(--rt-checkbox-container-hover-border);
    background-color: var(--rt-checkbox-container-hover-surface);
  }

  .rt-checkbox--card:has(.rt-checkbox__control:focus-visible),
  .rt-checkbox--card[data-rt-state="focus"] {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-checkbox--card .rt-checkbox__control:focus-visible,
  .rt-checkbox--card[data-rt-state="focus"] .rt-checkbox__control {
    outline: none;
  }

  .rt-checkbox--card:has(.rt-checkbox__control[data-state="checked"]:not([data-disabled])) {
    border-color: var(--rt-checkbox-container-selected-border);
    background-color: var(--rt-checkbox-container-selected-surface);
  }

  /* Une case cochée et indisponible garde une carte pleine, éteinte. */
  .rt-checkbox--card:has(.rt-checkbox__control[data-state="checked"][data-disabled]),
  .rt-checkbox--card[data-rt-state="disabled"]:has(.rt-checkbox__control[data-state="checked"]) {
    border-color: var(--rt-checkbox-container-disabled-border);
    background-color: var(--rt-checkbox-container-disabled-surface);
  }

  /* En ligne légère : une ligne de liste, teintée au survol et une fois cochée. C'est la forme des
     choix d'un filtre. */
  .rt-checkbox--row {
    align-items: center;
    min-height: var(--_row);
    padding: var(--rt-dimension-padding-y-4) var(--rt-checkbox-control-padding-row-px);
    border-radius: var(--rt-checkbox-control-radius-row);
    color: var(--rt-checkbox-row-default-on-surface);
    font: var(--_row-label);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-checkbox--row .rt-checkbox__control {
    margin: 0;
  }

  .rt-checkbox--row:hover:not(:has(.rt-checkbox__control[data-disabled])),
  .rt-checkbox--row[data-rt-state="hover"] {
    background-color: var(--rt-checkbox-row-hover-surface);
  }

  .rt-checkbox--row:has(.rt-checkbox__control[data-state="checked"]:not([data-disabled])) {
    background-color: var(--rt-checkbox-row-selected-surface);
    color: var(--rt-checkbox-row-selected-on-surface);
    font: var(--_label);
  }

  /* Dans une liste qui défile, l'anneau de focus reste à l'intérieur de la ligne. */
  .rt-checkbox--row:has(.rt-checkbox__control:focus-visible),
  .rt-checkbox--row[data-rt-state="focus"] {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: calc(-1 * var(--rt-dimension-stroke-2));
  }

  .rt-checkbox--row .rt-checkbox__control:focus-visible,
  .rt-checkbox--row[data-rt-state="focus"] .rt-checkbox__control {
    outline: none;
  }

  .rt-checkbox--row:has(.rt-checkbox__control[data-disabled]),
  .rt-checkbox--row[data-rt-state="disabled"] {
    background-color: transparent;
    color: var(--rt-checkbox-disabled-on-surface);
  }

  /* La marque seule (CheckboxMark) : le contrôle sans texte, pour un composant qui porte lui-même
     le rôle et le clavier. */
  .rt-checkbox--mark {
    display: inline-flex;
    flex: none;
    gap: 0;
    cursor: inherit;
  }

  .rt-checkbox--mark .rt-checkbox__control {
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-checkbox,
    .rt-checkbox__control {
      transition: none;
    }

    .rt-checkbox__mark path {
      animation: none;
    }
  }
}
`,m8=`@layer rt.components {
  .rt-date-nav {
    position: relative;
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    gap: var(--rt-date-nav-control-gap-default);
    font-family: var(--rt-typography-font-family-base), sans-serif;
  }

  .rt-date-nav--fill {
    display: flex;
    width: 100%;
  }

  .rt-date-nav--fill .rt-date-nav__display {
    flex: 1;
    min-width: 0;
  }

  /* Variante bordée : la barre devient un bloc posé sur la page. */
  .rt-date-nav--bordered {
    padding: var(--rt-date-nav-control-padding-py) var(--rt-date-nav-control-padding-px);
    border: var(--rt-date-nav-control-border-width) solid var(--rt-date-nav-default-border);
    border-radius: var(--rt-date-nav-control-radius-default);
    background-color: var(--rt-date-nav-default-surface);
  }

  /* Les flèches sont des IconButton : elles gardent leur taille quand la barre s'étire. */
  .rt-date-nav__button {
    flex: none;
  }

  /* La date. Inerte par défaut ; active, elle se presse comme un bouton. */
  .rt-date-nav__display {
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    gap: var(--rt-date-nav-control-gap-display);
    min-height: var(--rt-button-control-min-height-sm);
    margin: 0;
    padding: var(--rt-date-nav-control-padding-display-py)
      var(--rt-date-nav-control-padding-display-px);
    border: 0;
    border-radius: var(--rt-date-nav-control-radius-display);
    background-color: transparent;
    color: var(--rt-date-nav-display-on-surface);
    font: inherit;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-date-nav--active .rt-date-nav__display {
    background-color: var(--rt-date-nav-display-active-surface);
    cursor: pointer;
  }

  /* Saisie au clavier : la date est un champ sans cadre, l'anneau de focus entoure la zone. */
  .rt-date-nav__input {
    width: 9ch;
    margin: 0;
    padding: 0;
    border: 0;
    outline: none;
    background-color: transparent;
    color: inherit;
    font-family: inherit;
    text-align: center;
  }

  .rt-date-nav__input::placeholder {
    color: var(--rt-color-scene-default-on-surface-extra-subtle);
    font-weight: var(--rt-typography-font-weight-medium);
  }

  .rt-date-nav--fill .rt-date-nav__input {
    flex: 1;
  }

  /* Le retrait de fin se resserre quand un compteur ou une étiquette suit la date. */
  .rt-date-nav__display--badge {
    padding-inline-end: var(--rt-dimension-padding-x-6);
  }

  .rt-date-nav__display--tag {
    padding-inline-end: var(--rt-dimension-padding-x-4);
  }

  .rt-date-nav__value {
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    font-variant-numeric: tabular-nums;
    line-height: var(--rt-typography-body-md-line-height);
    white-space: nowrap;
  }

  .rt-date-nav__badge {
    box-sizing: border-box;
    flex: none;
    min-width: var(--rt-dimension-icon-size-20);
    padding: 0 var(--rt-dimension-padding-x-4);
    border-radius: var(--rt-dimension-radius-4);
    background-color: var(--rt-color-feedback-blue-surface);
    color: var(--rt-color-feedback-blue-on-surface);
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-dimension-icon-size-20);
    text-align: center;
  }

  .rt-date-nav--active .rt-date-nav__badge {
    background-color: var(--rt-color-scene-default-surface);
  }

  /* Le calendrier ouvert par la date active : un calque au-dessus de la page. L'ombre est celle
     du Calendar lui-même. */
  .rt-date-nav__calendar {
    z-index: 50;
    animation: rt-date-nav-in var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-date-nav__calendar:focus-visible {
    outline: none;
  }

  @keyframes rt-date-nav-in {
    from {
      opacity: 0;
      scale: var(--rt-motion-scale-press);
    }
  }

  /* La date active se presse comme un bouton, et montre son focus. */
  .rt-date-nav--active .rt-date-nav__display:active {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  .rt-date-nav__display:focus-visible,
  .rt-date-nav__display--editable:focus-within {
    /* L'anneau de focus est détaché : entre lui et le composant, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-date-nav__display {
      transition: none;
    }

    .rt-date-nav__calendar {
      animation: none;
    }
  }
}
`,h8=`@layer rt.components {
  /* La bande défile à l'horizontale quand les dates dépassent : la date active revient au centre. */
  .rt-day-strip {
    position: relative;
    display: flex;
    align-items: flex-end;
    max-width: 100%;
    overflow-x: auto;
    font-family: var(--rt-typography-font-family-base), sans-serif;
    scrollbar-width: none;
  }

  .rt-day-strip--fill {
    width: 100%;
  }

  .rt-day-strip--fill .rt-day-strip__item {
    flex: 1;
    justify-content: center;
  }

  /* L'indicateur de la date active : un trait unique qui glisse, avec un léger rebond. */
  .rt-day-strip__indicator {
    position: absolute;
    bottom: 0;
    left: 0;
    height: var(--rt-tab-bar-control-border-width-item-md);
    background-color: var(--rt-tab-bar-item-active-primary-border);
    pointer-events: none;
  }

  .rt-day-strip--ready .rt-day-strip__indicator {
    transition:
      transform var(--rt-motion-duration-450) var(--rt-motion-easing-bounce),
      width var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
  }

  /* Une date. Son filet est peint à l'intérieur : il ne change pas la hauteur. */
  .rt-day-strip__item {
    --_on-surface: var(--rt-tab-bar-item-default-on-surface);
    --_line: var(--rt-tab-bar-item-default-border);
    --_badge-surface: var(--rt-color-scene-default-surface-inverse);
    --_badge-on-surface: var(--rt-color-scene-default-on-surface-subtle);

    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    gap: var(--rt-tab-bar-control-gap-icon-md);
    margin: 0;
    padding: var(--rt-tab-bar-control-padding-item-pt-md)
      var(--rt-tab-bar-control-padding-item-px-md) var(--rt-tab-bar-control-padding-item-pb-md);
    border: 0;
    background-color: transparent;
    box-shadow: inset 0 calc(-1 * var(--rt-dimension-stroke-1)) 0 var(--_line);
    color: var(--_on-surface);
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-radius var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Le bloc de texte garde la même hauteur avec ou sans sous-libellé. */
  .rt-day-strip__text {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: calc(var(--rt-dimension-height-content-h-28) + var(--rt-dimension-stroke-2));
  }

  .rt-day-strip__sublabel {
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
    white-space: nowrap;
  }

  /* La date : ses parties en ligne, resserrées quand elle s'écrit en chiffres. */
  .rt-day-strip__date {
    display: flex;
    gap: var(--rt-dimension-gap-4);
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    font-variant-numeric: tabular-nums;
    line-height: var(--rt-typography-body-md-line-height);
    white-space: nowrap;
  }

  .rt-day-strip--numeric .rt-day-strip__date {
    gap: var(--rt-dimension-gap-2);
  }

  .rt-day-strip__badge {
    box-sizing: border-box;
    min-width: var(--rt-dimension-icon-size-20);
    padding: 0 var(--rt-dimension-padding-x-4);
    border-radius: var(--rt-dimension-radius-4);
    background-color: var(--_badge-surface);
    color: var(--_badge-on-surface);
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-dimension-icon-size-20);
    text-align: center;
  }

  /* Date active : sa couleur. Le trait épais est l'indicateur. */
  .rt-day-strip__item[data-state="active"] {
    --_on-surface: var(--rt-tab-bar-item-active-primary-on-surface);
    --_badge-surface: var(--rt-color-feedback-blue-surface);
    --_badge-on-surface: var(--rt-color-feedback-blue-on-surface);
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle : sur toutes les dates,
     sauf le focus, qu'une seule date porte à la fois. */
  .rt-day-strip__item:hover,
  .rt-day-strip__item:focus-visible,
  .rt-day-strip[data-rt-state="hover"] .rt-day-strip__item,
  .rt-day-strip[data-rt-state="focus"] .rt-day-strip__item:first-of-type {
    border-radius: var(--rt-tab-bar-control-radius-hover-focus-md)
      var(--rt-tab-bar-control-radius-hover-focus-md) 0 0;
    background-color: var(--rt-tab-bar-item-default-surface-hover);
  }

  .rt-day-strip__item:not([data-state="active"]):hover,
  .rt-day-strip__item:not([data-state="active"]):focus-visible,
  .rt-day-strip[data-rt-state="hover"] .rt-day-strip__item:not([data-state="active"]),
  .rt-day-strip[data-rt-state="focus"]
    .rt-day-strip__item:first-of-type:not([data-state="active"]) {
    --_on-surface: var(--rt-tab-bar-item-default-on-surface-hover);
  }

  .rt-day-strip__item:focus-visible,
  .rt-day-strip[data-rt-state="focus"] .rt-day-strip__item:first-of-type {
    /* L'anneau de focus se trace à l'intérieur de l'élément : la barre défile et rognerait un
       anneau extérieur. */
    outline: var(--rt-dimension-stroke-3) solid var(--rt-color-focus-ring);
    outline-offset: calc(-1 * var(--rt-dimension-stroke-3));
  }

  /* Une bande forcée en disabled n'a plus de date active à montrer. */
  .rt-day-strip[data-rt-state="disabled"] .rt-day-strip__indicator {
    display: none;
  }

  .rt-day-strip .rt-day-strip__item:disabled,
  .rt-day-strip[data-rt-state="disabled"] .rt-day-strip__item[role="tab"] {
    --_on-surface: var(--rt-tab-bar-item-disabled-on-surface);
    --_badge-surface: var(--rt-color-scene-default-surface-disabled);
    --_badge-on-surface: var(--rt-color-scene-default-on-surface-disabled);

    border-radius: 0;
    background-color: transparent;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-day-strip__item,
    .rt-day-strip--ready .rt-day-strip__indicator {
      transition: none;
    }
  }
}
`,g8=`@layer rt.components {
  /* Le voile : il assombrit la page sous le tiroir. */
  .rt-drawer__overlay {
    position: fixed;
    inset: 0;
    z-index: 60;
    background-color: var(--rt-color-scene-default-on-surface);
    opacity: var(--rt-dimension-opacity-40);
  }

  .rt-drawer__overlay[data-state="open"] {
    animation: rt-drawer-veil-in var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  .rt-drawer__overlay[data-state="closed"] {
    animation: rt-drawer-veil-out var(--rt-motion-duration-300) var(--rt-motion-easing-standard)
      forwards;
  }

  /* Le tiroir : un calque au-dessus de la page, collé à un bord. */
  .rt-drawer {
    position: fixed;
    z-index: 61;
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    outline: none;
    background-color: var(--rt-drawer-default-surface);
    box-shadow: var(--rt-effect-elevation-lg);
    color: var(--rt-drawer-default-on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    transition: transform var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
  }

  /* Dans une zone bornée par \`data-rt-boundary\`, le tiroir et son voile restent dans cette zone. */
  .rt-drawer--contained,
  .rt-drawer__overlay--contained {
    position: absolute;
  }

  /* Pendant un glissement, le tiroir suit le doigt sans délai. */
  .rt-drawer[data-swiping] {
    transition: none;
  }

  /* En bas : toute la largeur, la hauteur de son contenu, et toujours un peu de page visible
     au-dessus. Il se referme en glissant vers le bas. */
  .rt-drawer--bottom {
    right: 0;
    bottom: 0;
    left: 0;
    max-height: calc(100% - var(--rt-dimension-gap-48));
    padding-bottom: env(safe-area-inset-bottom);
    border-radius: var(--rt-drawer-control-radius-default) var(--rt-drawer-control-radius-default) 0
      0;
    transform: translateY(var(--drawer-swipe-movement-y, 0));
  }

  .rt-drawer--bottom[data-state="open"] {
    animation: rt-drawer-up var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
  }

  .rt-drawer--bottom[data-state="closed"] {
    animation: rt-drawer-down var(--rt-motion-duration-300) var(--rt-motion-easing-standard)
      forwards;
  }

  /* À droite : toute la hauteur, 400 px de large au plus. Il se referme en glissant vers la droite. */
  .rt-drawer--right {
    top: 0;
    right: 0;
    bottom: 0;
    width: min(100%, var(--rt-drawer-control-width-right));
    transform: translateX(var(--drawer-swipe-movement-x, 0));
  }

  .rt-drawer--right[data-state="open"] {
    animation: rt-drawer-in var(--rt-motion-duration-450) var(--rt-motion-easing-standard);
  }

  .rt-drawer--right[data-state="closed"] {
    animation: rt-drawer-out var(--rt-motion-duration-300) var(--rt-motion-easing-standard) forwards;
  }

  /* La poignée : elle dit que le tiroir se tire. */
  .rt-drawer__handle {
    flex: none;
    width: var(--rt-drawer-control-width-handle);
    height: var(--rt-drawer-control-height-handle);
    margin: var(--rt-drawer-control-padding-handle-pt) auto 0;
    border-radius: var(--rt-dimension-radius-full);
    background-color: var(--rt-drawer-handle-surface);
  }

  .rt-drawer__header {
    display: flex;
    flex: none;
    align-items: flex-start;
    gap: var(--rt-drawer-control-gap-header);
    padding: var(--rt-drawer-control-padding-header-py) var(--rt-drawer-control-padding-header-pe)
      var(--rt-drawer-control-padding-header-py) var(--rt-drawer-control-padding-header-px);
  }

  .rt-drawer__heading {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--rt-drawer-control-gap-heading);
    min-width: 0;
    padding: var(--rt-drawer-control-padding-heading-py) 0;
  }

  .rt-drawer__title {
    margin: 0;
    font-size: var(--rt-typography-body-lg-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-typography-body-lg-line-height);
  }

  .rt-drawer__description {
    margin: 0;
    color: var(--rt-drawer-description-on-surface);
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
  }

  /* Retour et fermeture : deux boutons d'icône, aux deux bouts de l'en-tête. */
  .rt-drawer__action {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--rt-drawer-control-size-action);
    height: var(--rt-drawer-control-size-action);
    margin: 0;
    padding: var(--rt-drawer-control-padding-action);
    border: 0;
    border-radius: var(--rt-drawer-control-radius-action);
    outline: none;
    background-color: transparent;
    color: var(--rt-drawer-action-on-surface);
    cursor: pointer;
    transition: background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-drawer__action svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-icon-stroke-md);
  }

  .rt-drawer__action:hover {
    background-color: var(--rt-drawer-action-hover-surface);
  }

  .rt-drawer__action:focus-visible {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  /* Le corps défile seul : l'en-tête et les actions restent en place. */
  .rt-drawer__body {
    flex: 1;
    min-height: 0;
    padding: 0 var(--rt-drawer-control-padding-body-px) var(--rt-drawer-control-padding-body-pb);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  /* Les actions, épinglées en bas. En bas d'écran, elles se partagent la largeur ; à droite,
     elles se rangent en fin de ligne. */
  .rt-drawer__footer {
    display: flex;
    flex: none;
    gap: var(--rt-drawer-control-gap-footer);
    padding: var(--rt-drawer-control-padding-footer-py) var(--rt-drawer-control-padding-footer-px);
    border-top: var(--rt-drawer-control-border-width) solid var(--rt-drawer-footer-border);
  }

  .rt-drawer--bottom .rt-drawer__footer > * {
    flex: 1;
  }

  .rt-drawer--right .rt-drawer__footer {
    justify-content: flex-end;
  }

  @keyframes rt-drawer-veil-in {
    from {
      opacity: 0;
    }
  }

  @keyframes rt-drawer-veil-out {
    to {
      opacity: 0;
    }
  }

  @keyframes rt-drawer-up {
    from {
      translate: 0 100%;
    }
  }

  @keyframes rt-drawer-down {
    to {
      translate: 0 100%;
    }
  }

  @keyframes rt-drawer-in {
    from {
      translate: 100% 0;
    }
  }

  @keyframes rt-drawer-out {
    to {
      translate: 100% 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-drawer,
    .rt-drawer__overlay {
      transition: none;
    }

    /* Mêmes sélecteurs que les règles qui posent les animations : une classe seule ne les
       couperait pas. */
    .rt-drawer__overlay[data-state="open"],
    .rt-drawer__overlay[data-state="closed"],
    .rt-drawer--bottom[data-state="open"],
    .rt-drawer--bottom[data-state="closed"],
    .rt-drawer--right[data-state="open"],
    .rt-drawer--right[data-state="closed"] {
      animation: none;
    }
  }
}
`,_8=`@layer rt.components {
  /* Ce qu'on voit quand il n'y a rien à montrer : ce qui se passe, et quoi faire. */
  .rt-empty-state {
    --_title: var(--rt-text-fluid-heading-sm-700-heading-03);
    --_description: var(--rt-text-body-400-body-medium);
    --_icon: var(--rt-dimension-height-content-h-40);
    --_pad: var(--rt-dimension-padding-y-32);

    display: flex;
    box-sizing: border-box;
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    padding: var(--_pad) 0;
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-empty-state--md {
    --_title: var(--rt-text-body-700-body-large);
    --_description: var(--rt-text-body-400-body-small);
    --_icon: var(--rt-dimension-height-content-h-28);
    --_pad: var(--rt-dimension-padding-y-16);
  }

  .rt-empty-state__media {
    max-width: 100%;
    margin-bottom: var(--rt-dimension-gap-24);
    animation: rt-empty-state-enter var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
  }

  .rt-empty-state__icon {
    display: block;
    width: var(--_icon);
    height: var(--_icon);
    color: var(--rt-color-action-secondary-on-surface);
  }

  .rt-empty-state__text {
    display: grid;
    gap: var(--rt-dimension-gap-8);
  }

  .rt-empty-state__title {
    margin: 0;
    font: var(--_title);
    text-wrap: balance;
  }

  .rt-empty-state__description {
    max-width: 48ch;
    margin: 0;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--_description);
    text-wrap: pretty;
  }

  .rt-empty-state__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--rt-dimension-gap-8);
    margin-top: var(--rt-dimension-gap-20);
  }

  @keyframes rt-empty-state-enter {
    from {
      transform: translateY(var(--rt-dimension-gap-16));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-empty-state__media {
      animation: none;
    }
  }
}
`,v8=`@layer rt.components {
  /* Le filtre : une puce qui ouvre un panneau de choix. */
  .rt-filter-select {
    --_surface: var(--rt-filter-select-trigger-default-surface);
    --_surface-hover: var(--rt-filter-select-trigger-hover-surface);
    --_border: var(--rt-filter-select-trigger-default-border);
    --_border-hover: var(--rt-filter-select-trigger-hover-border);
    --_on-surface: var(--rt-filter-select-trigger-default-on-surface);
    --_box: var(--rt-filter-select-control-size-chevron-sm);
    --_icon: var(--rt-filter-select-control-size-icon-sm);
    --_font: var(--rt-typography-body-sm-font-size);
    --_count: var(--rt-typography-caption-md-font-size);
    --_chevron: transparent;
    --_chevron-hover: var(--rt-filter-select-chevron-active-surface);
    --_badge: var(--rt-filter-select-counter-surface);
    --_height: var(--rt-filter-select-control-height-trigger-sm);
    --_px: var(--rt-filter-select-control-padding-trigger-px-sm);
    --_pe: var(--rt-filter-select-control-padding-trigger-pe-sm);
    --_ring: transparent;

    position: relative;
    display: inline-flex;
    max-width: 100%;
    border-radius: var(--rt-filter-select-control-radius-trigger);
    /* L'anneau de focus est détaché de la puce : entre les deux, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-2) solid var(--_ring);
    outline-offset: var(--rt-dimension-stroke-2);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    transition: outline-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Tailles : 28 px de haut par défaut, puis 36 et 44 px, contour compris. Icône, chevron et croix grandissent avec la
     puce, pour garder les mêmes proportions. */
  .rt-filter-select--md {
    --_height: var(--rt-filter-select-control-height-trigger-md);
    --_px: var(--rt-filter-select-control-padding-trigger-px-md);
    --_pe: var(--rt-filter-select-control-padding-trigger-pe-md);
    --_box: var(--rt-filter-select-control-size-chevron-md);
    --_icon: var(--rt-filter-select-control-size-icon-md);
    --_count: var(--rt-typography-body-sm-font-size);
  }

  .rt-filter-select--lg {
    --_height: var(--rt-filter-select-control-height-trigger-lg);
    --_px: var(--rt-filter-select-control-padding-trigger-px-lg);
    --_pe: var(--rt-filter-select-control-padding-trigger-pe-lg);
    --_box: var(--rt-filter-select-control-size-chevron-lg);
    --_icon: var(--rt-filter-select-control-size-icon-lg);
    --_font: var(--rt-typography-body-md-font-size);
    --_count: var(--rt-typography-body-md-font-size);
  }

  .rt-filter-select__trigger {
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    gap: var(--rt-filter-select-control-gap-trigger);
    min-width: 0;
    min-height: var(--_height);
    margin: 0;
    padding: 0 var(--_pe) 0 var(--_px);
    border: var(--rt-filter-select-control-border-width) solid var(--_border);
    border-radius: var(--rt-filter-select-control-radius-trigger);
    outline: none;
    background-color: var(--_surface);
    color: var(--_on-surface);
    font: inherit;
    cursor: pointer;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Sans chevron ni croix, le retrait est le même des deux côtés. */
  .rt-filter-select--toggle:not(.rt-filter-select--selected.rt-filter-select--dismissible) {
    --_pe: var(--_px);
  }

  .rt-filter-select__value {
    overflow: hidden;
    font-size: var(--_font);
    font-weight: var(--rt-typography-font-weight-medium);
    line-height: var(--_box);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .rt-filter-select__icon {
    flex: none;
    width: var(--_icon);
    height: var(--_icon);
    stroke-width: var(--rt-icon-stroke-md);
  }

  /* Le compteur d'un choix multiple : une pastille plus soutenue que la puce. */
  .rt-filter-select__badge {
    flex: none;
    box-sizing: border-box;
    min-width: var(--_box);
    padding: 0 var(--rt-filter-select-control-padding-counter-px);
    border-radius: var(--rt-filter-select-control-radius-chevron);
    background-color: var(--_badge);
    color: var(--rt-filter-select-counter-on-surface);
    font-size: var(--_count);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--_box);
    text-align: center;
    transition: background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Le chevron, dans sa case : la case se teinte quand le panneau est ouvert. */
  .rt-filter-select__chevron,
  .rt-filter-select__clear {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--_box);
    height: var(--_box);
    padding: var(--rt-dimension-padding-x-2);
    border-radius: var(--rt-filter-select-control-radius-chevron);
  }

  .rt-filter-select__chevron {
    background-color: var(--_chevron);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      opacity var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-filter-select__chevron svg,
  .rt-filter-select__clear svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-icon-stroke-md);
  }

  .rt-filter-select__chevron svg {
    transition: transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-filter-select--open .rt-filter-select__chevron svg {
    transform: rotate(180deg);
  }

  .rt-filter-select__chevron:hover {
    background-color: var(--_chevron-hover);
  }

  /* La croix d'un filtre posé prend la place du chevron, au survol ou au clavier : le chevron
     s'efface, la croix apparaît au même endroit, sans fond tant qu'on ne la survole pas. */
  .rt-filter-select__clear {
    position: absolute;
    top: 0;
    right: calc(var(--_pe) + var(--rt-filter-select-control-border-width));
    bottom: 0;
    margin: auto 0;
    border: 0;
    outline: none;
    background-color: transparent;
    color: var(--rt-filter-select-trigger-selected-on-surface);
    opacity: 0;
    cursor: pointer;
    transition:
      opacity var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-filter-select__clear:hover {
    background-color: var(--_chevron-hover);
  }

  .rt-filter-select__clear:focus-visible {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-1);
    opacity: 1;
  }

  @media (hover: hover) {
    .rt-filter-select--selected.rt-filter-select--dismissible:hover .rt-filter-select__clear {
      opacity: 1;
    }

    .rt-filter-select--selected.rt-filter-select--dismissible:not(.rt-filter-select--toggle):hover
      .rt-filter-select__chevron {
      opacity: 0;
    }
  }

  .rt-filter-select--selected:has(.rt-filter-select__clear:focus-visible)
    .rt-filter-select__chevron,
  .rt-filter-select--selected.rt-filter-select--dismissible:not(
      .rt-filter-select--toggle
    )[data-rt-state="hover"]
    .rt-filter-select__chevron {
    opacity: 0;
  }

  .rt-filter-select--selected[data-rt-state="hover"] .rt-filter-select__clear {
    opacity: 1;
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle. */
  /* Le survol se lit sur toute la puce, croix comprise. */
  .rt-filter-select:hover .rt-filter-select__trigger,
  .rt-filter-select[data-rt-state="hover"] .rt-filter-select__trigger,
  .rt-filter-select--open .rt-filter-select__trigger,
  .rt-filter-select[data-rt-state="active"] .rt-filter-select__trigger {
    border-color: var(--_border-hover);
    background-color: var(--_surface-hover);
  }

  .rt-filter-select--open,
  .rt-filter-select[data-rt-state="active"] {
    --_chevron: var(--rt-filter-select-chevron-active-surface);
  }

  /* Posée : fond pâle et contour. Au survol, le fond se soutient. */
  .rt-filter-select--selected {
    --_surface: var(--rt-filter-select-trigger-selected-surface);
    --_surface-hover: var(--rt-filter-select-trigger-selected-hover-surface);
    --_border: var(--rt-filter-select-trigger-selected-border);
    --_border-hover: var(--rt-filter-select-trigger-selected-border);
    --_on-surface: var(--rt-filter-select-trigger-selected-on-surface);
    --_chevron-hover: var(--rt-filter-select-chevron-selected-active-surface);
  }

  /* Survolée, la puce posée prend la teinte de sa pastille : la pastille s'éclaircit. */
  .rt-filter-select--selected:hover,
  .rt-filter-select--selected[data-rt-state="hover"] {
    --_badge: var(--rt-filter-select-counter-hover-surface);
  }

  .rt-filter-select--selected.rt-filter-select--open,
  .rt-filter-select--selected[data-rt-state="active"] {
    --_chevron: var(--rt-filter-select-chevron-selected-active-surface);
  }

  .rt-filter-select:has(.rt-filter-select__trigger:focus-visible),
  .rt-filter-select[data-rt-state="focus"] {
    --_ring: var(--rt-color-focus-ring);
  }

  .rt-filter-select--disabled,
  .rt-filter-select[data-rt-state="disabled"] {
    --_surface: var(--rt-filter-select-trigger-disabled-surface);
    --_surface-hover: var(--rt-filter-select-trigger-disabled-surface);
    --_border: var(--rt-filter-select-trigger-disabled-border);
    --_border-hover: var(--rt-filter-select-trigger-disabled-border);
    --_on-surface: var(--rt-filter-select-trigger-disabled-on-surface);
  }

  .rt-filter-select--disabled .rt-filter-select__trigger,
  .rt-filter-select[data-rt-state="disabled"] .rt-filter-select__trigger {
    cursor: not-allowed;
  }

  /* Le panneau : un calque au-dessus de la page, ancré sous le filtre. */
  .rt-filter-select__panel {
    z-index: 50;
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    min-width: var(--rt-filter-select-control-min-width-panel);
    border: var(--rt-filter-select-control-border-width) solid var(--rt-filter-select-panel-border);
    border-radius: var(--rt-filter-select-control-radius-panel);
    outline: none;
    background-color: var(--rt-filter-select-panel-surface);
    box-shadow: var(--rt-effect-elevation-md);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    animation: rt-filter-select-in var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* Dans un tiroir, le libellé des choix s'aligne sur le titre : la liste rattrape son retrait. */
  .rt-filter-select__list--touch {
    display: block;
    margin: 0 calc(-1 * var(--rt-filter-select-control-padding-list-px));
  }

  .rt-filter-select__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--rt-filter-select-control-gap-header);
    padding: var(--rt-filter-select-control-padding-header-py)
      var(--rt-filter-select-control-padding-header-pe)
      var(--rt-filter-select-control-padding-header-py)
      var(--rt-filter-select-control-padding-header-px);
    border-bottom: var(--rt-filter-select-control-border-width) solid
      var(--rt-filter-select-header-border);
    color: var(--rt-filter-select-header-on-surface);
  }

  .rt-filter-select__title {
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-typography-body-sm-line-height);
  }

  .rt-filter-select__total {
    font-weight: var(--rt-typography-font-weight-medium);
  }

  .rt-filter-select__close {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--rt-filter-select-control-size-close);
    height: var(--rt-filter-select-control-size-close);
    margin: 0;
    padding: var(--rt-dimension-padding-x-4);
    border: 0;
    border-radius: var(--rt-filter-select-control-radius-chevron);
    outline: none;
    background-color: transparent;
    color: inherit;
    cursor: pointer;
    transition: background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-filter-select__close svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-icon-stroke-md);
  }

  .rt-filter-select__close:hover {
    background-color: var(--rt-color-scene-ambient-surface-alt);
  }

  .rt-filter-select__close:focus-visible {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-1);
  }

  .rt-filter-select__options {
    display: flex;
    flex-direction: column;
    gap: var(--rt-filter-select-control-gap-list);
    padding: var(--rt-filter-select-control-padding-list-py)
      var(--rt-filter-select-control-padding-list-px);
    outline: none;
  }

  .rt-filter-select__list:first-child .rt-filter-select__options {
    padding-top: var(--rt-filter-select-control-padding-list-edge);
  }

  .rt-filter-select__list:last-child .rt-filter-select__options {
    padding-bottom: var(--rt-filter-select-control-padding-list-edge);
  }

  .rt-filter-select__group {
    display: flex;
    flex-direction: column;
    gap: var(--rt-filter-select-control-gap-list);
  }

  .rt-filter-select__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--rt-filter-select-control-gap-footer);
    padding: var(--rt-filter-select-control-padding-footer-pt)
      var(--rt-filter-select-control-padding-footer-px)
      var(--rt-filter-select-control-padding-footer-pb);
  }

  @keyframes rt-filter-select-in {
    from {
      transform: translateY(calc(-1 * var(--rt-dimension-gap-6)));
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-filter-select__panel {
      animation: none;
    }

    .rt-filter-select__chevron svg {
      transition: none;
    }
  }
}
`,y8=`@layer rt.components {
  /* Le bloc de titre d'un écran : un surtitre éventuel, le titre, un sous-titre, et les actions de
     l'écran en regard. \`md\` est la forme mobile, \`lg\` celle des grands écrans. */
  .rt-page-header {
    --_title: var(--rt-text-fluid-heading-sm-700-heading-03);
    --_subtitle: var(--rt-text-body-400-body-small);
    --_gap: var(--rt-dimension-gap-6);
    --_pad-x: var(--rt-dimension-padding-x-20);
    --_pad-y: var(--rt-dimension-padding-y-16);

    display: flex;
    flex-wrap: wrap;
    box-sizing: border-box;
    width: 100%;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--rt-dimension-gap-16);
    padding: var(--_pad-y) var(--_pad-x);
    border-bottom: var(--rt-dimension-stroke-1) solid transparent;
    background-color: var(--rt-color-scene-default-surface);
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-page-header--lg {
    --_title: var(--rt-text-fluid-heading-xl-700-heading-03);
    --_subtitle: var(--rt-text-body-400-body-medium);
    --_gap: var(--rt-dimension-gap-8);
    --_pad-x: var(--rt-dimension-padding-x-32);
    --_pad-y: var(--rt-dimension-padding-y-24);
  }

  .rt-page-header--bordered {
    border-bottom-color: var(--rt-color-scene-default-border-subtle);
  }

  /* Le texte prend la place libre ; il arrive en glissant quand l'écran change. */
  .rt-page-header__text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--_gap);
    min-width: 0;
    animation: rt-page-header-enter var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  .rt-page-header__overline {
    margin: 0;
    color: var(--rt-color-action-secondary-on-surface);
    font: var(--rt-text-overline-overline);
    text-transform: uppercase;
  }

  .rt-page-header__title {
    margin: 0;
    font: var(--_title);
    text-wrap: balance;
  }

  .rt-page-header__subtitle {
    margin: 0;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--_subtitle);
  }

  .rt-page-header__actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--rt-dimension-gap-8);
  }

  @keyframes rt-page-header-enter {
    from {
      opacity: 0;
      transform: translateY(var(--rt-dimension-gap-8));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-page-header__text {
      animation: none;
    }
  }
}
`,b8=`@layer rt.components {
  .rt-popover {
    --_surface: var(--rt-popover-surface);
    --_border: var(--rt-popover-border);
    --_stroke: var(--rt-popover-control-border-width-md);
    --_pointer: var(--rt-popover-control-pointer-size-md);
    --_pointer-inset: calc(var(--rt-popover-control-radius-md) + var(--_pointer));

    position: relative;
    display: inline-flex;
    box-sizing: border-box;
    gap: var(--rt-popover-control-gap-md);
    padding: var(--rt-popover-control-py-md) var(--rt-popover-control-px-md);
    border: var(--_stroke) solid var(--_border);
    border-radius: var(--rt-popover-control-radius-md);
    background-color: var(--_surface);
    box-shadow: var(--rt-effect-elevation-tooltip);
    color: var(--rt-color-scene-default-on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
  }

  .rt-popover__content {
    display: flex;
    flex-direction: column;
    gap: var(--rt-dimension-gap-4);
    border-radius: var(--rt-dimension-radius-8);
  }

  /* Bulle ancrée à un déclencheur : elle grandit depuis lui avec un léger rebond. */
  .rt-popover[data-state] {
    /* Au-dessus de la page : le calque d'une bulle ancrée, sorti du flux en fin de body. */
    z-index: 50;
    animation: rt-popover-in var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-popover[data-state="closed"] {
    animation: rt-popover-out var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Le pointeur d'une bulle seule : un carré tourné, centré sur le contour du bord que nomme \`side\`
     (les pourcentages partent de l'intérieur du contour, d'où le demi-trait ajouté),
     placé au début, au centre ou à la fin de ce bord par \`align\`. */
  .rt-popover__tip {
    position: absolute;
    box-sizing: border-box;
    width: var(--_pointer);
    height: var(--_pointer);
    border-right: var(--_stroke) solid var(--_border);
    border-bottom: var(--_stroke) solid var(--_border);
    border-bottom-right-radius: var(--rt-dimension-radius-2);
    background-color: var(--_surface);
    translate: -50% -50%;
  }

  .rt-popover--bottom > .rt-popover__tip {
    top: calc(100% + var(--_stroke) / 2);
    rotate: 45deg;
  }

  .rt-popover--top > .rt-popover__tip {
    top: calc(var(--_stroke) / -2);
    rotate: -135deg;
  }

  .rt-popover--right > .rt-popover__tip {
    left: calc(100% + var(--_stroke) / 2);
    rotate: -45deg;
  }

  .rt-popover--left > .rt-popover__tip {
    left: calc(var(--_stroke) / -2);
    rotate: 135deg;
  }

  .rt-popover--top.rt-popover--start > .rt-popover__tip,
  .rt-popover--bottom.rt-popover--start > .rt-popover__tip {
    left: var(--_pointer-inset);
  }

  .rt-popover--top.rt-popover--center > .rt-popover__tip,
  .rt-popover--bottom.rt-popover--center > .rt-popover__tip {
    left: 50%;
  }

  .rt-popover--top.rt-popover--end > .rt-popover__tip,
  .rt-popover--bottom.rt-popover--end > .rt-popover__tip {
    left: calc(100% - var(--_pointer-inset));
  }

  .rt-popover--left.rt-popover--start > .rt-popover__tip,
  .rt-popover--right.rt-popover--start > .rt-popover__tip {
    top: var(--_pointer-inset);
  }

  .rt-popover--left.rt-popover--center > .rt-popover__tip,
  .rt-popover--right.rt-popover--center > .rt-popover__tip {
    top: 50%;
  }

  .rt-popover--left.rt-popover--end > .rt-popover__tip,
  .rt-popover--right.rt-popover--end > .rt-popover__tip {
    top: calc(100% - var(--_pointer-inset));
  }

  /* Le pointeur d'une bulle ancrée : la moitié d'un carré tourné, qui vise le déclencheur. */
  .rt-popover__pointer {
    position: relative;
    display: block;
    overflow: hidden;
    width: calc(2 * var(--_pointer));
    height: var(--_pointer);
    margin-top: calc(-1 * var(--_stroke));
  }

  .rt-popover__pointer::before {
    position: absolute;
    top: calc(var(--_pointer) / -2);
    left: calc(var(--_pointer) / 2);
    box-sizing: border-box;
    width: var(--_pointer);
    height: var(--_pointer);
    border: var(--_stroke) solid var(--_border);
    border-radius: var(--rt-dimension-radius-2);
    background-color: var(--_surface);
    content: "";
    rotate: 45deg;
  }

  @keyframes rt-popover-in {
    from {
      opacity: 0;
      scale: var(--rt-motion-scale-press);
    }
  }

  @keyframes rt-popover-out {
    to {
      opacity: 0;
      scale: var(--rt-motion-scale-press);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-popover[data-state],
    .rt-popover[data-state="closed"] {
      animation: none;
    }
  }
}
`,x8=`@layer rt.components {
  .rt-radio {
    --_size: var(--rt-radio-control-size-control-md);
    --_gap: var(--rt-radio-control-gap-md);
    --_py: var(--rt-radio-control-padding-container-py-md);
    --_dot: var(--rt-radio-control-size-dot-md);
    --_label: var(--rt-text-body-700-body-small);
    --_description: var(--rt-text-body-250-body-small);
  }

  .rt-radio--sm {
    --_size: var(--rt-radio-control-size-control-sm);
    --_gap: var(--rt-radio-control-gap-sm);
    --_py: var(--rt-radio-control-padding-container-py-sm);
    --_dot: var(--rt-radio-control-size-dot-sm);
    --_description: var(--rt-text-caption-500-caption-medium);
  }

  .rt-radio--lg {
    --_size: var(--rt-radio-control-size-control-lg);
    --_gap: var(--rt-radio-control-gap-lg);
    --_py: var(--rt-radio-control-padding-container-py-lg);
    --_dot: var(--rt-radio-control-size-dot-lg);
    --_label: var(--rt-text-body-700-body-medium);
    --_description: var(--rt-text-body-250-body-medium);
  }

  /* En ligne légère, le contrôle est d'un cran plus petit : la ligne porte la taille. */
  .rt-radio--row {
    --_size: var(--rt-radio-control-size-control-sm);
    --_dot: var(--rt-radio-control-size-dot-sm);
    --_gap: var(--rt-radio-control-gap-row);
    --_row: var(--rt-radio-control-height-row-md);
    --_row-label: var(--rt-text-body-500-body-small);
    --_label: var(--rt-text-body-700-body-small);
    --_description: var(--rt-text-body-250-body-small);
  }

  .rt-radio--row.rt-radio--sm {
    --_row: var(--rt-radio-control-height-row-sm);
  }

  .rt-radio--row.rt-radio--lg {
    --_size: var(--rt-radio-control-size-control-md);
    --_dot: var(--rt-radio-control-size-dot-md);
    --_row: var(--rt-radio-control-height-row-lg);
    --_row-label: var(--rt-text-body-500-body-medium);
    --_label: var(--rt-text-body-700-body-medium);
    --_description: var(--rt-text-body-250-body-medium);
  }

  /* Le groupe : une ligne par choix. */
  .rt-radio {
    display: inline-flex;
    flex-direction: column;
    gap: var(--rt-dimension-gap-12);
  }

  .rt-radio--card {
    gap: var(--rt-dimension-gap-8);
  }

  /* Pleine largeur : le groupe prend la place de son parent, chaque carte aussi. */
  .rt-radio--fill {
    display: flex;
    width: 100%;
  }

  /* Une ligne : le contrôle, puis son texte. Tout est cliquable. */
  .rt-radio__item {
    display: inline-flex;
    box-sizing: border-box;
    align-items: flex-start;
    gap: var(--_gap);
    color: var(--rt-radio-default-on-surface);
    font: var(--_label);
    cursor: pointer;
  }

  /* Le texte avant le contrôle : le contrôle se cale en bout de ligne. */
  .rt-radio--start .rt-radio__item {
    flex-direction: row-reverse;
    justify-content: space-between;
  }

  /* Le bouton natif couvre le contrôle dessiné, invisible : il reçoit le clic et le focus. */
  .rt-radio__box {
    position: relative;
    display: inline-flex;
    flex: none;
    margin: calc((1lh - var(--_size)) / 2) 0;
  }

  .rt-radio__input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: inherit;
  }

  .rt-radio__control {
    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--_size);
    height: var(--_size);
    border: var(--rt-radio-control-border-width) solid var(--rt-radio-control-default-border);
    border-radius: var(--rt-dimension-radius-full);
    outline: none;
    background-color: var(--rt-radio-control-default-surface);
    color: var(--rt-radio-control-selected-on-surface);
    cursor: inherit;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* Le point : centré dans le contrôle, à sa propre taille. Il arrive en grossissant, avec un
     léger rebond. */
  .rt-radio__dot {
    flex: none;
    width: var(--_dot);
    height: var(--_dot);
    border-radius: var(--rt-dimension-radius-full);
    background-color: currentcolor;
    animation: rt-radio-dot var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  @keyframes rt-radio-dot {
    from {
      transform: scale(0);
    }
  }

  /* Le texte, puis le compteur s'il y en a un, calé en bout de ligne. */
  .rt-radio__body {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--_gap);
    min-width: 0;
  }

  .rt-radio__text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  .rt-radio__count {
    flex: none;
    color: var(--rt-radio-count-on-surface);
    font: var(--rt-text-caption-400-caption-medium);
  }

  .rt-radio__description {
    color: var(--rt-radio-description-on-surface);
    font: var(--_description);
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle. */
  .rt-radio__item:hover .rt-radio__control,
  .rt-radio[data-rt-state="hover"] .rt-radio__control {
    background-color: var(--rt-radio-control-hover-surface);
  }

  .rt-radio__control[data-state="checked"],
  .rt-radio__control[data-state="indeterminate"] {
    border-color: var(--rt-radio-control-selected-surface);
    background-color: var(--rt-radio-control-selected-surface);
    box-shadow: var(--rt-effect-utilities-style-button);
  }

  .rt-radio__item:hover .rt-radio__control[data-state="checked"],
  .rt-radio__item:hover .rt-radio__control[data-state="indeterminate"],
  .rt-radio[data-rt-state="hover"] .rt-radio__control[data-state="checked"],
  .rt-radio[data-rt-state="hover"] .rt-radio__control[data-state="indeterminate"] {
    border-color: var(--rt-radio-control-selected-hover-surface);
    background-color: var(--rt-radio-control-selected-hover-surface);
  }

  /* Pression : le contrôle se comprime vite, puis revient en ressort au relâchement (la transition
     de retour est celle de la règle de base). */
  .rt-radio__item:active .rt-radio__control:not([data-disabled]) {
    transform: scale(var(--rt-motion-scale-press));
    transition-duration: var(--rt-motion-duration-150);
    transition-timing-function: var(--rt-motion-easing-standard);
  }

  /* L'anneau de focus est détaché : entre lui et le contrôle, on voit le fond de la page. */
  .rt-radio__input:focus-visible + .rt-radio__control,
  .rt-radio[data-rt-state="focus"] .rt-radio__control {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-radio--invalid .rt-radio__control:not([data-state="checked"], [data-state="indeterminate"]) {
    border-color: var(--rt-radio-control-invalid-border);
    background-color: var(--rt-radio-control-invalid-surface);
  }

  /* Indisponible : le contrôle et son texte s'éteignent ensemble. */
  .rt-radio__item:has(.rt-radio__control[data-disabled]),
  .rt-radio__item.rt-radio--disabled,
  .rt-radio[data-rt-state="disabled"] .rt-radio__item {
    color: var(--rt-radio-disabled-on-surface);
    cursor: not-allowed;
  }

  .rt-radio__item:has(.rt-radio__control[data-disabled]) .rt-radio__description,
  .rt-radio[data-rt-state="disabled"] .rt-radio__description {
    color: var(--rt-radio-disabled-on-surface);
  }

  .rt-radio__item .rt-radio__control[data-disabled],
  .rt-radio__item:hover .rt-radio__control[data-disabled],
  .rt-radio[data-rt-state="disabled"] .rt-radio__control {
    border-color: var(--rt-radio-control-disabled-border);
    background-color: var(--rt-radio-control-disabled-surface);
    box-shadow: none;
    color: var(--rt-radio-control-disabled-on-surface);
  }

  /* Avec un cadre : toute la ligne devient une carte, teintée quand le choix est fait. */
  .rt-radio--card .rt-radio__item {
    display: flex;
    padding: var(--_py) var(--rt-radio-control-padding-container-px);
    border: var(--rt-radio-control-border-width) solid var(--rt-radio-container-default-border);
    border-radius: var(--rt-radio-control-radius-container);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* La carte réagit en entier : le survol sur son fond et son contour, le focus autour d'elle. */
  .rt-radio--card .rt-radio__item:hover:not(:has(.rt-radio__control[data-disabled])),
  .rt-radio--card[data-rt-state="hover"]
    .rt-radio__item:not(:has(.rt-radio__control[data-disabled])) {
    border-color: var(--rt-radio-container-hover-border);
    background-color: var(--rt-radio-container-hover-surface);
  }

  .rt-radio--card .rt-radio__item:has(.rt-radio__input:focus-visible),
  .rt-radio--card[data-rt-state="focus"] .rt-radio__item {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-radio--card .rt-radio__input:focus-visible + .rt-radio__control,
  .rt-radio--card[data-rt-state="focus"] .rt-radio__control {
    outline: none;
  }

  .rt-radio--card
    .rt-radio__item:has(.rt-radio__control[data-state="checked"]:not([data-disabled])) {
    border-color: var(--rt-radio-container-selected-border);
    background-color: var(--rt-radio-container-selected-surface);
  }

  /* Le choix fait d'un groupe indisponible garde une carte pleine, éteinte. */
  .rt-radio--card .rt-radio__item:has(.rt-radio__control[data-state="checked"][data-disabled]),
  .rt-radio--card[data-rt-state="disabled"]
    .rt-radio__item:has(.rt-radio__control[data-state="checked"]) {
    border-color: var(--rt-radio-container-disabled-border);
    background-color: var(--rt-radio-container-disabled-surface);
  }

  /* En ligne légère : une ligne de liste, teintée au survol et quand le choix est fait. C'est la
     forme des choix d'un filtre. */
  .rt-radio--row {
    gap: var(--rt-dimension-gap-4);
  }

  .rt-radio--row .rt-radio__item {
    display: flex;
    align-items: center;
    min-height: var(--_row);
    padding: var(--rt-dimension-padding-y-4) var(--rt-radio-control-padding-row-px);
    border-radius: var(--rt-radio-control-radius-row);
    color: var(--rt-radio-row-default-on-surface);
    font: var(--_row-label);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-radio--row .rt-radio__box {
    margin: 0;
  }

  .rt-radio--row .rt-radio__item:hover:not(:has(.rt-radio__control[data-disabled])),
  .rt-radio--row[data-rt-state="hover"]
    .rt-radio__item:not(:has(.rt-radio__control[data-disabled])) {
    background-color: var(--rt-radio-row-hover-surface);
  }

  .rt-radio--row
    .rt-radio__item:has(.rt-radio__control[data-state="checked"]:not([data-disabled])) {
    background-color: var(--rt-radio-row-selected-surface);
    color: var(--rt-radio-row-selected-on-surface);
    font: var(--_label);
  }

  /* Dans une liste qui défile, l'anneau de focus reste à l'intérieur de la ligne. */
  .rt-radio--row .rt-radio__item:has(.rt-radio__input:focus-visible),
  .rt-radio--row[data-rt-state="focus"] .rt-radio__item {
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: calc(-1 * var(--rt-dimension-stroke-2));
  }

  .rt-radio--row .rt-radio__input:focus-visible + .rt-radio__control,
  .rt-radio--row[data-rt-state="focus"] .rt-radio__control {
    outline: none;
  }

  .rt-radio--row .rt-radio__item:has(.rt-radio__control[data-disabled]),
  .rt-radio--row[data-rt-state="disabled"] .rt-radio__item {
    color: var(--rt-radio-disabled-on-surface);
  }

  /* La marque seule (RadioMark) : le contrôle sans texte, pour un composant qui porte lui-même le
     rôle et le clavier. */
  .rt-radio--mark {
    display: inline-flex;
    flex: none;
    gap: 0;
    cursor: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-radio__control,
    .rt-radio__item {
      transition: none;
    }

    .rt-radio__dot {
      animation: none;
    }
  }
}
`,S8=`@layer rt.components {
  .rt-switch {
    display: inline-flex;
    align-items: center;
    gap: var(--rt-dimension-gap-8);
    color: var(--rt-color-scene-default-on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-md-line-height);
    cursor: pointer;
  }

  .rt-switch--start {
    flex-direction: row-reverse;
  }

  .rt-switch--bold {
    font-weight: var(--rt-typography-font-weight-bold);
  }

  .rt-switch--disabled {
    cursor: not-allowed;
  }

  /* Sur toute la largeur : le contrôle se cale au bord, le libellé prend la place restante. */
  .rt-switch--fill {
    display: flex;
    width: 100%;
  }

  .rt-switch--fill .rt-switch__label {
    flex: 1;
    min-width: 0;
  }

  /* Le contrôle. Le curseur est en retrait de l'épaisseur du contour plus --_inset. */
  .rt-switch__control {
    --_surface: var(--rt-toggle-default-surface);
    --_surface-hover: var(--rt-toggle-default-surface-hover);
    --_border: var(--rt-toggle-default-border);
    --_icon: var(--rt-toggle-default-on-surface);
    --_knob: var(--rt-toggle-knob-surface);
    --_knob-effect: var(--rt-effect-toggle-knob-off);
    --_inset: var(--rt-dimension-padding-x-4);
    --_stroke: var(--rt-dimension-stroke-1);
    --_knob-width: var(--rt-toggle-control-knob-width-md);
    --_travel: calc(
      var(--rt-toggle-control-width-md) - var(--_knob-width) - 2 * var(--_inset) - 2 *
        var(--_stroke)
    );

    display: inline-flex;
    box-sizing: border-box;
    flex: none;
    width: var(--rt-toggle-control-width-md);
    height: var(--_height);
    margin: 0;
    padding: var(--_inset);
    border: var(--_stroke) solid var(--_border);
    border-radius: var(--rt-toggle-control-radius-md);
    background-color: var(--_surface);
    box-shadow: var(--rt-effect-utilities-style-button-alt);
    color: var(--_icon);
    cursor: inherit;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-switch__knob {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--_knob-width);
    margin-block: var(--_squeeze, 0);
    border-radius: var(--rt-toggle-control-knob-radius-md);
    background-color: var(--_knob);
    box-shadow: var(--_knob-effect);
    transition:
      transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce),
      width var(--rt-motion-duration-300) var(--rt-motion-easing-bounce),
      margin var(--rt-motion-duration-300) var(--rt-motion-easing-bounce),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-switch__icon {
    width: var(--_icon-size);
    height: var(--_icon-size);
    stroke-width: var(--rt-icon-stroke-lg);
  }

  /* Tailles : seule la hauteur change. */
  .rt-switch--xxs {
    --_height: var(--rt-toggle-control-min-height-xxs);
    --_icon-size: var(--rt-dimension-icon-size-12);
  }

  .rt-switch--xs {
    --_height: var(--rt-toggle-control-min-height-xs);
    --_icon-size: var(--rt-dimension-icon-size-16);
  }

  .rt-switch--sm {
    --_height: var(--rt-toggle-control-min-height-sm);
    --_icon-size: var(--rt-dimension-icon-size-16);
  }

  /* Valeur activée. */
  .rt-switch__control[aria-checked="true"] {
    --_surface: var(--rt-toggle-active-surface);
    --_surface-hover: var(--rt-toggle-active-surface-hover);
    --_border: var(--rt-toggle-active-border);
    --_icon: var(--rt-toggle-active-on-surface);
    --_knob-effect: var(--rt-effect-toggle-knob-on);
  }

  .rt-switch__control[aria-checked="true"] .rt-switch__knob {
    transform: translateX(var(--_travel));
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle,
     comme la prop \`state\` du composant Figma. */
  .rt-switch:hover .rt-switch__control,
  .rt-switch[data-rt-state="hover"] .rt-switch__control {
    background-color: var(--_surface-hover);
  }

  /* Au survol le curseur s'affine ; à la pression il se compresse, puis reprend sa forme
     avec un rebond au relâchement. */
  .rt-switch:hover .rt-switch__control:not(:disabled),
  .rt-switch[data-rt-state="hover"] .rt-switch__control {
    --_squeeze: var(--rt-dimension-stroke-1);
  }

  .rt-switch__control:not(:disabled):active {
    --_squeeze: var(--rt-dimension-stroke-2);
    --_knob-width: calc(var(--rt-toggle-control-knob-width-md) - var(--rt-dimension-padding-x-4));
  }

  .rt-switch__control:not(:disabled):active .rt-switch__knob {
    transition-duration: var(--rt-motion-duration-150);
  }

  .rt-switch__control:focus-visible,
  .rt-switch[data-rt-state="focus"] .rt-switch__control {
    /* L'anneau de focus est détaché : entre lui et le composant, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-switch__control:disabled,
  .rt-switch[data-rt-state="disabled"] .rt-switch__control {
    --_surface: var(--rt-color-scene-default-surface-disabled);
    --_surface-hover: var(--rt-color-scene-default-surface-disabled);
    --_border: var(--rt-color-scene-default-border-disabled);
    --_icon: var(--rt-color-scene-default-border-disabled);
    --_knob: var(--rt-color-scene-default-surface-disabled);
    --_knob-effect: var(--rt-effect-toggle-knob-off);
    --_squeeze: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-switch__control,
    .rt-switch__knob {
      transition: none;
    }
  }
}
`,C8=`@layer rt.components {
  .rt-tab-bar {
    position: relative;
    display: flex;
    align-items: flex-end;
    /* Des onglets plus larges que la place disponible défilent, sans barre de défilement. */
    max-width: 100%;
    overflow-x: auto;
    font-family: var(--rt-typography-font-family-base), sans-serif;
    scrollbar-width: none;
  }

  .rt-tab-bar--fill {
    width: 100%;
  }

  .rt-tab-bar--fill .rt-tab-bar__item {
    flex: 1;
    justify-content: center;
  }

  /* L'indicateur de l'onglet actif : un trait unique qui glisse, avec un léger rebond. */
  .rt-tab-bar__indicator {
    position: absolute;
    bottom: 0;
    left: 0;
    height: var(--rt-tab-bar-control-border-width-item-md);
    background-color: var(--rt-tab-bar-item-active-primary-border);
    pointer-events: none;
  }

  .rt-tab-bar--secondary .rt-tab-bar__indicator {
    background-color: var(--rt-tab-bar-item-active-secondary-border);
  }

  .rt-tab-bar--ready .rt-tab-bar__indicator {
    transition:
      transform var(--rt-motion-duration-450) var(--rt-motion-easing-bounce),
      width var(--rt-motion-duration-450) var(--rt-motion-easing-bounce);
  }

  /* Un onglet. Son filet est peint à l'intérieur : il ne change pas la hauteur. */
  .rt-tab-bar__item {
    --_on-surface: var(--rt-tab-bar-item-default-on-surface);
    --_line: var(--rt-tab-bar-item-default-border);
    --_badge-surface: var(--rt-color-scene-default-surface-inverse);
    --_badge-on-surface: var(--rt-color-scene-default-on-surface-subtle);

    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    gap: var(--rt-tab-bar-control-gap-icon-md);
    margin: 0;
    padding: var(--rt-tab-bar-control-padding-item-pt-md)
      var(--rt-tab-bar-control-padding-item-px-md) var(--rt-tab-bar-control-padding-item-pb-md);
    border: 0;
    background-color: transparent;
    box-shadow: inset 0 calc(-1 * var(--rt-dimension-stroke-1)) 0 var(--_line);
    color: var(--_on-surface);
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-radius var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-tab-bar__icon {
    flex: none;
    width: var(--rt-dimension-icon-size-20);
    height: var(--rt-dimension-icon-size-20);
    stroke-width: var(--rt-icon-stroke-md);
  }

  /* Le bloc de texte garde la même hauteur avec ou sans sous-libellé. */
  .rt-tab-bar__text {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: calc(var(--rt-dimension-height-content-h-28) + var(--rt-dimension-stroke-2));
  }

  .rt-tab-bar__label {
    font-size: var(--rt-typography-body-md-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-typography-body-md-line-height);
    white-space: nowrap;
  }

  .rt-tab-bar__sublabel {
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
    white-space: nowrap;
  }

  .rt-tab-bar__badge {
    box-sizing: border-box;
    min-width: var(--rt-dimension-icon-size-20);
    padding: 0 var(--rt-dimension-padding-x-4);
    border-radius: var(--rt-dimension-radius-4);
    background-color: var(--_badge-surface);
    color: var(--_badge-on-surface);
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-dimension-icon-size-20);
    text-align: center;
  }

  /* Onglet actif : sa couleur. Le trait épais est l'indicateur. */
  .rt-tab-bar--primary .rt-tab-bar__item[data-state="active"] {
    --_on-surface: var(--rt-tab-bar-item-active-primary-on-surface);
    --_badge-surface: var(--rt-color-feedback-blue-surface);
    --_badge-on-surface: var(--rt-color-feedback-blue-on-surface);
  }

  .rt-tab-bar--secondary .rt-tab-bar__item[data-state="active"] {
    --_on-surface: var(--rt-tab-bar-item-active-secondary-on-surface);
    --_badge-surface: var(--rt-color-scene-default-on-surface);
    --_badge-on-surface: var(--rt-color-scene-default-surface);
  }

  /* États. \`data-rt-state\` force un état pour la doc et la QA visuelle : sur tous les onglets,
     sauf le focus, qu'un seul onglet porte à la fois. */
  .rt-tab-bar__item:hover,
  .rt-tab-bar__item:focus-visible,
  .rt-tab-bar[data-rt-state="hover"] .rt-tab-bar__item,
  .rt-tab-bar[data-rt-state="focus"] .rt-tab-bar__item:first-of-type {
    border-radius: var(--rt-tab-bar-control-radius-hover-focus-md)
      var(--rt-tab-bar-control-radius-hover-focus-md) 0 0;
    background-color: var(--rt-tab-bar-item-default-surface-hover);
  }

  .rt-tab-bar__item:not([data-state="active"]):hover,
  .rt-tab-bar__item:not([data-state="active"]):focus-visible,
  .rt-tab-bar[data-rt-state="hover"] .rt-tab-bar__item:not([data-state="active"]),
  .rt-tab-bar[data-rt-state="focus"] .rt-tab-bar__item:first-of-type:not([data-state="active"]) {
    --_on-surface: var(--rt-tab-bar-item-default-on-surface-hover);
  }

  .rt-tab-bar__item:focus-visible,
  .rt-tab-bar[data-rt-state="focus"] .rt-tab-bar__item:first-of-type {
    /* L'anneau de focus se trace à l'intérieur de l'élément : la barre défile et rognerait un
       anneau extérieur. */
    outline: var(--rt-dimension-stroke-3) solid var(--rt-color-focus-ring);
    outline-offset: calc(-1 * var(--rt-dimension-stroke-3));
  }

  /* Une barre forcée en disabled n'a plus d'onglet actif à montrer. */
  .rt-tab-bar[data-rt-state="disabled"] .rt-tab-bar__indicator {
    display: none;
  }

  .rt-tab-bar .rt-tab-bar__item:disabled,
  .rt-tab-bar[data-rt-state="disabled"] .rt-tab-bar__item[role="tab"] {
    --_on-surface: var(--rt-tab-bar-item-disabled-on-surface);
    --_badge-surface: var(--rt-color-scene-default-surface-disabled);
    --_badge-on-surface: var(--rt-color-scene-default-on-surface-disabled);

    border-radius: 0;
    background-color: transparent;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-tab-bar__item,
    .rt-tab-bar--ready .rt-tab-bar__indicator {
      transition: none;
    }
  }
}
`,w8=`@layer rt.components {
  .rt-tag {
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    gap: var(--rt-tag-control-gap-md);
    min-height: var(--_min-height);
    padding: var(--_py) var(--_px);
    border: var(--rt-tag-control-border-width-md) solid var(--_border);
    border-radius: var(--_radius);
    background-color: var(--_surface);
    color: var(--_on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--_font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--_line-height);
    white-space: nowrap;
  }

  .rt-tag__icon {
    flex: none;
    width: var(--rt-dimension-icon-size-16);
    height: var(--rt-dimension-icon-size-16);
    stroke-width: var(--rt-icon-stroke-sm);
  }

  /* Tailles. Le contour est compris dans la hauteur. */
  .rt-tag--xs {
    --_min-height: var(--rt-tag-control-min-height-xs);
    --_px: calc(var(--rt-tag-control-px-xs) - var(--rt-tag-control-border-width-md));
    --_py: calc(var(--rt-tag-control-py-xs) - var(--rt-tag-control-border-width-md));
    --_radius: var(--rt-tag-control-radius-xs);
    --_font-size: var(--rt-typography-caption-md-font-size);
    --_line-height: var(--rt-typography-caption-md-line-height);
  }

  .rt-tag--sm {
    --_min-height: var(--rt-tag-control-min-height-sm);
    --_px: calc(var(--rt-tag-control-px-sm) - var(--rt-tag-control-border-width-md));
    --_py: calc(var(--rt-tag-control-py-sm) - var(--rt-tag-control-border-width-md));
    --_radius: var(--rt-tag-control-radius-sm);
    --_font-size: var(--rt-typography-caption-md-font-size);
    --_line-height: var(--rt-typography-caption-md-line-height);
  }

  .rt-tag--md {
    --_min-height: var(--rt-tag-control-min-height-md);
    --_px: calc(var(--rt-tag-control-px-md) - var(--rt-tag-control-border-width-md));
    --_py: calc(var(--rt-tag-control-py-md) - var(--rt-tag-control-border-width-md));
    --_radius: var(--rt-tag-control-radius-md);
    --_font-size: var(--rt-typography-body-sm-font-size);
    --_line-height: var(--rt-typography-body-sm-line-height);
  }

  /* Couleurs : une famille de tokens par couple intent, variant. */
  .rt-tag--default.rt-tag--soft {
    --_surface: var(--rt-tag-default-soft-surface);
    --_on-surface: var(--rt-tag-default-soft-on-surface);
    --_border: transparent;
  }

  .rt-tag--default.rt-tag--outlined {
    --_surface: var(--rt-tag-default-outlined-surface);
    --_on-surface: var(--rt-tag-default-outlined-on-surface);
    --_border: var(--rt-tag-default-outlined-border);
  }

  .rt-tag--default.rt-tag--solid {
    --_surface: var(--rt-tag-default-solid-surface);
    --_on-surface: var(--rt-tag-default-solid-on-surface);
    --_border: transparent;
  }

  .rt-tag--default.rt-tag--ghost {
    --_surface: var(--rt-tag-default-ghost-surface);
    --_on-surface: var(--rt-tag-default-ghost-on-surface);
    --_border: transparent;
  }

  .rt-tag--info.rt-tag--soft {
    --_surface: var(--rt-tag-info-soft-surface);
    --_on-surface: var(--rt-tag-info-soft-on-surface);
    --_border: transparent;
  }

  .rt-tag--info.rt-tag--outlined {
    --_surface: var(--rt-tag-info-outlined-surface);
    --_on-surface: var(--rt-tag-info-outlined-on-surface);
    --_border: var(--rt-tag-info-outlined-border);
  }

  .rt-tag--info.rt-tag--solid {
    --_surface: var(--rt-tag-info-solid-surface);
    --_on-surface: var(--rt-tag-info-solid-on-surface);
    --_border: transparent;
  }

  .rt-tag--info.rt-tag--ghost {
    --_surface: var(--rt-tag-info-ghost-surface);
    --_on-surface: var(--rt-tag-info-ghost-on-surface);
    --_border: transparent;
  }

  .rt-tag--success.rt-tag--soft {
    --_surface: var(--rt-tag-success-soft-surface);
    --_on-surface: var(--rt-tag-success-soft-on-surface);
    --_border: transparent;
  }

  .rt-tag--success.rt-tag--outlined {
    --_surface: var(--rt-tag-success-outlined-surface);
    --_on-surface: var(--rt-tag-success-outlined-on-surface);
    --_border: var(--rt-tag-success-outlined-border);
  }

  .rt-tag--success.rt-tag--solid {
    --_surface: var(--rt-tag-success-solid-surface);
    --_on-surface: var(--rt-tag-success-solid-on-surface);
    --_border: transparent;
  }

  .rt-tag--success.rt-tag--ghost {
    --_surface: var(--rt-tag-success-ghost-surface);
    --_on-surface: var(--rt-tag-success-ghost-on-surface);
    --_border: transparent;
  }

  .rt-tag--warning.rt-tag--soft {
    --_surface: var(--rt-tag-warning-soft-surface);
    --_on-surface: var(--rt-tag-warning-soft-on-surface);
    --_border: transparent;
  }

  .rt-tag--warning.rt-tag--outlined {
    --_surface: var(--rt-tag-warning-outlined-surface);
    --_on-surface: var(--rt-tag-warning-outlined-on-surface);
    --_border: var(--rt-tag-warning-outlined-border);
  }

  .rt-tag--warning.rt-tag--solid {
    --_surface: var(--rt-tag-warning-solid-surface);
    --_on-surface: var(--rt-tag-warning-solid-on-surface);
    --_border: transparent;
  }

  .rt-tag--warning.rt-tag--ghost {
    --_surface: var(--rt-tag-warning-ghost-surface);
    --_on-surface: var(--rt-tag-warning-ghost-on-surface);
    --_border: transparent;
  }

  .rt-tag--danger.rt-tag--soft {
    --_surface: var(--rt-tag-danger-soft-surface);
    --_on-surface: var(--rt-tag-danger-soft-on-surface);
    --_border: transparent;
  }

  .rt-tag--danger.rt-tag--outlined {
    --_surface: var(--rt-tag-danger-outlined-surface);
    --_on-surface: var(--rt-tag-danger-outlined-on-surface);
    --_border: var(--rt-tag-danger-outlined-border);
  }

  .rt-tag--danger.rt-tag--solid {
    --_surface: var(--rt-tag-danger-solid-surface);
    --_on-surface: var(--rt-tag-danger-solid-on-surface);
    --_border: transparent;
  }

  .rt-tag--danger.rt-tag--ghost {
    --_surface: var(--rt-tag-danger-ghost-surface);
    --_on-surface: var(--rt-tag-danger-ghost-on-surface);
    --_border: transparent;
  }
}
`,T8=`@layer rt.components {
  /* Le libellé, l'aide, le champ, puis l'erreur. \`lg\` est la taille de base : 56 px de haut. */
  .rt-text-field {
    --_height: var(--rt-dimension-height-content-h-56);
    --_text: var(--rt-text-body-400-body-large);
    --_label: var(--rt-text-body-700-body-medium);
    --_border: var(--rt-color-scene-default-border);

    display: flex;
    box-sizing: border-box;
    width: 100%;
    flex-direction: column;
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-text-field--md {
    --_height: var(--rt-dimension-height-content-h-44);
    --_text: var(--rt-text-body-400-body-medium);
    --_label: var(--rt-text-body-700-body-small);
  }

  .rt-text-field__label {
    font: var(--_label);
  }

  .rt-text-field__description {
    margin: 0;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--rt-text-body-400-body-small);
  }

  .rt-text-field__control {
    display: flex;
    box-sizing: border-box;
    height: var(--_height);
    align-items: center;
    gap: var(--rt-dimension-gap-8);
    padding: 0 var(--rt-dimension-padding-x-16);
    border: var(--rt-dimension-stroke-1) solid var(--_border);
    border-radius: var(--rt-dimension-radius-12);
    background-color: var(--rt-color-scene-default-surface-alt);
    cursor: text;
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      border-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-text-field__label + .rt-text-field__control,
  .rt-text-field__description + .rt-text-field__control {
    margin-top: var(--rt-dimension-gap-8);
  }

  .rt-text-field__control:hover,
  .rt-text-field__control:has([data-rt-state="hover"]) {
    border-color: var(--rt-color-scene-default-border-strong);
  }

  .rt-text-field__control:has(.rt-text-field__input:focus),
  .rt-text-field__control:has([data-rt-state="focus"]) {
    /* L'ombre disparaît en couleurs forcées : ce contour y prend le relais. */
    outline: var(--rt-dimension-stroke-2) solid transparent;
    border-color: var(--rt-color-interactive-border-active);
    background-color: var(--rt-color-scene-default-surface);
    box-shadow: var(--rt-effect-focus-md);
  }

  .rt-text-field--invalid .rt-text-field__control {
    border-color: var(--rt-color-feedback-red-on-surface);
  }

  .rt-text-field__input {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: 0;
    outline: none;
    background: none;
    color: inherit;
    font: var(--_text);
    text-overflow: ellipsis;
  }

  .rt-text-field__input::placeholder {
    color: var(--rt-color-scene-default-on-surface-subtle);
    opacity: 1;
  }

  .rt-text-field__icon {
    flex: none;
    width: var(--rt-dimension-height-content-h-20);
    height: var(--rt-dimension-height-content-h-20);
    color: var(--rt-color-scene-default-on-surface-subtle);
  }

  .rt-text-field__suffix {
    flex: none;
    color: var(--rt-color-scene-default-on-surface-subtle);
    font: var(--_text);
  }

  .rt-text-field__reveal {
    display: inline-flex;
    flex: none;
    width: var(--rt-dimension-height-content-h-32);
    height: var(--rt-dimension-height-content-h-32);
    padding: var(--rt-dimension-padding-x-6);
    border: 0;
    border-radius: var(--rt-dimension-radius-8);
    outline: none;
    background: none;
    color: var(--rt-color-scene-default-on-surface-subtle);
    cursor: pointer;
    transition: transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-text-field__reveal svg {
    width: 100%;
    height: 100%;
    stroke-width: var(--rt-dimension-stroke-2);
  }

  .rt-text-field__reveal:hover {
    color: var(--rt-color-scene-default-on-surface);
  }

  .rt-text-field__reveal:active {
    transform: scale(var(--rt-motion-scale-press));
  }

  .rt-text-field__reveal:focus-visible {
    /* L'ombre disparaît en couleurs forcées : ce contour y prend le relais. */
    outline: var(--rt-dimension-stroke-2) solid transparent;
    box-shadow: var(--rt-effect-focus-md);
  }

  /* L'œil se barre d'un trait quand le mot de passe est masqué, le trait s'efface quand il se lit. */
  .rt-text-field__slash {
    stroke-dasharray: 1;
    transition: stroke-dashoffset var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  .rt-text-field__reveal--on .rt-text-field__slash {
    stroke-dashoffset: 1;
  }

  .rt-text-field__reveal-error {
    display: grid;
    grid-template-rows: 1fr;
  }

  .rt-text-field__error {
    min-height: 0;
    margin: 0;
    overflow: hidden;
    color: var(--rt-color-feedback-red-on-surface);
    font: var(--rt-text-body-500-body-small);
  }

  /* La marge est ici, pour que la ligne au-dessus se réduise à zéro sans saut. */
  .rt-text-field__error-text {
    display: block;
    padding-top: var(--rt-dimension-padding-y-4);
  }

  .rt-text-field__motion-enter-active,
  .rt-text-field__motion-leave-active {
    transition:
      grid-template-rows var(--rt-motion-duration-300) var(--rt-motion-easing-standard),
      opacity var(--rt-motion-duration-300) var(--rt-motion-easing-standard);
  }

  .rt-text-field__motion-enter-from,
  .rt-text-field__motion-leave-to {
    grid-template-rows: 0fr;
    opacity: 0;
  }

  .rt-text-field--readonly .rt-text-field__control {
    border-style: dashed;
    background-color: var(--rt-color-scene-default-surface);
  }

  .rt-text-field--disabled,
  .rt-text-field--disabled .rt-text-field__description,
  .rt-text-field--disabled .rt-text-field__suffix,
  .rt-text-field--disabled .rt-text-field__icon {
    color: var(--rt-color-scene-default-on-surface-disabled);
  }

  .rt-text-field--disabled .rt-text-field__control {
    border-color: var(--rt-color-scene-default-border-disabled);
    background-color: var(--rt-color-scene-default-surface-disabled);
    cursor: not-allowed;
  }

  .rt-text-field--disabled :is(.rt-text-field__input, .rt-text-field__reveal) {
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-text-field__control,
    .rt-text-field__reveal,
    .rt-text-field__slash,
    .rt-text-field__motion-enter-active,
    .rt-text-field__motion-leave-active {
      transition: none;
    }
  }
}
`,E8=`@layer rt.components {
  .rt-tooltip {
    --_surface: var(--rt-tooltip-default-surface);
    --_border: var(--rt-tooltip-default-border);
    --_stroke: var(--rt-dimension-stroke-1);
    --_pointer: var(--rt-dimension-gap-8);
    --_pointer-inset: calc(2 * var(--_pointer));

    position: relative;
    display: inline-block;
    box-sizing: border-box;
    /* 240 px : la bulle passe à la ligne au-delà. Figma n'a pas de token pour cette largeur. */
    max-width: calc(10 * var(--rt-dimension-height-content-h-24));
    overflow-wrap: anywhere;
    padding: var(--rt-tooltip-control-py-md) var(--rt-tooltip-control-px-md);
    border: var(--_stroke) solid var(--_border);
    border-radius: var(--rt-tooltip-control-radius-md);
    background-color: var(--_surface);
    box-shadow: var(--rt-effect-elevation-tooltip);
    color: var(--rt-tooltip-default-on-surface);
    font-family: var(--rt-typography-font-family-base), sans-serif;
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-body-sm-line-height);
  }

  /* Bulle ancrée à un déclencheur : elle grandit depuis lui avec un léger rebond. */
  .rt-tooltip[data-state] {
    /* Au-dessus de la page : le calque d'une bulle ancrée, sorti du flux en fin de body. */
    z-index: 50;
    animation: rt-tooltip-in var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-tooltip[data-state="closed"] {
    animation: rt-tooltip-out var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  /* Le pointeur d'une bulle seule : un carré tourné, centré sur le contour du bord que nomme \`side\`
     (les pourcentages partent de l'intérieur du contour, d'où le demi-trait ajouté),
     placé au début, au centre ou à la fin de ce bord par \`align\`. */
  .rt-tooltip__tip {
    position: absolute;
    box-sizing: border-box;
    width: var(--_pointer);
    height: var(--_pointer);
    border-right: var(--_stroke) solid var(--_border);
    border-bottom: var(--_stroke) solid var(--_border);
    border-bottom-right-radius: var(--rt-dimension-radius-2);
    background-color: var(--_surface);
    translate: -50% -50%;
  }

  .rt-tooltip--bottom > .rt-tooltip__tip {
    top: calc(100% + var(--_stroke) / 2);
    rotate: 45deg;
  }

  .rt-tooltip--top > .rt-tooltip__tip {
    top: calc(var(--_stroke) / -2);
    rotate: -135deg;
  }

  .rt-tooltip--right > .rt-tooltip__tip {
    left: calc(100% + var(--_stroke) / 2);
    rotate: -45deg;
  }

  .rt-tooltip--left > .rt-tooltip__tip {
    left: calc(var(--_stroke) / -2);
    rotate: 135deg;
  }

  .rt-tooltip--top.rt-tooltip--start > .rt-tooltip__tip,
  .rt-tooltip--bottom.rt-tooltip--start > .rt-tooltip__tip {
    left: var(--_pointer-inset);
  }

  .rt-tooltip--top.rt-tooltip--center > .rt-tooltip__tip,
  .rt-tooltip--bottom.rt-tooltip--center > .rt-tooltip__tip {
    left: 50%;
  }

  .rt-tooltip--top.rt-tooltip--end > .rt-tooltip__tip,
  .rt-tooltip--bottom.rt-tooltip--end > .rt-tooltip__tip {
    left: calc(100% - var(--_pointer-inset));
  }

  .rt-tooltip--left.rt-tooltip--start > .rt-tooltip__tip,
  .rt-tooltip--right.rt-tooltip--start > .rt-tooltip__tip {
    top: var(--_pointer-inset);
  }

  .rt-tooltip--left.rt-tooltip--center > .rt-tooltip__tip,
  .rt-tooltip--right.rt-tooltip--center > .rt-tooltip__tip {
    top: 50%;
  }

  .rt-tooltip--left.rt-tooltip--end > .rt-tooltip__tip,
  .rt-tooltip--right.rt-tooltip--end > .rt-tooltip__tip {
    top: calc(100% - var(--_pointer-inset));
  }

  /* Le pointeur d'une bulle ancrée : la moitié d'un carré tourné, qui vise le déclencheur. */
  .rt-tooltip__pointer {
    position: relative;
    display: block;
    overflow: hidden;
    width: calc(2 * var(--_pointer));
    height: var(--_pointer);
    margin-top: calc(-1 * var(--_stroke));
  }

  .rt-tooltip__pointer::before {
    position: absolute;
    top: calc(var(--_pointer) / -2);
    left: calc(var(--_pointer) / 2);
    box-sizing: border-box;
    width: var(--_pointer);
    height: var(--_pointer);
    border: var(--_stroke) solid var(--_border);
    border-radius: var(--rt-dimension-radius-2);
    background-color: var(--_surface);
    content: "";
    rotate: 45deg;
  }

  @keyframes rt-tooltip-in {
    from {
      opacity: 0;
      scale: var(--rt-motion-scale-press);
    }
  }

  @keyframes rt-tooltip-out {
    to {
      opacity: 0;
      scale: var(--rt-motion-scale-press);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-tooltip[data-state],
    .rt-tooltip[data-state="closed"] {
      animation: none;
    }
  }
}
`,D8=`@layer rt.components {
  .rt-tree-view {
    --_indent: var(--rt-tree-item-control-indent-md);
    --_stroke: var(--rt-dimension-stroke-2);
    --_slot: var(--rt-tree-item-control-gap-children-md);

    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    width: 100%;
    margin: 0;
    padding: 0;
    font-family: var(--rt-typography-font-family-base), sans-serif;
    list-style: none;
  }

  /* Une ligne de l'arbre : ses traits de liaison, puis le bloc cliquable. */
  .rt-tree-view__node {
    display: flex;
    align-items: stretch;
    margin: 0;
    padding: 0;
    outline: none;
    cursor: pointer;
  }

  .rt-tree-view__node[data-disabled] {
    cursor: not-allowed;
  }

  .rt-tree-view--ready .rt-tree-view__node:not([data-indent="1"]) {
    animation: rt-tree-view-in var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  /* Trait de liaison : une colonne par niveau d'ancêtre, de plus en plus claire. */
  .rt-tree-view__guide {
    --_guide: var(--rt-tree-item-tree-branch-border-strong);
    --_x: calc((var(--_indent) - var(--_stroke)) / 2);

    position: relative;
    flex: none;
    width: var(--_indent);
  }

  .rt-tree-view__guide--2 {
    --_guide: var(--rt-tree-item-tree-branch-border-default);
  }

  .rt-tree-view__guide--3 {
    --_guide: var(--rt-tree-item-tree-branch-border-subtle);
  }

  /* Le trait descend sur toute la hauteur de la ligne, vers la ligne suivante. */
  .rt-tree-view__guide--line::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--_x);
    border-left: var(--_stroke) solid var(--_guide);
    content: "";
  }

  /* Le coude part du haut de la ligne et rejoint le milieu du bloc. */
  .rt-tree-view__guide--elbow::after {
    position: absolute;
    top: 0;
    left: var(--_x);
    box-sizing: border-box;
    width: calc(var(--_indent) / 2 - var(--_slot) + var(--_stroke) / 2);
    height: calc(50% + var(--_stroke) / 2);
    border-bottom: var(--_stroke) solid var(--_guide);
    border-left: var(--_stroke) solid var(--_guide);
    border-bottom-left-radius: var(--rt-dimension-radius-8);
    content: "";
  }

  .rt-tree-view__row {
    --_surface: var(--rt-tree-item-row-default-surface);
    --_surface-hover: var(--rt-tree-item-row-hover-surface);
    --_on-surface: var(--rt-tree-item-row-default-on-surface);
    --_description: var(--rt-tree-item-row-default-description);
    --_border: transparent;

    display: flex;
    box-sizing: border-box;
    flex: 1;
    align-items: center;
    gap: var(--rt-tree-item-control-gap-row-md);
    min-width: 0;
    margin: var(--_slot) 0;
    padding: 0 var(--rt-tree-item-control-padding-row-px-md);
    border: var(--rt-dimension-stroke-1) solid var(--_border);
    border-radius: var(--rt-tree-item-control-radius-row-md);
    background-color: var(--_surface);
    color: var(--_on-surface);
    transition:
      background-color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      color var(--rt-motion-duration-150) var(--rt-motion-easing-standard),
      box-shadow var(--rt-motion-duration-150) var(--rt-motion-easing-standard);
  }

  .rt-tree-view--outlined .rt-tree-view__row {
    --_border: var(--rt-tree-item-row-border);
  }

  .rt-tree-view__node:hover .rt-tree-view__row,
  .rt-tree-view[data-rt-state="hover"] .rt-tree-view__row {
    --_surface: var(--_surface-hover);
    --_on-surface: var(--rt-tree-item-row-hover-on-surface);
  }

  .rt-tree-view__row.rt-tree-view__row--selected,
  .rt-tree-view[data-rt-state="active"] .rt-tree-view__row {
    --_surface: var(--rt-tree-item-row-selected-surface);
    --_surface-hover: var(--rt-tree-item-row-selected-surface);
    --_on-surface: var(--rt-tree-item-row-selected-on-surface);
    --_description: var(--rt-tree-item-row-selected-description);
  }

  .rt-tree-view__node[data-disabled] .rt-tree-view__row,
  .rt-tree-view[data-rt-state="disabled"] .rt-tree-view__row {
    --_surface: var(--rt-tree-item-row-disabled-surface);
    --_surface-hover: var(--rt-tree-item-row-disabled-surface);
    --_on-surface: var(--rt-tree-item-row-disabled-on-surface);
    --_description: var(--rt-tree-item-row-disabled-description);
    --_border: transparent;
  }

  .rt-tree-view__node:focus-visible .rt-tree-view__row,
  .rt-tree-view[data-rt-state="focus"] .rt-tree-view__row {
    /* L'anneau de focus est détaché : entre lui et le composant, on voit le fond de la page. */
    outline: var(--rt-dimension-stroke-2) solid var(--rt-color-focus-ring);
    outline-offset: var(--rt-dimension-stroke-2);
  }

  .rt-tree-view__icon,
  .rt-tree-view__chevron {
    flex: none;
    width: var(--rt-tree-item-control-icon-size-md);
    height: var(--rt-tree-item-control-icon-size-md);
    stroke-width: var(--rt-icon-stroke-md);
  }

  .rt-tree-view__chevron {
    width: var(--rt-tree-item-control-size-chevron-md);
    height: var(--rt-tree-item-control-size-chevron-md);
    transition: transform var(--rt-motion-duration-300) var(--rt-motion-easing-bounce);
  }

  .rt-tree-view__row--expanded .rt-tree-view__chevron {
    transform: rotate(180deg);
  }

  .rt-tree-view__text {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--rt-dimension-gap-2);
    min-width: 0;
    padding: var(--rt-tree-item-control-padding-row-py-md) 0;
    text-align: start;
  }

  .rt-tree-view__label {
    overflow: hidden;
    font-size: var(--rt-typography-body-sm-font-size);
    font-weight: var(--rt-typography-font-weight-bold);
    line-height: var(--rt-typography-body-sm-line-height);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .rt-tree-view__description {
    overflow: hidden;
    color: var(--_description);
    font-size: var(--rt-typography-caption-md-font-size);
    font-weight: var(--rt-typography-font-weight-regular);
    line-height: var(--rt-typography-caption-md-line-height);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @keyframes rt-tree-view-in {
    from {
      transform: translateY(calc(-1 * var(--rt-dimension-gap-6)));
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .rt-tree-view--ready .rt-tree-view__node:not([data-indent="1"]) {
      animation: none;
    }

    .rt-tree-view__row,
    .rt-tree-view__chevron {
      transition: none;
    }
  }
}
`,O8={$schema:`../../tools/contract/docs.schema.json`,icon:`chevrons-up-down`,stage:{width:320},thumbnail:{width:164,props:{label:`Label`,description:``}},chooser:{lead:`Trois questions : le guide propose la variante, la taille et le résumé.`,steps:[{title:`Où est-il placé ?`,options:[{id:`outlined`,label:`Sur la page`,hint:`Contexte courant : un contour fin délimite chaque panneau.`,set:{variant:`outlined`},why:`« outlined » donne un contour fin : chaque panneau reste lisible seul sur la page.`},{id:`ghost`,label:`Dans une carte`,hint:`Le conteneur délimite déjà : l'accordéon s'efface.`,set:{variant:`ghost`},why:`« ghost » n'a ni fond ni contour : à réserver aux conteneurs déjà délimités, une carte ou un panneau.`},{id:`secondary`,label:`Mise en avant`,hint:`Aide, FAQ clé, information à repérer.`,set:{variant:`secondary`},why:`« secondary » teinte l'en-tête : il attire l'œil, à utiliser avec parcimonie.`}]},{title:`Que contient l'en-tête ?`,options:[{id:`title`,label:`Titre seul`,hint:`Une question ou une rubrique suffisante.`,set:{label:`Livraison`},why:`Un titre seul suffit tant que le libellé est explicite.`},{id:`summary`,label:`Titre + résumé`,hint:`Une précision aide à décider d'ouvrir.`,set:{label:`Livraison`,description:`Délais et frais`},why:`Le résumé (description) donne un aperçu du contenu sans ouvrir le panneau.`}]},{title:`Quel confort ?`,options:[{id:`sm`,label:`Compact`,hint:`Listes denses, mobile, panneaux latéraux.`,set:{size:`sm`},why:`« sm » : texte de 14 px, en-tête réduit.`},{id:`lg`,label:`Confortable`,hint:`Page de contenu, écran aéré.`,set:{size:`lg`},why:`« lg » : texte de 18 px, cible plus généreuse.`}]}]},doDont:[{title:`Un libellé court, un résumé en option`,do:{caption:`Un titre clair ; le résumé précise sans répéter.`,examples:[{label:`Livraison`,description:`Délais et frais`}]},dont:{caption:`Un libellé en phrase : il se coupe et noie le résumé.`,examples:[{label:`Comment fonctionne la livraison à domicile ?`,description:`Description`}]}},{title:`Un seul panneau ouvert pour guider la lecture`,do:{caption:`Le panneau actif se détache, les autres restent fermés.`,examples:[{label:`Livraison`,expanded:!0},{label:`Retours`},{label:`Paiement`}]},dont:{caption:`Tout ouvert : on perd l'intérêt de replier l'information.`,examples:[{label:`Livraison`,expanded:!0},{label:`Retours`,expanded:!0}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`tab-bar`,label:`Des vues de même niveau`},{component:`tree-view`,label:`Une hiérarchie à plusieurs niveaux`}]},{section:`Le titre et la description`,examples:[{label:`titre seul`,props:{label:`Livraison`}},{label:`avec description`,props:{label:`Livraison`,description:`Sous 48 h en centre`}}]},{section:`La variante`,vary:`variant`},{section:`La taille`,vary:`size`},{section:`Le contenu`,vary:`tintedBody`,base:{expanded:!0}},{section:`L'ouverture`,vary:`expanded`}],context:{props:{description:`Description`,expanded:!0}}},k8={$schema:`../../tools/contract/docs.schema.json`,icon:`message-square-text`,stage:{width:560},thumbnail:{width:300,props:{intent:`warning`,title:`10\xA0min de retard`,description:`Le pont\xA03 est libre.`}},chooser:{lead:`Deux questions : le sens du message, et ce que la personne peut en faire.`,steps:[{title:`Que dit le message ?`,options:[{id:`info`,label:`Une information`,hint:`Utile, sans conséquence.`,set:{intent:`info`},why:`« info » informe sans presser.`},{id:`success`,label:`Une réussite`,hint:`À garder sous les yeux.`,set:{intent:`success`},why:`« success » confirme un résultat qui compte.`},{id:`warning`,label:`Un risque`,hint:`Encore évitable.`,set:{intent:`warning`},why:`« warning » demande un choix avant qu'il soit trop tard.`},{id:`danger`,label:`Un blocage`,hint:`Il faut agir.`,set:{intent:`danger`},why:`« danger » est annoncé tout de suite par un lecteur d'écran.`}]},{title:`Peut-on l'ignorer ?`,options:[{id:`no`,label:`Non`,hint:`Il reste tant que la cause est là.`,set:{showClose:!1},why:`Sans croix, l'alerte part quand le problème est réglé.`},{id:`yes`,label:`Oui`,hint:`Une fois lu, il gêne.`,set:{showClose:!0},why:`La croix laisse la personne le ranger.`}]}]},doDont:[{title:`Le problème, puis la solution`,do:{caption:`Le titre dit le fait, la phrase dit quoi faire.`,examples:[{intent:`danger`,title:`Paiement refusé`,description:`Votre banque a refusé la carte. Essayez une autre carte ou réglez au centre.`}]},dont:{caption:`Un titre qui n'apprend rien.`,examples:[{intent:`danger`,title:`Erreur`,description:`Une erreur est survenue.`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`tag`,props:{label:`En retard`,intent:`warning`},label:`Un statut en un mot sur un élément`}]},{section:`Le sens`,vary:`intent`}],context:{props:{intent:`warning`,title:`La Clio a 10\xA0min de retard`,description:`La Sandero de 14\xA0h\xA015 attend le pont\xA02.`}}},A8={$schema:`../../tools/contract/docs.schema.json`,icon:`app-window`,stage:{width:390},thumbnail:{width:300,props:{title:`Rendez-vous`,showBack:!0},slots:{actions:`empty`}},chooser:{lead:`Deux questions : le guide règle la zone de gauche et le filet.`,steps:[{title:`Où est-on dans l'application ?`,options:[{id:`child`,label:`Dans un écran de détail`,hint:`On est arrivé là depuis un autre écran.`,set:{showBack:!0,title:`Rendez-vous`},why:`Le retour prend la place du logo : il ramène à l'écran d'où l'on vient.`},{id:`root`,label:`À la racine d'une rubrique`,hint:`Il n'y a nulle part où revenir.`,set:{showBack:!1,title:`Mon espace`},why:`Sans retour, la gauche reste libre pour le logo de la marque.`}]},{title:`Le contenu défile-t-il sous la barre ?`,options:[{id:`flat`,label:`Non, l'écran tient en entier`,hint:`La barre se fond dans l'en-tête.`,set:{bordered:!1},why:`Sans filet, la barre et le titre de l'écran forment un seul bloc.`},{id:`bordered`,label:`Oui`,hint:`Une liste, un formulaire long.`,set:{bordered:!0},why:`Le filet détache la barre du contenu qui passe dessous.`}]}]},doDont:[{title:`Un titre court`,do:{caption:`Le nom de la rubrique, en un à trois mots.`,examples:[{title:`Rendez-vous`,showBack:!0}]},dont:{caption:`Une phrase dans la barre : elle se coupe, et le détail a sa place dans le PageHeader.`,examples:[{title:`Votre rendez-vous du jeudi 10 décembre à Lille`,showBack:!0}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Le retour et le logo`,vary:`showBack`},{section:`Le titre`,examples:[{label:`Écran racine`,props:{title:`Agenda`}},{label:`Écran de détail`,props:{title:`Rendez-vous`,showBack:!0}}]},{section:`Le filet`,vary:`bordered`}],context:{props:{showBack:!0,title:`Rendez-vous`}}},j8={$schema:`../../tools/contract/docs.schema.json`,icon:`hash`,stage:{width:160},thumbnail:{props:{intent:`info`,count:4}},chooser:{lead:`Deux questions : le guide propose la couleur et le poids du compteur.`,steps:[{title:`Que dit le nombre ?`,options:[{id:`neutral`,label:`Une quantité, sans plus`,hint:`Résultats d'un filtre, éléments d'une liste.`,set:{intent:`default`},why:`Neutre : le nombre informe, il ne demande rien.`},{id:`info`,label:`Une indication à remarquer`,hint:`Bons affectés, messages non lus.`,set:{intent:`info`},why:`En info, le compteur se détache du texte sans alerter.`},{id:`special`,label:`Quelque chose qui sort du lot`,hint:`Nouveautés, suggestions générées, sélection à part.`,set:{intent:`special`},why:`En special, le violet distingue sans juger : ce n'est ni une réussite ni une alerte.`},{id:`alert`,label:`Un problème à traiter`,hint:`Retards, refus, erreurs.`,set:{intent:`danger`},why:`En danger, le nombre appelle une action : à réserver à ce qui en demande vraiment une.`}]},{title:`Où est-il posé ?`,options:[{id:`soft`,label:`Sur un fond clair`,hint:`Le cas courant.`,set:{variant:`soft`},why:`Soft : fond pâle, lisible sans peser.`},{id:`solid`,label:`Il doit se voir de loin`,hint:`Une pastille sur une icône, une entrée de menu.`,set:{variant:`solid`},why:`Solid : fond plein, le compteur devient le point le plus visible.`},{id:`inverted`,label:`Sur un élément déjà teinté`,hint:`Un onglet actif, une ligne sélectionnée.`,set:{variant:`inverted`},why:`Inverted : fond de surface, pour rester lisible sur une teinte.`}]}]},doDont:[{title:`Un nombre, pas un mot`,do:{caption:`Le badge compte. Pour un statut écrit, prendre un Tag.`,examples:[{intent:`info`,count:4}]},dont:{caption:`Un compteur à zéro : ne pas l'afficher du tout.`,examples:[{intent:`info`,count:0}]}},{title:`La couleur d'alerte pour ce qui demande une action`,do:{caption:`Neutre ou info pour une simple quantité.`,examples:[{count:12},{intent:`info`,count:12}]},dont:{caption:`Du rouge pour un simple total : l'utilisateur cherche le problème.`,examples:[{intent:`danger`,variant:`solid`,count:12}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`tag`,label:`Un statut écrit`,props:{label:`Validé`,intent:`success`,size:`md`}}]},{section:`La couleur`,vary:`intent`,base:{count:4}},{section:`Le poids`,vary:`variant`,base:{count:4,intent:`info`}},{section:`La taille et le plafond`,vary:`size`,base:{count:4},examples:[{label:`au-delà de max`,props:{count:128}}]}],context:{props:{intent:`info`}}},M8={$schema:`../../tools/contract/docs.schema.json`,icon:`panel-bottom`,stage:{width:390},thumbnail:{width:300,props:{modelValue:`2`}},chooser:{lead:`Deux questions : la forme de la barre, puis l'affichage des libellés.`,steps:[{title:`Le contenu défile-t-il sous la barre ?`,options:[{id:`docked`,label:`Non, la barre ferme l'écran`,hint:`Le cas général.`,set:{floating:!1},why:`La barre pleine sépare le contenu de la navigation.`},{id:`floating`,label:`Oui, l'écran est une surface continue`,hint:`Carte, fil, galerie.`,set:{floating:!0},why:`La barre flotte en pilule : le contenu reste visible autour d'elle.`}]},{title:`Les icônes se comprennent-elles seules ?`,options:[{id:`labels`,label:`Non, ou pas toutes`,hint:`Le cas général.`,set:{showLabel:!0},why:`Le libellé lève le doute : c'est le réglage par défaut.`},{id:`icons`,label:`Oui, sans hésitation`,hint:`Accueil, recherche, profil.`,set:{showLabel:!1},why:`Sans libellé, la barre est plus basse. Chaque destination garde son nom pour les lecteurs d'écran.`}]}]},doDont:[{title:`Garder les libellés`,do:{caption:`Icône et libellé : la destination se lit sans deviner.`,examples:[{showLabel:!0,modelValue:`2`}]},dont:{caption:`Des icônes seules pour gagner quelques pixels.`,examples:[{showLabel:!1,modelValue:`2`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Les destinations`,examples:[{label:`Accueil actif`,props:{modelValue:`1`}},{label:`Activité active`,props:{modelValue:`3`}}]},{section:`La barre flottante`,examples:[{label:`Barre pleine`,props:{floating:!1,modelValue:`2`}},{label:`Barre flottante`,props:{floating:!0,modelValue:`2`}}]},{section:`Le libellé`,vary:`showLabel`}],context:{props:{modelValue:`2`}}},N8={$schema:`../../tools/contract/docs.schema.json`,icon:`mouse-pointer-click`,thumbnail:{props:{label:`Label`,leadingIcon:!0}},chooser:{lead:`Répondez aux trois questions : le guide propose l'intent, la variante et la taille, avec la justification. La taille est un repère de départ : elle s'aligne d'abord sur la hauteur des contrôles voisins.`,steps:[{title:`Importance`,options:[{id:`primary`,label:`Action principale`,hint:`La seule chose que l'utilisateur doit faire ici.`,set:{variant:`primary`},why:`La variante « primary » est pleine et saturée : elle porte l'action principale. Une seule par vue.`},{id:`secondary`,label:`Action secondaire`,hint:`Une alternative utile, au même niveau de page.`,set:{variant:`secondary`},why:`La variante « secondary » reste visible sans concurrencer l'action principale.`},{id:`quiet`,label:`Action discrète`,hint:`Annuler, retour, actions de barre d'outils.`,set:{variant:`ghost`},why:`La variante « ghost » n'a ni fond ni contour : elle s'efface devant le contenu.`}]},{title:`Contexte`,options:[{id:`standard`,label:`Standard`,hint:`Aucun risque particulier.`},{id:`destructive`,label:`Irréversible`,hint:`Suppression, désabonnement, perte de données.`,set:{intent:`destructive`},why:`L'intent « destructive » (rouge) signale une action irréversible.`,fallback:{set:{variant:`secondary`},why:`« destructive » n'existe qu'en primary et secondary : une action discrète est ramenée à « secondary ».`}},{id:`promo`,label:`Mise en avant`,hint:`Offre, découverte, appel commercial.`,set:{intent:`alternative`},why:`L'intent « alternative » donne la forme pilule, réservée aux mises en avant.`,fallback:{set:{variant:`tertiary`},why:`« alternative » n'existe qu'en primary, secondary et tertiary : une action discrète devient « tertiary ».`}},{id:`visual`,label:`Sur une image ou une carte`,hint:`Bouton posé sur un visuel, une carte illustrée, un fond qui n'est pas uni.`,set:{variant:`inverted`},why:`La variante « inverted » est pleine et sombre : elle reste lisible posée sur une image, une carte ou un fond qui n'est pas uni.`}]},{title:`Voisinage`,options:[{id:`fields`,label:`À côté de champs`,hint:`Formulaire, barre de recherche : même hauteur que les champs voisins.`,set:{size:`md`},why:`La taille « md » (40 px) s'aligne sur la hauteur des champs de formulaire.`},{id:`dense`,label:`Dans une ligne dense`,hint:`Ligne de tableau, barre d'outils, filtre, carte compacte.`,set:{size:`sm`},why:`La taille « sm » (32 px) tient dans une ligne dense sans en augmenter la hauteur.`},{id:`screen`,label:`Action d'un écran ou d'une carte`,hint:`L'action qui conclut un écran, une carte ou une étape de parcours.`,set:{size:`lg`},why:`La taille « lg » (48 px) donne du poids à l'action qui conclut un écran ou une carte, et reste confortable au doigt.`},{id:`feature`,label:`Bloc de mise en avant`,hint:`Bannière, encart éditorial, section d'offre.`,set:{size:`xl`},why:`La taille « xl » (56 px) accompagne les titres et les visuels d'un bloc de mise en avant.`},{id:`hero`,label:`Seul dans une zone très aérée`,hint:`En-tête de page d'accueil, un seul appel à l'action.`,set:{size:`xxl`},why:`La taille « xxl » (64 px) est réservée à un appel à l'action unique dans une zone très aérée.`}]}]},doDont:[{title:`Une seule action principale par vue`,do:{caption:`Un bouton « primary » et une alternative « secondary » : la hiérarchie est évidente.`,examples:[{label:`Enregistrer`},{label:`Annuler`,variant:`secondary`}]},dont:{caption:`Plusieurs « primary » côte à côte : plus rien ne se détache.`,examples:[{label:`Enregistrer`},{label:`Publier`},{label:`Envoyer`}]}},{title:`Un libellé court, à l'infinitif`,do:{caption:`Un verbe d'action clair, compris en un coup d'œil.`,examples:[{label:`Réserver`}]},dont:{caption:`Une phrase entière : le bouton s'étire et perd son rôle d'action.`,examples:[{label:`Cliquez ici pour réserver`}]}},{title:`« destructive » réservé aux actions irréversibles`,do:{caption:`Le rouge est réservé à ce qui ne se rattrape pas.`,examples:[{label:`Supprimer le compte`,intent:`destructive`}]},dont:{caption:`Rouge pour une action réversible : l'alerte perd son sens.`,examples:[{label:`Annuler`,intent:`destructive`}]}},{title:`Une icône au plus, qui renforce le libellé`,do:{caption:`Une icône de fin qui indique la progression.`,examples:[{label:`Continuer`,trailingIcon:!0}]},dont:{caption:`Deux icônes autour d'un libellé : du bruit visuel, aucun gain de sens.`,examples:[{label:`Réserver`,leadingIcon:!0,trailingIcon:!0}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Ergonomie`,examples:[{label:`action principale`,props:{label:`Valider`}},{label:`action secondaire`,props:{label:`Annuler`,variant:`outlined`}},{label:`action irréversible`,props:{label:`Supprimer`,intent:`destructive`}}],caption:`Une seule action principale par zone, et le verbe dit ce qui se passe.`}],context:{props:{label:`Continuer`,trailingIcon:!0}}},P8={$schema:`../../tools/contract/docs.schema.json`,icon:`calendar-days`,thumbnail:{props:{modelValue:`2026-08-18`,today:`2026-08-13`}},chooser:{lead:`Trois décisions structurent le calendrier : l'unité choisie, le nombre de bornes et la place disponible.`,steps:[{title:`Que choisit-on ?`,options:[{id:`day`,label:`Un jour`,hint:`Rendez-vous, échéance, date de livraison.`,set:{granularity:`day`},why:`La grille des jours convient aux actions datées.`},{id:`month`,label:`Un mois`,hint:`Reporting, période de facturation.`,set:{granularity:`month`},why:`Choisir un mois évite de demander un jour arbitraire.`},{id:`year`,label:`Une année`,hint:`Archive, millésime, exercice.`,set:{granularity:`year`},why:`Choisir une année rend les historiques longs rapides à parcourir.`}]},{title:`Combien de bornes ?`,options:[{id:`single`,label:`Une seule`,hint:`Une date, un mois ou une année précise.`,set:{selection:`single`},why:`Une seule valeur : le clic remplace la précédente.`},{id:`range`,label:`Une période`,hint:`Un début et une fin.`,set:{selection:`range`,modelValue:`2026-08-09`,end:`2026-08-18`},why:`En période, les deux bornes sont pleines et l'intervalle teinté.`}]},{title:`Quelle place ?`,options:[{id:`md`,label:`Confortable`,hint:`Posé dans une page ou un formulaire.`,set:{size:`md`},why:`« md » laisse de l'air autour de la grille.`},{id:`sm`,label:`Compacte`,hint:`Dans un calque, un panneau étroit, un écran mobile.`,set:{size:`sm`},why:`« sm » resserre le cadre : la grille garde ses cibles de 32 px.`}]}]},doDont:[{title:`Choisir la bonne unité`,do:{caption:`Pour une facturation mensuelle, on choisit directement un mois.`,examples:[{granularity:`month`}]},dont:{caption:`Demander un jour précis quand seul le mois sert.`,examples:[{granularity:`day`}]}},{title:`La période pour une vraie durée`,do:{caption:`Un séjour a une arrivée et un départ.`,examples:[{selection:`range`,modelValue:`2026-08-09`,end:`2026-08-18`}]},dont:{caption:`Un rendez-vous n'a qu'une date : une période s'ouvrirait par accident.`,examples:[{selection:`range`,modelValue:`2026-08-18`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`day-strip`,label:`Quelques jours proches`},{component:`date-nav`,label:`Un jour à la fois`}]},{section:`La valeur`,vary:`selection`},{section:`Se déplacer`,vary:`granularity`},{section:`La taille`,vary:`size`},{section:`Les bornes`,examples:[{label:`Sans borne`,props:{modelValue:`2026-10-13`}},{label:`Du 10 au 20 octobre`,props:{modelValue:`2026-10-13`,min:`2026-10-10`,max:`2026-10-20`}}]}],context:{props:{min:`2026-08-13`}}},F8={$schema:`../../tools/contract/docs.schema.json`,icon:`rectangle-horizontal`,stage:{width:420},thumbnail:{width:300,props:{size:`md`,bordered:!0,title:`Vidange`,subtitle:`Demain à 9\xA0h\xA030`},slots:{default:`empty`}},chooser:{lead:`Deux questions : la place, puis le fond.`,steps:[{title:`Où se trouve la carte ?`,options:[{id:`list`,label:`Dans une liste dense`,hint:`Plusieurs cartes à la suite.`,set:{size:`md`},why:`« md » serre les marges et le titre.`},{id:`page`,label:`Dans une page`,hint:`Parmi d'autres blocs.`,set:{size:`lg`},why:`« lg » est la taille de base.`},{id:`focus`,label:`Seule, au centre`,hint:`Elle porte l'écran.`,set:{size:`xl`},why:`« xl » donne de l'air au contenu.`}]},{title:`Sur quel fond ?`,options:[{id:`tint`,label:`Un fond teinté`,hint:`Le fond suffit à la détacher.`,set:{bordered:!1},why:`Sans contour, la carte se détache par sa couleur.`},{id:`white`,label:`Un fond blanc`,hint:`Il lui faut un bord.`,set:{bordered:!0},why:`Le contour remplace l'écart de couleur.`}]}]},doDont:[{title:`Un titre qui nomme l'objet`,do:{caption:`On sait ce qu'on ouvre.`,examples:[{bordered:!0,title:`Vidange et filtre à huile`,subtitle:`Demain à 9\xA0h\xA030`}]},dont:{caption:`Un titre de rubrique vide de sens.`,examples:[{bordered:!0,title:`Informations`,subtitle:`Détails de votre rendez-vous`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`accordion`,props:{label:`Détail du prix`},label:`Un contenu secondaire qu'on déplie au besoin`}]},{section:`La taille`,vary:`size`}],context:{props:{title:`Vidange`,subtitle:`Demain à 9\xA0h\xA030`}}},I8={$schema:`../../tools/contract/docs.schema.json`,icon:`square-check`,thumbnail:{props:{label:`Rappel par SMS`,modelValue:!0}},chooser:{lead:`Deux questions : le guide propose la forme de la case.`,steps:[{title:`Où vit la case ?`,options:[{id:`card`,label:`Dans un écran, un formulaire`,hint:`Une option à activer, avec son détail.`,set:{variant:`card`,size:`md`},why:`La carte est la forme de base : toute sa surface se clique et se teinte une fois cochée.`},{id:`row`,label:`Dans une liste de critères`,hint:`Les choix d'un filtre.`,set:{variant:`row`,size:`md`},why:`En ligne légère (row), la case se teinte au survol et une fois cochée, sans cadre. Elle peut porter un compteur.`},{id:`dense`,label:`Dans un tableau, un formulaire dense`,hint:`Une ligne de 32 px.`,set:{variant:`plain`,size:`sm`},why:`Avec plain et en sm, la case tient dans une ligne dense.`}]},{title:`Où va le texte ?`,options:[{id:`end`,label:`Après la case`,hint:`Le cas courant.`,set:{labelPosition:`end`},why:`La case d'abord : l'œil suit la colonne des cases.`},{id:`start`,label:`Avant la case`,hint:`Une liste de réglages.`,set:{labelPosition:`start`},why:`Le texte d'abord, la case calée en bout de ligne, comme un Switch.`}]}]},doDont:[{title:`Un libellé qui dit ce qui est accepté`,do:{caption:`Une affirmation : cocher veut dire oui.`,examples:[{label:`Recevoir le rappel par SMS`,modelValue:!0}]},dont:{caption:`Une négation : cocher pour ne pas recevoir, on s'y perd.`,examples:[{label:`Ne pas m'envoyer de SMS`,modelValue:!0}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`radio`,label:`Un seul choix parmi plusieurs`,props:{variant:`plain`}},{component:`switch`,label:`Un réglage à effet immédiat`}]},{section:`Les états`,examples:[{label:`non cochée`,props:{label:`Pneus hiver`}},{label:`cochée`,props:{label:`Pneus hiver`,modelValue:!0}},{label:`en partie`,props:{label:`Tous les pneus`,indeterminate:!0}}]},{section:`Le texte`,vary:`labelPosition`,base:{label:`Rappel par SMS`,description:`La veille du rendez-vous.`}},{section:`La forme`,vary:`variant`,base:{label:`Rappel par SMS`,description:`La veille du rendez-vous.`,modelValue:!0}},{section:`L'erreur`,examples:[{label:`invalid, avec son message`,props:{label:`J'accepte le devis`,invalid:!0,errorMessage:`Le devis doit être accepté pour continuer.`}}]},{section:`La taille`,vary:`size`,base:{label:`Rappel par SMS`}}],context:{props:{label:`Recevoir le rappel par SMS`,description:`La veille du rendez-vous.`,modelValue:!0,fill:!0}},stage:{width:320}},L8={$schema:`../../tools/contract/docs.schema.json`,icon:`calendar-range`,thumbnail:{props:{modelValue:`2026-08-13`,numeric:!0,bordered:!0}},chooser:{lead:`Trois questions : le guide propose le pas, le format de la date et le style des flèches.`,steps:[{title:`Que fait-on défiler ?`,options:[{id:`day`,label:`Des jours`,hint:`Agenda, planning du jour, journal.`,set:{granularity:`day`},why:`« day » avance d'un jour et écrit la date entière.`},{id:`month`,label:`Des mois`,hint:`Rapport mensuel, facturation.`,set:{granularity:`month`},why:`« month » avance d'un mois et n'écrit que le mois et l'année.`},{id:`year`,label:`Des années`,hint:`Bilan annuel, historique long.`,set:{granularity:`year`},why:`« year » avance d'une année et n'écrit qu'elle.`}]},{title:`Quelle largeur ?`,options:[{id:`wide`,label:`Confortable`,hint:`Barre d'en-tête, panneau large.`,set:{numeric:!1,fill:!1},why:`En toutes lettres, la date se lit d'un coup d'œil.`},{id:`narrow`,label:`Étroite`,hint:`Colonne, tableau dense.`,set:{numeric:!0,fill:!1},why:`« numeric » écrit 13/08/26 : le format le plus court.`},{id:`mobile`,label:`Mobile`,hint:`Sous un en-tête, pleine largeur.`,set:{numeric:!1,fill:!0},why:`« fill » pousse les flèches aux bords : les cibles tombent sous les pouces.`}]},{title:`Quelle présence ?`,options:[{id:`outlined`,label:`Marquée`,hint:`Flèches cerclées, bien visibles.`,set:{variant:`outlined`},why:`« outlined » cercle les flèches : le réglage par défaut.`},{id:`secondary`,label:`Teintée`,hint:`Flèches sur fond bleu léger.`,set:{variant:`secondary`},why:`« secondary » teinte les flèches, pour une barre qui porte la navigation de la vue.`},{id:`ghost`,label:`Discrète`,hint:`Dans une barre d'outils chargée.`,set:{variant:`ghost`},why:`« ghost » retire le fond des flèches : elles n'apparaissent qu'au survol.`}]}]},doDont:[{title:`Fermer la navigation aux bornes`,do:{caption:`À la première date disponible, la flèche précédente se désactive.`,examples:[{min:`2026-08-13`}]},dont:{caption:`Une flèche active qui ne mène nulle part : un clic sans effet.`,examples:[{}]}},{title:`Un format adapté à la place`,do:{caption:`En espace étroit, les chiffres tiennent sans couper.`,examples:[{numeric:!0}]},dont:{caption:`Une période en toutes lettres dans une colonne : elle déborde.`,examples:[{modelValue:`2026-07-10`,end:`2026-08-13`}]}},{title:`L'étiquette situe, elle ne répète pas`,do:{caption:`« Aujourd'hui » dit où est la date dans le temps.`,examples:[{tag:`Aujourd'hui`}]},dont:{caption:`Une étiquette qui redit la date : du bruit.`,examples:[{tag:`13 août`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`day-strip`,label:`Quelques jours visibles ensemble`}]},{section:`La valeur`,vary:`granularity`},{section:`Le calendrier`,vary:`calendar`},{section:`La saisie`,vary:`editable`},{section:`Les détails`,examples:[{label:`badge et tag`,props:{badge:`3`,tag:`Complet`}}]},{section:`La largeur`,vary:`fill`},{section:`Les bornes`,examples:[{label:`Borne basse atteinte`,props:{modelValue:`2026-10-13`,min:`2026-10-13`}},{label:`Borne haute atteinte`,props:{modelValue:`2026-10-13`,max:`2026-10-13`}}]}],context:{props:{fill:!0,active:!0,tag:`Aujourd'hui`}}},R8={$schema:`../../tools/contract/docs.schema.json`,icon:`calendar-days`,stage:{width:640},thumbnail:{props:{count:3,format:`day/month`,showDayName:!1,showSublabel:!1}},chooser:{lead:`Trois questions : le guide propose le format, la densité et le signalement.`,steps:[{title:`Quelle granularité ?`,options:[{id:`day`,label:`Des jours`,hint:`Planning au jour le jour.`,set:{format:`day/month/year`},why:`Le format jour avance d'un jour par date et situe chacune : Aujourd'hui, Demain.`},{id:`month`,label:`Des mois`,hint:`Vue mensuelle, facturation.`,set:{format:`month/year`},why:`Le format mois avance d'un mois par date.`},{id:`year`,label:`Des années`,hint:`Historique long, bilans annuels.`,set:{format:`year`},why:`Le format année avance d'une année par date.`}]},{title:`Quelle densité ?`,options:[{id:`full`,label:`En lettres`,hint:`« Lundi 12 Octobre 2026 » : lisible, plus large.`,set:{numeric:!1},why:`En lettres, le jour de la semaine aide à se repérer d'un coup d'œil.`},{id:`numeric`,label:`En chiffres`,hint:`« 12/10/2026 » : compact, pour mobile ou tableau.`,set:{numeric:!0},why:`« numeric » retire le jour de la semaine et passe en chiffres : à réserver aux espaces étroits.`}]},{title:`Faut-il signaler du contenu ?`,options:[{id:`none`,label:`Non`,hint:`Choix d'une date, sans plus.`,set:{showBadge:!1},why:`Sans compteur, la bande ne fait que proposer des dates.`},{id:`badge`,label:`Oui, un compteur`,hint:`Nombre de créneaux ou de rendez-vous par date.`,set:{showBadge:!0},why:`Le compteur (showBadge) reste un nombre court.`}]}]},doDont:[{title:`Quelques dates à la fois`,do:{caption:`Trois à cinq dates : chacune reste lisible.`,examples:[{count:3,format:`day/month`}]},dont:{caption:`Trop de dates : la bande défile et on ne voit plus l'ensemble.`,examples:[{count:9,format:`day/month`}]}},{title:`Le format le plus court qui suffit`,do:{caption:`L'année est évidente : on ne l'écrit pas.`,examples:[{count:3,format:`day/month`}]},dont:{caption:`L'année répétée sur chaque date d'une même semaine.`,examples:[{count:3,format:`day/month/year`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`date-nav`,label:`Jour après jour, en une ligne`},{component:`tab-bar`,label:`Des vues qui ne sont pas des dates`}]},{section:`Les repères`,examples:[{label:`jour, repère et compteur`,props:{showDayName:!0,showSublabel:!0,showBadge:!0}},{label:`dates seules`,props:{showDayName:!1,showSublabel:!1,showBadge:!1}}]},{section:`La largeur`,vary:`fill`},{section:`Les dates`,examples:[{label:`Trois dates`,props:{start:`2026-10-12`,count:3,modelValue:`2026-10-13`}},{label:`Cinq dates`,props:{start:`2026-10-12`,count:5,modelValue:`2026-10-13`}}]}],context:{props:{format:`day/month`,showDayName:!1,showBadge:!0,fill:!1,count:5}}},z8={$schema:`../../tools/contract/docs.schema.json`,icon:`app-window`,thumbnail:{props:{title:`Filtrer`,side:`bottom`},slots:{default:`text`,footer:`actions`,trigger:`empty`}},chooser:{lead:`Deux questions : le guide propose le bord du tiroir et son en-tête.`,steps:[{title:`Sur quel écran ?`,options:[{id:`both`,label:`Mobile et grand écran`,hint:`Le même écran sert aux deux.`,set:{side:`auto`},why:"`auto` : le tiroir sort du bas sur mobile, où le pouce l'atteint, et du bord droit sur grand écran."},{id:`mobile`,label:`Toujours en bas`,hint:`Un choix rapide, quelques actions.`,set:{side:`bottom`},why:`En bas, le tiroir prend la hauteur de son contenu et se referme d'un geste.`},{id:`desktop`,label:`Toujours à droite`,hint:`Un détail, un formulaire long.`,set:{side:`right`},why:`À droite, le tiroir prend toute la hauteur : il laisse la page lisible à côté.`}]},{title:`Une étape ou plusieurs ?`,options:[{id:`one`,label:`Une seule étape`,hint:`Des filtres, un détail.`,set:{showBack:!1,showClose:!0},why:`Un titre et une fermeture suffisent.`},{id:`flow`,label:`Un parcours`,hint:`Plusieurs écrans à la suite.`,set:{showBack:!0,showClose:!0},why:`Le retour ramène à l'étape d'avant, la fermeture quitte le parcours.`}]}]},usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Ergonomie`,examples:[{label:`une étape : titre, fermeture, actions`,props:{side:`bottom`,title:`Trier les bons`}},{label:`un parcours : retour et fermeture`,props:{side:`bottom`,showBack:!0,title:`Étape 2 sur 3`}}]}],context:{props:{side:`bottom`,title:`Trier les bons`,description:`Le tri s'applique à toute la liste.`},slots:{default:`menu`,footer:`actions`}},stage:{width:720,boundary:!0,height:480}},B8={$schema:`../../tools/contract/docs.schema.json`,icon:`app-window`,stage:{width:420},thumbnail:{width:300,props:{size:`md`,title:`Aucun rendez-vous`,description:`Le prochain est demain.`},slots:{actions:`empty`}},chooser:{lead:`Une question : la place que prend le vide.`,steps:[{title:`Quelle zone est vide ?`,options:[{id:`screen`,label:`Tout l'écran`,hint:`Un agenda, une recherche.`,set:{size:`lg`},why:`« lg » a un vrai titre et de l'air.`},{id:`part`,label:`Une partie de l'écran`,hint:`Une carte, un onglet, une liste.`,set:{size:`md`},why:`« md » reste discret à côté du reste.`}]}]},doDont:[{title:`Dire quoi faire`,do:{caption:`La raison, et la suite.`,examples:[{title:`Aucun pneu en 205/45 R17`,description:`Retirez le filtre « 4 saisons » pour voir six modèles.`}]},dont:{caption:`Un constat sans issue.`,examples:[{title:`Aucun résultat`,description:`Aucune donnée disponible.`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`alert`,props:{intent:`danger`,title:`Agenda indisponible`,description:`Vérifiez la connexion, puis réessayez.`},label:`Le chargement a échoué : c'est un problème, pas un vide`}]},{section:`La taille`,vary:`size`}],context:{props:{title:`Rien de prévu aujourd'hui`,description:`Le prochain est demain à 9\xA0h\xA030, une vidange sur une Peugeot 208.`}}},V8={$schema:`../../tools/contract/docs.schema.json`,icon:`square-check`,stage:{width:320},thumbnail:{props:{label:`Statut`}},chooser:{lead:`Deux questions : le guide propose le mode de choix et l'habillage du panneau.`,steps:[{title:`Combien de choix à la fois ?`,options:[{id:`one`,label:`Un seul`,hint:`Classe, tri, type de trajet : les choix s'excluent.`,set:{multiple:!1},why:`Choix unique : le clic applique et referme, et la puce affiche le choix.`},{id:`many`,label:`Plusieurs`,hint:`Statuts, compagnies, marques : les choix se cumulent.`,set:{multiple:!0},why:`Avec multiple, les cases se cochent puis s'appliquent d'un coup : la liste ne saute pas à chaque clic.`}]},{title:`Où s'ouvrent les choix ?`,options:[{id:`auto`,label:`Selon l'écran`,hint:`La règle par défaut.`,set:{panel:`auto`,showHeader:!1},why:"En `auto`, les choix s'ouvrent dans un tiroir en bas de l'écran sous 768 px de large, et dans un panneau ancré au filtre au-delà."},{id:`anchored`,label:`Toujours sous la puce`,hint:`Un tableau dense, même sur tablette.`,set:{panel:`popover`,showHeader:!1},why:"`popover` garde le panneau ancré quelle que soit la largeur."},{id:`titled`,label:`Sous la puce, avec un titre`,hint:`Le panneau couvre la puce.`,set:{panel:`popover`,showHeader:!0},why:`L'en-tête (showHeader) rappelle le critère et donne un bouton pour fermer.`},{id:`drawer`,label:`Toujours dans un tiroir`,hint:`Des choix nombreux.`,set:{panel:`drawer`,showHeader:!1},why:"`drawer` ouvre le tiroir partout : en bas sur mobile, à droite sur grand écran."}]}]},doDont:[{title:`Un critère par filtre`,do:{caption:`Le nom du critère, court.`,examples:[{label:`Statut`}]},dont:{caption:`Deux critères dans le même filtre : on ne sait plus ce qu'on coche.`,examples:[{label:`Statut et compagnie`}]}},{title:`Multiple quand les choix se cumulent`,do:{caption:`Des statuts : on en veut souvent plusieurs.`,examples:[{multiple:!0,label:`Statut`}]},dont:{caption:`Un tri en choix multiple : deux tris à la fois n'ont pas de sens.`,examples:[{multiple:!0,label:`Trier par`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`switch`,label:`Un critère à deux états`},{component:`tab-bar`,label:`Passer d'une vue à une autre`}]},{section:`Un choix ou plusieurs`,vary:`multiple`,base:{label:`Statut`}},{section:`Retirer un filtre`,vary:`dismissible`,base:{label:`Statut`},caption:`La croix remplace le chevron au survol d'un filtre posé.`},{section:`Un nombre dans la puce`,examples:[{label:`badge`,props:{label:`À traiter`,badge:7}},{label:`badgeIntent="danger"`,props:{label:`Urgent`,badge:3,badgeIntent:`danger`}}]},{section:`La taille`,vary:`size`,base:{label:`Statut`}},{section:`Mobile et grand écran`,scene:!0,caption:`Dans un écran étroit, les choix s'ouvrent dans un tiroir : touchez un filtre.`}],context:{props:{label:`Statut`,multiple:!0,dismissible:!0,panel:`auto`}}},H8={$schema:`../../tools/contract/docs.schema.json`,icon:`rectangle-horizontal`,stage:{width:520},thumbnail:{width:300,props:{title:`Bonjour, Camille`,subtitle:`Votre programme de la journée.`}},chooser:{lead:`Deux questions : le guide règle la taille et le surtitre.`,steps:[{title:`Sur quel écran ?`,options:[{id:`mobile`,label:`Un écran mobile`,hint:`Sous la barre d'application.`,set:{size:`md`},why:`« md » garde un titre de 24 px et des marges serrées : il laisse la place au contenu.`},{id:`desktop`,label:`Un grand écran`,hint:`En haut de la zone de contenu.`,set:{size:`lg`},why:`« lg » monte le titre à 32 px et aligne les actions à droite.`}]},{title:`L'écran fait-il partie d'un parcours ?`,options:[{id:`alone`,label:`Non`,hint:`Un écran autonome.`,set:{overline:``},why:`Sans surtitre, le titre porte seul l'écran.`},{id:`step`,label:`Oui, c'est une étape`,hint:`Une prise de rendez-vous, un devis.`,set:{overline:`Étape 2 sur 4`},why:`Le surtitre dit où l'on en est dans le parcours, sans allonger le titre.`}]}]},doDont:[{title:`Un sous-titre d'une phrase`,do:{caption:`Une phrase de contexte.`,examples:[{title:`Options du rendez-vous`,subtitle:`Vidange et filtres, jeudi 10 décembre`}]},dont:{caption:`Un paragraphe : la consigne longue a sa place dans le contenu.`,examples:[{title:`Options du rendez-vous`,subtitle:`Choisissez ci-dessous les options que vous souhaitez ajouter à votre rendez-vous, sachant que vous pourrez les modifier jusqu'à la veille depuis votre espace.`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Le texte`,examples:[{label:`Étape d'un parcours`,props:{title:`Lieu de l'intervention`,subtitle:`Vidange et filtres, jeudi 10 décembre`,overline:`Étape 2 sur 4`}}]},{section:`La taille`,vary:`size`}],context:{props:{title:`Bonjour, Camille`,subtitle:`Voici votre programme de la journée.`}}},U8={$schema:`../../tools/contract/docs.schema.json`,icon:`app-window`,thumbnail:{props:{side:`bottom`},slots:{default:`menu`}},chooser:{lead:`Deux questions : le guide propose le côté du pointeur et son alignement.`,steps:[{title:`Où est le déclencheur ?`,options:[{id:`below`,label:`Sous la bulle`,hint:`La bulle s'ouvre au-dessus : pointeur en bas.`,set:{side:`bottom`},why:`side = « bottom » : le pointeur est en bas de la bulle, face au déclencheur.`},{id:`above`,label:`Au-dessus de la bulle`,hint:`La bulle s'ouvre dessous : pointeur en haut.`,set:{side:`top`},why:`side = « top » : le pointeur est en haut de la bulle, face au déclencheur.`},{id:`left`,label:`À gauche de la bulle`,hint:`La bulle s'ouvre à droite : pointeur à gauche.`,set:{side:`left`},why:`side = « left » : le pointeur est à gauche de la bulle, face au déclencheur.`},{id:`right`,label:`À droite de la bulle`,hint:`La bulle s'ouvre à gauche : pointeur à droite.`,set:{side:`right`},why:`side = « right » : le pointeur est à droite de la bulle, face au déclencheur.`}]},{title:`Comment l'aligner ?`,options:[{id:`center`,label:`Centré`,hint:`Déclencheur au milieu de l'espace.`,set:{align:`center`},why:`Centré : le pointeur vise le milieu du déclencheur.`},{id:`start`,label:`Début`,hint:`Déclencheur près du bord gauche ou haut.`,set:{align:`start`},why:`« start » : le pointeur reste près du début de la bulle, pour un déclencheur excentré.`},{id:`end`,label:`Fin`,hint:`Déclencheur près du bord droit ou bas.`,set:{align:`end`},why:`« end » : le pointeur reste près de la fin de la bulle, pour un déclencheur excentré.`}]}]},doDont:[{title:`Le pointeur face au déclencheur`,do:{caption:`Le pointeur désigne l'élément qui a ouvert le panneau.`,examples:[{side:`top`,align:`start`}]},dont:{caption:`Pointeur du mauvais côté : le lien avec le déclencheur se perd.`,examples:[{side:`right`,align:`end`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Le placement`,vary:`side`}],context:{props:{side:`top`,align:`end`},slots:{default:`menu`}}},W8={$schema:`../../tools/contract/docs.schema.json`,icon:`circle-dot`,thumbnail:{props:{modelValue:`centre`}},chooser:{lead:`Deux questions : le guide propose la forme du groupe.`,steps:[{title:`Que choisit-on ?`,options:[{id:`cards`,label:`Un choix à bien lire`,hint:`Un mode, une offre, avec son détail.`,set:{variant:`card`},why:`La carte est la forme de base : toute sa surface se clique, et celle du choix fait se teinte.`},{id:`row`,label:`Un critère dans une liste`,hint:`Les choix d'un filtre, d'un menu.`,set:{variant:`row`},why:`En ligne légère (row), le choix se teinte au survol et une fois fait, sans cadre. Chaque ligne peut porter un compteur.`},{id:`simple`,label:`Une option dans un formulaire dense`,hint:`Un réglage parmi beaucoup d'autres.`,set:{variant:`plain`},why:`Avec plain, il reste le bouton et son texte. La cible se réduit d'autant.`}]},{title:`Où va le texte ?`,options:[{id:`end`,label:`Après le bouton`,hint:`Le cas courant.`,set:{labelPosition:`end`},why:`Le bouton d'abord : l'œil suit la colonne.`},{id:`start`,label:`Avant le bouton`,hint:`Une liste de réglages.`,set:{labelPosition:`start`},why:`Le texte d'abord, le bouton calé en bout de ligne.`}]}]},usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`checkbox`,label:`Des choix qui se cumulent`,props:{variant:`plain`}},{component:`filter-select`,label:`Filtrer une liste`}]},{section:`Le texte`,vary:`labelPosition`,base:{modelValue:`centre`}},{section:`La forme`,vary:`variant`,base:{modelValue:`centre`}},{section:`L'erreur`,vary:`invalid`},{section:`La taille`,vary:`size`,base:{modelValue:`centre`}}],context:{props:{modelValue:`centre`,fill:!0}},stage:{width:320}},G8={$schema:`../../tools/contract/docs.schema.json`,icon:`toggle-right`,stage:{width:320},thumbnail:{props:{label:`Notifications`,modelValue:!0,size:`xxs`}},chooser:{lead:`Trois questions : le guide propose la taille, la place du libellé et l'occupation de la largeur.`,steps:[{title:`Densité`,options:[{id:`dense`,label:`Dense`,hint:`Listes de réglages, tableaux, panneaux latéraux.`,set:{size:`xxs`},why:`« xxs » est la plus compacte, pour les listes denses.`},{id:`standard`,label:`Standard`,hint:`Formulaire courant.`,set:{size:`xs`},why:`« xs » est la taille courante des formulaires.`},{id:`comfort`,label:`Confortable`,hint:`Mobile : cible tactile généreuse.`,set:{size:`sm`},why:`« sm » offre la cible la plus généreuse, adaptée au tactile.`}]},{title:`Libellé`,options:[{id:`end`,label:`Après`,hint:`Lecture naturelle : le contrôle ouvre la ligne.`,set:{labelPosition:`end`,showLabel:!0},why:`Le libellé nomme le réglage à l'état activé : « Notifications », pas « Désactiver les notifications ».`},{id:`start`,label:`Avant`,hint:`Liste de réglages : libellés alignés à gauche.`,set:{labelPosition:`start`,showLabel:!0},why:`Libellé avant le contrôle : les libellés s'alignent, les contrôles aussi.`},{id:`none`,label:`Aucun`,hint:`Un texte voisin nomme déjà le réglage.`,set:{showLabel:!1},why:`Sans libellé visible, le libellé fourni devient le nom accessible du contrôle.`}]},{title:`Largeur`,options:[{id:`hug`,label:`Au contenu`,hint:`Le switch garde sa taille, dans une phrase ou une barre d'outils.`,set:{fill:!1},why:`Sans fill, le switch occupe la place de son contenu.`},{id:`fill`,label:`Toute la ligne`,hint:`Liste de réglages : contrôle au bord, libellé sur le reste.`,set:{fill:!0},why:`Avec fill, le contrôle se cale au bord de la ligne : toute la ligne se lit comme un réglage.`}]}]},doDont:[{title:`Le libellé nomme le réglage`,do:{caption:`Un nom qui reste vrai activé comme désactivé.`,examples:[{label:`Notifications par e-mail`,modelValue:!0}]},dont:{caption:`Un verbe : activé, le libellé dit encore « Activer ».`,examples:[{label:`Activer les notifications`,modelValue:!0}]}},{title:`L'icône double la couleur`,do:{caption:`La coche et la croix disent l'état sans la couleur.`,examples:[{label:`Prix TTC`,modelValue:!0},{label:`Prix TTC`,modelValue:!1}]},dont:{caption:`Sans icône, l'état ne tient qu'à la couleur et à la position.`,examples:[{label:`Prix TTC`,modelValue:!0,showIcon:!1},{label:`Prix TTC`,modelValue:!1,showIcon:!1}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`checkbox`,label:`Dans un formulaire validé à la fin`,props:{variant:`plain`}},{component:`radio`,label:`Plus de deux options`,props:{variant:`plain`}},{component:`button`,label:`Déclencher une action`}]},{section:`Le libellé`,vary:`labelPosition`,base:{label:`Notifications`}},{section:`La taille`,vary:`size`,base:{label:`Notifications`}},{section:`L'icône`,vary:`showIcon`,base:{label:`Notifications`,modelValue:!0}}],context:{props:{fill:!0,labelPosition:`start`,modelValue:!0}}},K8={$schema:`../../tools/contract/docs.schema.json`,icon:`panel-bottom`,stage:{width:640},thumbnail:{props:{modelValue:`2`}},chooser:{lead:`Trois questions : le guide propose la variante, le contenu des onglets et l'occupation de la largeur.`,steps:[{title:`Niveau de navigation`,options:[{id:`primary`,label:`Principal`,hint:`Sections majeures de la page ou de l'écran.`,set:{variant:`primary`},why:`« primary » colore l'onglet actif en couleur de marque : à utiliser une seule fois par vue.`},{id:`secondary`,label:`Secondaire`,hint:`Filtre ou sous-vue à l'intérieur d'une section.`,set:{variant:`secondary`},why:`« secondary » reste neutre : il peut cohabiter avec une barre principale.`}]},{title:`Contenu d'un onglet`,options:[{id:`label`,label:`Libellé seul`,hint:`Le plus lisible, à privilégier.`,set:{showIcon:!1,showBadge:!1,showSublabel:!1},why:`Le libellé seul est le plus clair : n'ajoutez des éléments que s'ils aident vraiment.`},{id:`icon`,label:`Icône + libellé`,hint:`Onglets nombreux ou mobiles.`,set:{showIcon:!0,showBadge:!1,showSublabel:!1},why:`L'icône (showIcon) accélère le repérage quand les onglets sont nombreux.`},{id:`badge`,label:`Libellé + compteur`,hint:`Nombre d'éléments non lus ou à traiter.`,set:{showIcon:!1,showBadge:!0,showSublabel:!1},why:`Le compteur (showBadge) reste un nombre court.`},{id:`sub`,label:`Titre + sous-titre`,hint:`Précision de contexte : date, statut.`,set:{showIcon:!1,showBadge:!1,showSublabel:!0},why:`Le sous-titre (showSublabel) précise le contexte : gardez-le très bref.`}]},{title:`Largeur`,options:[{id:`hug`,label:`Au contenu`,hint:`Barre alignée à gauche, onglets serrés.`,set:{fill:!1},why:`Sans fill, la barre épouse son contenu.`},{id:`fill`,label:`Pleine largeur`,hint:`Mobile, ou barre sous un en-tête.`,set:{fill:!0},why:`Avec fill, les onglets se partagent la largeur : c'est le réglage du mobile.`}]}]},doDont:[{title:`Une seule barre primaire par vue`,do:{caption:`Primaire pour la section, secondaire pour la sous-vue.`,examples:[{variant:`primary`},{variant:`secondary`}]},dont:{caption:`Deux barres en couleur de marque : on ne sait plus laquelle compte.`,examples:[{variant:`primary`},{variant:`primary`}]}},{title:`Le compteur pour un nombre, pas pour tout`,do:{caption:`Un compteur sur les onglets qui ont du contenu à traiter.`,examples:[{showBadge:!0}]},dont:{caption:`Compteur, icône et sous-titre ensemble : l'onglet devient illisible.`,examples:[{showBadge:!0,showIcon:!0,showSublabel:!0}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`filter-select`,label:`Filtrer une liste`}]},{section:`Les onglets`,vary:`showSublabel`},{section:`La variante`,vary:`variant`},{section:`La valeur`,examples:[{label:`Premier onglet actif`,props:{modelValue:`1`}},{label:`Deuxième onglet actif`,props:{modelValue:`2`}}]}],context:{props:{showBadge:!0,fill:!0}}},q8={$schema:`../../tools/contract/docs.schema.json`,icon:`tag`,thumbnail:{props:{label:`Confirmé`,intent:`success`,size:`md`}},chooser:{lead:`Trois questions : le guide propose l'intent, la variante et la taille.`,steps:[{title:`Que dit le tag ?`,options:[{id:`default`,label:`Une catégorie`,hint:`Un attribut sans jugement : « Pneus », « Atelier ».`,set:{intent:`default`,label:`Pneus`},why:`« default » reste neutre : la couleur ne porte aucun sens.`},{id:`info`,label:`Une information`,hint:`Une précision mise en avant : « Nouveau ».`,set:{intent:`info`,label:`Nouveau`},why:`« info » met en avant sans alerter.`},{id:`success`,label:`Un statut positif`,hint:`Fait, disponible, confirmé.`,set:{intent:`success`,label:`Confirmé`},why:`« success » dit que c'est fait ou disponible ; le texte le dit aussi.`},{id:`warning`,label:`Un point d'attention`,hint:`En attente, bientôt expiré.`,set:{intent:`warning`,label:`En attente`},why:`« warning » demande de l'attention sans bloquer.`},{id:`danger`,label:`Un blocage`,hint:`Échec, retard, annulation.`,set:{intent:`danger`,label:`Annulé`},why:`« danger » signale ce qui bloque ou a échoué.`}]},{title:`Quelle emphase ?`,options:[{id:`soft`,label:`Courante`,hint:`Lisible sans attirer l'œil.`,set:{variant:`soft`},why:`« soft » est le réglage par défaut : teinté, lisible, discret.`},{id:`solid`,label:`Forte`,hint:`Le statut qui compte dans la zone.`,set:{variant:`solid`},why:`« solid » attire l'œil : un seul par zone.`},{id:`outlined`,label:`Sur fond teinté`,hint:`« soft » se confondrait avec le fond.`,set:{variant:`outlined`},why:`« outlined » garde un fond clair et un contour : il se détache d'un fond déjà teinté.`},{id:`ghost`,label:`Minimale`,hint:`Tableau dense, texte courant.`,set:{variant:`ghost`},why:`« ghost » retire le fond : l'étiquette s'aligne sur le texte.`}]},{title:`Où est-il posé ?`,options:[{id:`xs`,label:`Tableau, liste dense`,hint:`20 px de haut.`,set:{size:`xs`},why:`« xs » suit la hauteur d'une ligne de tableau.`},{id:`sm`,label:`Carte`,hint:`24 px de haut.`,set:{size:`sm`},why:`« sm » s'accorde avec le texte d'une carte.`},{id:`md`,label:`À côté d'un titre`,hint:`28 px de haut.`,set:{size:`md`},why:`« md » tient à côté d'un titre sans disparaître.`}]}]},doDont:[{title:`Le texte dit le statut`,do:{caption:`Le sens se lit sans la couleur.`,examples:[{label:`Confirmé`,intent:`success`},{label:`En retard`,intent:`danger`}]},dont:{caption:`Deux tags au même texte : seule la couleur les distingue.`,examples:[{label:`Statut`,intent:`success`},{label:`Statut`,intent:`danger`}]}},{title:`Un seul tag plein par zone`,do:{caption:`Le statut qui compte en solid, les autres en soft.`,examples:[{label:`Urgent`,intent:`danger`,variant:`solid`},{label:`Pneus`,variant:`soft`}]},dont:{caption:`Tout en solid : plus rien ne ressort.`,examples:[{label:`Urgent`,intent:`danger`,variant:`solid`},{label:`Pneus`,variant:`solid`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`badge`,label:`Un compteur`}]},{section:`Le sens`,vary:`intent`,base:{label:`Statut`}},{section:`L'emphase`,vary:`variant`,base:{label:`Statut`,intent:`info`}},{section:`Le texte`,examples:[{label:`un ou deux mots`,props:{label:`Nouveau`}},{label:`avec une icône`,props:{label:`Validé`,intent:`success`,leadingIcon:!0}}]},{section:`La taille`,vary:`size`,base:{label:`Statut`}}],context:{props:{label:`Nouveau`}}},J8={$schema:`../../tools/contract/docs.schema.json`,icon:`rectangle-horizontal`,stage:{width:420},thumbnail:{width:260,props:{description:``,errorMessage:``,label:`Immatriculation`,modelValue:`AB-123-CD`}},chooser:{lead:`Deux questions : la place disponible et ce qu'on saisit.`,steps:[{title:`Dans quel écran ?`,options:[{id:`customer`,label:`Un parcours client`,hint:`Au doigt, un champ par ligne.`,set:{size:`lg`},why:`« lg » fait 56\xA0px de haut.`},{id:`tool`,label:`Un outil dense`,hint:`Au clavier, plusieurs champs côte à côte.`,set:{size:`md`},why:`« md » fait 44\xA0px, la cible minimale au doigt.`}]},{title:`Que saisit-on ?`,options:[{id:`free`,label:`Un texte`,hint:`Une plaque, un nom.`,set:{suffix:``,type:`text`,label:`Immatriculation`,description:`Sur la carte grise, case A.`},why:`Un libellé et une aide suffisent.`},{id:`number`,label:`Une mesure`,hint:`Un kilométrage, un prix.`,set:{suffix:`km`,type:`text`,label:`Kilométrage`,description:`Au compteur, à 1 000\xA0km près.`},why:'L\'unité reste visible après la valeur. Poser aussi `inputmode="numeric"`.'},{id:`secret`,label:`Un mot de passe`,hint:`La valeur se masque.`,set:{suffix:``,type:`password`,label:`Mot de passe`,description:`Huit caractères au moins.`},why:`Un bouton permet de relire ce qu'on a tapé.`}]}]},doDont:[{title:`Une erreur qui aide`,do:{caption:`Elle dit ce qui manque, avec un exemple.`,examples:[{label:`Immatriculation`,modelValue:`AB-123`,invalid:!0,errorMessage:`Il manque deux lettres, par exemple AB-123-CD.`,description:``}]},dont:{caption:`Elle constate, sans aider.`,examples:[{label:`Immatriculation`,modelValue:`AB-123`,invalid:!0,errorMessage:`Champ invalide.`,description:``}]}},{title:`Le libellé reste visible`,do:{caption:`Le libellé au-dessus, l'exemple dans le champ.`,examples:[{label:`Kilométrage`,placeholder:`48\xA0200`,suffix:`km`,description:``}]},dont:{caption:`L'exemple sert de libellé : il disparaît à la première frappe.`,examples:[{ariaLabel:`Kilométrage`,placeholder:`Kilométrage`,description:``,label:``}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`radio`,props:{},label:`Moins de six réponses connues d'avance`}]},{section:`La taille`,vary:`size`}],context:{props:{label:`Immatriculation`,description:`Sur la carte grise, case A.`}}},Y8={$schema:`../../tools/contract/docs.schema.json`,icon:`message-square-text`,thumbnail:{props:{label:`Label explicatif`,side:`bottom`}},chooser:{lead:`Trois questions : le guide propose le texte, le côté du pointeur et son alignement.`,steps:[{title:`Que dit l'info-bulle ?`,options:[{id:`name`,label:`Nom d'une icône`,hint:`Bouton icône seule : « Supprimer ».`,set:{label:`Supprimer`},why:`Pour un bouton icône seule, l'info-bulle nomme l'action ; le bouton garde aussi son nom accessible.`},{id:`hint`,label:`Une précision`,hint:`Une phrase courte pour lever un doute.`,set:{label:`Visible uniquement par vous`},why:`Une phrase courte, sans ponctuation finale : l'info-bulle complète, elle ne remplace pas le libellé.`},{id:`long`,label:`Une aide détaillée`,hint:`Plusieurs phrases : ce n'est plus un tooltip.`,set:{label:`Aide détaillée…`},why:`Au-delà d'une phrase, passez à un Popover ou à un texte d'aide dans la page : le tooltip disparaît dès que la souris bouge.`}]},{title:`Où est le déclencheur ?`,options:[{id:`below`,label:`Sous la bulle`,hint:`La bulle s'ouvre au-dessus : pointeur en bas.`,set:{side:`bottom`},why:`side = « bottom » : le pointeur est en bas de la bulle, face au déclencheur.`},{id:`above`,label:`Au-dessus de la bulle`,hint:`La bulle s'ouvre dessous : pointeur en haut.`,set:{side:`top`},why:`side = « top » : le pointeur est en haut de la bulle, face au déclencheur.`},{id:`left`,label:`À gauche de la bulle`,hint:`La bulle s'ouvre à droite : pointeur à gauche.`,set:{side:`left`},why:`side = « left » : le pointeur est à gauche de la bulle, face au déclencheur.`},{id:`right`,label:`À droite de la bulle`,hint:`La bulle s'ouvre à gauche : pointeur à droite.`,set:{side:`right`},why:`side = « right » : le pointeur est à droite de la bulle, face au déclencheur.`}]},{title:`Comment l'aligner ?`,options:[{id:`center`,label:`Centré`,hint:`Déclencheur au milieu de l'espace.`,set:{align:`center`},why:`Centré : le pointeur vise le milieu du déclencheur.`},{id:`start`,label:`Début`,hint:`Déclencheur près du bord gauche ou haut.`,set:{align:`start`},why:`« start » : le pointeur reste près du début de la bulle, pour un déclencheur excentré.`},{id:`end`,label:`Fin`,hint:`Déclencheur près du bord droit ou bas.`,set:{align:`end`},why:`« end » : le pointeur reste près de la fin de la bulle, pour un déclencheur excentré.`}]}]},doDont:[{title:`Quelques mots, pas une phrase`,do:{caption:`Un nom ou une précision courte.`,examples:[{label:`Supprimer`}]},dont:{caption:`Un paragraphe : illisible le temps d'un survol.`,examples:[{label:`Cette action supprime définitivement l'élément et toutes ses données associées`}]}},{title:`Jamais d'information essentielle`,do:{caption:`Un complément facultatif : le libellé reste lisible sans lui.`,examples:[{label:`Raccourci : Ctrl + S`}]},dont:{caption:`Une consigne obligatoire cachée au survol : invisible au tactile.`,examples:[{label:`Champ obligatoire`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Le placement`,vary:`side`},{section:`Le texte`,examples:[{label:`Une précision utile`,props:{label:`Enregistre le brouillon sans l'envoyer`}},{label:`À éviter : il répète le bouton`,props:{label:`Enregistrer`}}]}],context:{props:{align:`start`}}},X8={$schema:`../../tools/contract/docs.schema.json`,icon:`list-tree`,stage:{width:360},thumbnail:{width:220,props:{expanded:!0,level:`2`}},chooser:{lead:`Trois questions : le guide propose la profondeur, la densité et l'ouverture initiale.`,steps:[{title:`Quelle profondeur ?`,options:[{id:`2`,label:`Un à deux niveaux`,hint:`Catégories et éléments : le cas courant.`,set:{level:`2`},why:`Peu de niveaux : l'arbre reste lisible sans effort.`},{id:`3`,label:`Trois niveaux`,hint:`Limite de lisibilité conseillée.`,set:{level:`3`},why:`Trois niveaux : la profondeur maximale que l'on lit confortablement.`},{id:`5`,label:`Quatre à cinq niveaux`,hint:`Arborescences techniques : à éviter si possible.`,set:{level:`5`},why:`Au-delà de trois niveaux, l'indentation écrase les libellés : cherchez à aplatir ou à segmenter l'arbre.`}]},{title:`Que montre chaque ligne ?`,options:[{id:`label`,label:`Libellé seul`,hint:`Navigation dense.`,set:{showDescription:!1},why:`Libellé seul : les lignes les plus basses, le plus dense.`},{id:`desc`,label:`Libellé + description`,hint:`Chaque nœud mérite une précision.`,set:{showDescription:!0},why:`La description (showDescription) allonge les lignes : à réserver aux contenus qui en ont besoin.`}]},{title:`État initial ?`,options:[{id:`closed`,label:`Replié`,hint:`L'utilisateur explore à son rythme.`,set:{expanded:!1},why:`Replié : on n'affiche que la racine.`},{id:`open`,label:`Déplié`,hint:`Le contexte courant doit être visible.`,set:{expanded:!0},why:`Déplié (expanded) jusqu'au niveau choisi : on voit où l'on est dès l'arrivée.`}]}]},doDont:[{title:`Trois niveaux de profondeur au plus`,do:{caption:`L'indentation reste raisonnable.`,examples:[{expanded:!0,level:`3`}]},dont:{caption:`Cinq niveaux : les libellés s'écrasent contre le bord.`,examples:[{expanded:!0,level:`5`}]}},{title:`Le chevron signale ce qui s'ouvre`,do:{caption:`Un chevron sur chaque nœud qui a des enfants.`,examples:[{}]},dont:{caption:`Sans chevron, rien n'indique qu'on peut déplier.`,examples:[{showChevron:!1}]}},{title:`La description pour clarifier, pas pour tout répéter`,do:{caption:`Une précision utile sous le libellé.`,examples:[{showDescription:!0}]},dont:{caption:`Description partout : les lignes s'alourdissent sans gain.`,examples:[{showDescription:!0,expanded:!0,level:`2`}]}}],usage:[{section:`Quand l'utiliser`,scene:!0},{section:`Quand ne pas l'utiliser`,instead:[{component:`tab-bar`,label:`Un seul niveau`},{component:`accordion`,label:`Replier un bloc de texte`}]},{section:`Les nœuds`,vary:`showDescription`},{section:`L'ouverture de départ`,vary:`expanded`},{section:`Le contour`,vary:`outlined`}],context:{props:{expanded:!0,level:`4`,showDescription:!0}}},Z8={"app-window":gc,"calendar-days":bc,"calendar-range":Sc,"chevrons-up-down":Dc,"circle-dot":Oc,"list-tree":Lc,"message-square-text":zc,"mouse-pointer-click":Bc,"panel-bottom":Vc,"panel-left":Hc,"rectangle-horizontal":Wc,"square-check":Jc,tag:Yc,"toggle-right":Xc},Q8=e=>Z8[e]??kc,$8=`../../../components`,ex=Object.assign({"../../../components/accordion/accordion.contract.json":fd,"../../../components/alert/alert.contract.json":pd,"../../../components/app-bar/app-bar.contract.json":md,"../../../components/badge/badge.contract.json":hd,"../../../components/bottom-nav/bottom-nav.contract.json":gd,"../../../components/button/button.contract.json":_d,"../../../components/calendar/calendar.contract.json":vd,"../../../components/card/card.contract.json":yd,"../../../components/checkbox/checkbox.contract.json":bd,"../../../components/date-nav/date-nav.contract.json":xd,"../../../components/day-strip/day-strip.contract.json":Sd,"../../../components/drawer/drawer.contract.json":Cd,"../../../components/empty-state/empty-state.contract.json":wd,"../../../components/filter-select/filter-select.contract.json":Td,"../../../components/page-header/page-header.contract.json":Ed,"../../../components/popover/popover.contract.json":Dd,"../../../components/radio/radio.contract.json":Od,"../../../components/switch/switch.contract.json":kd,"../../../components/tab-bar/tab-bar.contract.json":Ad,"../../../components/tag/tag.contract.json":jd,"../../../components/text-field/text-field.contract.json":Md,"../../../components/tooltip/tooltip.contract.json":Nd,"../../../components/tree-view/tree-view.contract.json":Pd}),tx=Object.assign({"../../../components/accordion/Accordion.context.vue":A2,"../../../components/accordion/Accordion.vue":O2,"../../../components/alert/Alert.context.vue":H2,"../../../components/alert/Alert.vue":V2,"../../../components/app-bar/AppBar.context.vue":W2,"../../../components/app-bar/AppBar.vue":zd,"../../../components/badge/Badge.context.vue":q2,"../../../components/badge/Badge.vue":Vd,"../../../components/bottom-nav/BottomNav.context.vue":J4,"../../../components/bottom-nav/BottomNav.vue":Kd,"../../../components/button/Button.context.vue":X4,"../../../components/button/Button.vue":Id,"../../../components/calendar/Calendar.context.vue":d3,"../../../components/calendar/Calendar.vue":c3,"../../../components/card/Card.context.vue":x3,"../../../components/card/Card.vue":b3,"../../../components/checkbox/Checkbox.context.vue":j3,"../../../components/checkbox/Checkbox.vue":O3,"../../../components/checkbox/CheckboxMark.vue":P3,"../../../components/date-nav/DateNav.context.vue":R3,"../../../components/date-nav/DateNav.vue":t3,"../../../components/day-strip/DayStrip.context.vue":B3,"../../../components/day-strip/DayStrip.vue":$2,"../../../components/drawer/Drawer.context.vue":Y3,"../../../components/drawer/Drawer.vue":q3,"../../../components/empty-state/EmptyState.context.vue":i6,"../../../components/empty-state/EmptyState.vue":e6,"../../../components/filter-select/FilterSelect.context.vue":H6,"../../../components/filter-select/FilterSelect.vue":j6,"../../../components/page-header/PageHeader.context.vue":U6,"../../../components/page-header/PageHeader.vue":Xd,"../../../components/popover/Popover.context.vue":Y6,"../../../components/popover/Popover.vue":J6,"../../../components/radio/Radio.context.vue":Z6,"../../../components/radio/Radio.vue":h6,"../../../components/radio/RadioMark.vue":eb,"../../../components/switch/Switch.context.vue":ib,"../../../components/switch/Switch.vue":s4,"../../../components/tab-bar/TabBar.context.vue":ob,"../../../components/tab-bar/TabBar.vue":f4,"../../../components/tag/Tag.context.vue":db,"../../../components/tag/Tag.vue":p4,"../../../components/text-field/TextField.context.vue":wb,"../../../components/text-field/TextField.vue":Sb,"../../../components/tooltip/Tooltip.context.vue":Ab,"../../../components/tooltip/Tooltip.vue":Eb,"../../../components/tree-view/TreeView.context.vue":Fb,"../../../components/tree-view/TreeView.vue":Pb}),nx=Object.assign({"../../../components/accordion/accordion.usage.md":Ib,"../../../components/alert/alert.usage.md":Lb,"../../../components/app-bar/app-bar.usage.md":Rb,"../../../components/badge/badge.usage.md":zb,"../../../components/bottom-nav/bottom-nav.usage.md":Bb,"../../../components/button/button.usage.md":Vb,"../../../components/calendar/calendar.usage.md":Hb,"../../../components/card/card.usage.md":Ub,"../../../components/checkbox/checkbox.usage.md":Wb,"../../../components/date-nav/date-nav.usage.md":Gb,"../../../components/day-strip/day-strip.usage.md":Kb,"../../../components/drawer/drawer.usage.md":qb,"../../../components/empty-state/empty-state.usage.md":Jb,"../../../components/filter-select/filter-select.usage.md":Yb,"../../../components/page-header/page-header.usage.md":Xb,"../../../components/popover/popover.usage.md":Zb,"../../../components/radio/radio.usage.md":Qb,"../../../components/switch/switch.usage.md":$b,"../../../components/tab-bar/tab-bar.usage.md":e8,"../../../components/tag/tag.usage.md":t8,"../../../components/text-field/text-field.usage.md":n8,"../../../components/tooltip/tooltip.usage.md":r8,"../../../components/tree-view/tree-view.usage.md":i8}),rx=Object.assign({"../../../components/accordion/accordion.css":a8,"../../../components/alert/alert.css":o8,"../../../components/app-bar/app-bar.css":s8,"../../../components/badge/badge.css":c8,"../../../components/bottom-nav/bottom-nav.css":l8,"../../../components/button/button.css":u8,"../../../components/calendar/calendar.css":d8,"../../../components/card/card.css":f8,"../../../components/checkbox/checkbox.css":p8,"../../../components/date-nav/date-nav.css":m8,"../../../components/day-strip/day-strip.css":h8,"../../../components/drawer/drawer.css":g8,"../../../components/empty-state/empty-state.css":_8,"../../../components/filter-select/filter-select.css":v8,"../../../components/page-header/page-header.css":y8,"../../../components/popover/popover.css":b8,"../../../components/radio/radio.css":x8,"../../../components/switch/switch.css":S8,"../../../components/tab-bar/tab-bar.css":C8,"../../../components/tag/tag.css":w8,"../../../components/text-field/text-field.css":T8,"../../../components/tooltip/tooltip.css":E8,"../../../components/tree-view/tree-view.css":D8}),ix=Object.assign({"../../../components/accordion/Accordion.context.vue":A2,"../../../components/alert/Alert.context.vue":H2,"../../../components/app-bar/AppBar.context.vue":W2,"../../../components/badge/Badge.context.vue":q2,"../../../components/bottom-nav/BottomNav.context.vue":J4,"../../../components/button/Button.context.vue":X4,"../../../components/calendar/Calendar.context.vue":d3,"../../../components/card/Card.context.vue":x3,"../../../components/checkbox/Checkbox.context.vue":j3,"../../../components/date-nav/DateNav.context.vue":R3,"../../../components/day-strip/DayStrip.context.vue":B3,"../../../components/drawer/Drawer.context.vue":Y3,"../../../components/empty-state/EmptyState.context.vue":i6,"../../../components/filter-select/FilterSelect.context.vue":H6,"../../../components/page-header/PageHeader.context.vue":U6,"../../../components/popover/Popover.context.vue":Y6,"../../../components/radio/Radio.context.vue":Z6,"../../../components/switch/Switch.context.vue":ib,"../../../components/tab-bar/TabBar.context.vue":ob,"../../../components/tag/Tag.context.vue":db,"../../../components/text-field/TextField.context.vue":wb,"../../../components/tooltip/Tooltip.context.vue":Ab,"../../../components/tree-view/TreeView.context.vue":Fb}),ax=Object.assign({"../../../components/accordion/accordion.docs.json":O8,"../../../components/alert/alert.docs.json":k8,"../../../components/app-bar/app-bar.docs.json":A8,"../../../components/badge/badge.docs.json":j8,"../../../components/bottom-nav/bottom-nav.docs.json":M8,"../../../components/button/button.docs.json":N8,"../../../components/calendar/calendar.docs.json":P8,"../../../components/card/card.docs.json":F8,"../../../components/checkbox/checkbox.docs.json":I8,"../../../components/date-nav/date-nav.docs.json":L8,"../../../components/day-strip/day-strip.docs.json":R8,"../../../components/drawer/drawer.docs.json":z8,"../../../components/empty-state/empty-state.docs.json":B8,"../../../components/filter-select/filter-select.docs.json":V8,"../../../components/page-header/page-header.docs.json":H8,"../../../components/popover/popover.docs.json":U8,"../../../components/radio/radio.docs.json":W8,"../../../components/switch/switch.docs.json":G8,"../../../components/tab-bar/tab-bar.docs.json":K8,"../../../components/tag/tag.docs.json":q8,"../../../components/text-field/text-field.docs.json":J8,"../../../components/tooltip/tooltip.docs.json":Y8,"../../../components/tree-view/tree-view.docs.json":X8}),ox=Object.values(ex).map(e=>{let t=`${$8}/${e.name}`;return{contract:e,component:tx[`${t}/${e.title}.vue`],context:ix[`${t}/${e.title}.context.vue`],usage:nx[`${t}/${e.name}.usage.md`]??``,css:rx[`${t}/${e.name}.css`]??``,docs:ax[`${t}/${e.name}.docs.json`]??{}}}).sort((e,t)=>e.contract.title.localeCompare(t.contract.title)),sx={action:`Actions`,form:`Formulaire`,navigation:`Navigation`,feedback:`Feedback`,overlay:`Calques`,layout:`Mise en page`,display:`Affichage`},cx=ox.map(e=>({id:e.contract.name,label:e.contract.title,category:sx[e.contract.category]??e.contract.category,description:e.contract.summary,tags:e.contract.props.map(e=>e.name),icon:Q8(e.docs.icon),entry:e})),lx={draft:`Brouillon`,stable:`Stable`,deprecated:`Déprécié`},ux={class:`pmenu`,role:`menu`},dx={type:`button`,class:`pmenu__item pmenu__item--danger`,role:`menuitem`},fx=L({__name:`SlotMenu`,setup(e){let t=[{label:`Modifier`,icon:Uc},{label:`Dupliquer`,icon:Ac},{label:`Partager`,icon:Kc}];return(e,n)=>(H(),U(`div`,ux,[(H(),U(V,null,z(t,e=>G(`button`,{key:e.label,type:`button`,class:`pmenu__item`,role:`menuitem`},[(H(),W(R(e.icon),{"aria-hidden":`true`})),q(M(e.label),1)])),64)),n[1]||=G(`div`,{class:`pmenu__divider`},null,-1),G(`button`,dx,[K(P(Zc),{"aria-hidden":`true`}),n[0]||=q(`Supprimer `,-1)])]))}}),px={class:`pops`},mx={type:`button`,class:`pops__option pops__option--link`},hx={class:`pops__option`},gx={class:`pops__lead pops__lead--gap`},_x={class:`pops__option pops__option--link`},vx=[`aria-checked`],yx={key:0,class:`pops__box pops__box--checked`},bx={key:1,class:`pops__box`},xx=L({__name:`SlotSettings`,setup(e){let t=N(64),n=N(!0),r=X(()=>`${t.value}%`);return(e,i)=>(H(),U(`div`,px,[G(`button`,mx,[i[2]||=G(`span`,{class:`pops__lead`},[G(`span`,{class:`pops__title`},`Périphérique de sortie`),G(`span`,{class:`pops__sub`},`C32HG8X (NVIDIA High Definition Audio)`)],-1),K(P(Ec),{class:`pops__chev`,"aria-hidden":`true`})]),i[5]||=G(`div`,{class:`pops__divider`},null,-1),G(`div`,hx,[G(`span`,gx,[i[3]||=G(`span`,{class:`pops__title`},`Volume de sortie`,-1),er(G(`input`,{"onUpdate:modelValue":i[0]||=e=>t.value=e,class:`pops__range`,type:`range`,min:`0`,max:`100`,"aria-label":`Volume de sortie`,style:A({"--p":r.value})},null,4),[[Js,t.value,void 0,{number:!0}]])])]),i[6]||=G(`div`,{class:`pops__divider`},null,-1),G(`label`,_x,[i[4]||=G(`span`,{class:`pops__lead`},[G(`span`,{class:`pops__title`},`Push-to-talk`)],-1),G(`button`,{type:`button`,class:`pops__check`,role:`checkbox`,"aria-checked":n.value,"aria-label":`Push-to-talk`,onClick:i[1]||=e=>n.value=!n.value},[n.value?(H(),U(`span`,yx,[K(P(wc),{"aria-hidden":`true`})])):(H(),U(`span`,bx))],8,vx)])]))}}),Sx=e=>Z(`span`,{...e,class:[`demo-icon`,e.class],style:{"--demo-icon":`url(/waypoint/pr-62/icons/wireframe-md.svg)`},"aria-hidden":`true`});Sx.inheritAttrs=!1;var Cx=()=>ox.find(e=>e.contract.name===`button`)?.component,wx={settings:`Réglages`,menu:`Menu`,text:`Texte`,empty:`Vide`,trigger:`Déclencheur`,actions:`Actions`},Tx={trigger:()=>{let e=Cx();return e?Z(e,{label:`Déclencheur`,variant:`tertiary`}):Z(`button`,{type:`button`},`Déclencheur`)},actions:()=>{let e=Cx();return e?[Z(e,{label:`Annuler`,variant:`outlined`}),Z(e,{label:`Valider`,variant:`primary`})]:Z(`button`,{type:`button`},`Valider`)},text:()=>Z(`p`,{class:`demo-slot-text`},`Contenu libre du composant.`),settings:()=>Z(xx),menu:()=>Z(fx)},Ex=e=>Object.fromEntries((e.contract.slots??[]).filter(e=>e.demo).map(e=>[e.name,Array.isArray(e.demo)?e.demo[0]:e.demo])),Dx=(e,t={})=>Object.fromEntries(Object.entries({...Ex(e),...t}).filter(([,e])=>e!==`empty`).map(([e,t])=>[e,Tx[t]??Tx.text])),Ox=e=>{let t=e.item??[],n=e=>e.map(e=>Object.fromEntries(Object.entries(e).map(([e,r])=>{let i=t.find(t=>t.name===e)?.type;return i===`component`&&r?[e,Sx]:i===`list`&&Array.isArray(r)?[e,n(r)]:[e,r]})));return n(e.demo??[])},kx=(e,t={})=>{let n={},r=e.contract.props.filter(e=>e.platform!==`figma`);for(let e of r)e.type===`list`&&(n[e.name]=Ox(e)),e.example!==void 0&&(n[e.name]=e.example),e.name===`label`&&e.type===`string`&&(n.label=`Label`),e.name===`modelValue`&&e.type===`string`&&e.example===void 0&&(n.modelValue=String(r.find(e=>e.type===`list`)?.demo?.[0]?.value??``));for(let[e,i]of Object.entries(t))r.find(t=>t.name===e)?.type===`component`?i?n[e]=Sx:delete n[e]:n[e]=i;return n},Ax=(e,t={})=>{let n=e.docs.stage,r=r=>{let i=Dx(e,t);if(!n?.boundary)return Z(e.component,r,i);let a=r.open===void 0;return a&&delete i.trigger,Z(`div`,{class:`layer-zone`,"data-rt-boundary":``,inert:a||void 0,style:n.height?{height:`${n.height}px`}:void 0},Z(e.component,a?{...r,open:!0}:r,i))};return r.inheritAttrs=!1,r},jx={class:`bhv`},Mx={class:`bhv__live`},Nx={class:`bhv__stage`},Px={class:`bhv__states`,role:`group`,"aria-label":`État montré`},Fx=[`onClick`],Ix={class:`bhv__state`},Lx={class:`bhv__element`},Rx={class:`bhv__detail`},zx={class:`bhv__tabs`,role:`tablist`},Bx=[`aria-selected`,`disabled`,`onClick`],Vx={key:0,class:`bhv__keys`},Hx={class:`bhv__kbd`},Ux={key:1,class:`bhv__rules`},Wx=[`href`],Gx={key:2,class:`bhv__motion`},Kx={class:`bhv__motion-text`},qx={class:`bhv__chips`},Jx=[`title`],Yx=[`title`],Xx=[`aria-label`,`onClick`],Zx={viewBox:`0 0 100 100`,"aria-hidden":`true`},Qx=[`d`],$x={class:`bhv__track`},e5=L({__name:`Behavior`,props:ji({contract:{},states:{}},{state:{default:`default`},stateModifiers:{}}),emits:[`update:state`],setup(e){let t=e,n=Zi(e,`state`),r={default:[`Au repos`,`L'état de départ, sans interaction.`],hover:[`Survol`,`Le pointeur est sur le composant : il signale qu'il réagit.`],focus:[`Focus clavier`,`Atteint avec Tab : l'anneau de focus le désigne sans ambiguïté.`],active:[`Pression`,`Pendant l'appui : le composant accuse réception du geste.`],disabled:[`Indisponible`,`Non interactif : il sort de l'ordre de tabulation.`]},i=X(()=>[{id:`keyboard`,label:`Clavier`,count:t.contract.a11y.keyboard.length},{id:`a11y`,label:`Accessibilité`,count:t.contract.a11y.rules.length},{id:`motion`,label:`Mouvement`,count:t.contract.motion?.length??0}]),a=N(`keyboard`);oi(()=>{t.contract.a11y.keyboard.length||(a.value=`a11y`)});let o=X(()=>t.contract.a11y.rules.map(e=>{let t=e.match(/\s*\(WCAG ([\d.]+)\)/);return{text:t?e.replace(t[0],``):e,wcag:t?.[1]}})),s=e=>e.split(/,\s*/),c=N({});oi(()=>{let e=getComputedStyle(document.documentElement);for(let n of t.contract.motion??[])for(let t of[n.duration,n.easing])c.value[t]=e.getPropertyValue(t).trim()});let l=e=>{let t=c.value[e]?.match(/-?[\d.]+/g)?.map(Number);if(!t||t.length!==4)return``;let[n=0,r=0,i=1,a=1]=t,o=e=>80-e*60;return`M 10 ${o(0)} C ${10+n*80} ${o(r)}, ${10+i*80} ${o(a)}, 90 ${o(1)}`},u=N(null),d=e=>{u.value=null,requestAnimationFrame(()=>requestAnimationFrame(()=>u.value=e))},f=e=>e.replace(`--rt-motion-`,``);return(t,p)=>(H(),U(`div`,jx,[G(`div`,Mx,[G(`div`,Nx,[B(t.$slots,`default`)]),G(`div`,Px,[(H(!0),U(V,null,z(e.states,e=>(H(),U(`button`,{key:e,type:`button`,class:j({"is-selected":n.value===e}),onClick:t=>n.value=e},M(e),11,Fx))),128))]),G(`p`,Ix,[G(`strong`,null,M(r[n.value]?.[0]??n.value),1),q(` `+M(r[n.value]?.[1]),1)]),G(`p`,Lx,[p[1]||=q(` Élément rendu : `,-1),G(`code`,null,M(e.contract.a11y.element),1),e.contract.a11y.role?(H(),U(V,{key:0},[p[0]||=q(` · rôle `,-1),G(`code`,null,M(e.contract.a11y.role),1)],64)):J(``,!0)])]),G(`div`,Rx,[G(`div`,zx,[(H(!0),U(V,null,z(i.value,e=>(H(),U(`button`,{key:e.id,type:`button`,role:`tab`,"aria-selected":a.value===e.id,class:j({"is-selected":a.value===e.id}),disabled:!e.count,onClick:t=>a.value=e.id},[q(M(e.label),1),G(`span`,null,M(e.count),1)],10,Bx))),128))]),a.value===`keyboard`?(H(),U(`ul`,Vx,[(H(!0),U(V,null,z(e.contract.a11y.keyboard,e=>(H(),U(`li`,{key:e.keys},[G(`span`,Hx,[(H(!0),U(V,null,z(s(e.keys),e=>(H(),U(`kbd`,{key:e},M(e),1))),128))]),G(`span`,null,M(e.action),1)]))),128))])):a.value===`a11y`?(H(),U(`ul`,Ux,[(H(!0),U(V,null,z(o.value,e=>(H(),U(`li`,{key:e.text},[p[2]||=G(`span`,{class:`bhv__check`,"aria-hidden":`true`},`✓`,-1),G(`span`,null,M(e.text),1),e.wcag?(H(),U(`a`,{key:0,class:`bhv__wcag`,href:`https://www.w3.org/WAI/WCAG22/quickref/#:~:text=${e.wcag}`,target:`_blank`,rel:`noreferrer`},`WCAG `+M(e.wcag),9,Wx)):J(``,!0)]))),128))])):(H(),U(`ul`,Gx,[(H(!0),U(V,null,z(e.contract.motion??[],(e,t)=>(H(),U(`li`,{key:e.trigger+e.property},[G(`div`,Kx,[G(`strong`,null,M(e.trigger),1),G(`span`,null,M(e.property),1),G(`div`,qx,[G(`code`,{title:e.duration},M(f(e.duration))+` · `+M(c.value[e.duration]),9,Jx),G(`code`,{title:e.easing},M(f(e.easing)),9,Yx)])]),G(`button`,{type:`button`,class:`bhv__play`,"aria-label":`Rejouer : ${e.trigger}`,onClick:e=>d(t)},[(H(),U(`svg`,Zx,[p[3]||=G(`path`,{d:`M 10 80 L 90 80 M 10 20 L 90 20`,class:`bhv__grid`},null,-1),G(`path`,{d:l(e.easing),class:`bhv__curve`},null,8,Qx)])),G(`span`,$x,[G(`i`,{class:j({"is-played":u.value===t}),style:A({transitionDuration:u.value===t?c.value[e.duration]:`0s`,transitionTimingFunction:c.value[e.easing]})},null,6)]),p[4]||=G(`small`,null,`Rejouer`,-1)],8,Xx)]))),128)),p[5]||=G(`li`,{class:`bhv__reduced`},[q(` Toutes ces transitions sont coupées quand le système demande moins d’animations (`),G(`code`,null,`prefers-reduced-motion`),q(`). `)],-1)]))])]))}}),t5={class:`dev`},n5={class:`dev__tabs`,role:`tablist`},r5=[`aria-selected`,`onClick`],i5={class:`dev__code`},a5={tabindex:`0`},o5={class:`dev__code`},s5={tabindex:`0`},c5={key:2,class:`dev__api`},l5={key:0},u5={key:1},d5={key:0},f5={key:0},p5={key:1},m5={key:0},h5={class:`dev__classes`},g5={key:0},_5={key:1},v5={class:`dev__code`},y5={tabindex:`0`},b5=`// Une fois, à l'entrée de l'application : les tokens de la marque, puis les styles des composants.
import "@plopaton42/waypoint-tokens/tokens.css"
import "@plopaton42/waypoint-css/roadtrip.css"`,x5=L({__name:`DevGuide`,props:{contract:{},values:{},slotChoice:{}},setup(e){let t=e,n=[{id:`vue`,label:`Vue`},{id:`types`,label:`Types`},{id:`api`,label:`Slots et événements`},{id:`html`,label:`HTML et classes`}],r=N(`vue`),i=X(()=>t.contract.props.filter(e=>e.platform!==`figma`)),a=e=>e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),o=X(()=>(t.contract.events??[]).map(e=>e.name.split(`:`)).filter(([e])=>e===`update`).map(([,e])=>e)),s=e=>typeof e==`string`?`"${e}"`:String(e),c=X(()=>{let e=t.contract.title,n=i.value.filter(e=>e.type===`list`),r=i.value.filter(e=>e.type===`component`&&t.values[e.name]),c=[],l=[];for(let e of i.value){let n=t.values[e.name];if(o.value.includes(e.name)){let t=e.name===`modelValue`?`value`:e.name;c.push(e.name===`modelValue`?`v-model="${t}"`:`v-model:${a(e.name)}="${t}"`);let r=e.type===`boolean`?!!n:n===``?void 0:n;l.push(`const ${t} = ref(${r===void 0?``:s(r)})`)}else e.type===`list`?c.push(`:${a(e.name)}="${e.name}"`):n!==``&&n!==void 0&&n!==e.default&&n!==!1&&(e.type===`boolean`?c.push(a(e.name)):e.type===`component`?c.push(`:${a(e.name)}="MonIcone"`):e.type===`number`?c.push(`:${a(e.name)}="${n}"`):c.push(`${a(e.name)}="${n}"`))}for(let e of n){let t=(e.demo??[]).slice(0,3).map(t=>`  { ${Object.entries(t).filter(([t])=>e.item?.find(e=>e.name===t)?.type!==`component`).map(([e,t])=>`${e}: ${s(t)}`).join(`, `)} },`);l.push(`const ${e.name} = [\n${t.join(`
`)}\n]`)}let u=(t.contract.slots??[]).map(e=>e.name==="default"?`  <!-- contenu libre -->`:`  <template #${e.name}>\n    <!-- ${e.description.split(`.`)[0]} -->\n  </template>`),d=`<${e}${c.map(e=>`\n    ${e}`).join(``)}`,f=u.length?`${d}\n  >\n${u.map(e=>e.replace(/^/gm,`  `)).join(`
`)}\n  </${e}>`:`${d}\n  />`;return`<script setup lang="ts">\n${[...l.some(e=>e.includes(`ref(`))?[`import { ref } from "vue"`]:[],`import { ${e} } from "@plopaton42/waypoint-vue"`,...r.length?[`import MonIcone from "./MonIcone.vue"`]:[]].join(`
`)}${l.length?`\n\n${l.join(`
`)}`:``}\n<\/script>\n\n<template>\n  ${f}\n</template>`}),l=e=>e.type===`enum`?(e.values??[]).map(e=>`"${e}"`).join(` | `):e.type===`component`?`Component`:e.type===`list`?`${t.contract.title}Item[]`:e.type,u=X(()=>{let e=t.contract.title,n=[];for(let t of i.value.filter(e=>e.type===`list`)){n.push(`export type ${e}Item = {`);for(let e of t.item??[])n.push(`  /** ${e.description} */`,`  ${e.name}${e.required?``:`?`}: ${l(e)}`);n.push(`}`,``)}n.push(`export interface ${e}Props {`);for(let e of i.value){let t=e.default===void 0?``:` Défaut : ${s(e.default)}.`;n.push(`  /** ${e.description.replace(/`/g,``)}${t} */`),n.push(`  ${e.name}${e.required?``:`?`}: ${l(e)}`)}return n.push(`}`),n.join(`
`)}),d=N(),f=N(``),p=e=>{let t=e.replace(/<!--[\s\S]*?-->/g,``).replace(/ (data-v-[\w-]+|data-reka-[\w-]+|id="reka-[^"]*"|aria-controls="reka-[^"]*"|style="--reka[^"]*")(="")?/g,``).replace(/></g,`>
<`).split(`
`),n=0;return t.map(e=>{/^<\//.test(e)&&(n=Math.max(0,n-1));let t=`  `.repeat(n)+e;return/^<[^/!][^>]*[^/]>$/.test(e)&&!/^<(path|circle|input|img|br)\b/.test(e)&&!/<\/[^>]+>$/.test(e)&&n++,t}).join(`
`)},m=async()=>{await Bn(),f.value=p(d.value?.innerHTML??``)};oi(m),I(()=>[t.values,t.slotChoice,r.value],m,{deep:!0});let h=X(()=>{let e=new Set;for(let[t]of f.value.matchAll(/rt-[\w-]+/g))e.add(t);let n=`rt-${t.contract.name}`;return{modifiers:[...e].filter(e=>e.startsWith(`${n}--`)),parts:[...e].filter(e=>e.startsWith(`${n}__`))}}),g=X(()=>r.value===`vue`?c.value:r.value===`types`?u.value:f.value),_=N(!1),v=async()=>{await navigator.clipboard.writeText(g.value),_.value=!0,window.setTimeout(()=>_.value=!1,1400)};return(t,i)=>(H(),U(`div`,t5,[G(`div`,n5,[(H(),U(V,null,z(n,e=>G(`button`,{key:e.id,type:`button`,role:`tab`,"aria-selected":r.value===e.id,class:j({"is-selected":r.value===e.id}),onClick:t=>r.value=e.id},M(e.label),11,r5)),64))]),r.value===`vue`?(H(),U(V,{key:0},[i[0]||=G(`p`,{class:`dev__lead`},` Le code suit le playground : changez une prop plus haut, l’exemple se met à jour. Les props à leur valeur par défaut ne sont pas écrites. `,-1),G(`div`,i5,[G(`button`,{type:`button`,class:`dev__copy`,onClick:v},M(_.value?`Copié`:`Copier`),1),G(`pre`,a5,[G(`code`,null,M(c.value),1)])]),G(`div`,{class:`dev__code dev__code--quiet`},[G(`pre`,{tabindex:`0`},[G(`code`,null,M(b5))])]),i[1]||=G(`p`,{class:`dev__note`},[q(` Les paquets `),G(`code`,null,`@plopaton42/waypoint-*`),q(` ne sont pas encore publiés : ces imports sont ceux de la première version. `)],-1)],64)):r.value===`types`?(H(),U(V,{key:1},[i[2]||=G(`p`,{class:`dev__lead`},` Interface générée depuis le contrat : elle ne peut pas diverger du composant. `,-1),G(`div`,o5,[G(`button`,{type:`button`,class:`dev__copy`,onClick:v},M(_.value?`Copié`:`Copier`),1),G(`pre`,s5,[G(`code`,null,M(u.value),1)])])],64)):r.value===`api`?(H(),U(`div`,c5,[G(`section`,null,[i[3]||=G(`h4`,null,`Slots`,-1),e.contract.slots?.length?(H(),U(`dl`,l5,[(H(!0),U(V,null,z(e.contract.slots,e=>(H(),U(`div`,{key:e.name},[G(`dt`,null,[G(`code`,null,`#`+M(e.name),1)]),G(`dd`,null,M(e.description),1)]))),128))])):(H(),U(`p`,u5,`Aucun slot : le contenu passe par les props.`))]),G(`section`,null,[i[4]||=G(`h4`,null,`Événements`,-1),e.contract.events?.length?(H(),U(`dl`,d5,[(H(!0),U(V,null,z(e.contract.events,e=>(H(),U(`div`,{key:e.name},[G(`dt`,null,[G(`code`,null,M(e.name),1),e.payload?(H(),U(`small`,f5,M(e.payload),1)):J(``,!0)]),G(`dd`,null,M(e.description),1)]))),128))])):(H(),U(`p`,p5,` Aucun événement propre : les événements natifs de l’élément passent tels quels. `))]),o.value.length?(H(),U(`section`,m5,[i[7]||=G(`h4`,null,`v-model`,-1),G(`dl`,null,[(H(!0),U(V,null,z(o.value,e=>(H(),U(`div`,{key:e},[G(`dt`,null,[G(`code`,null,M(e===`modelValue`?`v-model`:`v-model:${a(e)}`),1)]),G(`dd`,null,[i[5]||=q(` Lie `,-1),G(`code`,null,M(e),1),i[6]||=q(` dans les deux sens. `,-1)])]))),128))])])):J(``,!0)])):(H(),U(V,{key:3},[i[13]||=G(`p`,{class:`dev__lead`},[q(` Le balisage rendu par l’exemple en cours. Sans Vue, ce HTML et la feuille `),G(`code`,null,`@plopaton42/waypoint-css`),q(` suffisent ; le comportement (clavier, ouverture) reste à écrire. `)],-1),G(`div`,h5,[G(`span`,null,[i[8]||=G(`b`,null,`Bloc`,-1),i[9]||=q(),G(`code`,null,`.rt-`+M(e.contract.name),1)]),h.value.modifiers.length?(H(),U(`span`,g5,[i[10]||=G(`b`,null,`Modificateurs`,-1),(H(!0),U(V,null,z(h.value.modifiers,e=>(H(),U(`code`,{key:e},`.`+M(e),1))),128))])):J(``,!0),h.value.parts.length?(H(),U(`span`,_5,[i[11]||=G(`b`,null,`Parties`,-1),i[12]||=q(),(H(!0),U(V,null,z(h.value.parts,e=>(H(),U(`code`,{key:e},`.`+M(e),1))),128))])):J(``,!0)]),G(`div`,v5,[G(`button`,{type:`button`,class:`dev__copy`,onClick:v},M(_.value?`Copié`:`Copier`),1),G(`pre`,y5,[G(`code`,null,M(f.value),1)])])],64)),G(`div`,{ref_key:`mount`,ref:d,class:`dev__mount`,"aria-hidden":`true`,inert:``},[B(t.$slots,`default`)],512)]))}});function S5(e,t){return(e??[]).every(e=>!Object.entries(e.when).every(([e,n])=>t[e]===n)||Object.entries(e.allow).every(([e,n])=>t[e]===void 0||n.includes(String(t[e]))))}function C5(e,t,n){let r={},i=[],a=!1,o=e.map((e,n)=>e.options.find(e=>e.id===t[n])??e.options[0]);for(let e of o)e&&(r={...r,...e.set},e.why&&i.push(e.why),e.dark&&(a=!0));for(let e of o){if(S5(n,r))break;e?.fallback&&(r={...r,...e.fallback.set},i.push(e.fallback.why))}return{props:r,why:i,dark:a}}var w5=L({__name:`DocTag`,props:{tone:{},mono:{type:Boolean}},setup(e){return(t,n)=>(H(),U(`span`,{class:j([`dtag`,[`dtag--${e.tone??`neutral`}`,{"is-mono":e.mono}]])},[B(t.$slots,`default`)],2))}}),T5={class:`chooser`},E5={class:`chooser__steps`},D5=[`aria-label`],O5={class:`chooser__label`},k5={class:`chooser__pills`},A5=[`aria-pressed`,`onClick`],j5={class:`chooser__hint`},M5={class:`chooser__result`,"aria-live":`polite`},N5={class:`chooser__tags`},P5={class:`chooser__why`},F5=L({__name:`DocChooser`,props:{chooser:{},contract:{},component:{type:[Object,Function]},toProps:{type:Function}},setup(e){let t=e,n=N(t.chooser.steps.map(e=>e.options[0]?.id??``)),r=X(()=>C5(t.chooser.steps,n.value,t.contract.combinations)),i=e=>t.chooser.steps[e]?.options.find(t=>t.id===n.value[e])?.hint,a=X(()=>t.contract.props.filter(e=>e.platform!==`figma`&&e.type===`enum`&&e.default!==void 0).filter(e=>e.category!==`behavior`).map(e=>[e.name,String(r.value.props[e.name]??e.default)]));return(t,o)=>(H(),U(`div`,T5,[G(`div`,E5,[(H(!0),U(V,null,z(e.chooser.steps,(e,t)=>(H(),U(`div`,{key:e.title,class:`chooser__step`,role:`group`,"aria-label":e.title},[G(`span`,O5,M(e.title),1),G(`div`,k5,[(H(!0),U(V,null,z(e.options,e=>(H(),U(`button`,{key:e.id,type:`button`,class:j([`chooser__opt`,{"is-selected":n.value[t]===e.id}]),"aria-pressed":n.value[t]===e.id,onClick:r=>n.value[t]=e.id},M(e.label),11,A5))),128))]),G(`p`,j5,M(i(t)),1)],8,D5))),128))]),G(`aside`,M5,[G(`div`,{class:j([`chooser__demo`,{"is-dark":r.value.dark}])},[(H(),W(R(e.component),he(ro(e.toProps({label:`Libellé`,...r.value.props}))),null,16))],2),G(`div`,N5,[(H(!0),U(V,null,z(a.value,([e,t])=>(H(),W(w5,{key:e,mono:``},{default:F(()=>[q(M(e),1),G(`b`,null,M(t),1)]),_:2},1024))),128))]),G(`ul`,P5,[(H(!0),U(V,null,z(r.value.why,e=>(H(),U(`li`,{key:e},M(e),1))),128))])])]))}}),I5={class:`dd`},L5={class:`dd__cols`},R5={class:`dd__case is-do`},z5={class:`dd__demo`},B5={class:`dd__case is-dont`},V5={class:`dd__demo`},H5=L({__name:`DoDont`,props:{pairs:{},component:{type:[Object,Function]},toProps:{type:Function}},setup(e){return(t,n)=>(H(),U(`div`,I5,[(H(!0),U(V,null,z(e.pairs,t=>(H(),U(`article`,{key:t.title,class:`dd__pair`},[G(`h3`,null,M(t.title),1),G(`div`,L5,[G(`figure`,R5,[G(`div`,z5,[(H(!0),U(V,null,z(t.do.examples,(t,n)=>(H(),W(R(e.component),Y({key:n},{ref_for:!0},e.toProps(t)),null,16))),128))]),G(`figcaption`,null,[K(P(wc),{class:`dd__icon`,"aria-label":`À faire`}),G(`span`,null,M(t.do.caption),1)])]),G(`figure`,B5,[G(`div`,V5,[(H(!0),U(V,null,z(t.dont.examples,(t,n)=>(H(),W(R(e.component),Y({key:n},{ref_for:!0},e.toProps(t)),null,16))),128))]),G(`figcaption`,null,[K(P(el),{class:`dd__icon`,"aria-label":`À éviter`}),G(`span`,null,M(t.dont.caption),1)])])])]))),128))]))}}),U5=[`onClick`],W5=L({__name:`DocNav`,props:{items:{}},setup(e){let t=e,n=N(t.items[0]?.id??``),r=N(!1),i=N(),a=N(),o=N({x:0,w:0}),s,c,l=!1,u=0,d=async()=>{await Bn();let e=a.value?.querySelector(`.is-current`);e&&(o.value={x:e.offsetLeft,w:e.offsetWidth})};oi(()=>{s=new IntersectionObserver(e=>{if(l)return;let t=e.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);t[0]&&(n.value=t[0].target.id)},{rootMargin:`-140px 0px -60% 0px`}),t.items.forEach(e=>{let t=document.getElementById(e.id);t&&s.observe(t)}),c=new IntersectionObserver(([e])=>{e&&(r.value=!e.isIntersecting&&e.boundingClientRect.top<0)},{rootMargin:`-61px 0px 0px 0px`}),i.value&&c.observe(i.value),d(),window.addEventListener(`resize`,d)}),li(()=>{s?.disconnect(),c?.disconnect(),cancelAnimationFrame(u),window.removeEventListener(`resize`,d)}),I(n,d);let f=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,p=e=>{let t=document.getElementById(e);if(!t)return;n.value=e;let r=Math.max(0,t.getBoundingClientRect().top+window.scrollY-128),i=window.scrollY,a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=Math.abs(r-i),s=a?0:Math.min(1100,450+o*.35);cancelAnimationFrame(u),l=!0;let c=performance.now(),d=e=>{let n=s?Math.min(1,(e-c)/s):1;window.scrollTo(0,i+(r-i)*f(n)),n<1?u=requestAnimationFrame(d):(l=!1,t.classList.remove(`is-arrived`),t.offsetWidth,t.classList.add(`is-arrived`))};u=requestAnimationFrame(d)};return(t,s)=>(H(),U(V,null,[G(`div`,{ref_key:`sentinel`,ref:i,class:`docnav-sentinel`,"aria-hidden":`true`},null,512),G(`nav`,{class:j([`docnav`,{"is-stuck":r.value}]),"aria-label":`Sections de la documentation`},[G(`div`,{ref_key:`rail`,ref:a,class:`docnav__rail`},[(H(!0),U(V,null,z(e.items,e=>(H(),U(`button`,{key:e.id,type:`button`,class:j({"is-current":n.value===e.id}),onClick:t=>p(e.id)},M(e.label),11,U5))),128)),G(`span`,{class:`docnav__bar`,style:A({width:`${o.value.w}px`,transform:`translateX(${o.value.x}px)`})},null,4)],512)],2)],64))}}),G5=[`id`],K5={class:`section-heading`},q5={class:`section-kicker`},J5={key:0,class:`doc-lead`},Y5={class:`doc-body`},X5=L({__name:`DocSection`,props:{id:{},kicker:{},title:{},lead:{}},setup(e){return(t,n)=>(H(),U(`section`,{id:e.id,class:`variants doc-section`},[G(`div`,K5,[G(`div`,null,[G(`span`,q5,M(e.kicker),1),G(`h2`,null,M(e.title),1)])]),e.lead?(H(),U(`p`,J5,M(e.lead),1)):J(``,!0),G(`div`,Y5,[B(t.$slots,`default`)])],8,G5))}}),Z5={class:`dtabs`,role:`tablist`},Q5=[`aria-selected`,`onClick`],$5=L({__name:`DocTabs`,props:ji({items:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(e){let t=Zi(e,`modelValue`);return(n,r)=>(H(),U(`div`,Z5,[(H(!0),U(V,null,z(e.items,e=>(H(),U(`button`,{key:e.id,type:`button`,role:`tab`,"aria-selected":t.value===e.id,class:j({"is-current":t.value===e.id}),onClick:n=>t.value=e.id},M(e.label),11,Q5))),128))]))}}),e7=[`href`,`title`],t7=`https://www.figma.com/design/zTOrsaTZ0I7JHoBg7bC46z`,n7=L({__name:`FigmaLink`,props:{node:{}},setup(e){let t=e,n=t.node?`https://www.figma.com/design/${t.node.fileKey}?node-id=${t.node.nodeId.replace(`:`,`-`)}`:t7;return(t,r)=>(H(),U(`a`,{class:`figma-chip`,href:P(n),target:`_blank`,rel:`noopener noreferrer`,title:e.node?`Ouvrir le composant dans Figma`:`Ouvrir le fichier dans Figma`},[K(P(Nc),{"aria-hidden":`true`}),G(`span`,null,M(e.node?`Composant Figma`:`Fichier Figma`),1),K(P(vc),{"aria-hidden":`true`})],8,e7))}}),r7=L({__name:`FitPreview`,props:{maxHeight:{}},setup(e){let t=e,n=N(),r=N(),i=N(1),a=N(),o,s=()=>{if(!n.value||!r.value)return;let e=n.value.clientWidth,o=r.value.scrollWidth,s=t.maxHeight?t.maxHeight/(r.value.offsetHeight||1):1;i.value=Math.min(1,e/(o||1),s),a.value=i.value<1?r.value.offsetHeight*i.value:void 0};return oi(async()=>{await Bn(),s(),o=new ResizeObserver(s),n.value&&o.observe(n.value),r.value&&o.observe(r.value)}),li(()=>o?.disconnect()),(e,t)=>(H(),U(`div`,{ref_key:`outer`,ref:n,class:`fit`,style:A(a.value?{height:`${a.value}px`}:void 0)},[G(`div`,{ref_key:`inner`,ref:r,class:`fit__inner`,style:A({transform:`scale(${i.value})`})},[B(e.$slots,`default`)],4)],4))}}),i7={class:`insp`},a7={class:`insp__main`},o7={class:`insp__bar`},s7={class:`insp__hint`},c7={key:0,class:`insp__states`,role:`group`,"aria-label":`État inspecté`},l7=[`onClick`],u7={key:0},d7={class:`insp__parts`,"aria-label":`Parties du composant`},f7=[`onMouseenter`,`onFocus`,`onClick`],p7={key:0},m7={class:`insp__panel`,"aria-live":`polite`},h7={class:`insp__head`},g7={class:`insp__value`},_7=[`title`,`onClick`],v7={key:0,class:`insp__none`},y7=L({__name:`Inspector`,props:ji({name:{},title:{},states:{}},{state:{default:`default`},stateModifiers:{}}),emits:[`update:state`],setup(e){let t=e,n=Zi(e,`state`),r=N(),i=N(),a=N([]),o=N(new Map),s=N(1),c=N(null),l=N(null),u=N(``),d=X(()=>c.value??l.value??a.value[0]?.id??null),f=X(()=>a.value.find(e=>e.id===d.value)),p=X(()=>d.value?o.value.get(d.value):void 0),m=X(()=>`rt-${t.name}`),h=e=>[...e.classList].find(e=>e===m.value||e.startsWith(`${m.value}__`)),g=()=>{let e=i.value;if(!e)return;let t=[],n=(e,r)=>{let i=h(e),a=r;if(i&&e instanceof HTMLElement&&e.getClientRects().length){let n=t.filter(e=>e.label===i).length;t.push({el:e,id:`${i}#${n}`,label:i,depth:r}),a=r+1}else if(i&&e instanceof SVGElement&&e.getClientRects().length){let n=t.filter(e=>e.label===i).length;t.push({el:e,id:`${i}#${n}`,label:i,depth:r})}for(let t of e.children)n(t,a)};n(e,0);let r=a.value;t.length===r.length&&t.every((e,t)=>e.el===r[t]?.el&&e.id===r[t]?.id)||(a.value=t)},_=0,v=async()=>{await Bn(),g();let e=r.value,t=i.value?.firstElementChild;if(!e||!t)return;let n={w:t.offsetWidth||1,h:t.offsetHeight||1},c={w:e.clientWidth-96,h:e.clientHeight-150},l=Math.max(.6,Math.min(3,c.w/n.w,c.h/n.h));Math.abs(l-s.value)>=.02&&Math.abs(l-_)>=.02&&(_=s.value,s.value=l),await Bn();let u=e.getBoundingClientRect(),d=new Map;for(let e of a.value){let t=e.el.getBoundingClientRect();d.set(e.id,{x:t.left-u.left,y:t.top-u.top,w:t.width,h:t.height})}d.size===o.value.size&&[...d].every(([e,t])=>{let n=o.value.get(e);return n&&n.x===t.x&&n.y===t.y&&n.w===t.w&&n.h===t.h})||(o.value=d)},y=()=>{let e=[],t=n=>{for(let r of n)r instanceof CSSStyleRule?r.selectorText.includes(`.${m.value}`)&&e.push(r):r instanceof CSSMediaRule?r.conditionText.includes(`prefers-reduced-motion`)||t(r.cssRules):`cssRules`in r&&t(r.cssRules)};for(let e of document.styleSheets)try{t(e.cssRules)}catch{}return e},b=[],x=(e,t)=>{try{return e.matches(t)}catch{return!1}},S=(e,t)=>{let n=``;for(let r of b)x(e,r.selectorText)&&(n=r.style.getPropertyValue(t)||n);return n.trim()},C=(e,t,n=0)=>{if(n>6)return[];let r=[];for(let[,a]of t.matchAll(/var\((--[\w-]+)/g))if(a){if(a.startsWith(`--rt-`))r.push(a);else for(let t=e;t&&i.value?.contains(t);t=t.parentElement){let e=S(t,a);if(e){r.push(...C(t,e,n+1));break}}}return[...new Set(r)]},w=(e,t)=>{for(let n of t){let t=S(e,n);if(t)return C(e,t)}return[]},T=e=>Math.round(parseFloat(e)*100)/100,ee=e=>{let t=e.match(/rgba?\(([^)]+)\)/);if(!t?.[1])return e;let[n=`0`,r=`0`,i=`0`,a=`1`]=t[1].split(/[,/ ]+/).filter(Boolean);if(Number(a)===0)return`transparent`;let o=[n,r,i].map(e=>Math.round(Number(e)).toString(16).padStart(2,`0`)),s=Number(a)<1?` · ${Math.round(Number(a)*100)} %`:``;return`#${o.join(``).toUpperCase()}${s}`},te=(e,t,n,r)=>{let[i,a,o,s]=[T(e),T(t),T(n),T(r)];return i===a&&a===o&&o===s?`${i} px`:i===o&&a===s?`${i} / ${a} px`:`${i} / ${a} / ${o} / ${s} px`},E=X(()=>{let e=f.value;if(o.value,n.value,!e)return[];let t=e.el,r=getComputedStyle(t),i=s.value,a=t.getBoundingClientRect(),c=[...t.childNodes].some(e=>e.nodeType===3&&e.textContent?.trim()),l=[{label:`Taille`,value:`${T(String(a.width/i))} × ${T(String(a.height/i))} px`,tokens:w(t,[`width`,`height`,`min-height`,`min-width`,`max-width`])}],u=[r.paddingTop,r.paddingRight,r.paddingBottom,r.paddingLeft];u.some(e=>T(e)>0)&&l.push({label:`Padding`,flag:!0,value:te(...u),tokens:w(t,[`padding`,`padding-top`,`padding-left`,`padding-block`,`padding-inline`])}),/flex|grid/.test(r.display)&&t.children.length>1&&T(r.columnGap||`0`)>0&&l.push({label:`Gap`,flag:!0,value:`${T(r.columnGap)} px`,tokens:w(t,[`gap`])});let d=[];T(r.borderTopLeftRadius)>0&&d.push({label:`Rayon`,flag:!0,value:T(r.borderTopLeftRadius)>=999?`pilule`:`${T(r.borderTopLeftRadius)} px`,tokens:w(t,[`border-radius`])}),T(r.borderTopWidth)>0&&r.borderTopStyle!==`none`&&d.push({label:`Contour`,flag:!0,value:`${T(r.borderTopWidth)} px · ${ee(r.borderTopColor)}`,tokens:[...new Set([...w(t,[`border`,`border-width`]),...w(t,[`border-color`])])],swatch:r.borderTopColor}),r.boxShadow!==`none`&&d.push({label:`Ombre`,value:`${r.boxShadow.split(/,(?![^(]*\))/).length} calque(s)`,tokens:w(t,[`box-shadow`])});let p=[];ee(r.backgroundColor)!==`transparent`&&p.push({label:`Fond`,flag:!0,value:ee(r.backgroundColor),tokens:w(t,[`background-color`,`background`]),swatch:r.backgroundColor}),(c||t instanceof SVGElement||S(t,`color`))&&p.push({label:`Couleur`,flag:!0,value:ee(r.color),tokens:w(t,[`color`]),swatch:r.color});let m=c?[{label:`Corps`,flag:!0,value:`${T(r.fontSize)} / ${T(r.lineHeight)} px`,tokens:[...new Set([...w(t,[`font-size`]),...w(t,[`line-height`])])]},{label:`Graisse`,value:r.fontWeight,tokens:w(t,[`font-weight`])}]:[],h=[],g=S(t,`transition`);return g&&h.push({label:`Transition`,value:r.transitionProperty,tokens:C(t,g)}),[{title:`Mise en page`,rows:l},{title:`Forme`,rows:d},{title:`Couleurs`,rows:p},{title:`Texte`,rows:m},{title:`Mouvement`,rows:h}].filter(e=>e.rows.length)}),D=X(()=>{let e=f.value,t=p.value;if(!e||!t)return null;let n=getComputedStyle(e.el),r=s.value,i=[n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft].map(e=>T(e)*r);return i.some(e=>e>0)?i:null}),ne=X(()=>{let e=f.value,t=r.value?.getBoundingClientRect();if(o.value,!e||!t)return[];let n=getComputedStyle(e.el);if(!/flex/.test(n.display))return[];let i=n.flexDirection.startsWith(`column`),a=[...e.el.children].map(e=>e.getBoundingClientRect()).filter(e=>e.width&&e.height).sort((e,t)=>i?e.top-t.top:e.left-t.left),s=[];for(let e=0;e<a.length-1;e++){let n=a[e],r=a[e+1],o=i?r.top-n.bottom:r.left-n.right;o<1||s.push(i?{x:n.left-t.left,y:n.bottom-t.top,w:Math.max(n.width,r.width),h:o,size:o}:{x:n.right-t.left,y:Math.min(n.top,r.top)-t.top,w:o,h:Math.max(n.height,r.height),size:o})}return s}),O=e=>{let t=r.value?.getBoundingClientRect();if(!t)return;let n=e.clientX-t.left,i=e.clientY-t.top,a=null;for(let[e,t]of o.value){if(n<t.x||i<t.y||n>t.x+t.w||i>t.y+t.h)continue;let r=t.w*t.h;(!a||r<a.area)&&(a={id:e,area:r})}c.value=a?.id??null},re=()=>l.value=c.value===l.value?null:c.value,ie=async e=>{await navigator.clipboard.writeText(`var(${e})`),u.value=e,window.setTimeout(()=>u.value=``,1400)},k=e=>({left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`}),ae=e=>e===m.value?t.title:e.replace(`${m.value}__`,``),oe=e=>`${Math.round(e.w/s.value*10)/10} × ${Math.round(e.h/s.value*10)/10}`,se,ce;return oi(()=>{b=y(),v(),se=new ResizeObserver(v),ce=new MutationObserver(v),r.value&&se.observe(r.value),i.value&&ce.observe(i.value,{subtree:!0,childList:!0,attributes:!0})}),li(()=>{se?.disconnect(),ce?.disconnect()}),I(n,v),(t,m)=>(H(),U(`div`,i7,[G(`div`,a7,[G(`div`,o7,[G(`span`,s7,M(l.value?`Partie épinglée : cliquez de nouveau pour libérer`:`Survolez une partie, cliquez pour l’épingler`),1),e.states.length>1?(H(),U(`div`,c7,[(H(!0),U(V,null,z(e.states,e=>(H(),U(`button`,{key:e,type:`button`,class:j({"is-selected":n.value===e}),onClick:t=>n.value=e},M(e),11,l7))),128))])):J(``,!0)]),G(`div`,{ref_key:`stage`,ref:r,class:`insp__stage`,onPointermove:O,onPointerleave:m[0]||=e=>c.value=null,onClick:re},[G(`div`,{ref_key:`live`,ref:i,class:`insp__live`,style:A({transform:`scale(${s.value})`})},[B(t.$slots,`default`)],4),p.value&&f.value?(H(),U(V,{key:0},[D.value?(H(),U(`span`,{key:0,class:`insp__pad`,style:A({...k(p.value),borderWidth:D.value.map(e=>`${e}px`).join(` `)})},null,4)):J(``,!0),(H(!0),U(V,null,z(ne.value,(e,t)=>(H(),U(`span`,{key:t,class:`insp__gap`,style:A(k(e))},[e.w>14&&e.h>10?(H(),U(`i`,u7,M(Math.round(e.size/s.value*10)/10),1)):J(``,!0)],4))),128)),G(`span`,{class:j([`insp__outline`,{"is-pinned":l.value===d.value}]),style:A(k(p.value))},null,6),G(`span`,{class:`insp__tag`,style:A({left:`${p.value.x}px`,top:`${p.value.y-22}px`})},M(ae(f.value.label)),5),G(`span`,{class:`insp__dim`,style:A({left:`${p.value.x+p.value.w/2}px`,top:`${p.value.y+p.value.h+6}px`})},M(oe(p.value)),5)],64)):J(``,!0)],544),G(`ul`,d7,[(H(!0),U(V,null,z(a.value,e=>(H(),U(`li`,{key:e.id,style:A({paddingLeft:`${e.depth*14}px`})},[G(`button`,{type:`button`,class:j({"is-active":e.id===d.value,"is-pinned":e.id===l.value}),onMouseenter:t=>c.value=e.id,onMouseleave:m[1]||=e=>c.value=null,onFocus:t=>c.value=e.id,onBlur:m[2]||=e=>c.value=null,onClick:t=>l.value=l.value===e.id?null:e.id},[G(`code`,null,`.`+M(e.label),1),o.value.get(e.id)?(H(),U(`span`,p7,M(oe(o.value.get(e.id))),1)):J(``,!0)],42,f7)],4))),128))])]),G(`aside`,m7,[f.value?(H(),U(V,{key:0},[G(`header`,h7,[G(`strong`,null,M(ae(f.value.label)),1),G(`code`,null,`.`+M(f.value.label),1),G(`span`,null,`<`+M(f.value.el.tagName.toLowerCase())+`>`,1)]),(H(!0),U(V,null,z(E.value,e=>(H(),U(`section`,{key:e.title,class:`insp__group`},[G(`h4`,null,M(e.title),1),G(`dl`,null,[(H(!0),U(V,null,z(e.rows,e=>(H(),U(`div`,{key:e.label},[G(`dt`,null,M(e.label),1),G(`dd`,null,[G(`span`,g7,[e.swatch?(H(),U(`i`,{key:0,class:`insp__swatch`,style:A({background:e.swatch})},null,4)):J(``,!0),q(` `+M(e.value),1)]),(H(!0),U(V,null,z(e.tokens,e=>(H(),U(`button`,{key:e,type:`button`,class:`insp__token`,title:`Copier var(${e})`,onClick:t=>ie(e)},M(u.value===e?`Copié`:e),9,_7))),128)),e.flag&&!e.tokens.length?(H(),U(`span`,v7,`sans token`)):J(``,!0)])]))),128))])]))),128))],64)):J(``,!0)])]))}}),b7={class:`spec`},x7={key:2,class:`spec__token`},S7={key:3,class:`spec__color`},C7={key:4,class:`spec__text`},w7=L({__name:`SpecTable`,props:{columns:{},rows:{}},setup(e){let t=e=>typeof e==`string`&&/^#[0-9a-f]{3,8}$/i.test(e);return(n,r)=>(H(),U(`div`,b7,[G(`table`,null,[G(`thead`,null,[G(`tr`,null,[(H(!0),U(V,null,z(e.columns,e=>(H(),U(`th`,{key:e},M(e),1))),128))])]),G(`tbody`,null,[(H(!0),U(V,null,z(e.rows,(e,n)=>(H(),U(`tr`,{key:n},[(H(!0),U(V,null,z(e,(e,n)=>(H(),U(`td`,{key:n},[n===0&&typeof e==`string`?(H(),W(w5,{key:0,mono:``,tone:`blue`},{default:F(()=>[q(M(e),1)]),_:2},1024)):Array.isArray(e)?(H(!0),U(V,{key:1},z(e,e=>(H(),W(w5,{key:e,mono:``},{default:F(()=>[q(M(e),1)]),_:2},1024))),128)):typeof e==`object`?(H(),U(`span`,x7,[e.swatch?(H(),U(`i`,{key:0,style:A({background:e.swatch})},null,4)):J(``,!0),K(w5,{tone:e.tone,mono:``},{default:F(()=>[q(M(e.tag),1)]),_:2},1032,[`tone`])])):t(e)?(H(),U(`span`,S7,[G(`i`,{style:A({background:e})},null,4),q(M(e),1)])):(H(),U(`span`,C7,M(e),1))]))),128))]))),128))])])]))}}),T7={class:`showcase`},E7={class:`showcase-header showcase-header--doc`},D7={class:`eyebrow`},O7={class:`header-side`},k7={id:`playground`,class:`workspace doc-section`},A7={class:`preview-card`},j7={class:`section-heading playground-heading`},M7={key:0,class:`view-tabs`},N7=[`data-context`],P7={class:`controls-card`},F7={class:`controls-list`},I7=[`onClick`],L7={key:0,class:`control`},R7={class:`segmented segmented--wrap`},z7=[`onClick`],B7={class:`segmented segmented--wrap`},V7=[`onClick`],H7=[`onUpdate:modelValue`,`aria-label`],U7={class:`toggle-group`},W7=[`data-checked`,`aria-pressed`,`onClick`],G7=[`innerHTML`],K7=[`innerHTML`],q7={key:0,class:`usage-figure`},J7={key:1,class:`usage-figure__cells`},Y7={class:`usage-cell__stage`,inert:``},X7={class:`usage-cell__instead`},Z7=[`href`],Q7={key:2,class:`usage-figure__cells`},$7={key:3,class:`usage-figure__caption`},e9={key:2,id:`variantes`,class:`variants doc-section`},t9={class:`section-heading`},n9={class:`size-table__name`},r9={class:`variants`},i9={class:`button-matrix__name`},a9={class:`specs`},o9={class:`specs__meta`},s9=L({__name:`ComponentPage`,props:{entry:{}},setup(e){let t=e,n=t.entry.contract,r=Kt(Ex(t.entry)),i=(n.slots??[]).filter(e=>Array.isArray(e.demo)),a=Ax(t.entry,r),o=Ax(t.entry),s=N(`isolated`),c=N(`default`),l=N(`default`),u={leadingIcon:Sx,trailingIcon:_c},d=n.props.filter(e=>e.platform!==`figma`),f=d.filter(e=>e.category!==`behavior`),p=n.props.find(e=>e.name===`state`&&e.platform===`figma`),m=p?.values??[`default`],h=N(`default`),g=e=>e.default===void 0?e.example===void 0?e.type===`enum`?e.values?.[0]??``:e.type===`boolean`||e.type===`component`?!1:e.name===`modelValue`&&e.type===`string`?String(d.find(e=>e.type===`list`)?.demo?.[0]?.value??``):e.name===`label`?`Label`:``:e.example:e.default,_=()=>Object.fromEntries(d.map(e=>[e.name,g(e)])),v=Kt(_()),y=()=>{Object.assign(v,_()),h.value=`default`,Object.assign(r,Ex(t.entry))},b=(e={},t=h.value)=>{let r={};for(let t of d){let n=e[t.name]??v[t.name];n!==``&&n!==void 0&&(t.type!==`boolean`||t.default!==void 0||n!==!1)&&(t.type===`component`?n&&(r[t.name]=u[t.name]??Sx):r[t.name]=n)}for(let e of d)e.type===`list`&&(r[e.name]=Ox(e));for(let t of n.events??[]){let[n,i]=t.name.split(`:`);n===`update`&&i&&!(i in e)&&(r[`onUpdate:${i}`]=e=>v[i]=e)}return r[`data-rt-state`]=void 0,t===`disabled`&&`disabled`in v?r.disabled=!0:t!=="default"&&(r[`data-rt-state`]=t),r},x=(e={},t=`default`)=>{let n=b(e,t);delete n.open,delete n[`onUpdate:open`];for(let e of d){if(e.type!==`list`)continue;let t=n[e.name].slice(0,2);n[e.name]=t,`modelValue`in n&&(n.modelValue=String(t[0]?.value??``)),delete n[`onUpdate:modelValue`]}return n},S=e=>kx(t.entry,e),C=t.entry.docs,w=e=>d.find(t=>t.name===e&&t.type===`enum`),T=e=>(n.combinations??[]).every(t=>!Object.entries(t.when).every(([t,n])=>e[t]===n)||Object.entries(t.allow).every(([t,n])=>n.includes(String(e[t])))),ee=e=>(e.values??[]).filter(t=>T({...v,[e.name]:t})),te=(e,t)=>{v[e.name]=t;for(let t of d){if(t.type!==`enum`||t===e)continue;let n=ee(t);!n.includes(String(v[t.name]))&&n[0]&&(v[t.name]=n[0])}},E=f.filter(e=>e.type===`enum`),D=f.filter(e=>e.type===`string`||e.type===`number`),ne=f.filter(e=>e.type===`boolean`||e.type===`component`),O=X(()=>{let e=w(`intent`)?.values??[``],t=w(`variant`)?.values??[``];return e.flatMap(e=>t.map(t=>({intent:e,variant:t}))).filter(e=>T(e)).map(e=>Object.fromEntries(Object.entries(e).filter(([,e])=>e)))}),re=w(`size`)?.values??[],ie=[{title:`Libellé`,overrides:{leadingIcon:!1,trailingIcon:!1}},{title:`Icône + libellé`,overrides:{leadingIcon:!0,trailingIcon:!1}},{title:`Libellé + icône`,overrides:{leadingIcon:!1,trailingIcon:!0}}].filter(e=>e.title===`Libellé`||ne.some(e=>e.name in u)),k={both:`Vue + Figma`,vue:`Vue`,figma:`Figma`},ae=n.props.map(e=>[e.name+(e.required?` *`:``),e.type===`enum`?e.values??[]:[e.type],e.default===void 0?``:[String(e.default)],{tag:k[e.platform],tone:e.platform===`figma`?`violet`:`green`},e.description.replace(/`/g,``)]),oe=N([]);oi(()=>{let e=getComputedStyle(document.documentElement),n=[...new Set(t.entry.css.match(/--rt-[\w-]+/g)??[])].sort();oe.value=n.map(t=>{let n=e.getPropertyValue(t).trim();return[t,{tag:n,swatch:CSS.supports(`color`,n)?n:void 0}]})});let se=N(`props`),ce=[{id:`props`,label:`Props`},{id:`tokens`,label:`Tokens`}],le=X(()=>{let[e=``,...n]=t.entry.usage.replace(/^# .*\n+/,``).split(/^## /m);return{intro:e.trim()?dd.parse(e,{async:!1}):``,blocks:n.map(e=>{let t=e.split(`
`,1)[0].trim(),n=C.usage?.find(e=>e.section===t);return{title:t,html:dd.parse(`## ${e}`,{async:!1}),figure:n,cells:de(n),instead:ue(n)}})}}),ue=e=>(e?.instead??[]).flatMap(e=>{let t=ox.find(t=>t.contract.name===e.component);if(!t)return[];let n=kx(t,e.props??{});for(let e of t.contract.props)e.type===`list`&&Array.isArray(n[e.name])&&(n[e.name]=n[e.name].slice(0,3));return[{...e,title:t.contract.title,demo:Ax(t),bound:n}]}),de=e=>{if(!e||e.scene)return[];let t=(e.examples??[]).map(t=>({label:t.label,props:{...e.base,...t.props}})),n=d.find(t=>t.name===e.vary);if(n){let r=n.type===`boolean`?[!1,!0]:n.values??[];for(let i of r)t.push({label:n.type===`boolean`?`${i?`avec`:`sans`} ${n.name}`:`${n.name}="${i}"`,props:{...e.base,[n.name]:i}})}return t},fe=e=>{s.value=e,y(),e===`mobile`&&(Object.assign(v,t.entry.docs.context?.props??{}),Object.assign(r,t.entry.docs.context?.slots??{}))},pe=[{id:`playground`,label:`Playground`},...C.chooser?[{id:`choisir`,label:`Comment choisir`}]:[],...C.doDont?.length?[{id:`do-dont`,label:`Do & Don’t`}]:[],{id:`usage`,label:`Usage`},{id:`variantes`,label:`Variantes`},{id:`comportement`,label:`Comportement`},{id:`inspecteur`,label:`Inspecteur`},{id:`specs`,label:`Props`},{id:`integration`,label:`Intégration`}];return(t,u)=>(H(),U(`main`,T7,[G(`header`,E7,[G(`div`,null,[G(`span`,D7,`COMPOSANT · `+M(P(n).title.toUpperCase()),1),G(`h1`,null,M(P(n).title),1),G(`p`,null,M(P(n).summary),1)]),G(`div`,O7,[G(`span`,{class:j([`status`,`status--${P(n).status}`])},M(P(lx)[P(n).status]),3),K(n7,{node:P(n).figma},null,8,[`node`])])]),K(W5,{items:pe}),G(`div`,k7,[G(`section`,A7,[G(`div`,j7,[u[5]||=G(`div`,null,[G(`span`,{class:`section-kicker`},`PLAYGROUND`),G(`h2`,null,`Aperçu interactif`)],-1),e.entry.context?(H(),U(`div`,M7,[G(`button`,{type:`button`,class:j({"is-selected":s.value===`isolated`}),onClick:u[0]||=e=>fe(`isolated`)},` Isolé `,2),G(`button`,{type:`button`,class:j({"is-selected":s.value===`mobile`}),onClick:u[1]||=e=>fe(`mobile`)},` En contexte `,2)])):J(``,!0)]),G(`div`,{class:`preview-stage`,"data-context":s.value},[u[6]||=G(`div`,{class:`stage-grid`},null,-1),s.value===`mobile`?(H(),W(R(e.entry.context),{key:0,bound:b(),slots:P(Dx)(e.entry,r)},null,8,[`bound`,`slots`])):(H(),U(`div`,{key:1,class:`preview-stage__isolated`,style:A(P(C).stage?.width?{width:`${P(C).stage.width}px`}:void 0)},[(H(),W(R(P(a)),he(ro(b())),null,16))],4))],8,N7)]),G(`aside`,P7,[G(`div`,{class:`section-heading compact`},[u[7]||=G(`div`,null,[G(`span`,{class:`section-kicker`},`PROPS`),G(`h2`,null,`Configuration`)],-1),G(`button`,{class:`reset-button`,type:`button`,onClick:y},`Réinitialiser`)]),G(`div`,F7,[(H(!0),U(V,null,z(P(E),e=>(H(),U(`fieldset`,{key:e.name,class:`control`},[G(`legend`,null,M(e.name),1),G(`div`,{class:j([`segmented`,{"segmented--wrap":ee(e).length>3}])},[(H(!0),U(V,null,z(ee(e),t=>(H(),U(`button`,{key:t,type:`button`,class:j({"is-selected":v[e.name]===t}),onClick:n=>te(e,t)},M(t),11,I7))),128))],2)]))),128)),P(p)?(H(),U(`fieldset`,L7,[u[8]||=G(`legend`,null,`state`,-1),G(`div`,R7,[(H(!0),U(V,null,z(P(m),e=>(H(),U(`button`,{key:e,type:`button`,class:j({"is-selected":h.value===e}),onClick:t=>h.value=e},M(e),11,z7))),128))])])):J(``,!0),(H(!0),U(V,null,z(P(i),e=>(H(),U(`fieldset`,{key:e.name,class:`control`},[G(`legend`,null,`slot`+M(e.name==="default"?``:` ${e.name}`)+` (contenu)`,1),G(`div`,B7,[(H(!0),U(V,null,z(e.demo,t=>(H(),U(`button`,{key:t,type:`button`,class:j({"is-selected":r[e.name]===t}),onClick:n=>r[e.name]=t},M(P(wx)[t]??t),11,V7))),128))])]))),128)),(H(!0),U(V,null,z(P(D),e=>(H(),U(`fieldset`,{key:e.name,class:`control`},[G(`legend`,null,M(e.name),1),er(G(`input`,{"onUpdate:modelValue":t=>v[e.name]=t,class:`text-field`,type:`text`,"aria-label":e.name},null,8,H7),[[Js,v[e.name]]])]))),128)),G(`div`,U7,[(H(!0),U(V,null,z(P(ne),e=>(H(),U(`label`,{key:e.name,class:`toggle-row`},[G(`span`,null,M(e.name),1),G(`button`,{type:`button`,class:`toggle`,"data-checked":!!v[e.name],"aria-pressed":!!v[e.name],onClick:t=>v[e.name]=!v[e.name]},[...u[9]||=[G(`span`,null,null,-1)]],8,W7)]))),128))])])])]),P(C).chooser?(H(),W(X5,{key:0,id:`choisir`,kicker:`COMMENT CHOISIR`,title:`Quel ${P(n).title} pour quelle situation ?`,lead:P(C).chooser.lead},{default:F(()=>[K(F5,{chooser:P(C).chooser,contract:P(n),component:P(o),"to-props":S},null,8,[`chooser`,`contract`,`component`])]),_:1},8,[`title`,`lead`])):J(``,!0),P(C).doDont?.length?(H(),W(X5,{key:1,id:`do-dont`,kicker:`DO & DON’T`,title:`Bonnes pratiques`},{default:F(()=>[K(H5,{pairs:P(C).doDont,component:P(o),"to-props":S},null,8,[`pairs`,`component`])]),_:1})):J(``,!0),K(X5,{id:`usage`,kicker:`USAGE`,title:`Quand l’utiliser, et où`},{default:F(()=>[le.value.intro?(H(),U(`div`,{key:0,class:`doc-prose`,innerHTML:le.value.intro},null,8,G7)):J(``,!0),(H(!0),U(V,null,z(le.value.blocks,t=>(H(),U(`article`,{key:t.title,class:j([`usage-block`,{"usage-block--plain":!t.figure}])},[G(`div`,{class:`doc-prose`,innerHTML:t.html},null,8,K7),t.figure?(H(),U(`div`,q7,[t.figure.scene&&e.entry.context?(H(),W(r7,{key:0,"max-height":460},{default:F(()=>[(H(),W(R(e.entry.context),{bound:b(P(C).context?.props??{}),slots:P(Dx)(e.entry,{...r,...P(C).context?.slots})},null,8,[`bound`,`slots`]))]),_:1})):t.instead.length?(H(),U(`div`,J7,[(H(!0),U(V,null,z(t.instead,e=>(H(),U(`figure`,{key:e.component,class:`usage-cell`},[G(`div`,Y7,[(H(),W(R(e.demo),Y({ref_for:!0},e.bound),null,16))]),G(`figcaption`,X7,[q(M(e.label)+` : `,1),G(`a`,{href:`#/${e.component}`},M(e.title),9,Z7)])]))),128))])):(H(),U(`div`,Q7,[(H(!0),U(V,null,z(t.cells,e=>(H(),U(`figure`,{key:e.label,class:`usage-cell`},[G(`div`,{class:`usage-cell__stage`,style:A(P(C).stage?.width?{width:`${Math.min(P(C).stage.width,300)}px`}:void 0)},[(H(),W(R(P(o)),Y({ref_for:!0},x(e.props)),null,16))],4),G(`figcaption`,null,M(e.label),1)]))),128))])),t.figure.caption?(H(),U(`p`,$7,M(t.figure.caption),1)):J(``,!0)])):J(``,!0)],2))),128))]),_:1}),P(re).length?(H(),U(`section`,e9,[G(`div`,t9,[G(`div`,null,[u[10]||=G(`span`,{class:`section-kicker`},`TAILLES`,-1),G(`h2`,null,M(P(re).length)+` tailles`,1)])]),G(`div`,{class:`size-table`,style:A({gridTemplateColumns:`130px repeat(${P(ie).length}, minmax(0, 1fr))`})},[u[11]||=G(`span`,null,null,-1),(H(!0),U(V,null,z(P(ie),e=>(H(),U(`span`,{key:e.title,class:`switch-matrix__head`},M(e.title),1))),128)),(H(!0),U(V,null,z(P(re),e=>(H(),U(V,{key:e},[G(`span`,n9,[K(w5,{tone:`blue`,mono:``},{default:F(()=>[q(M(e),1)]),_:2},1024)]),(H(!0),U(V,null,z(P(ie),t=>(H(),U(`div`,{key:t.title,class:`size-table__cell`},[(H(),W(R(P(o)),Y({ref_for:!0},x({...t.overrides,size:e},`default`)),null,16))]))),128))],64))),128))],4)])):J(``,!0),G(`section`,r9,[u[13]||=G(`div`,{class:`section-heading`},[G(`div`,null,[G(`span`,{class:`section-kicker`},`VARIANTES`),G(`h2`,null,`Variantes et états`)])],-1),G(`div`,{class:`button-matrix`,style:A({gridTemplateColumns:`170px repeat(${P(m).length}, minmax(0, 1fr))`})},[u[12]||=G(`span`,null,null,-1),(H(!0),U(V,null,z(P(m),e=>(H(),U(`span`,{key:e,class:`switch-matrix__head`},M(e),1))),128)),(H(!0),U(V,null,z(O.value,e=>(H(),U(V,{key:JSON.stringify(e)},[G(`span`,i9,M(Object.values(e).join(` · `)),1),(H(!0),U(V,null,z(P(m),t=>(H(),U(`div`,{key:t,class:`button-matrix__cell`},[(H(),W(R(P(o)),Y({ref_for:!0},x(e,t)),null,16))]))),128))],64))),128))],4)]),K(X5,{id:`comportement`,kicker:`COMPORTEMENT`,title:`États, clavier, accessibilité et mouvement`,lead:`Choisissez un état pour le voir sur le composant réel, puis parcourez ce que le composant fait au clavier, ce qu’il garantit en accessibilité, et comment il bouge.`},{default:F(()=>[K(e5,{state:l.value,"onUpdate:state":u[2]||=e=>l.value=e,contract:P(n),states:P(m)},{default:F(()=>[G(`div`,{style:A(P(C).stage?.width?{width:`${Math.min(P(C).stage.width,320)}px`}:void 0)},[(H(),W(R(P(a)),he(ro(x({},l.value))),null,16))],4)]),_:1},8,[`state`,`contract`,`states`])]),_:1}),K(X5,{id:`inspecteur`,kicker:`INSPECTEUR`,title:`Parties, mesures et tokens`,lead:`Le composant réel, agrandi. Chaque valeur est lue dans le navigateur, et le token qui la pilote est retrouvé dans le CSS du composant : un clic le copie.`},{default:F(()=>[K(y7,{state:c.value,"onUpdate:state":u[3]||=e=>c.value=e,name:P(n).name,title:P(n).title,states:P(m)},{default:F(()=>[G(`div`,{style:A(P(C).stage?.width?{width:`${Math.min(P(C).stage.width,360)}px`}:void 0)},[(H(),W(R(P(a)),he(ro(x({},c.value))),null,16))],4)]),_:1},8,[`state`,`name`,`title`,`states`])]),_:1}),K(X5,{id:`specs`,kicker:`SPÉCIFICATIONS`,title:`Props et tokens`},{default:F(()=>[G(`div`,a9,[G(`div`,o9,[K(w5,{tone:`green`},{default:F(()=>[q(`Contrat · `+M(P(n).name)+`.contract.json`,1)]),_:1}),P(n).figma?(H(),W(w5,{key:0,tone:`blue`,mono:``},{default:F(()=>[q(M(P(n).figma.nodeId),1)]),_:1})):J(``,!0),K(w5,{tone:`violet`},{default:F(()=>[q(M(oe.value.length)+` tokens`,1)]),_:1})]),K($5,{modelValue:se.value,"onUpdate:modelValue":u[4]||=e=>se.value=e,items:ce},null,8,[`modelValue`]),se.value===`props`?(H(),W(w7,{key:0,columns:[`Prop`,`Valeurs`,`Défaut`,`Où`,`Rôle`],rows:P(ae)},null,8,[`rows`])):se.value===`tokens`?(H(),W(w7,{key:1,columns:[`Token`,`Valeur résolue`],rows:oe.value},null,8,[`rows`])):J(``,!0)])]),_:1}),K(X5,{id:`integration`,kicker:`INTÉGRATION`,title:`Pour les devs`,lead:`Le code de l’exemple en cours, les types, les slots et événements, et le HTML rendu.`},{default:F(()=>[K(x5,{contract:P(n),values:v,"slot-choice":r},{default:F(()=>[(H(),W(R(P(a)),he(ro(x())),null,16))]),_:1},8,[`contract`,`values`,`slot-choice`])]),_:1})]))}}),c9={class:`lib-hero`},l9={class:`lib-hero__text`},u9={class:`eyebrow`},d9={class:`lib-hero__stats`},f9={class:`lib-tabs`,"aria-label":`Rubriques du design system`},p9={class:`lib-tabs__rail`},m9=[`href`,`aria-current`],h9={key:1,class:`lib-tab is-soon`,"aria-disabled":`true`},g9=L({__name:`LibraryHero`,props:{active:{},eyebrow:{},title:{},lead:{},stats:{}},setup(e){let t=[{id:`components`,label:`Composants`,href:`#/`,ready:!0},{id:`tokens`,label:`Tokens`,href:`#/tokens`,ready:!0},{id:`icons`,label:`Icônes`,href:`#/icons`,ready:!0},{id:`assets`,label:`Assets`,ready:!1}];return(n,r)=>(H(),U(V,null,[G(`header`,c9,[G(`div`,l9,[G(`span`,u9,M(e.eyebrow),1),G(`h1`,null,M(e.title),1),G(`p`,null,M(e.lead),1)]),G(`div`,d9,[K(n7),G(`dl`,null,[(H(!0),U(V,null,z(e.stats,e=>(H(),U(`div`,{key:e.label},[G(`dt`,null,M(e.value),1),G(`dd`,null,M(e.label),1)]))),128))])])]),G(`nav`,f9,[G(`div`,p9,[(H(),U(V,null,z(t,t=>(H(),U(V,{key:t.id},[t.ready?(H(),U(`a`,{key:0,href:t.href,class:j([`lib-tab`,{"is-current":e.active===t.id}]),"aria-current":e.active===t.id?`page`:void 0},M(t.label),11,m9)):(H(),U(`span`,h9,[q(M(t.label),1),r[0]||=G(`small`,null,`Bientôt`,-1)]))],64))),64))])])],64))}}),_9={class:`showcase`},v9={class:`catalog`,"aria-labelledby":`catalog-title`},y9={class:`catalog__head`},b9={class:`catalog__title`},x9={class:`catalog__chips`,role:`tablist`},S9=[`aria-selected`,`onClick`],C9={class:`catalog-grid`},w9=[`href`],T9={class:`catalog-card__preview`},E9={class:`catalog-card__inert`,inert:``},D9={class:`catalog-card__meta`},O9={key:0,class:`catalog-empty`},k9=L({__name:`IndexPage`,props:{query:{}},setup(e){let t=e,n=N(`Tous`),r=X(()=>[`Tous`,...new Set(cx.map(e=>e.category))]),i=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase(),a=X(()=>{let e=i(t.query.trim());return cx.filter(t=>(n.value===`Tous`||t.category===n.value)&&(!e||[t.label,t.category,t.description,...t.tags].some(t=>i(t).includes(e))))}),o=new Map(cx.map(e=>[e.id,{component:Ax(e.entry,e.entry.docs.thumbnail?.slots),props:kx(e.entry,e.entry.docs.thumbnail?.props),width:e.entry.docs.thumbnail?.width}]));return(t,i)=>(H(),U(`main`,_9,[K(g9,{active:`components`,eyebrow:`DESIGN SYSTEM`,title:`Roadtrip Librairies`,lead:`Les briques d’interface de Roadtrip : chaque page est générée depuis le contrat du composant, avec ses props, ses règles d’usage, son accessibilité et ses tokens.`,stats:[{value:String(P(cx).length),label:P(cx).length>1?`composants`:`composant`},{value:String(r.value.length-1),label:r.value.length>2?`catégories`:`catégorie`}]},null,8,[`stats`]),G(`section`,v9,[G(`div`,y9,[G(`div`,b9,[i[0]||=G(`h2`,{id:`catalog-title`},`Composants`,-1),G(`span`,null,M(a.value.length),1)]),G(`div`,x9,[(H(!0),U(V,null,z(r.value,e=>(H(),U(`button`,{key:e,type:`button`,role:`tab`,"aria-selected":n.value===e,class:j({"is-selected":n.value===e}),onClick:t=>n.value=e},M(e),11,S9))),128))])]),G(`div`,C9,[(H(!0),U(V,null,z(a.value,e=>(H(),U(`a`,{key:e.id,href:`#/${e.id}`,class:`catalog-card`},[G(`div`,T9,[G(`div`,E9,[K(r7,{"max-height":80},{default:F(()=>[G(`div`,{class:`demo-inline`,style:A(P(o).get(e.id)?.width?{width:`${P(o).get(e.id)?.width}px`}:void 0)},[(H(),W(R(P(o).get(e.id)?.component),Y({ref_for:!0},P(o).get(e.id)?.props),null,16))],4)]),_:2},1024)])]),G(`div`,D9,[G(`strong`,null,M(e.label),1),G(`span`,null,M(e.category),1)])],8,w9))),128))]),a.value.length?J(``,!0):(H(),U(`p`,O9,` Aucun composant ne correspond à « `+M(e.query)+` ». `,1))])]))}}),A9={class:`dd`},j9={class:`dd__cols`},M9={class:`dd__case is-do`},N9={class:`dd__demo`},P9={class:`dd__case is-dont`},F9={class:`dd__demo`},I9=L({__name:`DoDontRender`,props:{pairs:{}},setup(e){return(t,n)=>(H(),U(`div`,A9,[(H(!0),U(V,null,z(e.pairs,e=>(H(),U(`article`,{key:e.title,class:`dd__pair`},[G(`h3`,null,M(e.title),1),G(`div`,j9,[G(`figure`,M9,[G(`div`,N9,[(H(),W(R(e.do.render)))]),G(`figcaption`,null,[K(P(wc),{class:`dd__icon`,"aria-label":`À faire`}),G(`span`,null,M(e.do.caption),1)])]),G(`figure`,P9,[G(`div`,F9,[(H(),W(R(e.dont.render)))]),G(`figcaption`,null,[K(P(el),{class:`dd__icon`,"aria-label":`À éviter`}),G(`span`,null,M(e.dont.caption),1)])])])]))),128))]))}}),L9=[`role`,`aria-label`,`aria-hidden`],R9=L({__name:`Icon`,props:{name:{},size:{default:`md`},label:{}},setup(e){let t={sm:16,md:20,lg:24,xl:28,xxl:32},n=e,r=X(()=>t[n.size]),i=X(()=>`url(/waypoint/pr-62/icons/${n.name}-${n.size}.svg)`);return(t,n)=>(H(),U(`span`,{class:`rt-icon`,style:A({width:`${r.value}px`,height:`${r.value}px`,"--icon-url":i.value}),role:e.label?`img`:void 0,"aria-label":e.label,"aria-hidden":!e.label||void 0},null,12,L9))}}),z9=[`role`,`aria-label`,`aria-hidden`],B9=L({__name:`StateIcon`,props:{state:{default:`success`},size:{default:`xxl`},bg:{type:Boolean,default:!0},label:{}},setup(e){let t=e,n={xxl:{box:32,shape:28,r:6,glyph:10,ring:1.5,offset:1},xl:{box:28,shape:24,r:6,glyph:8,ring:1.25,offset:1},lg:{box:24,shape:20,r:5,glyph:6,ring:1,offset:1},md:{box:20,shape:16,r:4,glyph:4,ring:.75,offset:1},sm:{box:16,shape:16,r:3,glyph:4,ring:.75,offset:0}},r={success:{color:`#428544`,tint:`#ECF3EC`,glyph:`check`},info:{color:`#0052A3`,tint:`#EFF6FF`,glyph:`search`},warning:{color:`#EA9D13`,tint:`#FFFAEC`,glyph:`exclamation`},danger:{color:`#B2392B`,tint:`#F7EBEA`,glyph:`close`},unknown:{color:`#51586C`,tint:`#F2F2F6`,glyph:`question`}},i=X(()=>n[t.size]),a=X(()=>r[t.state]),o=X(()=>i.value.glyph+2+i.value.ring*2),s=X(()=>({"--box":`${i.value.box}px`,"--shape":`url(/waypoint/pr-62/state-icons/shape-${t.size}.svg)`,"--shape-px":`${i.value.shape}px`,"--r":`${i.value.r}px`,"--color":a.value.color,"--tint":a.value.tint,"--ring":t.bg?a.value.tint:`#fff`,"--glyph":`url(/waypoint/pr-62/state-icons/glyph-${a.value.glyph}-${i.value.glyph}.svg)`,"--glyph-px":`${i.value.glyph}px`,"--pill":`${o.value}px`,"--ring-w":`${i.value.ring}px`,"--off":`${i.value.offset}px`}));return(t,n)=>(H(),U(`span`,{class:j([`sti`,{"has-bg":e.bg}]),style:A(s.value),role:e.label?`img`:void 0,"aria-label":e.label,"aria-hidden":!e.label||void 0},[...n[0]||=[G(`span`,{class:`sti__shape`},null,-1),G(`span`,{class:`sti__sub`},[G(`span`,{class:`sti__glyph`})],-1)]],14,z9))}}),V9=`IyRs2yL8zM7VhZUgKZeNT1`,H9=[`Navigation`,`Actions`,`Alertes`,`Interface`,`Commerce`,`Personnes`,`Véhicule`,`Atelier`,`Ordres de travail`,`Calendrier`,`Temps et météo`],U9=[{id:`arrow`,title:`Arrow`,tags:[`direction`,`navigate`,`pointer`,`move`],category:`Navigation`,node:`681:357`},{id:`arrow-up-down`,title:`Lowering`,tags:[`lower`,`decrease`,`move`,`down`],category:`Navigation`,node:`713:742`},{id:`chevron-down`,title:`Chevron down`,tags:[`expand`,`dropdown`,`open`,`more`],category:`Navigation`,node:`681:404`},{id:`chevron-left`,title:`Chevron left`,tags:[`back`,`previous`,`navigate`,`return`],category:`Navigation`,node:`681:395`},{id:`chevron-right`,title:`Chevron right`,tags:[`next`,`forward`,`navigate`,`continue`],category:`Navigation`,node:`681:386`},{id:`chevron-up`,title:`Chevron up`,tags:[`collapse`,`close`,`hide`,`less`],category:`Navigation`,node:`681:432`},{id:`ellipsis`,title:`Ellipsis`,tags:[`more`,`options`,`overflow`,`menu`],category:`Navigation`,node:`1061:1701`},{id:`external-link`,title:`External link`,tags:[`link`,`outbound`,`redirect`,`open`],category:`Navigation`,node:`700:1479`},{id:`full-screen`,title:`Full screen`,tags:[`fullscreen`,`expand`,`maximize`,`enlarge`],category:`Navigation`,node:`1278:1678`},{id:`grip-vertical`,title:`Reorder`,tags:[`drag`,`move`,`sort`,`arrange`],category:`Navigation`,node:`700:1515`},{id:`list-chevrons-down-up`,title:`Collapse`,tags:[`fold`,`minimize`,`hide`,`close`],category:`Navigation`,node:`681:473`},{id:`list-chevrons-up-down`,title:`Expand`,tags:[`enlarge`,`maximize`,`open`,`fullscreen`],category:`Navigation`,node:`700:1488`},{id:`location-pin`,title:`Location pin`,tags:[`location`,`map`,`marker`,`place`],category:`Navigation`,node:`713:769`},{id:`navigation-add-less`,title:`Navigation add less`,tags:[`collapse`,`remove`,`minus`,`reduce`],category:`Navigation`,node:`713:724`},{id:`navigation-add-more`,title:`Navigation add more`,tags:[`add`,`plus`,`expand`,`create`],category:`Navigation`,node:`713:715`},{id:`navigation-close`,title:`Navigation close`,tags:[`close`,`dismiss`,`remove`,`cancel`],category:`Navigation`,node:`713:706`},{id:`navigation-dashboard`,title:`Navigation dashboard`,tags:[`dashboard`,`overview`,`panel`,`metrics`],category:`Navigation`,node:`713:697`},{id:`navigation-filter`,title:`Navigation filter`,tags:[`filter`,`refine`,`sort`,`controls`],category:`Navigation`,node:`713:688`},{id:`navigation-home`,title:`Navigation home`,tags:[`home`,`dashboard`,`main`,`start`],category:`Navigation`,node:`713:679`},{id:`navigation-menu`,title:`Navigation menu`,tags:[`menu`,`navigation`,`list`,`hamburger`],category:`Navigation`,node:`713:670`},{id:`navigation-more`,title:`Navigation more`,tags:[`more`,`options`,`overflow`,`menu`],category:`Navigation`,node:`713:661`},{id:`sidebar-close`,title:`Sidebar close`,tags:[`collapse`,`sidebar`,`panel`,`hide`],category:`Navigation`,node:`713:489`},{id:`sidebar-open`,title:`Sidebar open`,tags:[`expand`,`sidebar`,`panel`,`show`],category:`Navigation`,node:`713:480`},{id:`edit`,title:`Edit`,tags:[`modify`,`update`,`write`,`change`],category:`Actions`,node:`700:1506`},{id:`edit-pen`,title:`Edit pen`,tags:[`edit`,`modify`,`write`,`annotate`],category:`Actions`,node:`700:1497`},{id:`eye`,title:`Eye`,tags:[`view`,`visibility`,`show`,`preview`],category:`Actions`,node:`710:386`},{id:`eye-off`,title:`Visibility off`,tags:[`hide`,`hidden`,`privacy`,`masked`],category:`Actions`,node:`710:409`},{id:`file-edit`,title:`Editable document`,tags:[`edit`,`document`,`modify`,`draft`],category:`Actions`,node:`712:551`},{id:`load-refresh`,title:`Load refresh`,tags:[`refresh`,`reload`,`sync`,`reset`],category:`Actions`,node:`713:787`},{id:`log-out`,title:`Log out`,tags:[`logout`,`exit`,`signout`,`account`],category:`Actions`,node:`713:751`},{id:`pin`,title:`Pin`,tags:[`pin`,`attach`,`fix`,`keep`],category:`Actions`,node:`1268:1673`},{id:`scan`,title:`Scan`,tags:[`scan`,`capture`,`detect`,`frame`],category:`Actions`,node:`713:571`},{id:`scan-qr-code`,title:`Scan qr code`,tags:[`qr`,`scan`,`code`,`capture`],category:`Actions`,node:`713:562`},{id:`search`,title:`Search`,tags:[`search`,`find`,`lookup`,`zoom`],category:`Actions`,node:`713:553`},{id:`trash-bin`,title:`Trash bin`,tags:[`delete`,`remove`,`trash`,`discard`],category:`Actions`,node:`713:408`},{id:`unpin`,title:`Unpin`,tags:[`unpin`,`unfasten`,`detach`,`remove pin`],category:`Actions`,node:`1278:1631`},{id:`alert-error`,title:`Error alert`,tags:[`error`,`warning`,`danger`,`issue`],category:`Alertes`,node:`677:199`},{id:`alert-info`,title:`Information alert`,tags:[`info`,`notification`,`message`,`notice`],category:`Alertes`,node:`678:213`},{id:`alert-question`,title:`Question alert`,tags:[`question`,`help`,`inquiry`,`prompt`],category:`Alertes`,node:`680:227`},{id:`alert-valid`,title:`Success alert`,tags:[`success`,`valid`,`confirmed`,`approved`],category:`Alertes`,node:`681:241`},{id:`alert-warning`,title:`Warning alert`,tags:[`warning`,`caution`,`risk`,`attention`],category:`Alertes`,node:`681:345`},{id:`certified`,title:`Certified badge`,tags:[`certified`,`verified`,`approved`,`official`],category:`Alertes`,node:`644:363`},{id:`check-wide`,title:`Check`,tags:[`success`,`confirm`,`validated`,`done`],category:`Alertes`,node:`681:413`},{id:`device-laptop`,title:`Laptop`,tags:[`computer`,`device`,`desktop`,`workstation`],category:`Interface`,node:`681:464`},{id:`device-smartphone`,title:`Smartphone`,tags:[`mobile`,`phone`,`device`,`app`],category:`Interface`,node:`681:455`},{id:`lightbulb`,title:`Light bulb`,tags:[`idea`,`innovation`,`light`,`insight`],category:`Interface`,node:`713:796`},{id:`mail`,title:`Mail`,tags:[`email`,`message`,`inbox`,`contact`],category:`Interface`,node:`713:733`},{id:`phone`,title:`Phone`,tags:[`phone`,`call`,`contact`,`mobile`],category:`Interface`,node:`713:598`},{id:`picture`,title:`Picture`,tags:[`image`,`media`,`photo`,`gallery`],category:`Interface`,node:`713:589`},{id:`sound-2`,title:`Sound`,tags:[`audio`,`sound`,`volume`,`speaker`],category:`Interface`,node:`713:471`},{id:`speak`,title:`Speak`,tags:[`message`,`chat`,`conversation`,`comment`],category:`Interface`,node:`713:462`},{id:`speak-advice`,title:`Speak advice`,tags:[`feedback`,`advice`,`review`,`comment`],category:`Interface`,node:`713:453`},{id:`star`,title:`Star`,tags:[`favorite`,`rating`,`bookmark`,`featured`],category:`Interface`,node:`713:444`},{id:`wireframe`,title:`Wireframe`,tags:[`layout`,`prototype`,`structure`,`draft`],category:`Interface`,node:`713:363`},{id:`world`,title:`Globe`,tags:[`world`,`global`,`international`,`web`],category:`Interface`,node:`644:508`},{id:`discount-prct`,title:`Product discount`,tags:[`sale`,`discount`,`offer`,`deal`],category:`Commerce`,node:`685:525`},{id:`file-business`,title:`Business document`,tags:[`document`,`company`,`contract`,`file`],category:`Commerce`,node:`712:569`},{id:`file-catalog`,title:`Product catalog`,tags:[`catalog`,`products`,`brochure`,`listing`],category:`Commerce`,node:`712:560`},{id:`funding`,title:`Quote`,tags:[`estimate`,`pricing`,`cost`,`euro`],category:`Commerce`,node:`644:166`},{id:`package`,title:`Shipping`,tags:[`shipping`,`delivery`,`package`,`logistics`],category:`Commerce`,node:`713:534`},{id:`payment-card`,title:`Payment card`,tags:[`payment`,`card`,`credit`,`billing`],category:`Commerce`,node:`713:643`},{id:`percent`,title:`Discounted product`,tags:[`discount`,`sale`,`offer`,`item`],category:`Commerce`,node:`685:516`},{id:`piggy-bank-saving`,title:`Piggy bank saving`,tags:[`savings`,`money`,`finance`,`deposit`],category:`Commerce`,node:`713:580`},{id:`shipping-checked`,title:`Shipping checked`,tags:[`delivered`,`shipping`,`verified`,`package`],category:`Commerce`,node:`713:525`},{id:`shipping-temp`,title:`Shipping replace`,tags:[`replace`,`temp`,`temporary`,`change`],category:`Commerce`,node:`773:358`},{id:`shopping-cart`,title:`Shopping cart`,tags:[`cart`,`shopping`,`checkout`,`basket`],category:`Commerce`,node:`713:516`},{id:`shopping-cart-add`,title:`Shopping cart add`,tags:[`add`,`cart`,`shopping`,`purchase`],category:`Commerce`,node:`713:507`},{id:`shopping-cart-sad`,title:`Shopping cart sad`,tags:[`cart`,`empty`,`shopping`,`unavailable`],category:`Commerce`,node:`713:498`},{id:`ticket-percent`,title:`Coupon ticket`,tags:[`coupon`,`discount`,`voucher`,`deal`],category:`Commerce`,node:`700:1524`},{id:`call-center`,title:`Customer support`,tags:[`support`,`service`,`help`,`hotline`],category:`Personnes`,node:`675:236`},{id:`people`,title:`People`,tags:[`user`,`people`,`profile`,`person`],category:`Personnes`,node:`713:634`},{id:`people-car`,title:`People car`,tags:[`user`,`personal car`,`my vehicle`,`owner`],category:`Personnes`,node:`773:418`},{id:`people-card`,title:`People card`,tags:[`customer`,`account`,`identity`,`user`],category:`Personnes`,node:`713:625`},{id:`people-coworker`,title:`People coworker`,tags:[`coworker`,`employee`,`colleague`,`team`],category:`Personnes`,node:`713:616`},{id:`people-duo`,title:`People duo`,tags:[`users`,`pair`,`team`,`group`],category:`Personnes`,node:`713:1103`},{id:`people-group`,title:`People group`,tags:[`group`,`team`,`users`,`community`],category:`Personnes`,node:`713:1124`},{id:`battery`,title:`Battery`,tags:[`power`,`energy`,`charge`,`status`],category:`Véhicule`,node:`681:374`},{id:`brake`,title:`Brake`,tags:[`braking`,`part`,`component`,`vehicle`],category:`Véhicule`,node:`681:422`},{id:`key`,title:`Key`,tags:[`key`,`access`,`unlock`,`security`],category:`Véhicule`,node:`713:814`},{id:`petrol`,title:`Petrol`,tags:[`fuel`,`petrol`,`gas`,`energy`],category:`Véhicule`,node:`713:607`},{id:`vehicule-car`,title:`Vehicle car`,tags:[`car`,`vehicle`,`transport`,`auto`],category:`Véhicule`,node:`713:1155`},{id:`vehicule-car-error`,title:`Vehicle car error`,tags:[`vehicle`,`error`,`warning`,`issue`],category:`Véhicule`,node:`713:1173`},{id:`vehicule-car-ok`,title:`Vehicle car ok`,tags:[`vehicle`,`approved`,`check`,`status`],category:`Véhicule`,node:`713:1164`},{id:`vehicule-car-search`,title:`Vehicle car search`,tags:[`vehicle`,`search`,`lookup`,`car`],category:`Véhicule`,node:`713:1146`},{id:`vehicule-car-timer`,title:`Waiting vehicle`,tags:[`car`,`pending`,`queue`,`delay`],category:`Véhicule`,node:`773:811`},{id:`vehicule-fleet`,title:`Fleet`,tags:[`vehicles`,`cars`,`transport`,`multiple`],category:`Véhicule`,node:`609:70`},{id:`wheel`,title:`Wheel`,tags:[`tire`,`car`,`vehicle`,`automotive`],category:`Véhicule`,node:`773:451`},{id:`garage`,title:`Garage`,tags:[`workshop`,`repair`,`vehicle`,`maintenance`],category:`Atelier`,node:`712:542`},{id:`light`,title:`Light`,tags:[`light`,`lamp`,`indicator`],category:`Atelier`,node:`713:805`},{id:`location-pin-garage-norauto`,title:`Location pin garage`,tags:[`garage`,`location`,`workshop`,`repair`],category:`Atelier`,node:`713:760`},{id:`paint`,title:`Paint`,tags:[`paint`,`color`,`customize`,`design`],category:`Atelier`,node:`713:652`},{id:`pass-maintain-logo`,title:`Pass Maintain logo`,tags:[`tool`,`repair`,`maintenance`,`service`],category:`Atelier`,node:`994:259`},{id:`scissor`,title:`Scissors`,tags:[`cut`,`split`,`divide`,`trim`],category:`Atelier`,node:`671:485`},{id:`wrench`,title:`Wrench`,tags:[`tool`,`repair`,`maintenance`,`service`],category:`Atelier`,node:`775:1026`},{id:`load-update`,title:`Load update`,tags:[`update`,`refresh`,`reload`,`status`],category:`Ordres de travail`,node:`713:778`},{id:`wo-check`,title:`Work order check`,tags:[`validation`,`verification`,`control`,`service`],category:`Ordres de travail`,node:`773:937`},{id:`wo-diag`,title:`Diagnostic work order`,tags:[`diagnosis`,`inspection`,`check`,`service`],category:`Ordres de travail`,node:`773:909`},{id:`wo-divided`,title:`Divided work order`,tags:[`split`,`shared`,`multiple`,`distribution`],category:`Ordres de travail`,node:`784:388`},{id:`wo-multi`,title:`Multi-service work order`,tags:[`multiple`,`services`,`grouped`,`combined`],category:`Ordres de travail`,node:`786:483`},{id:`wo-pause`,title:`Work order pause`,tags:[`paused`,`pending`,`hold`,`service`],category:`Ordres de travail`,node:`773:958`},{id:`calendar-day`,title:`Calendar day`,tags:[`day`,`calendar`,`date`,`schedule`],category:`Calendrier`,node:`713:1133`},{id:`calendar-month`,title:`Calendar month`,tags:[`month`,`calendar`,`planning`,`date`],category:`Calendrier`,node:`713:1195`},{id:`calendar-repeat`,title:`Calendar repeat`,tags:[`recurring`,`repeat`,`calendar`,`schedule`],category:`Calendrier`,node:`713:1221`},{id:`calendar-view`,title:`Calendar view`,tags:[`calendar`,`view`,`planning`,`schedule`],category:`Calendrier`,node:`713:1208`},{id:`calendar-week`,title:`Calendar week`,tags:[`week`,`calendar`,`planning`,`schedule`],category:`Calendrier`,node:`713:1182`},{id:`clock`,title:`Time access`,tags:[`access`,`time`,`schedule`,`clock`],category:`Temps et météo`,node:`713:435`},{id:`mountain-snow`,title:`Ice`,tags:[`cold`,`freeze`,`winter`,`mountain`],category:`Temps et météo`,node:`712:533`},{id:`timer`,title:`Timer`,tags:[`timer`,`countdown`,`time`,`stopwatch`],category:`Temps et météo`,node:`713:426`},{id:`timer-hourglass`,title:`Timer hourglass`,tags:[`waiting`,`duration`,`timeout`,`hourglass`],category:`Temps et météo`,node:`713:417`},{id:`weather-rain`,title:`Weather rain`,tags:[`rain`,`weather`,`precipitation`,`storm`],category:`Temps et météo`,node:`713:399`},{id:`weather-snow`,title:`Weather snow`,tags:[`snow`,`winter`,`weather`,`cold`],category:`Temps et météo`,node:`713:390`},{id:`weather-sun`,title:`Weather sun`,tags:[`sun`,`weather`,`daylight`,`sunny`],category:`Temps et météo`,node:`713:381`},{id:`weather-sun-snow`,title:`Weather sun snow`,tags:[`climate`,`mixed`,`weather`,`seasonal`],category:`Temps et météo`,node:`713:372`}],W9={class:`showcase`},G9={class:`ic`},K9={class:`ic__main`},q9={class:`ic__tools`},J9={class:`ic__search`},Y9={class:`ic__sizes`,role:`group`,"aria-label":`Taille d’aperçu`},X9=[`onClick`],Z9={class:`ic__chips`,role:`tablist`},Q9=[`aria-selected`,`onClick`],$9={key:0,class:`ic__grid`},eS=[`aria-pressed`,`onClick`],tS={class:`ic__glyph`},nS={key:1,class:`ic__empty`},rS={key:2,class:`ic__pager`,"aria-label":`Pagination du catalogue`},iS={class:`ic__range`},aS=[`disabled`],oS={key:0,class:`ic__gap`},sS=[`aria-current`,`onClick`],cS=[`disabled`],lS={class:`ic__detail`,"aria-live":`polite`},uS={class:`ic__stage`},dS={class:`ic__head`},fS={class:`ic__row`},pS={class:`ic__row ic__row--labels`},mS={class:`ic__tags`},hS={class:`ic__code`},gS={class:`ic__actions`},_S=[`href`],vS={class:`ic-sizes`},yS={class:`ic-sizes__glyph`},bS={class:`ic-state`},xS={class:`ic-state__bar`},SS={class:`ic-state__switch`},CS=[`aria-checked`,`data-checked`],wS={class:`ic-state__grid`},TS={class:`ic-state__big`},ES={class:`ic-state__text`},DS={class:`ic-state__sizes`},OS={class:`ic-state__tags`},kS={class:`ic-int`},AS=36,jS=`<script setup lang="ts">
import Icon from "./components/Icon.vue"
import StateIcon from "./components/StateIcon.vue"
<\/script>

<template>
  <!-- décorative : cachée aux lecteurs d’écran -->
  <Icon name="garage" size="md" />

  <!-- porteuse de sens : un label la rend accessible -->
  <Icon name="vehicule-car-ok" size="lg" label="Véhicule validé" />

  <!-- état : forme colorée + pastille, fond activable -->
  <StateIcon state="warning" size="lg" />
</template>`,MS=L({__name:`IconsPage`,setup(e){let t=[{id:`sm`,px:16,use:`Libellés denses, boutons sm, tableaux`},{id:`md`,px:20,use:`Texte courant, boutons md, champs`},{id:`lg`,px:24,use:`Boutons lg, navigation, listes`},{id:`xl`,px:28,use:`Boutons xl, en-têtes de carte`},{id:`xxl`,px:32,use:`Boutons xxl, états vides, mises en avant`}],n=[{id:`success`,label:`Succès`,use:`Action réussie, élément validé`,hex:`#428544`,glyph:`coche`},{id:`info`,label:`Info`,use:`Précision, recherche, information neutre`,hex:`#0052A3`,glyph:`loupe`},{id:`warning`,label:`Attention`,use:`À surveiller, action recommandée`,hex:`#EA9D13`,glyph:`point d’exclamation`},{id:`danger`,label:`Danger`,use:`Erreur, échec, blocage`,hex:`#B2392B`,glyph:`croix`},{id:`unknown`,label:`Inconnu`,use:`Information absente ou indéterminée`,hex:`#51586C`,glyph:`point d’interrogation`}],r=[`sm`,`md`,`lg`,`xl`,`xxl`],i=N(!0),a=N(``),o=N(`Toutes`),s=N(`lg`),c=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),l=X(()=>{let e=c(a.value.trim());return U9.filter(t=>(o.value===`Toutes`||t.category===o.value)&&(!e||[t.id,t.title,...t.tags].some(t=>c(t).includes(e))))}),u=N(1),d=X(()=>Math.max(1,Math.ceil(l.value.length/AS))),f=X(()=>l.value.slice((u.value-1)*AS,u.value*AS)),p=X(()=>`${l.value.length?(u.value-1)*AS+1:0}–${Math.min(u.value*AS,l.value.length)} sur ${l.value.length}`);I([a,o],()=>u.value=1);let m=X(()=>{let e=d.value,t=u.value,n=new Set([1,e,t,t-1,t+1].filter(t=>t>=1&&t<=e)),r=[];return[...n].sort((e,t)=>e-t).forEach((e,t,n)=>{t&&e-(n[t-1]??0)>1&&r.push(`…`),r.push(e)}),r}),h=e=>u.value=Math.min(d.value,Math.max(1,e)),g=U9[0],_=N(g.id),v=X(()=>U9.find(e=>e.id===_.value)??g),y=e=>`https://www.figma.com/design/${V9}?node-id=${e.replace(`:`,`-`)}&m=dev`,b=X(()=>`<Icon name="${v.value.id}" size="${s.value}" />`),x=N(``),S=async(e,t)=>{await navigator.clipboard.writeText(t),x.value=e,window.setTimeout(()=>x.value=``,1400)},C=(...e)=>e,w=(...e)=>Z(`div`,{style:`display:flex;align-items:center;gap:10px`},e),T=e=>Z(`button`,{type:`button`,"aria-label":e,style:`display:inline-flex;padding:10px;border:0;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 1px #c9d5ee;color:#0c1b35`},[Z(R9,{name:`shopping-cart-add`,size:`md`})]),ee=[{title:`Utiliser la taille prévue pour le contexte`,do:{caption:`Une icône « md » accompagne un texte de 14 px : même hauteur optique.`,render:()=>C(w(Z(R9,{name:`garage`,size:`md`}),Z(`span`,{style:`font-size:14px`},`Trouver un garage`)))},dont:{caption:`Une icône étirée par CSS : les traits s’épaississent et le dessin se déforme.`,render:()=>C(w(Z(`span`,{style:`display:inline-block;transform:scale(1.8);transform-origin:left center;margin-right:22px`},[Z(R9,{name:`garage`,size:`md`})]),Z(`span`,{style:`font-size:14px`},`Trouver un garage`)))}},{title:`Signaler un état avec le state icon`,do:{caption:`Un state icon dédié à l’erreur : forme et pastille disent l’état sans dépendre de la couleur.`,render:()=>C(w(Z(B9,{state:`danger`,size:`xl`}),Z(`span`,{style:`font-size:14px`},`Paiement refusé`)))},dont:{caption:`Une icône d’alerte recolorée à la main : on perd la forme et la pastille d’état.`,render:()=>C(w(Z(`span`,{style:`color:#B2392B;display:inline-flex`},[Z(R9,{name:`alert-error`,size:`xl`})]),Z(`span`,{style:`font-size:14px`},`Paiement refusé`)))}},{title:`Une icône seule a toujours un nom accessible`,do:{caption:`Le bouton porte un aria-label : un lecteur d’écran annonce « Ajouter au panier ».`,render:()=>C(T(`Ajouter au panier`))},dont:{caption:`Une icône cliquable sans nom : le lecteur d’écran n’annonce que « bouton ».`,render:()=>C(T())}}];return(e,c)=>(H(),U(`main`,W9,[K(g9,{active:`icons`,eyebrow:`ICÔNES`,title:`Icônes`,lead:`Les icônes de Roadtrip, custom et Lucide : dessinées pour l’univers auto et l’interface, en cinq tailles optiques, monochromes, avec des state icons pour signaler un état.`,stats:[{value:String(P(U9).length),label:`icônes`},{value:`5`,label:`tailles`},{value:String(P(H9).length),label:`catégories`}]},null,8,[`stats`]),K(X5,{id:`catalogue`,kicker:`CATALOGUE`,title:`Toutes les icônes`},{default:F(()=>[G(`div`,G9,[G(`div`,K9,[G(`div`,q9,[G(`label`,J9,[K(P(Gc),{"aria-hidden":`true`}),er(G(`input`,{"onUpdate:modelValue":c[0]||=e=>a.value=e,type:`search`,placeholder:`Rechercher une icône, un mot-clé…`,"aria-label":`Rechercher une icône`},null,512),[[Js,a.value]])]),G(`div`,Y9,[(H(),U(V,null,z(t,e=>G(`button`,{key:e.id,type:`button`,class:j({"is-selected":s.value===e.id}),onClick:t=>s.value=e.id},M(e.id),11,X9)),64))])]),G(`div`,Z9,[(H(!0),U(V,null,z([`Toutes`,...P(H9)],e=>(H(),U(`button`,{key:e,type:`button`,role:`tab`,"aria-selected":o.value===e,class:j({"is-selected":o.value===e}),onClick:t=>o.value=e},M(e),11,Q9))),128))]),l.value.length?(H(),U(`ul`,$9,[(H(!0),U(V,null,z(f.value,e=>(H(),U(`li`,{key:e.id},[G(`button`,{type:`button`,class:j({"is-selected":_.value===e.id}),"aria-pressed":_.value===e.id,onClick:t=>_.value=e.id},[G(`span`,tS,[K(R9,{name:e.id,size:s.value},null,8,[`name`,`size`])]),G(`small`,null,M(e.id),1)],10,eS)]))),128))])):(H(),U(`p`,nS,`Aucune icône ne correspond à « `+M(a.value)+` ».`,1)),d.value>1?(H(),U(`nav`,rS,[G(`span`,iS,M(p.value),1),G(`div`,null,[G(`button`,{type:`button`,disabled:u.value===1,"aria-label":`Page précédente`,onClick:c[1]||=e=>h(u.value-1)},[K(P(Tc),{"aria-hidden":`true`})],8,aS),(H(!0),U(V,null,z(m.value,(e,t)=>(H(),U(V,{key:`${e}${t}`},[e===`…`?(H(),U(`span`,oS,`…`)):(H(),U(`button`,{key:1,type:`button`,class:j({"is-current":e===u.value}),"aria-current":e===u.value?`page`:void 0,onClick:t=>h(e)},M(e),11,sS))],64))),128)),G(`button`,{type:`button`,disabled:u.value===d.value,"aria-label":`Page suivante`,onClick:c[2]||=e=>h(u.value+1)},[K(P(Ec),{"aria-hidden":`true`})],8,cS)])])):J(``,!0)]),G(`aside`,lS,[G(`div`,uS,[G(`span`,{class:`rt-icon ic__big`,style:A({"--icon-url":`url(${P(`/waypoint/pr-62/`)}icons/${v.value.id}-xxl.svg)`})},null,4)]),G(`div`,dS,[G(`strong`,null,M(v.value.title),1),K(w5,{mono:``},{default:F(()=>[q(M(v.value.id),1)]),_:1})]),G(`div`,fS,[(H(),U(V,null,z(t,e=>K(R9,{key:e.id,name:v.value.id,size:e.id},null,8,[`name`,`size`])),64))]),G(`div`,pS,[(H(),U(V,null,z(t,e=>G(`span`,{key:e.id},M(e.px),1)),64))]),G(`div`,mS,[(H(!0),U(V,null,z(v.value.tags,e=>(H(),W(w5,{key:e},{default:F(()=>[q(M(e),1)]),_:2},1024))),128))]),G(`code`,hS,M(b.value),1),G(`div`,gS,[G(`button`,{type:`button`,onClick:c[3]||=e=>S(`code`,b.value)},[(H(),W(R(x.value===`code`?P(wc):P(Ac)),{"aria-hidden":`true`})),q(M(x.value===`code`?`Copié`:`Copier le code`),1)]),G(`button`,{type:`button`,onClick:c[4]||=e=>S(`name`,v.value.id)},[(H(),W(R(x.value===`name`?P(wc):P(Ac)),{"aria-hidden":`true`})),q(M(x.value===`name`?`Copié`:`Copier le nom`),1)]),G(`a`,{href:y(v.value.node),target:`_blank`,rel:`noopener noreferrer`},[K(P(Mc),{"aria-hidden":`true`}),c[6]||=q(`Figma`,-1)],8,_S)])])])]),_:1}),K(X5,{id:`tailles`,kicker:`TAILLES`,title:`Cinq tailles optiques`,lead:`Chaque taille est un dessin à part entière, redessiné pour rester net : on choisit la taille, on ne met jamais une icône à l’échelle.`},{default:F(()=>[G(`ul`,vS,[(H(),U(V,null,z(t,e=>G(`li`,{key:e.id},[G(`span`,yS,[K(R9,{name:`wheel`,size:e.id},null,8,[`size`])]),K(w5,{tone:`blue`,mono:``},{default:F(()=>[q(M(e.id),1)]),_:2},1024),G(`strong`,null,M(e.px)+` px`,1),G(`span`,null,M(e.use),1)])),64))]),c[7]||=G(`p`,{class:`ic-note`},` Ces tailles suivent celles de l’icône des boutons (sm 16, md 20, lg 24, xl 28, xxl 32) : une icône de bouton se remplace par l’icône du catalogue de même taille. `,-1)]),_:1}),K(X5,{id:`couleur`,kicker:`COULEUR ET ÉTATS`,title:`Monochrome, sauf les state icons`,lead:`Les icônes du catalogue (custom comme Lucide) sont monochromes : leur trait est #0C1B35, la couleur du texte par défaut. Pour signaler un état, on n’en recolore pas une : on utilise le state icon, une forme colorée par état avec une petite pastille dans le coin.`},{default:F(()=>[G(`div`,bS,[G(`div`,xS,[G(`label`,SS,[c[9]||=G(`span`,null,`Fond`,-1),G(`button`,{type:`button`,class:`toggle`,role:`switch`,"aria-checked":i.value,"data-checked":i.value,onClick:c[5]||=e=>i.value=!i.value},[...c[8]||=[G(`span`,null,null,-1)]],8,CS)]),K(w5,{mono:``},{default:F(()=>[q(`bg = `+M(i.value),1)]),_:1})]),G(`ul`,wS,[(H(),U(V,null,z(n,e=>G(`li`,{key:e.id},[G(`div`,TS,[K(B9,{state:e.id,size:`xxl`,bg:i.value},null,8,[`state`,`bg`])]),G(`div`,ES,[G(`strong`,null,M(e.label),1),G(`span`,null,M(e.use),1)]),G(`div`,DS,[(H(),U(V,null,z(r,t=>K(B9,{key:t,state:e.id,size:t,bg:i.value},null,8,[`state`,`size`,`bg`])),64))]),G(`div`,OS,[K(w5,{mono:``},{default:F(()=>[q(M(e.id),1)]),_:2},1024),K(w5,{mono:``},{default:F(()=>[q(M(e.hex),1)]),_:2},1024),K(w5,null,{default:F(()=>[q(M(e.glyph),1)]),_:2},1024)])])),64))]),c[10]||=G(`p`,{class:`ic-note`},[q(` Cinq tailles : sm 16, md 20, lg 24, xl 28, xxl 32 px. Avec le fond (`),G(`code`,null,`bg`),q(`), la forme est posée sur une pastille teintée de l’état ; sans fond, la pastille d’état est cernée de blanc. La forme et la pastille ne bougent jamais : seuls le fond et le liseré changent. `)],-1)])]),_:1}),K(X5,{id:`bonnes-pratiques`,kicker:`DO & DON’T`,title:`Bonnes pratiques`},{default:F(()=>[K(I9,{pairs:ee})]),_:1}),K(X5,{id:`integration`,kicker:`INTÉGRATION`,title:`Le composant Icon`,lead:`Deux composants : Icon pour le catalogue, StateIcon pour les états. Un label rend l’icône accessible quand elle porte du sens.`},{default:F(()=>[G(`div`,kS,[G(`pre`,{tabindex:`0`},[G(`code`,null,M(jS))]),G(`ul`,null,[G(`li`,null,[K(w5,{tone:`violet`,mono:``},{default:F(()=>[...c[11]||=[q(`name`,-1)]]),_:1}),c[12]||=G(`span`,null,[q(`Identifiant du catalogue (ex. `),G(`code`,null,`garage`),q(`). Les fichiers sont dans `),G(`code`,null,`public/icons/{nom}-{taille}.svg`),q(`.`)],-1)]),G(`li`,null,[K(w5,{tone:`violet`,mono:``},{default:F(()=>[...c[13]||=[q(`size`,-1)]]),_:1}),c[14]||=G(`span`,null,[G(`code`,null,`sm`),q(`, `),G(`code`,null,`md`),q(` (défaut), `),G(`code`,null,`lg`),q(`, `),G(`code`,null,`xl`),q(` ou `),G(`code`,null,`xxl`),q(`.`)],-1)]),G(`li`,null,[K(w5,{tone:`violet`,mono:``},{default:F(()=>[...c[15]||=[q(`label`,-1)]]),_:1}),c[16]||=G(`span`,null,[q(`Nom accessible. Sans label, l’icône est décorative (`),G(`code`,null,`aria-hidden`),q(`).`)],-1)]),G(`li`,null,[K(w5,{tone:`violet`,mono:``},{default:F(()=>[...c[17]||=[q(`StateIcon`,-1)]]),_:1}),c[18]||=G(`span`,null,[G(`code`,null,`state`),q(` (success, info, warning, danger, unknown), `),G(`code`,null,`size`),q(` (sm à xxl), `),G(`code`,null,`bg`),q(` pour le fond teinté.`)],-1)])])])]),_:1})]))}}),NS=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4},PS=e=>{let t=parseInt(e.slice(1),16);return .2126*NS(t>>16&255)+.7152*NS(t>>8&255)+.0722*NS(t&255)},FS=(e,t)=>{let[n,r]=[PS(e),PS(t)].sort((e,t)=>t-e);return((n??0)+.05)/((r??0)+.05)},IS=e=>e>=7?`AAA`:e>=4.5?`AA`:e>=3?`AA UI`:`Échec`,LS=e=>{let t=FS(e,`#FFFFFF`),n=FS(e,`#000000`);return{white:{ratio:t,rating:IS(t)},black:{ratio:n,rating:IS(n)}}},RS=e=>FS(e,`#FFFFFF`)>=FS(e,`#0C1B35`)?`#FFFFFF`:`#0C1B35`,zS=(e,t)=>{if(!t)return e;let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255}, ${n>>8&255}, ${n&255}, ${Math.max(t/100,.18)})`},BS={class:`tdet__main`},VS={class:`tdet__vals`},HS={key:1,class:`tdet__hint`},US=L({__name:`TokenDetail`,props:{token:{}},setup(e){let t=e,n=N(!1),r=async()=>{t.token&&(await navigator.clipboard.writeText(t.token.name),n.value=!0,window.setTimeout(()=>n.value=!1,1400))},i=e=>e===`AAA`||e===`AA`?`green`:e===`AA UI`?`amber`:`neutral`;return(t,a)=>(H(),U(`div`,{class:j([`tdet`,{"is-empty":!e.token}])},[e.token?(H(),U(V,{key:0},[G(`i`,{class:`tdet__sw`,style:A({background:P(zS)(e.token.hex,e.token.alpha)})},null,4),G(`div`,BS,[G(`code`,null,M(e.token.name),1),G(`span`,null,[q(M(e.token.role??`Primitive`),1),e.token.alias?(H(),U(V,{key:0},[a[0]||=q(` · alias `,-1),G(`b`,null,M(e.token.alias),1)],64)):e.token.role?(H(),U(V,{key:1},[q(` · valeur directe`)],64)):J(``,!0)])]),G(`div`,VS,[K(w5,{mono:``},{default:F(()=>[q(M(e.token.hex),1),e.token.alpha?(H(),U(V,{key:0},[q(` · `+M(e.token.alpha)+` %`,1)],64)):J(``,!0)]),_:1}),K(w5,{tone:i(P(LS)(e.token.hex).white.rating)},{default:F(()=>[q(`Blanc `+M(P(LS)(e.token.hex).white.ratio.toFixed(1))+`:1 · `+M(P(LS)(e.token.hex).white.rating),1)]),_:1},8,[`tone`]),K(w5,{tone:i(P(LS)(e.token.hex).black.rating)},{default:F(()=>[q(`Noir `+M(P(LS)(e.token.hex).black.ratio.toFixed(1))+`:1 · `+M(P(LS)(e.token.hex).black.rating),1)]),_:1},8,[`tone`])]),G(`button`,{type:`button`,class:`tdet__copy`,onClick:r},[(H(),W(R(n.value?P(wc):P(Ac)),{"aria-hidden":`true`})),q(M(n.value?`Copié`:`Copier le nom`),1)])],64)):(H(),U(`span`,HS,`Sélectionnez un token pour voir sa valeur, son alias et son contraste.`))],2))}}),WS=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,GS=e=>new Promise(t=>{let n=window.scrollY,r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:Math.min(1100,450+Math.abs(e-n)*.35),i=performance.now(),a=o=>{let s=r?Math.min(1,(o-i)/r):1;window.scrollTo(0,n+(e-n)*WS(s)),s<1?requestAnimationFrame(a):t()};requestAnimationFrame(a)}),KS={button:{"[control]":{"border-size":{default:{lg:{$type:`number`,$value:`{dimension.stroke.1}`},md:{$type:`number`,$value:`{dimension.stroke.1}`},sm:{$type:`number`,$value:`{dimension.stroke.1}`},xl:{$type:`number`,$value:`{dimension.stroke.1}`},xxl:{$type:`number`,$value:`{dimension.stroke.1}`}},pressed:{lg:{$type:`number`,$value:`{dimension.stroke.1_75}`},md:{$type:`number`,$value:`{dimension.stroke.1_5}`},sm:{$type:`number`,$value:`{dimension.stroke.1_25}`},xl:{$type:`number`,$value:`{dimension.stroke.2}`},xxl:{$type:`number`,$value:`{dimension.stroke.2}`}},style:{lg:{$type:`number`,$value:`{dimension.stroke.2}`},md:{$type:`number`,$value:`{dimension.stroke.2}`},sm:{$type:`number`,$value:`{dimension.stroke.2}`},xl:{$type:`number`,$value:`{dimension.stroke.2}`},xxl:{$type:`number`,$value:`{dimension.stroke.2}`}}},icon:{number:{lg:{$type:`number`,$value:`{dimension.icon-size.24}`},md:{$type:`number`,$value:`{dimension.icon-size.20}`},sm:{$type:`number`,$value:`{dimension.icon-size.16}`},xl:{$type:`number`,$value:`{dimension.icon-size.28}`},xxl:{$type:`number`,$value:`{dimension.icon-size.32}`}},string:{lg:{$type:`string`,$value:`{dimension.size-control.lg}`},md:{$type:`string`,$value:`{dimension.size-control.md}`},sm:{$type:`string`,$value:`{dimension.size-control.sm}`},xl:{$type:`string`,$value:`{dimension.size-control.xl}`},xxl:{$type:`string`,$value:`{dimension.size-control.xxl}`}}},"min-height":{lg:{$type:`number`,$value:`{dimension.height.content.h-48}`},md:{$type:`number`,$value:`{dimension.height.content.h-40}`},sm:{$type:`number`,$value:`{dimension.height.content.h-32}`},xl:{$type:`number`,$value:`{dimension.height.content.h-56}`},xxl:{$type:`number`,$value:`{dimension.height.content.h-64}`}},padding:{default:{px:{lg:{$type:`number`,$value:`{dimension.padding-x.20}`},md:{$type:`number`,$value:`{dimension.padding-x.16}`},"nav-compact":{$type:`number`,$value:`{dimension.padding-x.12}`},sm:{$type:`number`,$value:`{dimension.padding-x.14}`},xl:{$type:`number`,$value:`{dimension.padding-x.24}`},xxl:{$type:`number`,$value:`{dimension.padding-x.26}`}},py:{lg:{$type:`number`,$value:`{dimension.padding-y.12}`},md:{$type:`number`,$value:`{dimension.padding-y.10}`},"nav-compact":{$type:`number`,$value:`{dimension.padding-y.12}`},sm:{$type:`number`,$value:`{dimension.padding-y.6}`},xl:{$type:`number`,$value:`{dimension.padding-y.16}`},xxl:{$type:`number`,$value:`{dimension.padding-y.16}`}}},"icon-only":{px:{lg:{$type:`number`,$value:`{dimension.padding-x.12}`},md:{$type:`number`,$value:`{dimension.padding-x.10}`},"nav-compact":{$type:`number`,$value:`{dimension.padding-x.8}`},sm:{$type:`number`,$value:`{dimension.padding-x.8}`},xl:{$type:`number`,$value:`{dimension.padding-x.14}`},xxl:{$type:`number`,$value:`{dimension.padding-x.16}`}},py:{lg:{$type:`number`,$value:`{dimension.padding-y.12}`},md:{$type:`number`,$value:`{dimension.padding-y.10}`},"nav-compact":{$type:`number`,$value:`{dimension.padding-y.8}`},sm:{$type:`number`,$value:`{dimension.padding-y.8}`},xl:{$type:`number`,$value:`{dimension.padding-y.14}`},xxl:{$type:`number`,$value:`{dimension.padding-y.16}`}}}},radius:{lg:{$type:`number`,$value:`{dimension.radius.12}`},md:{$type:`number`,$value:`{dimension.radius.10}`},"nav-compact":{$type:`number`,$value:`{dimension.radius.8}`},rounded:{$type:`number`,$value:`{dimension.radius.full}`},sm:{$type:`number`,$value:`{dimension.radius.8}`},xl:{$type:`number`,$value:`{dimension.radius.14}`},xxl:{$type:`number`,$value:`{dimension.radius.16}`}},"space-between":{lg:{$type:`number`,$value:`{dimension.gap.8}`},md:{$type:`number`,$value:`{dimension.gap.6}`},"nav-compact":{$type:`number`,$value:`{dimension.gap.8}`},sm:{$type:`number`,$value:`{dimension.gap.4}`},xl:{$type:`number`,$value:`{dimension.gap.10}`},xxl:{$type:`number`,$value:`{dimension.gap.12}`}}},alternative:{brand:{"border-active":{$type:`color`,$value:`{color.action.brand-alt.border}`},"on-surface":{$type:`color`,$value:`{color.action.brand-alt.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.brand-alt.surface-hover}`},surface:{$type:`color`,$value:`{color.action.brand-alt.surface}`}},primary:{"on-surface":{$type:`color`,$value:`{color.action.primary.on-surface}`},surface:{$type:`color`,$value:`{color.action.primary.surface}`}},secondary:{"border-active":{$type:`color`,$value:`{color.action.secondary-alt.border}`},"on-surface":{$type:`color`,$value:`{color.action.secondary-alt.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.secondary-alt.surface-hover}`},surface:{$type:`color`,$value:`{color.action.secondary-alt.surface}`}}},destructive:{primary:{"on-surface":{$type:`color`,$value:`{color.action.destructive.on-surface}`},"surface-active":{$type:`color`,$value:`{color.action.destructive.surface-active}`},"surface-hover":{$type:`color`,$value:`{color.action.destructive.surface-hover}`},surface:{$type:`color`,$value:`{color.action.destructive.surface}`}},secondary:{"border-active":{$type:`color`,$value:`{color.action.destructive-subtle.border}`},"on-surface":{$type:`color`,$value:`{color.action.destructive-subtle.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.destructive-subtle.surface-hover}`},surface:{$type:`color`,$value:`{color.action.destructive-subtle.surface}`}}},ghost:{"border-pressed":{$type:`color`,$value:`{color.action.ghost.border}`},"on-surface":{$type:`color`,$value:`{color.action.ghost.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.ghost.surface-hover}`},surface:{$type:`color`,$value:`{color.action.ghost.surface}`}},inverted:{"border-active":{$type:`color`,$value:`{color.action.inverted.border}`},"on-surface":{$type:`color`,$value:`{color.action.inverted.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.inverted.surface-hover}`},surface:{$type:`color`,$value:`{color.action.inverted.surface}`}},outlined:{border:{$type:`color`,$value:`{color.action.outlined.border}`},"on-surface":{$type:`color`,$value:`{color.action.outlined.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.outlined.surface-hover}`},surface:{$type:`color`,$value:`{color.action.outlined.surface}`}},primary:{border:{$type:`color`,$value:`{color.action.primary.border}`},"on-surface":{$type:`color`,$value:`{color.action.primary.on-surface}`},"surface-active":{$type:`color`,$value:`{color.action.primary.surface-active}`},"surface-hover":{$type:`color`,$value:`{color.action.primary.surface-hover}`},surface:{$type:`color`,$value:`{color.action.primary.surface}`}},secondary:{"border-pressed":{$type:`color`,$value:`{color.action.secondary.border}`},"on-surface":{$type:`color`,$value:`{color.action.secondary.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.secondary.surface-hover}`},surface:{$type:`color`,$value:`{color.action.secondary.surface}`}},tertiary:{"border-pressed":{$type:`color`,$value:`{color.action.neutral.border}`},"on-surface":{$type:`color`,$value:`{color.action.neutral.on-surface}`},"surface-hover":{$type:`color`,$value:`{color.action.neutral.surface-hover}`},surface:{$type:`color`,$value:`{color.action.neutral.surface}`}}}},qS={color:{blue:{50:{$type:`color`,$value:`#eff6ff`},100:{$type:`color`,$value:`#c9e1ff`},150:{$type:`color`,$value:`#96ccff`},200:{$type:`color`,$value:`#a6caf9`},300:{$type:`color`,$value:`#5ea1f4`},400:{$type:`color`,$value:`#6b86db`},500:{$type:`color`,$value:`#385ccd`},600:{$type:`color`,$value:`#0976db`},700:{$type:`color`,$value:`#0055ff`},800:{$type:`color`,$value:`#054def`},900:{$type:`color`,$value:`#0044cb`},950:{$type:`color`,$value:`#042eb0`}},expressive:{50:{$type:`color`,$value:`#f5f7ff`},100:{$type:`color`,$value:`#eaeeff`},150:{$type:`color`,$value:`#e4e8f5`},200:{$type:`color`,$value:`#e3e9ff`},300:{$type:`color`,$value:`#c9d5ee`},350:{$type:`color`,$value:`#aebfe3`},400:{$type:`color`,$value:`#939ec8`},500:{$type:`color`,$value:`#8796a9`},600:{$type:`color`,$value:`#6c7f9e`},700:{$type:`color`,$value:`#526993`},800:{$type:`color`,$value:`#295080`},900:{$type:`color`,$value:`#00376d`}},global:{black:{$type:`color`,$value:`#000000`},grey:{$type:`color`,$value:`#222222`},transparent:{$type:`color`,$value:`#00000000`},"white-a0":{$type:`color`,$value:`#ffffff00`},"white-a12":{$type:`color`,$value:`#ffffff1f`},"white-a32":{$type:`color`,$value:`#ffffff52`},"white-a40":{$type:`color`,$value:`#ffffff66`},"white-a64":{$type:`color`,$value:`#ffffffa3`},white:{$type:`color`,$value:`#ffffff`}},green:{50:{$type:`color`,$value:`#f0fff0`},100:{$type:`color`,$value:`#e4ffe0`},200:{$type:`color`,$value:`#a3e09a`},300:{$type:`color`,$value:`#80c877`},400:{$type:`color`,$value:`#6db963`},500:{$type:`color`,$value:`#59b04c`},600:{$type:`color`,$value:`#4a9940`},700:{$type:`color`,$value:`#3a7f32`},800:{$type:`color`,$value:`#2c6026`},900:{$type:`color`,$value:`#1e401a`}},indigo:{50:{$type:`color`,$value:`#f0f0ff`},100:{$type:`color`,$value:`#e1e0ff`},200:{$type:`color`,$value:`#bbacff`},300:{$type:`color`,$value:`#9d8af5`},400:{$type:`color`,$value:`#8570f0`},500:{$type:`color`,$value:`#6b4aff`},600:{$type:`color`,$value:`#5a3de8`},700:{$type:`color`,$value:`#4830cc`},800:{$type:`color`,$value:`#3824a8`},900:{$type:`color`,$value:`#281880`}},mauve:{50:{$type:`color`,$value:`#eff0ff`},100:{$type:`color`,$value:`#dfdff5`},200:{$type:`color`,$value:`#c4c4e9`},300:{$type:`color`,$value:`#a6a6d7`},400:{$type:`color`,$value:`#a5a5ca`},500:{$type:`color`,$value:`#a9a9bd`},600:{$type:`color`,$value:`#8181a7`},700:{$type:`color`,$value:`#5e5e8d`},800:{$type:`color`,$value:`#404064`},900:{$type:`color`,$value:`#262640`}},neutral:{50:{$type:`color`,$value:`#f8f9fd`},100:{$type:`color`,$value:`#f2f2f6`},200:{$type:`color`,$value:`#dcdde0`},300:{$type:`color`,$value:`#cfd3d9`},400:{$type:`color`,$value:`#9298a0`},500:{$type:`color`,$value:`#79879e`},600:{$type:`color`,$value:`#626f85`},650:{$type:`color`,$value:`#4a5469`},700:{$type:`color`,$value:`#4c586d`},800:{$type:`color`,$value:`#22293a`},900:{$type:`color`,$value:`#0c1b35`},950:{$type:`color`,$value:`#061020`},"400-a24":{$type:`color`,$value:`#9298a03d`},"450-a24":{$type:`color`,$value:`#898fa03d`},"800-a32":{$type:`color`,$value:`#22293a52`},"800-a52":{$type:`color`,$value:`#22293a85`},"800-a64":{$type:`color`,$value:`#22293aa3`}},norauto:{primary:{50:{$type:`color`,$value:`#cce3f8`},100:{$type:`color`,$value:`#99c6f1`},200:{$type:`color`,$value:`#66aaea`},300:{$type:`color`,$value:`#338de3`},400:{$type:`color`,$value:`#0071dc`},500:{$type:`color`,$value:`#005ab8`},600:{$type:`color`,$value:`#004293`},700:{$type:`color`,$value:`#002b6f`},800:{$type:`color`,$value:`#001638`},900:{$type:`color`,$value:`#000c21`}},secondary:{50:{$type:`color`,$value:`#fef1d6`},100:{$type:`color`,$value:`#fdde9f`},200:{$type:`color`,$value:`#fdca68`},300:{$type:`color`,$value:`#fcb731`},400:{$type:`color`,$value:`#e99b29`},500:{$type:`color`,$value:`#d67e21`},600:{$type:`color`,$value:`#c4621a`},700:{$type:`color`,$value:`#b14512`},800:{$type:`color`,$value:`#9c3305`},900:{$type:`color`,$value:`#7a2503`}}},orange:{50:{$type:`color`,$value:`#fff8ee`},100:{$type:`color`,$value:`#fff3df`},200:{$type:`color`,$value:`#eec893`},300:{$type:`color`,$value:`#e5aa55`},400:{$type:`color`,$value:`#de9030`},500:{$type:`color`,$value:`#db8409`},600:{$type:`color`,$value:`#c07208`},700:{$type:`color`,$value:`#a06007`},800:{$type:`color`,$value:`#7d4b06`},900:{$type:`color`,$value:`#5a3504`}},periwinkle:{50:{$type:`color`,$value:`#f0f5ff`},100:{$type:`color`,$value:`#ccddff`},200:{$type:`color`,$value:`#9fbfff`},300:{$type:`color`,$value:`#9db7e7`},400:{$type:`color`,$value:`#9bafd2`},500:{$type:`color`,$value:`#7c93c0`},600:{$type:`color`,$value:`#5b74ad`},700:{$type:`color`,$value:`#304976`},800:{$type:`color`,$value:`#202c46`},900:{$type:`color`,$value:`#08276b`}},red:{50:{$type:`color`,$value:`#fff5f5`},75:{$type:`color`,$value:`#ffe6e6`},100:{$type:`color`,$value:`#ffe0df`},200:{$type:`color`,$value:`#ffb3a5`},300:{$type:`color`,$value:`#ff8070`},400:{$type:`color`,$value:`#ed4f30`},500:{$type:`color`,$value:`#db2909`},600:{$type:`color`,$value:`#c82208`},700:{$type:`color`,$value:`#be1809`},800:{$type:`color`,$value:`#991307`},900:{$type:`color`,$value:`#721007`}},rose:{50:{$type:`color`,$value:`#fff5ff`},100:{$type:`color`,$value:`#fce0ff`},200:{$type:`color`,$value:`#f8b3ff`},300:{$type:`color`,$value:`#ee85f5`},400:{$type:`color`,$value:`#e060e5`},500:{$type:`color`,$value:`#c03bce`},600:{$type:`color`,$value:`#a030b0`},700:{$type:`color`,$value:`#832790`},800:{$type:`color`,$value:`#631d6e`},900:{$type:`color`,$value:`#44134b`}},violet:{50:{$type:`color`,$value:`#f5f0ff`},100:{$type:`color`,$value:`#e1d0ff`},200:{$type:`color`,$value:`#c3a1ff`},300:{$type:`color`,$value:`#a87af5`},400:{$type:`color`,$value:`#9a63f1`},500:{$type:`color`,$value:`#8950ed`},600:{$type:`color`,$value:`#7342cc`},700:{$type:`color`,$value:`#5c35a8`},800:{$type:`color`,$value:`#462880`},900:{$type:`color`,$value:`#301b55`}}},sizing:{lg:{$type:`string`,$value:`lg`},md:{$type:`string`,$value:`md`},sm:{$type:`string`,$value:`sm`},xl:{$type:`string`,$value:`xl`},xs:{$type:`string`,$value:`xs`},xxl:{$type:`string`,$value:`xxl`}},spacing:{0:{$type:`number`,$value:0},1:{$type:`number`,$value:1},2:{$type:`number`,$value:2},3:{$type:`number`,$value:3},4:{$type:`number`,$value:4},5:{$type:`number`,$value:5},6:{$type:`number`,$value:6},8:{$type:`number`,$value:8},10:{$type:`number`,$value:10},12:{$type:`number`,$value:12},14:{$type:`number`,$value:14},15:{$type:`number`,$value:15},16:{$type:`number`,$value:16},18:{$type:`number`,$value:18},20:{$type:`number`,$value:20},22:{$type:`number`,$value:22},24:{$type:`number`,$value:24},26:{$type:`number`,$value:26},28:{$type:`number`,$value:28},30:{$type:`number`,$value:30},32:{$type:`number`,$value:32},36:{$type:`number`,$value:36},40:{$type:`number`,$value:40},44:{$type:`number`,$value:44},46:{$type:`number`,$value:46},48:{$type:`number`,$value:48},50:{$type:`number`,$value:50},52:{$type:`number`,$value:52},56:{$type:`number`,$value:56},58:{$type:`number`,$value:58},60:{$type:`number`,$value:60},64:{$type:`number`,$value:64},70:{$type:`number`,$value:70},72:{$type:`number`,$value:72},80:{$type:`number`,$value:80},90:{$type:`number`,$value:90},96:{$type:`number`,$value:96},100:{$type:`number`,$value:100},128:{$type:`number`,$value:128},160:{$type:`number`,$value:160},999:{$type:`number`,$value:999},"1_25":{$type:`number`,$value:1.25},"1_35":{$type:`number`,$value:1.35},"1_5":{$type:`number`,$value:1.5},"1_65":{$type:`number`,$value:1.65},"1_75":{$type:`number`,$value:1.75},"2_15":{$type:`number`,$value:2.15},"2_35":{$type:`number`,$value:2.35}}},JS={color:{action:{"brand-alt":{border:{$type:`color`,$value:`{color.orange.700}`},"on-surface":{$type:`color`,$value:`{color.global.grey}`},"surface-hover":{$type:`color`,$value:`{color.orange.500}`},surface:{$type:`color`,$value:`{color.norauto.secondary.400}`}},"destructive-subtle":{border:{$type:`color`,$value:`{color.red.500}`},"on-surface":{$type:`color`,$value:`{color.red.700}`},"surface-hover":{$type:`color`,$value:`{color.red.75}`},surface:{$type:`color`,$value:`{color.red.50}`}},destructive:{"on-surface":{$type:`color`,$value:`{color.global.white}`},"surface-active":{$type:`color`,$value:`{color.red.800}`},"surface-hover":{$type:`color`,$value:`{color.red.600}`},surface:{$type:`color`,$value:`{color.red.700}`}},ghost:{border:{$type:`color`,$value:`{color.blue.200}`},"on-surface":{$type:`color`,$value:`{color.periwinkle.700}`},"surface-hover":{$type:`color`,$value:`{color.blue.50}`},surface:{$type:`color`,$value:`{color.global.white-a0}`}},inverted:{border:{$type:`color`,$value:`{color.periwinkle.200}`},"on-surface":{$type:`color`,$value:`{color.global.white}`},"surface-hover":{$type:`color`,$value:`{color.periwinkle.900}`},surface:{$type:`color`,$value:`{color.periwinkle.800}`}},"neutral-alt":{border:{$type:`color`,$value:`{color.expressive.300}`},"on-surface":{$type:`color`,$value:`{color.mauve.300}`},"surface-hover":{$type:`color`,$value:`{color.mauve.100}`},surface:{$type:`color`,$value:`{color.expressive.100}`}},"neutral-subtle":{border:{$type:`color`,$value:`{color.neutral.200}`},"on-surface":{$type:`color`,$value:`{color.expressive.500}`},"surface-hover":{$type:`color`,$value:`{color.neutral.100}`},surface:{$type:`color`,$value:`{color.global.white-a0}`}},neutral:{border:{$type:`color`,$value:`{color.mauve.300}`},"on-surface":{$type:`color`,$value:`{color.global.grey}`},"surface-hover":{$type:`color`,$value:`{color.mauve.100}`},surface:{$type:`color`,$value:`{color.neutral.100}`}},outlined:{border:{$type:`color`,$value:`{color.periwinkle.400}`},"on-surface":{$type:`color`,$value:`{color.periwinkle.700}`},"surface-hover":{$type:`color`,$value:`{color.mauve.50}`},surface:{$type:`color`,$value:`{color.global.white-a0}`}},primary:{border:{$type:`color`,$value:`{color.global.white-a12}`},"on-surface":{$type:`color`,$value:`{color.global.white}`},"surface-active":{$type:`color`,$value:`{color.blue.900}`},"surface-hover":{$type:`color`,$value:`#226cff`},surface:{$type:`color`,$value:`{color.blue.700}`}},"secondary-alt":{border:{$type:`color`,$value:`{color.blue.300}`},"on-surface":{$type:`color`,$value:`{color.blue.800}`},"surface-hover":{$type:`color`,$value:`{color.blue.100}`},surface:{$type:`color`,$value:`{color.blue.50}`}},secondary:{border:{$type:`color`,$value:`{color.blue.300}`},"on-surface":{$type:`color`,$value:`{color.blue.900}`},"surface-hover":{$type:`color`,$value:`{color.blue.100}`},surface:{$type:`color`,$value:`{color.blue.50}`}}},feedback:{blue:{"on-surface-alt":{$type:`color`,$value:`{color.global.white}`},"on-surface":{$type:`color`,$value:`#006edb`},"surface-alt":{$type:`color`,$value:`#006edb`},surface:{$type:`color`,$value:`{color.blue.50}`}},green:{"on-surface-alt":{$type:`color`,$value:`{color.global.white}`},"on-surface":{$type:`color`,$value:`#008332`},"surface-alt":{$type:`color`,$value:`#008332`},surface:{$type:`color`,$value:`#e3fde7`}},orange:{"on-surface-alt":{$type:`color`,$value:`{color.global.white}`},"on-surface":{$type:`color`,$value:`#a85a00`},"surface-alt":{$type:`color`,$value:`#df7700`},surface:{$type:`color`,$value:`#fff0de`}},red:{"on-surface-alt":{$type:`color`,$value:`{color.global.white}`},"on-surface":{$type:`color`,$value:`#cc1818`},"surface-alt":{$type:`color`,$value:`#cc1818`},surface:{$type:`color`,$value:`#fde0db`}},violet:{"on-surface-alt":{$type:`color`,$value:`{color.global.white}`},"on-surface":{$type:`color`,$value:`#5917d9`},"surface-alt":{$type:`color`,$value:`#5917d9`},surface:{$type:`color`,$value:`{color.violet.50}`}}},focus:{ring:{$type:`color`,$value:`{color.periwinkle.200}`}},interactive:{"border-active":{$type:`color`,$value:`{color.blue.950}`}},scene:{ambient:{"border-strong":{$type:`color`,$value:`{color.expressive.350}`},"border-subtle":{$type:`color`,$value:`{color.expressive.150}`},border:{$type:`color`,$value:`{color.expressive.300}`},"on-surface-extra-subtle":{$type:`color`,$value:`{color.expressive.400}`},"on-surface-subtle":{$type:`color`,$value:`{color.expressive.700}`},"on-surface":{$type:`color`,$value:`{color.expressive.900}`},"surface-alt":{$type:`color`,$value:`{color.expressive.50}`},"surface-inverse":{$type:`color`,$value:`{color.expressive.100}`},"surface-strong":{$type:`color`,$value:`{color.expressive.200}`}},default:{"border-disabled":{$type:`color`,$value:`{color.neutral.400-a24}`},"border-strong":{$type:`color`,$value:`{color.neutral.400}`},"border-subtle":{$type:`color`,$value:`{color.neutral.200}`},border:{$type:`color`,$value:`{color.neutral.300}`},"on-surface-disabled":{$type:`color`,$value:`{color.neutral.800-a32}`},"on-surface-extra-subtle":{$type:`color`,$value:`{color.neutral.500}`},"on-surface-subtle":{$type:`color`,$value:`{color.neutral.700}`},"on-surface":{$type:`color`,$value:`{color.neutral.900}`},"surface-alt":{$type:`color`,$value:`{color.neutral.50}`},"surface-disabled":{$type:`color`,$value:`{color.neutral.450-a24}`},"surface-inverse":{$type:`color`,$value:`{color.neutral.100}`},surface:{$type:`color`,$value:`{color.global.white}`}},highlight:{"on-surface-extra-subtle":{$type:`color`,$value:`{color.blue.400}`},"on-surface-subtle":{$type:`color`,$value:`{color.blue.500}`},"on-surface":{$type:`color`,$value:`{color.blue.950}`},"surface-inverse":{$type:`color`,$value:`{color.blue.150}`},surface:{$type:`color`,$value:`{color.blue.50}`}}}},dimension:{gap:{0:{$type:`number`,$value:`{spacing.0}`},2:{$type:`number`,$value:`{spacing.2}`},4:{$type:`number`,$value:`{spacing.4}`},6:{$type:`number`,$value:`{spacing.6}`},8:{$type:`number`,$value:`{spacing.8}`},10:{$type:`number`,$value:`{spacing.10}`},12:{$type:`number`,$value:`{spacing.12}`},16:{$type:`number`,$value:`{spacing.16}`},20:{$type:`number`,$value:`{spacing.20}`},24:{$type:`number`,$value:`{spacing.24}`},32:{$type:`number`,$value:`{spacing.32}`},40:{$type:`number`,$value:`{spacing.40}`},48:{$type:`number`,$value:`{spacing.48}`},64:{$type:`number`,$value:`{spacing.64}`},80:{$type:`number`,$value:`{spacing.80}`},96:{$type:`number`,$value:`{spacing.96}`},160:{$type:`number`,$value:`{spacing.160}`}},height:{content:{"h-16":{$type:`number`,$value:`{spacing.16}`},"h-20":{$type:`number`,$value:`{spacing.20}`},"h-24":{$type:`number`,$value:`{spacing.24}`},"h-28":{$type:`number`,$value:`{spacing.28}`},"h-32":{$type:`number`,$value:`{spacing.32}`},"h-36":{$type:`number`,$value:`{spacing.36}`},"h-40":{$type:`number`,$value:`{spacing.40}`},"h-44":{$type:`number`,$value:`{spacing.44}`},"h-46":{$type:`number`,$value:`{spacing.46}`},"h-48":{$type:`number`,$value:`{spacing.48}`},"h-56":{$type:`number`,$value:`{spacing.56}`},"h-64":{$type:`number`,$value:`{spacing.64}`},"h-72":{$type:`number`,$value:`{spacing.72}`},"h-80":{$type:`number`,$value:`{spacing.80}`},"h-96":{$type:`number`,$value:`{spacing.96}`}}},"icon-size":{12:{$type:`number`,$value:`{spacing.12}`},14:{$type:`number`,$value:`{spacing.14}`},16:{$type:`number`,$value:`{spacing.16}`},20:{$type:`number`,$value:`{spacing.20}`},24:{$type:`number`,$value:`{spacing.24}`},28:{$type:`number`,$value:`{spacing.28}`},32:{$type:`number`,$value:`{spacing.32}`},40:{$type:`number`,$value:`{spacing.40}`},48:{$type:`number`,$value:`{spacing.48}`}},opacity:{0:{$type:`number`,$value:`{spacing.0}`},5:{$type:`number`,$value:`{spacing.5}`},10:{$type:`number`,$value:`{spacing.10}`},15:{$type:`number`,$value:`{spacing.15}`},20:{$type:`number`,$value:`{spacing.20}`},30:{$type:`number`,$value:`{spacing.30}`},40:{$type:`number`,$value:`{spacing.40}`},50:{$type:`number`,$value:`{spacing.50}`},60:{$type:`number`,$value:`{spacing.60}`},70:{$type:`number`,$value:`{spacing.70}`},80:{$type:`number`,$value:`{spacing.80}`},90:{$type:`number`,$value:`{spacing.90}`},100:{$type:`number`,$value:`{spacing.100}`}},"padding-x":{0:{$type:`number`,$value:`{spacing.0}`},2:{$type:`number`,$value:`{spacing.2}`},4:{$type:`number`,$value:`{spacing.4}`},6:{$type:`number`,$value:`{spacing.6}`},8:{$type:`number`,$value:`{spacing.8}`},10:{$type:`number`,$value:`{spacing.10}`},12:{$type:`number`,$value:`{spacing.12}`},14:{$type:`number`,$value:`{spacing.14}`},15:{$type:`number`,$value:`{spacing.15}`},16:{$type:`number`,$value:`{spacing.16}`},18:{$type:`number`,$value:`{spacing.18}`},20:{$type:`number`,$value:`{spacing.20}`},22:{$type:`number`,$value:`{spacing.22}`},24:{$type:`number`,$value:`{spacing.24}`},26:{$type:`number`,$value:`{spacing.26}`},28:{$type:`number`,$value:`{spacing.28}`},30:{$type:`number`,$value:`{spacing.30}`},32:{$type:`number`,$value:`{spacing.32}`},36:{$type:`number`,$value:`{spacing.36}`},40:{$type:`number`,$value:`{spacing.40}`},44:{$type:`number`,$value:`{spacing.44}`},48:{$type:`number`,$value:`{spacing.48}`},52:{$type:`number`,$value:`{spacing.52}`},56:{$type:`number`,$value:`{spacing.56}`},60:{$type:`number`,$value:`{spacing.60}`},64:{$type:`number`,$value:`{spacing.64}`},72:{$type:`number`,$value:`{spacing.72}`},80:{$type:`number`,$value:`{spacing.80}`},96:{$type:`number`,$value:`{spacing.96}`},128:{$type:`number`,$value:`{spacing.128}`},160:{$type:`number`,$value:`{spacing.160}`}},"padding-y":{0:{$type:`number`,$value:`{spacing.0}`},2:{$type:`number`,$value:`{spacing.2}`},4:{$type:`number`,$value:`{spacing.4}`},6:{$type:`number`,$value:`{spacing.6}`},8:{$type:`number`,$value:`{spacing.8}`},10:{$type:`number`,$value:`{spacing.10}`},12:{$type:`number`,$value:`{spacing.12}`},14:{$type:`number`,$value:`{spacing.14}`},16:{$type:`number`,$value:`{spacing.16}`},18:{$type:`number`,$value:`{spacing.18}`},20:{$type:`number`,$value:`{spacing.20}`},22:{$type:`number`,$value:`{spacing.22}`},24:{$type:`number`,$value:`{spacing.24}`},26:{$type:`number`,$value:`{spacing.26}`},28:{$type:`number`,$value:`{spacing.28}`},30:{$type:`number`,$value:`{spacing.30}`},32:{$type:`number`,$value:`{spacing.32}`},36:{$type:`number`,$value:`{spacing.36}`},40:{$type:`number`,$value:`{spacing.40}`},44:{$type:`number`,$value:`{spacing.44}`},48:{$type:`number`,$value:`{spacing.48}`},52:{$type:`number`,$value:`{spacing.52}`},56:{$type:`number`,$value:`{spacing.56}`},60:{$type:`number`,$value:`{spacing.60}`},64:{$type:`number`,$value:`{spacing.64}`},72:{$type:`number`,$value:`{spacing.72}`},80:{$type:`number`,$value:`{spacing.80}`},96:{$type:`number`,$value:`{spacing.96}`},128:{$type:`number`,$value:`{spacing.128}`},160:{$type:`number`,$value:`{spacing.160}`}},radius:{0:{$type:`number`,$value:`{spacing.0}`},2:{$type:`number`,$value:`{spacing.2}`},4:{$type:`number`,$value:`{spacing.4}`},6:{$type:`number`,$value:`{spacing.6}`},8:{$type:`number`,$value:`{spacing.8}`},10:{$type:`number`,$value:`{spacing.10}`},12:{$type:`number`,$value:`{spacing.12}`},14:{$type:`number`,$value:`{spacing.14}`},16:{$type:`number`,$value:`{spacing.16}`},20:{$type:`number`,$value:`{spacing.20}`},24:{$type:`number`,$value:`{spacing.24}`},32:{$type:`number`,$value:`{spacing.32}`},40:{$type:`number`,$value:`{spacing.40}`},48:{$type:`number`,$value:`{spacing.48}`},64:{$type:`number`,$value:`{spacing.64}`},full:{$type:`number`,$value:`{spacing.999}`}},"size-control":{lg:{$type:`string`,$value:`{sizing.lg}`},md:{$type:`string`,$value:`{sizing.md}`},sm:{$type:`string`,$value:`{sizing.sm}`},xl:{$type:`string`,$value:`{sizing.xl}`},xs:{$type:`string`,$value:`{sizing.xs}`},xxl:{$type:`string`,$value:`{sizing.xxl}`}},stroke:{0:{$type:`number`,$value:`{spacing.0}`},1:{$type:`number`,$value:`{spacing.1}`},2:{$type:`number`,$value:`{spacing.2}`},3:{$type:`number`,$value:`{spacing.3}`},4:{$type:`number`,$value:`{spacing.4}`},"1_25":{$type:`number`,$value:`{spacing.1_25}`},"1_35":{$type:`number`,$value:`{spacing.1_35}`},"1_5":{$type:`number`,$value:`{spacing.1_5}`},"1_65":{$type:`number`,$value:`{spacing.1_65}`},"1_75":{$type:`number`,$value:`{spacing.1_75}`},"2_15":{$type:`number`,$value:`{spacing.2_15}`},"2_35":{$type:`number`,$value:`{spacing.2_35}`}},width:{26:{$type:`number`,$value:`{spacing.26}`},32:{$type:`number`,$value:`{spacing.32}`},58:{$type:`number`,$value:`{spacing.58}`}}}},YS=[{name:`Overline`,text:`1 style : texte court en majuscules pour introduire un titre.`},{name:`Fluide`,text:`Display, Heading, Sub-heading : tailles responsives entre les breakpoints SM/XS et XL/LG/MD, en Bold et Regular.`},{name:`Body`,text:`3 tailles × 3 graisses (Regular, Medium, Bold) pour le texte courant.`},{name:`Utility`,text:`Legal, Caption, Label, Helper : textes fonctionnels courts.`},{name:`Link`,text:`4 tailles × 2 graisses, toujours soulignées.`},{name:`Button`,text:`5 tailles (sm à xxl) pour les libellés de bouton.`},{name:`Special`,text:`Focus, Inline, Italic : traitements ponctuels.`}],XS=[{token:`body-small`,size:14,use:`Information secondaire, moins importante.`},{token:`body-medium`,size:16,use:`Texte courant.`},{token:`body-large`,size:18,use:`Texte expressif, mis en avant.`}],ZS=[{id:`400`,label:`Regular`,weight:400},{id:`250`,label:`Medium`,weight:500},{id:`700`,label:`Bold`,weight:700}],QS=[{name:`elevation/lowest`,dp:1,use:`Card`,shadow:`0 1px 2px rgba(12,27,53,.12)`},{name:`elevation/low`,dp:3,use:`Dropdown, bouton déplaçable, barre d’app`,shadow:`0 2px 6px rgba(12,27,53,.14)`},{name:`elevation/average`,dp:5,use:`FAB, toast, barre de navigation`,shadow:`0 4px 10px rgba(12,27,53,.16)`},{name:`elevation/high`,dp:8,use:`Feuille modale, tiroir de navigation`,shadow:`0 8px 18px rgba(12,27,53,.18)`},{name:`elevation/highest`,dp:12,use:`Dialogue`,shadow:`0 12px 28px rgba(12,27,53,.22)`}],$S=[{name:`focus/md`,use:`Composants jusqu’à md`,gap:2,ring:4},{name:`focus/lg`,use:`Composants lg`,gap:3,ring:6},{name:`focus/lg-alt`,use:`Composants lg sur fond coloré`,gap:3,ring:6}],eC=[{title:`Pas de stutter`,text:`Le nom du groupe ne se répète jamais dans la feuille. Logique Tailwind (colors.blue[700]).`,bad:`color/blue/blue-700`,good:`color/blue/700`},{title:`Mêmes règles pour les dimensions`,text:`Radius, padding-x, padding-y, gap, icon-size, stroke, opacity.`,bad:`dimension/border-radius/radius-16`,good:`dimension/radius/16`},{title:`Décimales en underscore`,text:`Figma interdit le point dans les noms de variables : à transformer en « . » côté build.`,bad:`stroke-1,25`,good:`1_25`},{title:`Une seule logique d’intensité`,text:`« strong » reste un axe différent (plus d’emphase, pas moins).`,bad:`weak / extra-weak / subtle`,good:`subtle / extra-subtle`},{title:`Notation alpha uniforme`,text:`Un espace dans un nom casse la génération des custom properties CSS en aval.`,bad:`white [a12]`,good:`white-a12`}],tC=[{seg:`button`,label:`composant`},{seg:`[control]`,label:`taille`},{seg:`padding`,label:`propriété`},{seg:`default`,label:`mode`},{seg:`px`,label:`axe`},{seg:`md`,label:`taille`}],nC=[{level:`Primitive`,text:`Primitive color — #0055FF. Step 700 of the blue scale (core brand blue scale; 50 = lightest, 900 = darkest). Raw palette value — do not consume directly in components, reference via a Semantic token instead.`},{level:`Semantic`,text:`Semantic color — #0055FF (aliases color/blue/700). Main call-to-action color — highest-emphasis interactive element. Property: background fill. Multi-brand ready: repoint per brand mode later, never bind a component directly to the primitive.`},{level:`Component`,text:`Component token — Button primary variant, property: surface. Value: #0055FF (aliases color/action/primary/surface). Primary button - highest emphasis CTA.`}],rC=[{title:`icon-size et opacity ne sont pas des concepts Tailwind natifs`,text:`Tailwind réutilise le spacing pour w-/h- et n’a pas de token d’opacité du même genre : ce sont des extensions maison, à ne pas chercher dans la documentation officielle.`},{title:`L’opacité est stockée en 0-100, pas en 0-1`,text:`dimension/opacity/* est un pourcentage brut (20 = 20 %). Côté CSS, diviser par 100 pour obtenir la valeur attendue (0.2).`},{title:`Les états hover et active sont des tokens dédiés`,text:`Les variables Figma ne supportent aucune transformation de couleur. Chaque famille action/* a donc son propre surface-hover et surface-active explicites, jamais calculés à la volée.`},{title:`Renommer est sûr, recréer une collection ne l’est pas`,text:`Renommer préserve l’ID Figma : les liaisons continuent de fonctionner. Supprimer puis recréer une collection génère de nouveaux IDs et casse les liaisons au niveau des calques.`}],iC=e=>typeof e==`object`&&!!e&&`$value`in e,aC={...qS,...KS,color:{...qS.color,...JS.color},dimension:JS.dimension},oC=e=>e.reduce((e,t)=>e&&!iC(e)?e[t]:void 0,aC),sC=e=>{if(typeof e!=`string`||!e.startsWith(`{`))return e;let t=oC(e.slice(1,-1).split(`.`));return iC(t)?sC(t.$value):e},cC=(e,t=[])=>e?iC(e)?[[t,e]]:Object.entries(e).flatMap(([e,n])=>cC(n,[...t,e])):[],lC=e=>cC(e).length,uC=e=>typeof e.$value==`string`&&e.$value.startsWith(`{`)?e.$value.slice(1,-1).split(`.`).join(`/`):void 0,dC=e=>({hex:e.slice(0,7).toUpperCase(),alpha:e.length===9?Math.round(parseInt(e.slice(7),16)/255*100):void 0}),fC=[{value:String(lC(qS)),label:`primitives`},{value:String(lC(JS)),label:`semantic`},{value:String(lC(KS)),label:`tokens Button`}],pC={primitives:lC(qS),semantic:lC(JS)},mC={blue:`Échelle de bleu de marque, cœur des actions.`,neutral:`Gris neutres : chrome par défaut de l’interface.`,expressive:`Surfaces contextuelles et zones d’ambiance.`,red:`Danger et erreurs.`,green:`Succès et états positifs.`,orange:`Attention et mises en avant.`,"norauto/primary":`Bleu de la marque Norauto.`,"norauto/secondary":`Jaune orangé de la marque Norauto.`},hC=qS.color,gC=(e,t)=>({id:e,name:e.replace(/(^|\/)(\w)/g,(e,t,n)=>(t?` `:``)+n.toUpperCase()),note:mC[e]??``,steps:Object.entries(t).filter(e=>iC(e[1])&&/^\d+$/.test(e[0])).map(([e,t])=>[e,String(t.$value).toUpperCase()]).sort((e,t)=>Number(e[0])-Number(t[0]))}),_C=Object.entries(hC).flatMap(([e,t])=>iC(t)?[]:Object.values(t).some(iC)?[gC(e,t)]:Object.entries(t).map(([t,n])=>gC(`${e}/${t}`,n))).filter(e=>e.steps.length>0),vC={surface:`Fond`,"surface-hover":`Fond · survol`,"surface-active":`Fond · pressé`,"surface-alt":`Fond alternatif`,"surface-strong":`Fond renforcé`,"surface-inverse":`Fond inversé`,"surface-disabled":`Fond · désactivé`,"on-surface":`Texte / icône`,"on-surface-alt":`Texte sur fond alternatif`,"on-surface-subtle":`Texte secondaire`,"on-surface-extra-subtle":`Texte tertiaire`,"on-surface-disabled":`Texte · désactivé`,border:`Bordure`,"border-subtle":`Bordure discrète`,"border-strong":`Bordure marquée`,"border-disabled":`Bordure · désactivée`,"border-active":`Bordure · active`,"border-pressed":`Bordure · pressée`,ring:`Anneau de focus`},yC={"action/primary":`CTA principal : l’action la plus importante d’un écran (Valider, Enregistrer).`,"scene/default":`Surfaces standard de la page : zones de contenu courantes.`,"scene/ambient":`Surface d’ambiance : une zone mise en contexte dans une mise en page plus large.`,"scene/highlight":`Mise en avant éditoriale ou sélection (date choisie, onglet actif). Jamais pour un élément qui porte une action : utiliser action/*.`,"feedback/blue":`Statut informatif.`,"feedback/red":`Danger et erreur (alertes, badges, tags).`,"feedback/green":`Succès.`},bC=(e,t)=>{let{hex:n,alpha:r}=dC(String(sC(t.$value)));return{name:e.join(`/`),hex:n,alpha:r,alias:uC(t),role:vC[e.at(-1)??``]??e.at(-1)??``}},xC=JS.color,SC={action:`Action`,scene:`Scene`,feedback:`Feedback`},CC=Object.keys(SC).map(e=>({id:e,label:SC[e]??e,families:Object.entries(xC[e]).map(([t,n])=>({id:`${e}/${t}`,title:`${e}/${t}`,usage:yC[`${e}/${t}`]??``,tokens:cC(n,[`color`,e,t]).map(([e,t])=>bC(e,t))}))})),wC=Object.keys(JS.dimension.radius).filter(e=>/^\d+$/.test(e)).map(Number).sort((e,t)=>e-t),TC=cC(KS.button.primary,[`button`,`primary`]).map(([e,t])=>({...bC(e,t),alias:uC(t)??``})),EC=[`xxl`,`xl`,`lg`,`md`,`sm`].map(e=>{let t=oC([`button`,`[control]`,`radius`,e]);return{size:e,value:iC(t)?Number(sC(t.$value)):0}}),DC={class:`showcase`},OC={class:`tk`},kC={class:`tk__rail`,"aria-hidden":`true`},AC=[`aria-current`,`onClick`],jC={class:`tk__body`},MC={class:`tk-flow`},NC={class:`tk-stage`},PC={class:`tk-stage`},FC={class:`tk-stage`},IC={class:`tk-stage__demo`},LC={class:`tk-scales`},RC={class:`tk-scale__head`},zC={class:`tk-scale__row`},BC=[`aria-label`,`onClick`],VC={class:`tk-pool`},HC={class:`tk-pool__chips`},UC={class:`tk-sem`},WC=[`onClick`],GC={class:`tk-fam__name`},KC={class:`tk-fam__alias`},qC={class:`tk-note`},JC={class:`tk-fam`},YC={class:`tk-radii`},XC={class:`tk-comp`},ZC={class:`tk-comp__demo`},QC={class:`tk-comp__tables`},$C={class:`tk-fam`},ew={class:`tk-fam__row`},tw={class:`tk-fam__name`},nw={class:`tk-fam`},rw={class:`tk-fam__row`},iw={class:`tk-fam__name`},aw={class:`tk-type`},ow={class:`tk-type__specs`},sw={class:`tk-type__fams`},cw={class:`tk-fx`},lw={class:`tk-fx__group`},uw={class:`tk-fx__group`},dw={class:`tk-anat`},fw={key:0},pw={class:`tk-rules`},mw={class:`is-bad`},hw={class:`is-good`},gw={class:`tk-tpl`},_w={class:`tk-notes`},vw=[`open`,`onToggle`],yw={class:`tk-note`},bw=L({__name:`TokensPage`,setup(e){let t=[{id:`architecture`,label:`Architecture`},{id:`primitives`,label:`Primitives`},{id:`semantic`,label:`Semantic`},{id:`components`,label:`Components`},{id:`typo`,label:`Typographie`},{id:`effets`,label:`Effets`},{id:`nommage`,label:`Nommage`},{id:`doc`,label:`Documentation`},{id:`notes`,label:`Notes techniques`}],n=N(t[0]?.id??``),r=N(0),i=N(),a=N({y:0,h:0}),o=async()=>{await Bn();let e=i.value?.querySelector(`.is-current`);e&&(a.value={y:e.offsetTop,h:e.offsetHeight})},s,c=!1,l=()=>{let e=document.querySelector(`.tk__body`);if(!e)return;let t=e.getBoundingClientRect();r.value=Math.min(1,Math.max(0,(140-t.top)/Math.max(1,t.height-(window.innerHeight-140))))};oi(()=>{s=new IntersectionObserver(e=>{if(c)return;let t=e.filter(e=>e.isIntersecting).sort((e,t)=>e.boundingClientRect.top-t.boundingClientRect.top);t[0]&&(n.value=t[0].target.id,o())},{rootMargin:`-140px 0px -55% 0px`}),t.forEach(e=>{let t=document.getElementById(e.id);t&&s.observe(t)}),window.addEventListener(`scroll`,l,{passive:!0}),o(),l()}),li(()=>{s?.disconnect(),window.removeEventListener(`scroll`,l)});let u=async e=>{let t=document.getElementById(e);t&&(n.value=e,o(),c=!0,await GS(t.getBoundingClientRect().top+window.scrollY-128),c=!1,t.classList.remove(`is-arrived`),t.offsetWidth,t.classList.add(`is-arrived`))},d=N(null),f=N({name:`color/blue/700`,hex:`#0055FF`}),p=(e,t,n)=>f.value={name:`color/${e}/${t}`,hex:n},m=N(`action`),h=[...CC.map(e=>({id:e.id,label:e.label})),{id:`dimension`,label:`Dimensions`}],g=N(CC[0]?.families[0]?.tokens[0]),_=X(()=>CC.find(e=>e.id===m.value)?.families??[]),v=X(()=>CC.reduce((e,t)=>e+t.families.reduce((e,t)=>e+t.tokens.length,0),0)),y=N(`400`);return(e,o)=>(H(),U(`main`,DC,[K(g9,{active:`tokens`,eyebrow:`DESIGN TOKENS`,title:`Tokens`,lead:`Le système de tokens de Roadtrip : trois couches en cascade, des couleurs aux dimensions, de la typographie aux effets.`,stats:P(fC)},null,8,[`stats`]),G(`div`,OC,[G(`aside`,{ref_key:`tocEl`,ref:i,class:`tk__toc`,"aria-label":`Sommaire`},[G(`span`,kC,[G(`i`,{style:A({height:`${r.value*100}%`})},null,4)]),G(`span`,{class:`tk__mark`,"aria-hidden":`true`,style:A({transform:`translateY(${a.value.y}px)`,height:`${a.value.h}px`})},null,4),(H(),U(V,null,z(t,e=>G(`button`,{key:e.id,type:`button`,class:j({"is-current":n.value===e.id}),"aria-current":n.value===e.id?`location`:void 0,onClick:t=>u(e.id)},M(e.label),11,AC)),64))],512),G(`div`,jC,[K(X5,{id:`architecture`,kicker:`ARCHITECTURE`,title:`Trois couches de tokens`,lead:`Trois collections Figma en cascade : Primitive, Semantic, Component. Chaque couche référence la précédente pour garantir la cohérence multi-marque.`},{default:F(()=>[G(`div`,MC,[G(`article`,NC,[G(`header`,null,[o[2]||=G(`span`,null,`1`,-1),o[3]||=G(`strong`,null,`Primitives`,-1),G(`em`,null,M(P(pC).primitives)+` variables`,1)]),o[4]||=G(`div`,{class:`tk-stage__demo`},[G(`div`,{class:`tk-chips`},[G(`i`,{style:{background:`#0055ff`}}),G(`i`,{style:{background:`#0c1b35`}}),G(`i`,{style:{background:`#f8f9fd`}})]),G(`code`,null,`blue/700 = #0055FF`)],-1),o[5]||=G(`p`,null,` Valeurs brutes, sans signification. Jamais de mode multiple, jamais utilisées directement par un composant. `,-1)]),o[13]||=G(`div`,{class:`tk-flow__link`,"aria-hidden":`true`},[G(`span`,null,`alias`),G(`i`)],-1),G(`article`,PC,[G(`header`,null,[o[6]||=G(`span`,null,`2`,-1),o[7]||=G(`strong`,null,`Semantic`,-1),G(`em`,null,M(P(pC).semantic)+` variables · mode norauto`,1)]),o[8]||=G(`div`,{class:`tk-stage__demo`},[G(`div`,{class:`tk-pill`},[G(`i`,{style:{background:`#0055ff`}}),q(`action/primary`)]),G(`code`,null,`→ blue/700`)],-1),o[9]||=G(`p`,null,` L’intention nommée. C’est ici que le mode multi-marque vivra, sans toucher aux composants. `,-1)]),o[14]||=G(`div`,{class:`tk-flow__link`,"aria-hidden":`true`},[G(`span`,null,`alias`),G(`i`)],-1),G(`article`,FC,[o[11]||=G(`header`,null,[G(`span`,null,`3`),G(`strong`,null,`Components`),G(`em`,null,`un fichier par composant`)],-1),G(`div`,IC,[K(Id,{size:`sm`,label:`Valider`}),o[10]||=G(`code`,null,`button/primary/surface`,-1)]),o[12]||=G(`p`,null,` La propriété précise d’un composant. Hérite toujours du Semantic et n’a jamais son propre mode. `,-1)])]),o[15]||=G(`p`,{class:`tk-rule`},[G(`b`,null,`La règle qui compte.`),q(` Une couleur porteuse de sens (action principale, danger, marque) passe toujours par un token Semantic, jamais directement sur une primitive. C’est ce qui permettra de changer de marque sans toucher un seul composant. `)],-1)]),_:1}),K(X5,{id:`primitives`,kicker:`PRIMITIVES`,title:`Valeurs brutes`,lead:`Échelles de couleur et pool de dimensions. Jamais consommées directement dans un composant : on passe par un token Semantic.`},{default:F(()=>[G(`div`,LC,[(H(!0),U(V,null,z(P(_C),e=>(H(),U(`div`,{key:e.id,class:`tk-scale`},[G(`div`,RC,[G(`strong`,null,M(e.name),1),G(`span`,null,M(e.note),1)]),G(`div`,zC,[(H(!0),U(V,null,z(e.steps,([t,n])=>(H(),U(`button`,{key:t,type:`button`,class:j({"is-selected":f.value?.name===`color/${e.id}/${t}`}),"aria-label":`color/${e.id}/${t} ${n}`,onClick:r=>p(e.id,t,n)},[G(`i`,{style:A({background:n,color:P(RS)(n)})},[f.value?.name===`color/${e.id}/${t}`?(H(),W(P(wc),{key:0})):J(``,!0)],4),G(`small`,null,M(t),1)],10,BC))),128))])]))),128))]),K(US,{token:f.value},null,8,[`token`]),G(`div`,VC,[o[17]||=G(`div`,{class:`tk-pool__head`},[G(`strong`,null,`Pool de dimensions`),G(`span`,null,`dimension/16 est le nombre 16, sans unité ni sens d’usage. Il est réutilisé tel quel pour le spacing, les rayons, les tailles d’icône, les traits et l’opacité ; le build ajoute l’unité.`)],-1),G(`div`,HC,[(H(!0),U(V,null,z(P(wC),e=>(H(),W(w5,{key:e,mono:``},{default:F(()=>[q(M(e),1)]),_:2},1024))),128)),K(w5,null,{default:F(()=>[...o[16]||=[q(`…`,-1)]]),_:1})])])]),_:1}),K(X5,{id:`semantic`,kicker:`SEMANTIC`,title:`Les tokens porteurs de sens`,lead:`Familles d’action, de scène et de feedback, puis dimensions génériques. C’est ici que vivra le mode multi-marque.`},{default:F(()=>[G(`div`,UC,[K($5,{modelValue:m.value,"onUpdate:modelValue":o[0]||=e=>m.value=e,items:h},null,8,[`modelValue`]),m.value===`dimension`?(H(),U(V,{key:1},[G(`section`,JC,[o[19]||=G(`header`,null,[G(`code`,null,`dimension/radius/*`),G(`p`,null,[q(` Échelle de rayons : le nom est la valeur en pixels. Chaque token pointe vers la primitive `),G(`code`,null,`dimension/N`),q(` du pool. `)])],-1),G(`div`,YC,[(H(!0),U(V,null,z(P(wC),e=>(H(),U(`div`,{key:e},[G(`i`,{style:A({borderRadius:`${Math.min(e,32)}px`})},null,4),G(`code`,null,M(e),1)]))),128))])]),o[20]||=G(`p`,{class:`tk-note`},[q(` Les autres groupes Semantic existent pour `),G(`code`,null,`padding-x`),q(`, `),G(`code`,null,`padding-y`),q(`, `),G(`code`,null,`gap`),q(`, `),G(`code`,null,`icon-size`),q(`, `),G(`code`,null,`stroke`),q(` et `),G(`code`,null,`opacity`),q(` (stockée de 0 à 100). `)],-1)],64)):(H(),U(V,{key:0},[(H(!0),U(V,null,z(_.value,e=>(H(),U(`section`,{key:e.id,class:`tk-fam`},[G(`header`,null,[G(`code`,null,M(e.title),1),G(`p`,null,M(e.usage),1)]),G(`ul`,null,[(H(!0),U(V,null,z(e.tokens,e=>(H(),U(`li`,{key:e.name},[G(`button`,{type:`button`,class:j({"is-selected":g.value?.name===e.name}),onClick:t=>g.value=e},[G(`i`,{class:`tk-fam__sw`,style:A({background:P(zS)(e.hex,e.alpha)})},null,4),G(`span`,GC,[G(`code`,null,M(e.name.replace(`color/`,``)),1),G(`small`,null,M(e.role),1)]),G(`span`,KC,[e.alias?(H(),W(w5,{key:0,mono:``,tone:`violet`},{default:F(()=>[q(M(e.alias.replace(`color/`,``)),1)]),_:2},1024)):(H(),W(w5,{key:1},{default:F(()=>[...o[18]||=[q(`valeur directe`,-1)]]),_:1}))]),K(w5,{mono:``},{default:F(()=>[q(M(e.hex),1)]),_:2},1024)],10,WC)]))),128))])]))),128)),K(US,{token:g.value},null,8,[`token`]),G(`p`,qC,` Extrait de `+M(v.value)+` tokens de couleur. Le détail sous la liste donne le contraste sur blanc et sur noir. Les tokens « valeur directe » n’ont pas d’alias vers une primitive. `,1)],64))])]),_:1}),K(X5,{id:`components`,kicker:`COMPONENTS`,title:`Les tokens d’un composant`,lead:`Chaque propriété d’un composant a son token, qui hérite toujours du Semantic. Exemple avec Button.`},{default:F(()=>[G(`div`,XC,[G(`div`,ZC,[K(Id,{size:`lg`,label:`Valider`}),o[21]||=G(`div`,{class:`tk-comp__chain`},[G(`div`,null,[G(`code`,null,`button/primary/surface`),G(`span`,null,`Composant`)]),G(`div`,null,[G(`code`,null,`color/action/primary/surface`),G(`span`,null,`Intention`)]),G(`div`,null,[G(`code`,null,`color/blue/700`),G(`span`,null,`Valeur · #0055FF`)])],-1)]),G(`div`,QC,[G(`section`,$C,[o[22]||=G(`header`,null,[G(`code`,null,`button/primary/*`),G(`p`,null,`Couleurs : un token par propriété et par état, jamais calculé.`)],-1),G(`ul`,null,[(H(!0),U(V,null,z(P(TC),e=>(H(),U(`li`,{key:e.name},[G(`div`,ew,[G(`i`,{class:`tk-fam__sw`,style:A({background:P(zS)(e.hex,e.alpha)})},null,4),G(`span`,tw,[G(`code`,null,M(e.name),1),G(`small`,null,M(e.role),1)]),K(w5,{mono:``,tone:`violet`},{default:F(()=>[q(M(e.alias.replace(`color/`,``)),1)]),_:2},1024)])]))),128))])]),G(`section`,nw,[o[23]||=G(`header`,null,[G(`code`,null,`button/[control]/radius/*`),G(`p`,null,`Dimensions : indexées par taille de contrôle.`)],-1),G(`ul`,null,[(H(!0),U(V,null,z(P(EC),e=>(H(),U(`li`,{key:e.size},[G(`div`,rw,[G(`i`,{class:`tk-fam__sw tk-fam__sw--radius`,style:A({borderRadius:`${e.value/2}px`})},null,4),G(`span`,iw,[G(`code`,null,`button/[control]/radius/`+M(e.size),1),G(`small`,null,`Taille `+M(e.size),1)]),K(w5,{mono:``},{default:F(()=>[q(M(e.value)+` px`,1)]),_:2},1024)])]))),128))])])])])]),_:1}),K(X5,{id:`typo`,kicker:`TYPOGRAPHIE`,title:`Échelle typographique`,lead:`Les styles de texte forment un modèle séparé : une échelle brute de tailles, réexposée en tokens Semantic, puis déclinée en styles de texte Figma nommés par usage.`},{default:F(()=>[G(`div`,aw,[G(`div`,null,[K($5,{modelValue:y.value,"onUpdate:modelValue":o[1]||=e=>y.value=e,items:P(ZS).map(e=>({id:e.id,label:`${e.label} · ${e.id}`}))},null,8,[`modelValue`,`items`]),G(`ul`,ow,[(H(!0),U(V,null,z(P(XS),e=>(H(),U(`li`,{key:e.token},[G(`p`,{style:A({fontSize:`${e.size}px`,fontWeight:P(ZS).find(e=>e.id===y.value)?.weight})},` Partir sans se perdre en route `,4),G(`span`,null,[G(`code`,null,`body/`+M(y.value)+`/`+M(e.token),1),G(`small`,null,M(e.size)+` px · `+M(e.use),1)])]))),128))])]),G(`ul`,sw,[(H(!0),U(V,null,z(P(YS),e=>(H(),U(`li`,{key:e.name},[G(`strong`,null,M(e.name),1),G(`span`,null,M(e.text),1)]))),128))])]),o[24]||=G(`p`,{class:`tk-note`},[q(` Styles fixes : `),G(`code`,null,`{catégorie}/{variante}/{taille}`),q(`. Styles fluides : `),G(`code`,null,`fluid-{catégorie}/{breakpoint}/{variante}/{taille}`),q(`. Pour les styles fluides, 1000 est le Regular et 700 le Bold (axe optique de DM Sans). La couleur d’un texte reste une variable liée au calque, jamais embarquée dans le style. `)],-1)]),_:1}),K(X5,{id:`effets`,kicker:`EFFETS`,title:`Focus et élévations`,lead:`Les effets sont des styles Figma, pas des variables : ils regroupent plusieurs ombres et ne s’aliasent pas.`},{default:F(()=>[G(`div`,cw,[G(`div`,lw,[o[25]||=G(`strong`,null,`Anneaux de focus`,-1),G(`ul`,null,[(H(!0),U(V,null,z(P($S),e=>(H(),U(`li`,{key:e.name},[G(`i`,{style:A({boxShadow:`0 0 0 ${e.gap}px #fff, 0 0 0 ${e.ring}px #9FBFFF`})},null,4),G(`span`,null,[G(`code`,null,M(e.name),1),G(`small`,null,M(e.use)+` · anneau `+M(e.ring)+` px, écart `+M(e.gap)+` px`,1)])]))),128))])]),G(`div`,uw,[o[26]||=G(`strong`,null,`Élévations`,-1),G(`ul`,null,[(H(!0),U(V,null,z(P(QS),e=>(H(),U(`li`,{key:e.name},[G(`i`,{style:A({boxShadow:e.shadow})},null,4),G(`span`,null,[G(`code`,null,M(e.name),1),G(`small`,null,M(e.dp)+` dp · `+M(e.use),1)])]))),128))])])]),o[27]||=G(`p`,{class:`tk-note`},` Les ombres d’élévation sont rendues ici de façon indicative ; les valeurs exactes sont celles des styles Figma. `,-1)]),_:1}),K(X5,{id:`nommage`,kicker:`NOMMAGE`,title:`Règles de nommage`,lead:`Une convention unique, du token primitif au token de composant.`},{default:F(()=>[G(`div`,dw,[o[28]||=G(`span`,{class:`tk-anat__label`},`Anatomie d’un token de dimension`,-1),G(`div`,null,[(H(!0),U(V,null,z(P(tC),(e,t)=>(H(),U(V,{key:t},[t?(H(),U(`i`,fw,`/`)):J(``,!0),G(`span`,null,[G(`code`,null,M(e.seg),1),G(`small`,null,M(e.label),1)])],64))),128))]),o[29]||=G(`p`,null,[G(`code`,null,`[control]`),q(` marque le segment indexé par taille (xxl à sm), par opposition à `),G(`code`,null,`button/primary/surface`),q(` qui est un rôle de couleur sans axe de taille. Un composant n’a qu’un préfixe : les sous-éléments deviennent des segments (`),G(`code`,null,`navbar/item/hover/surface`),q(`). `)],-1)]),G(`ul`,pw,[(H(!0),U(V,null,z(P(eC),e=>(H(),U(`li`,{key:e.title},[G(`div`,null,[G(`strong`,null,M(e.title),1),G(`p`,null,M(e.text),1)]),G(`span`,mw,[K(P(el),{"aria-label":`À éviter`}),G(`code`,null,M(e.bad),1)]),G(`span`,hw,[K(P(wc),{"aria-label":`À faire`}),G(`code`,null,M(e.good),1)])]))),128))])]),_:1}),K(X5,{id:`doc`,kicker:`DOCUMENTATION`,title:`Convention de description`,lead:`Chaque variable est décrite en anglais selon un gabarit fixe : toujours la valeur résolue, l’usage et, pour une couleur, l’accessibilité.`},{default:F(()=>[G(`ul`,gw,[(H(!0),U(V,null,z(P(nC),e=>(H(),U(`li`,{key:e.level},[K(w5,{tone:`blue`},{default:F(()=>[q(M(e.level),1)]),_:2},1024),G(`code`,null,M(e.text),1)]))),128))])]),_:1}),K(X5,{id:`notes`,kicker:`NOTES TECHNIQUES`,title:`À savoir côté code`},{default:F(()=>[G(`div`,_w,[(H(!0),U(V,null,z(P(rC),e=>(H(),U(`details`,{key:e.title,class:`tk-detail`,open:d.value===e.title,onToggle:t=>d.value=t.target.open?e.title:d.value===e.title?null:d.value},[G(`summary`,null,M(e.title),1),G(`p`,yw,M(e.text),1)],40,vw))),128))])]),_:1})])])]))}}),xw=`data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='46.3768'%20height='39.4203'%20viewBox='0%200%2046.3768%2039.4203'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%201'%3e%3cpath%20id='Vector%20105'%20d='M17.9417%2022.5433L30.7985%2037.4849C31.8557%2038.7136%2033.396%2039.4203%2035.017%2039.4203H41.0184C43.1705%2039.4203%2044.3622%2036.926%2043.0099%2035.2517L36.6377%2027.3623C40.0939%2025.3462%2042.2498%2021.6748%2042.3268%2017.6743L42.3758%2015.1259C42.5355%206.81957%2035.8458%200%2027.5379%200H8.47392C5.23957%200%203.5539%203.85006%205.74769%206.22666L11.1304%2012.058H25.0974C28.9096%2012.058%2032%2015.1484%2032%2018.9606C32%2019.2465%2031.7682%2019.4783%2031.4823%2019.4783H19.3479C17.7613%2019.4783%2016.9069%2021.3407%2017.9417%2022.5433Z'%20fill='white'/%3e%3cpath%20id='Vector%20106'%20d='M20.94%2034.7103L9.58888%2021.4673C8.04773%2019.6693%205.1015%2020.7592%205.1015%2023.1273V36.2979C5.1015%2037.7002%206.23361%2038.8396%207.63596%2038.8485L18.9871%2038.921C21.1739%2038.9349%2022.3632%2036.3707%2020.94%2034.7103Z'%20fill='white'/%3e%3c/g%3e%3c/svg%3e`,Sw={class:`sb`},Cw=[`aria-expanded`],ww={key:0,class:`sb__list`,role:`listbox`},Tw=[`aria-selected`,`onMousedown`,`onMouseenter`],Ew={class:`sb__thumb`},Dw={class:`sb__text`},Ow={class:`sb__badge`},kw={key:0,class:`sb__empty`},Aw=L({__name:`SearchBox`,props:{query:{default:``},queryModifiers:{}},emits:ji([`select`],[`update:query`]),setup(e,{emit:t}){let n=Zi(e,`query`),r=t,i=N(),a=N(!1),o=N(0),s=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),c=X(()=>{let e=s(n.value.trim());return e?cx.map(t=>{let n=s(t.label);return{c:t,score:n.startsWith(e)?0:n.includes(e)?1:[t.category,t.description,...t.tags].some(t=>s(t).includes(e))?2:3}}).filter(e=>e.score<3).sort((e,t)=>e.score-t.score).map(e=>e.c):cx}),l=e=>{a.value=!1,i.value?.blur(),r(`select`,e)},u=()=>{o.value=0,a.value=!0},d=e=>{if(e.key===`ArrowDown`)e.preventDefault(),a.value=!0,o.value=(o.value+1)%Math.max(c.value.length,1);else if(e.key===`ArrowUp`)e.preventDefault(),o.value=(o.value-1+c.value.length)%Math.max(c.value.length,1);else if(e.key===`Enter`){let e=c.value[o.value];e&&l(e.id)}else e.key===`Escape`&&(a.value=!1,i.value?.blur())},f=e=>{let t=e.target;(e.key===`/`||e.key===`k`&&(e.metaKey||e.ctrlKey))&&!/input|textarea/i.test(t.tagName)&&(e.preventDefault(),i.value?.focus())};return oi(()=>window.addEventListener(`keydown`,f)),li(()=>window.removeEventListener(`keydown`,f)),(e,t)=>(H(),U(`div`,Sw,[K(P(Gc),{class:`sb__icon`,"aria-hidden":`true`}),er(G(`input`,{ref_key:`input`,ref:i,"onUpdate:modelValue":t[0]||=e=>n.value=e,class:`sb__input`,type:`text`,role:`combobox`,"aria-label":`Rechercher un composant`,"aria-expanded":a.value,autocomplete:`off`,placeholder:`Rechercher un composant…`,onFocus:t[1]||=e=>a.value=!0,onBlur:t[2]||=e=>a.value=!1,onInput:u,onKeydown:d},null,40,Cw),[[Js,n.value]]),t[3]||=G(`kbd`,{class:`sb__kbd`},`/`,-1),a.value?(H(),U(`ul`,ww,[(H(!0),U(V,null,z(c.value,(e,t)=>(H(),U(`li`,{key:e.id,role:`option`,"aria-selected":t===o.value,class:j({"is-highlighted":t===o.value}),onMousedown:Zs(t=>l(e.id),[`prevent`]),onMouseenter:e=>o.value=t},[G(`div`,Ew,[(H(),W(R(e.icon),{"aria-hidden":`true`}))]),G(`div`,Dw,[G(`strong`,null,M(e.label),1),G(`span`,null,M(e.description),1)]),G(`span`,Ow,M(e.category),1),t===o.value?(H(),W(P(jc),{key:0,class:`sb__enter`,"aria-hidden":`true`})):J(``,!0)],42,Tw))),128)),c.value.length?J(``,!0):(H(),U(`li`,kw,`Aucun composant pour « `+M(n.value)+` »`,1))])):J(``,!0)]))}}),jw={class:`dev-shell`},Mw={class:`dev-header`},Nw={class:`dev-header__inner`},Pw={href:`#/`,class:`dev-brand`,"aria-label":`Roadtrip, bibliothèque de composants`},Fw={class:`dev-logo`},Iw=[`src`],Lw=[`aria-current`],Rw={class:`dev-header__crumb is-current`,"aria-current":`page`};rc(L({__name:`App`,setup(e){let t=N(window.location.hash.replace(/^#\//,``)),n=N(``),r=()=>{t.value=window.location.hash.replace(/^#\//,``),window.scrollTo(0,0)};oi(()=>window.addEventListener(`hashchange`,r)),li(()=>window.removeEventListener(`hashchange`,r));let i=X(()=>ox.find(e=>e.contract.name===t.value)),a=e=>{n.value=``,window.location.hash=`#/${e}`};return(e,r)=>(H(),U(`div`,jw,[G(`header`,Mw,[G(`div`,Nw,[G(`a`,Pw,[G(`span`,Fw,[G(`img`,{src:P(xw),alt:``},null,8,Iw)])]),G(`a`,{href:`#/`,class:`dev-header__crumb dev-header__crumb--brand`,"aria-current":i.value?void 0:`page`},` Roadtrip Librairies `,8,Lw),i.value||t.value===`tokens`||t.value===`icons`?(H(),U(V,{key:0},[K(P(Ec),{class:`dev-header__sep`,"aria-hidden":`true`}),G(`span`,Rw,M(i.value?i.value.contract.title:t.value===`icons`?`Icônes`:`Tokens`),1)],64)):J(``,!0),K(Aw,{query:n.value,"onUpdate:query":r[0]||=e=>n.value=e,class:`dev-header__search`,onSelect:a},null,8,[`query`])])]),i.value?(H(),W(s9,{key:i.value.contract.name,entry:i.value},null,8,[`entry`])):t.value===`tokens`?(H(),W(bw,{key:1})):t.value===`icons`?(H(),W(MS,{key:2})):(H(),W(k9,{key:3,query:n.value},null,8,[`query`]))]))}})).mount(`#app`);export{Yt as $,Zs as A,ei as B,Wf as C,Rf as D,Df as E,K as F,I as G,ui as H,L as I,F as J,or as K,Ai as L,W as M,U as N,zf as O,q as P,N as Q,Y as R,dp as S,Tf as T,H as U,oi as V,B as W,je as X,No as Y,Me as Z,Xg as _,j0 as a,Gg as b,U1 as c,$ as d,sn as et,F_ as f,Zg as g,f_ as h,yv as i,M as it,X as j,wf as k,R1 as l,I_ as m,o2 as n,P as nt,w0 as o,P_ as p,sr as q,r2 as r,A as rt,d0 as s,s2 as t,dn as tt,_1 as u,Yg as v,Gf as w,Dg as x,Jg as y,$r as z};
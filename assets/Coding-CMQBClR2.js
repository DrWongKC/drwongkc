import{n as e,r as t,t as n}from"./jsx-runtime-BX5dh3L7.js";import{t as r}from"./react-DpvdKi1d.js";import{t as i}from"./collapse-DG39qwwl.js";import{_ as a,n as o,x as s}from"./index-CZ49s9r8.js";function c(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function l(e,t){if(e==null)return{};var n,r,i=c(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var u=e(((e,t)=>{var n=`[A-Za-z$_][0-9A-Za-z$_]*`,r=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends`.split(`.`),i=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],a=`setInterval.setTimeout.clearInterval.clearTimeout.require.exports.eval.isFinite.isNaN.parseFloat.parseInt.decodeURI.decodeURIComponent.encodeURI.encodeURIComponent.escape.unescape.arguments.this.super.console.window.document.localStorage.module.global`.split(`.`).concat(`Intl.DataView.Number.Math.Date.String.RegExp.Object.Function.Boolean.Error.Symbol.Set.Map.WeakSet.WeakMap.Proxy.Reflect.JSON.Promise.Float64Array.Int16Array.Int32Array.Int8Array.Uint16Array.Uint32Array.Float32Array.Array.Uint8Array.Uint8ClampedArray.ArrayBuffer.BigInt64Array.BigUint64Array.BigInt`.split(`.`),[`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`]);function o(e){return e?typeof e==`string`?e:e.source:null}function s(e){return c(`(?=`,e,`)`)}function c(...e){return e.map(e=>o(e)).join(``)}function l(e){let t=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},o=n,l={begin:`<>`,end:`</>`},u={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,n)=>{let r=e[0].length+e.index,i=e.input[r];i===`<`?n.ignoreMatch():i===`>`&&(t(e,{after:r})||n.ignoreMatch())}},d={$pattern:n,keyword:r,literal:i,built_in:a},f=`[0-9](_?[0-9])*`,p=`\\.(${f})`,m=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,h={className:`number`,variants:[{begin:`(\\b(${m})((${p})|\\.)?|(${p}))[eE][+-]?(${f})\\b`},{begin:`\\b(${m})\\b((${p})\\b|\\.)?|(${p})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},g={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:d,contains:[]},_={begin:"html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,g],subLanguage:`xml`}},v={begin:"css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,g],subLanguage:`css`}},y={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,g]},b={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`,contains:[{className:`type`,begin:`\\{`,end:`\\}`,relevance:0},{className:`variable`,begin:o+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},x=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,_,v,y,h,e.REGEXP_MODE];g.contains=x.concat({begin:/\{/,end:/\}/,keywords:d,contains:[`self`].concat(x)});let S=[].concat(b,g.contains),C=S.concat([{begin:/\(/,end:/\)/,keywords:d,contains:[`self`].concat(S)}]),w={className:`params`,begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:d,contains:C};return{name:`Javascript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:d,exports:{PARAMS_CONTAINS:C},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),{label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,_,v,y,b,h,{begin:c(/[{,\n]\s*/,s(c(/(((\/\/.*$)|(\/\*(\*[^/]|[^*])*\*\/))\s*)*/,o+`\\s*:`))),relevance:0,contains:[{className:`attr`,begin:o+s(`\\s*:`),relevance:0}]},{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,contains:[b,e.REGEXP_MODE,{className:`function`,begin:`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:d,contains:C}]}]},{begin:/,/,relevance:0},{className:``,begin:/\s/,end:/\s*/,skip:!0},{variants:[{begin:l.begin,end:l.end},{begin:u.begin,"on:begin":u.isTrulyOpeningTag,end:u.end}],subLanguage:`xml`,contains:[{begin:u.begin,end:u.end,skip:!0,contains:[`self`]}]}],relevance:0},{className:`function`,beginKeywords:`function`,end:/[{;]/,excludeEnd:!0,keywords:d,contains:[`self`,e.inherit(e.TITLE_MODE,{begin:o}),w],illegal:/%/},{beginKeywords:`while if switch catch for`},{className:`function`,begin:e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,contains:[w,e.inherit(e.TITLE_MODE,{begin:o})]},{variants:[{begin:`\\.`+o},{begin:`\\$`+o}],relevance:0},{className:`class`,beginKeywords:`class`,end:/[{;=]/,excludeEnd:!0,illegal:/[:"[\]]/,contains:[{beginKeywords:`extends`},e.UNDERSCORE_TITLE_MODE]},{begin:/\b(?=constructor)/,end:/[{;]/,excludeEnd:!0,contains:[e.inherit(e.TITLE_MODE,{begin:o}),`self`,w]},{begin:`(get|set)\\s+(?=`+o+`\\()`,end:/\{/,keywords:`get set`,contains:[e.inherit(e.TITLE_MODE,{begin:o}),{begin:/\(\)/},w]},{begin:/\$[(.]/}]}}t.exports=l})),d=e(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(function(t){var r=e[t];typeof r==`object`&&!Object.isFrozen(r)&&n(r)}),e}var r=n;r.default=n;var i=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function a(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function o(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var s=`</span>`,c=e=>!!e.kind,l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=a(e)}openNode(e){if(!c(e))return;let t=e.kind;e.sublanguage||(t=`${this.classPrefix}${t}`),this.span(t)}closeNode(e){c(e)&&(this.buffer+=s)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=class e{constructor(){this.rootNode={children:[]},this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t={kind:e,children:[]};this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},d=class extends u{constructor(e){super(),this.options=e}addKeyword(e,t){e!==``&&(this.openNode(t),this.addText(e),this.closeNode())}addText(e){e!==``&&this.add(e)}addSublanguage(e,t){let n=e.root;n.kind=t,n.sublanguage=!0,this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return!0}};function f(e){return new RegExp(e.replace(/[-/\\^$*+?.()|[\]{}]/g,`\\$&`),`m`)}function p(e){return e?typeof e==`string`?e:e.source:null}function m(...e){return e.map(e=>p(e)).join(``)}function h(...e){return`(`+e.map(e=>p(e)).join(`|`)+`)`}function g(e){return RegExp(e.toString()+`|`).exec(``).length-1}function _(e,t){let n=e&&e.exec(t);return n&&n.index===0}var v=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function y(e,t=`|`){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=v.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],e[0]===`(`&&n++)}return i}).map(e=>`(${e})`).join(t)}var b=/\b\B/,x=`[a-zA-Z]\\w*`,S=`[a-zA-Z_]\\w*`,C=`\\b\\d+(\\.\\d+)?`,w=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,T=`\\b(0b[01]+)`,E=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,D=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=m(t,/.*\b/,e.binary,/\b.*/)),o({className:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},O={begin:`\\\\[\\s\\S]`,relevance:0},k={className:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[O]},A={className:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[O]},j={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},M=function(e,t,n={}){let r=o({className:`comment`,begin:e,end:t,contains:[]},n);return r.contains.push(j),r.contains.push({className:`doctag`,begin:`(?:TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):`,relevance:0}),r},N=M(`//`,`$`),P=M(`/\\*`,`\\*/`),F=M(`#`,`$`),I=Object.freeze({__proto__:null,MATCH_NOTHING_RE:b,IDENT_RE:x,UNDERSCORE_IDENT_RE:S,NUMBER_RE:C,C_NUMBER_RE:w,BINARY_NUMBER_RE:T,RE_STARTERS_RE:E,SHEBANG:D,BACKSLASH_ESCAPE:O,APOS_STRING_MODE:k,QUOTE_STRING_MODE:A,PHRASAL_WORDS_MODE:j,COMMENT:M,C_LINE_COMMENT_MODE:N,C_BLOCK_COMMENT_MODE:P,HASH_COMMENT_MODE:F,NUMBER_MODE:{className:`number`,begin:C,relevance:0},C_NUMBER_MODE:{className:`number`,begin:w,relevance:0},BINARY_NUMBER_MODE:{className:`number`,begin:T,relevance:0},CSS_NUMBER_MODE:{className:`number`,begin:`\\b\\d+(\\.\\d+)?(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?`,relevance:0},REGEXP_MODE:{begin:/(?=\/[^/\n]*\/)/,contains:[{className:`regexp`,begin:/\//,end:/\/[gimuy]*/,illegal:/\n/,contains:[O,{begin:/\[/,end:/\]/,relevance:0,contains:[O]}]}]},TITLE_MODE:{className:`title`,begin:x,relevance:0},UNDERSCORE_TITLE_MODE:{className:`title`,begin:S,relevance:0},METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})}});function L(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function R(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=L,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function z(e,t){Array.isArray(e.illegal)&&(e.illegal=h(...e.illegal))}function B(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function ee(e,t){e.relevance===void 0&&(e.relevance=1)}var V=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],H=`keyword`;function U(e,t,n=H){let r={};return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,U(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,W(n[0],n[1])]})}}function W(e,t){return t?Number(t):+!te(e)}function te(e){return V.includes(e.toLowerCase())}function G(e,{plugins:t}){function n(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(n?`g`:``))}class r{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=g(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=n(y(e),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class i{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new r;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function a(e){let t=new i;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function s(t,r){let i=t;if(t.isCompiled)return i;[B].forEach(e=>e(t,r)),e.compilerExtensions.forEach(e=>e(t,r)),t.__beforeBegin=null,[R,z,ee].forEach(e=>e(t,r)),t.isCompiled=!0;let o=null;if(typeof t.keywords==`object`&&(o=t.keywords.$pattern,delete t.keywords.$pattern),t.keywords&&=U(t.keywords,e.case_insensitive),t.lexemes&&o)throw Error("ERR: Prefer `keywords.$pattern` to `mode.lexemes`, BOTH are not allowed. (see mode reference) ");return o=o||t.lexemes||/\w+/,i.keywordPatternRe=n(o,!0),r&&(t.begin||=/\B|\b/,i.beginRe=n(t.begin),t.endSameAsBegin&&(t.end=t.begin),!t.end&&!t.endsWithParent&&(t.end=/\B|\b/),t.end&&(i.endRe=n(t.end)),i.terminatorEnd=p(t.end)||``,t.endsWithParent&&r.terminatorEnd&&(i.terminatorEnd+=(t.end?`|`:``)+r.terminatorEnd)),t.illegal&&(i.illegalRe=n(t.illegal)),t.contains||=[],t.contains=[].concat(...t.contains.map(function(e){return q(e===`self`?t:e)})),t.contains.forEach(function(e){s(e,i)}),t.starts&&s(t.starts,r),i.matcher=a(i),i}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=o(e.classNameAliases||{}),s(e)}function K(e){return e?e.endsWithParent||K(e.starts):!1}function q(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return o(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:K(e)?o(e,{starts:e.starts?o(e.starts):null}):Object.isFrozen(e)?o(e):e}var J=`10.7.3`;function Y(e){return!!(e||e===``)}function X(e){let t={props:[`language`,`code`,`autodetect`],data:function(){return{detectedLanguage:``,unknownLanguage:!1}},computed:{className(){return this.unknownLanguage?``:`hljs `+this.detectedLanguage},highlighted(){if(!this.autoDetect&&!e.getLanguage(this.language))return console.warn(`The language "${this.language}" you specified could not be found.`),this.unknownLanguage=!0,a(this.code);let t={};return this.autoDetect?(t=e.highlightAuto(this.code),this.detectedLanguage=t.language):(t=e.highlight(this.language,this.code,this.ignoreIllegals),this.detectedLanguage=this.language),t.value},autoDetect(){return!this.language||Y(this.autodetect)},ignoreIllegals(){return!0}},render(e){return e(`pre`,{},[e(`code`,{class:this.className,domProps:{innerHTML:this.highlighted}})])}};return{Component:t,VuePlugin:{install(e){e.component(`highlightjs`,t)}}}}var ne={"after:highlightElement":({el:e,result:t,text:n})=>{let r=re(e);if(!r.length)return;let i=document.createElement(`div`);i.innerHTML=t.value,t.value=ie(r,re(i),n)}};function Z(e){return e.nodeName.toLowerCase()}function re(e){let t=[];return(function e(n,r){for(let i=n.firstChild;i;i=i.nextSibling)i.nodeType===3?r+=i.nodeValue.length:i.nodeType===1&&(t.push({event:`start`,offset:r,node:i}),r=e(i,r),Z(i).match(/br|hr|img|input/)||t.push({event:`stop`,offset:r,node:i}));return r})(e,0),t}function ie(e,t,n){let r=0,i=``,o=[];function s(){return!e.length||!t.length?e.length?e:t:e[0].offset===t[0].offset?t[0].event===`start`?e:t:e[0].offset<t[0].offset?e:t}function c(e){function t(e){return` `+e.nodeName+`="`+a(e.value)+`"`}i+=`<`+Z(e)+[].map.call(e.attributes,t).join(``)+`>`}function l(e){i+=`</`+Z(e)+`>`}function u(e){(e.event===`start`?c:l)(e.node)}for(;e.length||t.length;){let t=s();if(i+=a(n.substring(r,t[0].offset)),r=t[0].offset,t===e){o.reverse().forEach(l);do u(t.splice(0,1)[0]),t=s();while(t===e&&t.length&&t[0].offset===r);o.reverse().forEach(c)}else t[0].event===`start`?o.push(t[0].node):o.pop(),u(t.splice(0,1)[0])}return i+a(n.substr(r))}var ae={},Q=e=>{console.error(e)},oe=(e,...t)=>{console.log(`WARN: ${e}`,...t)},$=(e,t)=>{ae[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),ae[`${e}/${t}`]=!0)},se=a,ce=o,le=Symbol(`nomatch`);t.exports=function(e){let t=Object.create(null),n=Object.create(null),a=[],o=!0,s=/(^(<[^>]+>|\t|)+|\n)/gm,c=`Could not find the language '{}', did you forget to load/include a language module?`,l={disableAutodetect:!0,name:`Plain text`,contains:[]},u={noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,tabReplace:null,useBR:!1,languages:null,__emitter:d};function p(e){return u.noHighlightRe.test(e)}function m(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=u.languageDetectRe.exec(t);if(n){let t=L(n[1]);return t||(oe(c.replace(`{}`,n[1])),oe(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>p(e)||L(e))}function h(e,t,n,r){let i=``,a=``;typeof t==`object`?(i=e,n=t.ignoreIllegals,a=t.language,r=void 0):($(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),$(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),a=e,i=t);let o={code:i,language:a};V(`before:highlight`,o);let s=o.result?o.result:g(o.language,o.code,n,r);return s.code=o.code,V(`after:highlight`,s),s}function g(e,n,r,s){function l(e,t){let n=E.case_insensitive?t[0].toLowerCase():t[0];return Object.prototype.hasOwnProperty.call(e.keywords,n)&&e.keywords[n]}function d(){if(!k.keywords){j.addText(M);return}let e=0;k.keywordPatternRe.lastIndex=0;let t=k.keywordPatternRe.exec(M),n=``;for(;t;){n+=M.substring(e,t.index);let r=l(k,t);if(r){let[e,i]=r;if(j.addText(n),n=``,N+=i,e.startsWith(`_`))n+=t[0];else{let n=E.classNameAliases[e]||e;j.addKeyword(t[0],n)}}else n+=t[0];e=k.keywordPatternRe.lastIndex,t=k.keywordPatternRe.exec(M)}n+=M.substr(e),j.addText(n)}function p(){if(M===``)return;let e=null;if(typeof k.subLanguage==`string`){if(!t[k.subLanguage]){j.addText(M);return}e=g(k.subLanguage,M,!0,A[k.subLanguage]),A[k.subLanguage]=e.top}else e=y(M,k.subLanguage.length?k.subLanguage:null);k.relevance>0&&(N+=e.relevance),j.addSublanguage(e.emitter,e.language)}function m(){k.subLanguage==null?d():p(),M=``}function h(e){return e.className&&j.openNode(E.classNameAliases[e.className]||e.className),k=Object.create(e,{parent:{value:k}}),k}function v(e,t,n){let r=_(e.endRe,n);if(r){if(e[`on:end`]){let n=new i(e);e[`on:end`](t,n),n.isMatchIgnored&&(r=!1)}if(r){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return v(e.parent,t,n)}function b(e){return k.matcher.regexIndex===0?(M+=e[0],1):(I=!0,0)}function x(e){let t=e[0],n=e.rule,r=new i(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,r),r.isMatchIgnored))return b(t);return n&&n.endSameAsBegin&&(n.endRe=f(t)),n.skip?M+=t:(n.excludeBegin&&(M+=t),m(),!n.returnBegin&&!n.excludeBegin&&(M=t)),h(n),n.returnBegin?0:t.length}function S(e){let t=e[0],r=n.substr(e.index),i=v(k,e,r);if(!i)return le;let a=k;a.skip?M+=t:(a.returnEnd||a.excludeEnd||(M+=t),m(),a.excludeEnd&&(M=t));do k.className&&j.closeNode(),!k.skip&&!k.subLanguage&&(N+=k.relevance),k=k.parent;while(k!==i.parent);return i.starts&&(i.endSameAsBegin&&(i.starts.endRe=i.endRe),h(i.starts)),a.returnEnd?0:t.length}function C(){let e=[];for(let t=k;t!==E;t=t.parent)t.className&&e.unshift(t.className);e.forEach(e=>j.openNode(e))}let w={};function T(t,i){let a=i&&i[0];if(M+=t,a==null)return m(),0;if(w.type===`begin`&&i.type===`end`&&w.index===i.index&&a===``){if(M+=n.slice(i.index,i.index+1),!o){let t=Error(`0 width match regex`);throw t.languageName=e,t.badRule=w.rule,t}return 1}if(w=i,i.type===`begin`)return x(i);if(i.type===`illegal`&&!r){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(k.className||`<unnamed>`)+`"`);throw e.mode=k,e}if(i.type===`end`){let e=S(i);if(e!==le)return e}if(i.type===`illegal`&&a===``)return 1;if(F>1e5&&F>i.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return M+=a,a.length}let E=L(e);if(!E)throw Q(c.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let D=G(E,{plugins:a}),O=``,k=s||D,A={},j=new u.__emitter(u);C();let M=``,N=0,P=0,F=0,I=!1;try{for(k.matcher.considerAll();;){F++,I?I=!1:k.matcher.considerAll(),k.matcher.lastIndex=P;let e=k.matcher.exec(n);if(!e)break;let t=T(n.substring(P,e.index),e);P=e.index+t}return T(n.substr(P)),j.closeAllNodes(),j.finalize(),O=j.toHTML(),{relevance:Math.floor(N),value:O,language:e,illegal:!1,emitter:j,top:k}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{illegal:!0,illegalBy:{msg:t.message,context:n.slice(P-100,P+100),mode:t.mode},sofar:O,relevance:0,value:se(n),emitter:j};if(o)return{illegal:!1,relevance:0,value:se(n),emitter:j,language:e,top:k,errorRaised:t};throw t}}function v(e){let t={relevance:0,emitter:new u.__emitter(u),value:se(e),illegal:!1,top:l};return t.emitter.addText(e),t}function y(e,n){n=n||u.languages||Object.keys(t);let r=v(e),i=n.filter(L).filter(z).map(t=>g(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(L(e.language).supersetOf===t.language)return 1;if(L(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.second_best=o,s}function b(e){return u.tabReplace||u.useBR?e.replace(s,e=>e===`
`?u.useBR?`<br>`:e:u.tabReplace?e.replace(/\t/g,u.tabReplace):e):e}function x(e,t,r){let i=t?n[t]:r;e.classList.add(`hljs`),i&&e.classList.add(i)}let S={"before:highlightElement":({el:e})=>{u.useBR&&(e.innerHTML=e.innerHTML.replace(/\n/g,``).replace(/<br[ /]*>/g,`
`))},"after:highlightElement":({result:e})=>{u.useBR&&(e.value=e.value.replace(/\n/g,`<br>`))}},C=/^(<[^>]+>|\t)+/gm,w={"after:highlightElement":({result:e})=>{u.tabReplace&&(e.value=e.value.replace(C,e=>e.replace(/\t/g,u.tabReplace)))}};function T(e){let t=null,n=m(e);if(p(n))return;V(`before:highlightElement`,{el:e,language:n}),t=e;let r=t.textContent,i=n?h(r,{language:n,ignoreIllegals:!0}):y(r);V(`after:highlightElement`,{el:e,result:i,text:r}),e.innerHTML=i.value,x(e,n,i.language),e.result={language:i.language,re:i.relevance,relavance:i.relevance},i.second_best&&(e.second_best={language:i.second_best.language,re:i.second_best.relevance,relavance:i.second_best.relevance})}function E(e){e.useBR&&($(`10.3.0`,`'useBR' will be removed entirely in v11.0`),$(`10.3.0`,`Please see https://github.com/highlightjs/highlight.js/issues/2559`)),u=ce(u,e)}let D=()=>{D.called||(D.called=!0,$(`10.6.0`,`initHighlighting() is deprecated.  Use highlightAll() instead.`),document.querySelectorAll(`pre code`).forEach(T))};function O(){$(`10.6.0`,`initHighlightingOnLoad() is deprecated.  Use highlightAll() instead.`),k=!0}let k=!1;function A(){document.readyState===`loading`?k=!0:document.querySelectorAll(`pre code`).forEach(T)}function j(){k&&A()}typeof window<`u`&&window.addEventListener&&window.addEventListener(`DOMContentLoaded`,j,!1);function M(n,r){let i=null;try{i=r(e)}catch(e){if(Q(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)Q(e);else throw e;i=l}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&R(i.aliases,{languageName:n})}function N(e){delete t[e];for(let t of Object.keys(n))n[t]===e&&delete n[t]}function P(){return Object.keys(t)}function F(e){$(`10.4.0`,`requireLanguage will be removed entirely in v11.`),$(`10.4.0`,`Please see https://github.com/highlightjs/highlight.js/pull/2844`);let t=L(e);if(t)return t;throw Error(`The '{}' language is required, but not loaded.`.replace(`{}`,e))}function L(e){return e=(e||``).toLowerCase(),t[e]||t[n[e]]}function R(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{n[e.toLowerCase()]=t})}function z(e){let t=L(e);return t&&!t.disableAutodetect}function B(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function ee(e){B(e),a.push(e)}function V(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function H(e){return $(`10.2.0`,`fixMarkup will be removed entirely in v11.0`),$(`10.2.0`,`Please see https://github.com/highlightjs/highlight.js/issues/2534`),b(e)}function U(e){return $(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),$(`10.7.0`,`Please use highlightElement now.`),T(e)}Object.assign(e,{highlight:h,highlightAuto:y,highlightAll:A,fixMarkup:H,highlightElement:T,highlightBlock:U,configure:E,initHighlighting:D,initHighlightingOnLoad:O,registerLanguage:M,unregisterLanguage:N,listLanguages:P,getLanguage:L,registerAliases:R,requireLanguage:F,autoDetection:z,inherit:ce,addPlugin:ee,vuePlugin:X(e).VuePlugin}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=J;for(let e in I)typeof I[e]==`object`&&r(I[e]);return Object.assign(e,I),e.addPlugin(S),e.addPlugin(ne),e.addPlugin(w),e}({})})),f=e(((e,t)=>{(function(){var e=t===void 0?function(){return this||(0,eval)(`this`)}():t.exports=i;e.format=i,e.vsprintf=r,typeof console<`u`&&typeof console.log==`function`&&(e.printf=n);function n(){console.log(i.apply(null,arguments))}function r(e,t){return i.apply(null,[e].concat(t))}function i(e){for(var t=1,n=[].slice.call(arguments),r=0,i=e.length,a=``,o,s=!1,c,l,u=!1,d,f=function(){return n[t++]},p=function(){for(var t=``;/\d/.test(e[r]);)t+=e[r++],o=e[r];return t.length>0?parseInt(t):null};r<i;++r)if(o=e[r],s)switch(s=!1,o==`.`?(u=!1,o=e[++r]):o==`0`&&e[r+1]==`.`?(u=!0,r+=2,o=e[r]):u=!0,d=p(),o){case`b`:a+=parseInt(f(),10).toString(2);break;case`c`:c=f(),typeof c==`string`||c instanceof String?a+=c:a+=String.fromCharCode(parseInt(c,10));break;case`d`:a+=parseInt(f(),10);break;case`f`:l=String(parseFloat(f()).toFixed(d||6)),a+=u?l:l.replace(/^0/,``);break;case`j`:a+=JSON.stringify(f());break;case`o`:a+=`0`+parseInt(f(),10).toString(8);break;case`s`:a+=f();break;case`x`:a+=`0x`+parseInt(f(),10).toString(16);break;case`X`:a+=`0x`+parseInt(f(),10).toString(16).toUpperCase();break;default:a+=o}else o===`%`?s=!0:a+=o;return a}})()})),p=e(((e,t)=>{var n=f(),r=i(Error);t.exports=r,r.eval=i(EvalError),r.range=i(RangeError),r.reference=i(ReferenceError),r.syntax=i(SyntaxError),r.type=i(TypeError),r.uri=i(URIError),r.create=i;function i(e){return t.displayName=e.displayName||e.name,t;function t(t){return t&&=n.apply(null,arguments),new e(t)}}})),m=e((e=>{var t=d(),n=p();e.highlight=i,e.highlightAuto=a,e.registerLanguage=o,e.listLanguages=s,e.registerAlias=c,l.prototype.addText=m,l.prototype.addKeyword=u,l.prototype.addSublanguage=f,l.prototype.openNode=h,l.prototype.closeNode=g,l.prototype.closeAllNodes=v,l.prototype.finalize=v,l.prototype.toHTML=_;var r=`hljs-`;function i(e,i,a){var o=t.configure({}),s=(a||{}).prefix,c;if(typeof e!=`string`)throw n("Expected `string` for name, got `%s`",e);if(!t.getLanguage(e))throw n("Unknown language: `%s` is not registered",e);if(typeof i!=`string`)throw n("Expected `string` for value, got `%s`",i);if(s??=r,t.configure({__emitter:l,classPrefix:s}),c=t.highlight(i,{language:e,ignoreIllegals:!0}),t.configure(o||{}),c.errorRaised)throw c.errorRaised;return{relevance:c.relevance,language:c.language,value:c.emitter.rootNode.children}}function a(e,a){var o=a||{},s=o.subset||t.listLanguages(),c=o.prefix,l=s.length,u=-1,d,f,p,m;if(c??=r,typeof e!=`string`)throw n("Expected `string` for value, got `%s`",e);for(f={relevance:0,language:null,value:[]},d={relevance:0,language:null,value:[]};++u<l;)m=s[u],t.getLanguage(m)&&(p=i(m,e,a),p.language=m,p.relevance>f.relevance&&(f=p),p.relevance>d.relevance&&(f=d,d=p));return f.language&&(d.secondBest=f),d}function o(e,n){t.registerLanguage(e,n)}function s(){return t.listLanguages()}function c(e,n){var r=e,i;for(i in n&&(r={},r[e]=n),r)t.registerAliases(r[i],{languageName:i})}function l(e){this.options=e,this.rootNode={children:[]},this.stack=[this.rootNode]}function u(e,t){this.openNode(t),this.addText(e),this.closeNode()}function f(e,t){var n=this.stack,r=n[n.length-1],i=e.rootNode.children,a=t?{type:`element`,tagName:`span`,properties:{className:[t]},children:i}:i;r.children=r.children.concat(a)}function m(e){var t=this.stack,n,r;e!==``&&(n=t[t.length-1],r=n.children[n.children.length-1],r&&r.type===`text`?r.value+=e:n.children.push({type:`text`,value:e}))}function h(e){var t=this.stack,n=this.options.classPrefix+e,r=t[t.length-1],i={type:`element`,tagName:`span`,properties:{className:[n]},children:[]};r.children.push(i),t.push(i)}function g(){this.stack.pop()}function _(){return``}function v(){}})),h=t(r());function g(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function _(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?g(Object(n),!0).forEach(function(t){a(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):g(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function v(e){var t=e.length;if(t===0||t===1)return e;if(t===2)return[e[0],e[1],`${e[0]}.${e[1]}`,`${e[1]}.${e[0]}`];if(t===3)return[e[0],e[1],e[2],`${e[0]}.${e[1]}`,`${e[0]}.${e[2]}`,`${e[1]}.${e[0]}`,`${e[1]}.${e[2]}`,`${e[2]}.${e[0]}`,`${e[2]}.${e[1]}`,`${e[0]}.${e[1]}.${e[2]}`,`${e[0]}.${e[2]}.${e[1]}`,`${e[1]}.${e[0]}.${e[2]}`,`${e[1]}.${e[2]}.${e[0]}`,`${e[2]}.${e[0]}.${e[1]}`,`${e[2]}.${e[1]}.${e[0]}`];if(t>=4)return[e[0],e[1],e[2],e[3],`${e[0]}.${e[1]}`,`${e[0]}.${e[2]}`,`${e[0]}.${e[3]}`,`${e[1]}.${e[0]}`,`${e[1]}.${e[2]}`,`${e[1]}.${e[3]}`,`${e[2]}.${e[0]}`,`${e[2]}.${e[1]}`,`${e[2]}.${e[3]}`,`${e[3]}.${e[0]}`,`${e[3]}.${e[1]}`,`${e[3]}.${e[2]}`,`${e[0]}.${e[1]}.${e[2]}`,`${e[0]}.${e[1]}.${e[3]}`,`${e[0]}.${e[2]}.${e[1]}`,`${e[0]}.${e[2]}.${e[3]}`,`${e[0]}.${e[3]}.${e[1]}`,`${e[0]}.${e[3]}.${e[2]}`,`${e[1]}.${e[0]}.${e[2]}`,`${e[1]}.${e[0]}.${e[3]}`,`${e[1]}.${e[2]}.${e[0]}`,`${e[1]}.${e[2]}.${e[3]}`,`${e[1]}.${e[3]}.${e[0]}`,`${e[1]}.${e[3]}.${e[2]}`,`${e[2]}.${e[0]}.${e[1]}`,`${e[2]}.${e[0]}.${e[3]}`,`${e[2]}.${e[1]}.${e[0]}`,`${e[2]}.${e[1]}.${e[3]}`,`${e[2]}.${e[3]}.${e[0]}`,`${e[2]}.${e[3]}.${e[1]}`,`${e[3]}.${e[0]}.${e[1]}`,`${e[3]}.${e[0]}.${e[2]}`,`${e[3]}.${e[1]}.${e[0]}`,`${e[3]}.${e[1]}.${e[2]}`,`${e[3]}.${e[2]}.${e[0]}`,`${e[3]}.${e[2]}.${e[1]}`,`${e[0]}.${e[1]}.${e[2]}.${e[3]}`,`${e[0]}.${e[1]}.${e[3]}.${e[2]}`,`${e[0]}.${e[2]}.${e[1]}.${e[3]}`,`${e[0]}.${e[2]}.${e[3]}.${e[1]}`,`${e[0]}.${e[3]}.${e[1]}.${e[2]}`,`${e[0]}.${e[3]}.${e[2]}.${e[1]}`,`${e[1]}.${e[0]}.${e[2]}.${e[3]}`,`${e[1]}.${e[0]}.${e[3]}.${e[2]}`,`${e[1]}.${e[2]}.${e[0]}.${e[3]}`,`${e[1]}.${e[2]}.${e[3]}.${e[0]}`,`${e[1]}.${e[3]}.${e[0]}.${e[2]}`,`${e[1]}.${e[3]}.${e[2]}.${e[0]}`,`${e[2]}.${e[0]}.${e[1]}.${e[3]}`,`${e[2]}.${e[0]}.${e[3]}.${e[1]}`,`${e[2]}.${e[1]}.${e[0]}.${e[3]}`,`${e[2]}.${e[1]}.${e[3]}.${e[0]}`,`${e[2]}.${e[3]}.${e[0]}.${e[1]}`,`${e[2]}.${e[3]}.${e[1]}.${e[0]}`,`${e[3]}.${e[0]}.${e[1]}.${e[2]}`,`${e[3]}.${e[0]}.${e[2]}.${e[1]}`,`${e[3]}.${e[1]}.${e[0]}.${e[2]}`,`${e[3]}.${e[1]}.${e[2]}.${e[0]}`,`${e[3]}.${e[2]}.${e[0]}.${e[1]}`,`${e[3]}.${e[2]}.${e[1]}.${e[0]}`]}var y={};function b(e){if(e.length===0||e.length===1)return e;var t=e.join(`.`);return y[t]||(y[t]=v(e)),y[t]}function x(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0;return b(e.filter(function(e){return e!==`token`})).reduce(function(e,t){return _(_({},e),n[t])},t)}function S(e){return e.join(` `)}function C(e,t){var n=0;return function(r){return n+=1,r.map(function(r,i){return w({node:r,stylesheet:e,useInlineStyles:t,key:`code-segment-${n}-${i}`})})}}function w(e){var t=e.node,n=e.stylesheet,r=e.style,i=r===void 0?{}:r,a=e.useInlineStyles,s=e.key,c=t.properties,l=t.type,u=t.tagName,d=t.value;if(l===`text`)return d;if(u){var f=C(n,a),p;if(!a)p=_(_({},c),{},{className:S(c.className)});else{var m=Object.keys(n).reduce(function(e,t){return t.split(`.`).forEach(function(t){e.includes(t)||e.push(t)}),e},[]),g=c.className&&c.className.includes(`token`)?[`token`]:[],v=c.className&&g.concat(c.className.filter(function(e){return!m.includes(e)}));p=_(_({},c),{},{className:S(v)||void 0,style:x(c.className,Object.assign({},c.style,i),n)})}var y=f(t.children);return h.createElement(u,o({key:s},p),y)}}var T=(function(e,t){return e.listLanguages().indexOf(t)!==-1}),E=[`language`,`children`,`style`,`customStyle`,`codeTagProps`,`useInlineStyles`,`showLineNumbers`,`showInlineLineNumbers`,`startingLineNumber`,`lineNumberContainerStyle`,`lineNumberStyle`,`wrapLines`,`wrapLongLines`,`lineProps`,`renderer`,`PreTag`,`CodeTag`,`code`,`astGenerator`];function D(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function O(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?D(Object(n),!0).forEach(function(t){a(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):D(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var k=/\n/g;function A(e){return e.match(k)}function j(e){var t=e.lines,n=e.startingLineNumber,r=e.style;return t.map(function(e,t){var i=t+n;return h.createElement(`span`,{key:`line-${t}`,className:`react-syntax-highlighter-line-number`,style:typeof r==`function`?r(i):r},`${i}
`)})}function M(e){var t=e.codeString,n=e.codeStyle,r=e.containerStyle,i=r===void 0?{float:`left`,paddingRight:`10px`}:r,a=e.numberStyle,o=a===void 0?{}:a,s=e.startingLineNumber;return h.createElement(`code`,{style:Object.assign({},n,i)},j({lines:t.replace(/\n$/,``).split(`
`),style:o,startingLineNumber:s}))}function N(e){return`${e.toString().length}.25em`}function P(e,t){return{type:`element`,tagName:`span`,properties:{key:`line-number--${e}`,className:[`comment`,`linenumber`,`react-syntax-highlighter-line-number`],style:t},children:[{type:`text`,value:e}]}}function F(e,t,n){var r={display:`inline-block`,minWidth:N(n),paddingRight:`1em`,textAlign:`right`,userSelect:`none`},i=typeof e==`function`?e(t):e;return O(O({},r),i)}function I(e){var t=e.children,n=e.lineNumber,r=e.lineNumberStyle,i=e.largestLineNumber,a=e.showInlineLineNumbers,o=e.lineProps,c=o===void 0?{}:o,l=e.className,u=l===void 0?[]:l,d=e.showLineNumbers,f=e.wrapLongLines,p=e.wrapLines,m=p!==void 0&&p?O({},typeof c==`function`?c(n):c):{};if(m.className=m.className?[].concat(s(m.className.trim().split(/\s+/)),s(u)):u,n&&a){var h=F(r,n,i);t.unshift(P(n,h))}return f&d&&(m.style=O({display:`flex`},m.style)),{type:`element`,tagName:`span`,properties:m,children:t}}function L(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];e.length===void 0&&(e=[e]);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===`text`)n.push(I({children:[i],className:s(new Set(t))}));else if(i.children){var a=t.concat(i.properties?.className||[]);L(i.children,a).forEach(function(e){return n.push(e)})}}return n}function R(e,t,n,r,i,a,o,s,c){var l,u=L(e.value),d=[],f=-1,p=0;function m(e,a){return I({children:e,lineNumber:a,lineNumberStyle:s,largestLineNumber:o,showInlineLineNumbers:i,lineProps:n,className:arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],showLineNumbers:r,wrapLongLines:c,wrapLines:t})}function h(e,t){if(r&&t&&i){var n=F(s,t,o);e.unshift(P(t,n))}return e}function g(e,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];return t||r.length>0?m(e,n,r):h(e,n)}for(var _=function(){var e=u[p],t=e.children[0].value;if(A(t)){var n=t.split(`
`);n.forEach(function(t,i){var o=r&&d.length+a,s={type:`text`,value:`${t}
`};if(i===0){var c=g(u.slice(f+1,p).concat(I({children:[s],className:e.properties.className})),o);d.push(c)}else if(i===n.length-1){var l=u[p+1]&&u[p+1].children&&u[p+1].children[0],m={type:`text`,value:`${t}`};if(l){var h=I({children:[m],className:e.properties.className});u.splice(p+1,0,h)}else{var _=g([m],o,e.properties.className);d.push(_)}}else{var v=g([s],o,e.properties.className);d.push(v)}}),f=p}p++};p<u.length;)_();if(f!==u.length-1){var v=u.slice(f+1,u.length);if(v&&v.length){var y=g(v,r&&d.length+a);d.push(y)}}return t?d:(l=[]).concat.apply(l,d)}function z(e){var t=e.rows,n=e.stylesheet,r=e.useInlineStyles;return t.map(function(e,t){return w({node:e,stylesheet:n,useInlineStyles:r,key:`code-segment-${t}`})})}function B(e){return e&&e.highlightAuto!==void 0}function ee(e){var t=e.astGenerator,n=e.language,r=e.code,i=e.defaultCodeValue;if(B(t)){var a=T(t,n);return n===`text`?{value:i,language:`text`}:a?t.highlight(n,r):t.highlightAuto(r)}try{return n&&n!==`text`?{value:t.highlight(r,n)}:{value:i}}catch{return{value:i}}}function V(e,t){return function(n){var r=n.language,i=n.children,a=n.style,o=a===void 0?t:a,s=n.customStyle,c=s===void 0?{}:s,u=n.codeTagProps,d=u===void 0?{className:r?`language-${r}`:void 0,style:O(O({},o[`code[class*="language-"]`]),o[`code[class*="language-${r}"]`])}:u,f=n.useInlineStyles,p=f===void 0||f,m=n.showLineNumbers,g=m!==void 0&&m,_=n.showInlineLineNumbers,v=_===void 0||_,y=n.startingLineNumber,b=y===void 0?1:y,x=n.lineNumberContainerStyle,S=n.lineNumberStyle,C=S===void 0?{}:S,w=n.wrapLines,T=n.wrapLongLines,D=T!==void 0&&T,k=n.lineProps,A=k===void 0?{}:k,j=n.renderer,N=n.PreTag,P=N===void 0?`pre`:N,F=n.CodeTag,I=F===void 0?`code`:F,L=n.code,V=L===void 0?(Array.isArray(i)?i[0]:i)||``:L,H=n.astGenerator,U=l(n,E);H||=e;var W=g?h.createElement(M,{containerStyle:x,codeStyle:d.style||{},numberStyle:C,startingLineNumber:b,codeString:V}):null,te=o.hljs||o[`pre[class*="language-"]`]||{backgroundColor:`#fff`},G=B(H)?`hljs`:`prismjs`,K=p?Object.assign({},U,{style:Object.assign({},te,c)}):Object.assign({},U,{className:U.className?`${G} ${U.className}`:G,style:Object.assign({},c)});if(d.style=O(D?{whiteSpace:`pre-wrap`}:{whiteSpace:`pre`},d.style),!H)return h.createElement(P,K,W,h.createElement(I,d,V));(w===void 0&&j||D)&&(w=!0),j||=z;var q=[{type:`text`,value:V}],J=ee({astGenerator:H,language:r,code:V,defaultCodeValue:q});J.language===null&&(J.value=q);var Y=b+(V.match(/\n/g)?.length??0),X=R(J,w,A,g,v,b,Y,C,D);return h.createElement(P,K,h.createElement(I,d,!v&&W,j({rows:X,stylesheet:o,useInlineStyles:p})))}}var H=t(m()),U=V(H.default,{});U.registerLanguage=H.registerLanguage;var W=t(u()).default,te={hljs:{display:`block`,overflowX:`auto`,padding:`0.5em`,background:`#fdf6e3`,color:`#657b83`},"hljs-comment":{color:`#93a1a1`},"hljs-quote":{color:`#93a1a1`},"hljs-keyword":{color:`#859900`},"hljs-selector-tag":{color:`#859900`},"hljs-addition":{color:`#859900`},"hljs-number":{color:`#2aa198`},"hljs-string":{color:`#2aa198`},"hljs-meta .hljs-meta-string":{color:`#2aa198`},"hljs-literal":{color:`#2aa198`},"hljs-doctag":{color:`#2aa198`},"hljs-regexp":{color:`#2aa198`},"hljs-title":{color:`#268bd2`},"hljs-section":{color:`#268bd2`},"hljs-name":{color:`#268bd2`},"hljs-selector-id":{color:`#268bd2`},"hljs-selector-class":{color:`#268bd2`},"hljs-attribute":{color:`#b58900`},"hljs-attr":{color:`#b58900`},"hljs-variable":{color:`#b58900`},"hljs-template-variable":{color:`#b58900`},"hljs-class .hljs-title":{color:`#b58900`},"hljs-type":{color:`#b58900`},"hljs-symbol":{color:`#cb4b16`},"hljs-bullet":{color:`#cb4b16`},"hljs-subst":{color:`#cb4b16`},"hljs-meta":{color:`#cb4b16`},"hljs-meta .hljs-keyword":{color:`#cb4b16`},"hljs-selector-attr":{color:`#cb4b16`},"hljs-selector-pseudo":{color:`#cb4b16`},"hljs-link":{color:`#cb4b16`},"hljs-built_in":{color:`#dc322f`},"hljs-deletion":{color:`#dc322f`},"hljs-formula":{background:`#eee8d5`},"hljs-emphasis":{fontStyle:`italic`},"hljs-strong":{fontWeight:`bold`}},G=n();U.registerLanguage(`javascript`,W);var{Panel:K}=i,q=te,J={border:`3.75px dashed #b8cfb3`,borderRadius:`8px`,padding:`16px`},Y=()=>(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h2`,{className:`heading`,children:`HackerRank Exercises`}),(0,G.jsxs)(`p`,{children:[(0,G.jsx)(`img`,{height:`19`,width:`19`,src:`https://img.icons8.com/ios-filled/100/github.png`,alt:`GitHub`,style:{transform:`translateY(4px)`,backgroundColor:`white`,borderRadius:`50%`}}),` `,`GitHub:`,` `,(0,G.jsx)(`a`,{href:`https://github.com/DrWongKC/2026-ReactJS-HackerRank-Problem-Solving-Practise/tree/main/src/Medium%20Difficulty`,children:`2026-ReactJS-HackerRank-Problem-Solving-Practise`})]}),(0,G.jsx)(`p`,{className:`paragraph`,children:`Look through to see firsthand the exact approach I use to address each challenge:`}),(0,G.jsx)(`div`,{children:(0,G.jsxs)(i,{accordion:!0,bordered:!1,children:[(0,G.jsx)(K,{header:`(Completed) Blog Post [Data Handling]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Completed) Blog Post [Data Handling]`}),(0,G.jsx)(`p`,{children:`Your task is to create a React application called "Blog Post" that allows users to create, display, and delete blog posts. The application requirements are detailed below, and the finished application must pass all of the unit tests.`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`The "Blog Post" component should have two input fields: one for the post title and another for the post description (textarea).`}),(0,G.jsx)(`li`,{children:`The application should display a "Create" button that, when clicked, adds a new blog post to the list of existing posts.`}),(0,G.jsx)(`li`,{children:`The "Create" button should only add a post if both the title and description fields have values. If either field is empty, the button should not create a post.`}),(0,G.jsx)(`li`,{children:`Once a post is successfully created, both the title and description fields should be cleared.`}),(0,G.jsx)(`li`,{children:`The list of created blog posts should be displayed in grid layout, with each post appearing inside a box.`}),(0,G.jsxs)(`li`,{children:[`Each box should include:`,(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`The post's title.`}),(0,G.jsx)(`li`,{children:`The post's description`}),(0,G.jsx)(`li`,{children:`A "Delete" button to remove the specific post from the list.`})]})]})]}),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`h5`,{children:`Home.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { useState } from "react";
import Input from "./Input";
import PostDisplay from "./PostDisplay";

function Home() {
  const [count, setCount] = useState(1);
  const [blogPosts, setBlogPosts] = useState([]);

  return (
    <div className="text-center ma-20">
      <div className="mb-20">
        <Input
          count={count}
          setCount={setCount}
          blogPosts={blogPosts}
          setBlogPosts={setBlogPosts}
        />
      </div>
      <div className="posts-section">
        <PostDisplay blogPosts={blogPosts} setBlogPosts={setBlogPosts} />
      </div>
    </div>
  );
}

export default Home;`}),(0,G.jsx)(`h5`,{children:`Input.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { useState } from "react";

function Input({ setCount, count, setBlogPosts, blogPosts }) {
  const [inputTitle, setInputTitle] = useState("");
  const [inputDescription, setInputDescription] = useState("");

  function handleTitle(e) {
    setInputTitle(e.target.value);
  }

  function handleDescription(e) {
    setInputDescription(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (inputTitle == "" || inputDescription == "") {
    } else {
      setCount(count + 1);
      setBlogPosts([
        ...blogPosts,
        {
          id: count,
          title: inputTitle,
          description: inputDescription,
        },
      ]);
    }

    setInputTitle("");
    setInputDescription("");
  }

  return (
    <>
      <div className="layout-column justify-content-center align-items-center">
        <input
          className="w-100"
          type="text"
          placeholder="Enter Title"
          value={inputTitle}
          onChange={handleTitle}
          data-testid="title-input"
        />
        <textarea
          className="mt-10 w-100"
          placeholder="Enter Description"
          value={inputDescription}
          onChange={handleDescription}
          data-testid="description-input"
        />
      </div>
      <button
        data-testid="create-button"
        className="mt-10"
        onClick={handleSubmit}
      >
        Create Post
      </button>
    </>
  );
}

export default Input;`}),(0,G.jsx)(`h5`,{children:`PostDisplay.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`function PostDisplay({ blogPosts, setBlogPosts }) {
  function deleteBlogPost(id) {
    setBlogPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== id),
    );
  }

  return (
    <div data-testid="posts-container" className="flex wrap gap-10">
      {blogPosts.map((blogPost) => (
        <div key={blogPost.id} className="post-box">
          <h3>{blogPost.title + blogPost.id}</h3>
          <p>{blogPost.description}</p>
          <button onClick={() => deleteBlogPost(blogPost.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default PostDisplay;`})]})]})},`1`),(0,G.jsx)(K,{header:`(Completed) Contact Form [Forms]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Completed) Contact Form [Forms]`}),(0,G.jsx)(`p`,{children:`You need to create a simple React application called "Contact Form" that collects user information and displays it below the form upon submission. This task will help you practice handling form inputs, validation, and conditional rendering in React.`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`Form Structure:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`The form should have the following fields:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Name: Text input for the user's name.`}),(0,G.jsx)(`li`,{children:`Email: Text input for the user's email address.`}),(0,G.jsx)(`li`,{children:`Message: Textarea for the user's message.`})]})]}),(0,G.jsx)(`li`,{children:`Form Submission:`}),(0,G.jsx)(`ul`,{children:(0,G.jsx)(`li`,{children:`There should be a "Submit" button to submit the form.`})}),(0,G.jsx)(`li`,{children:`Form Validation:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Validate that none of the fields are empty upon submission.`}),(0,G.jsx)(`li`,{children:`If any field is empty, display an error message: "All fields are required." The forms hould not be submitted.`})]}),(0,G.jsx)(`li`,{children:`Displaying Submitted Data:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`If the form is successfully submitted, display the entered information below the form.`}),(0,G.jsx)(`li`,{children:`Clear the input fields after a successful submission.`})]})]}),(0,G.jsx)(`h5`,{children:`ContactForm.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { useState } from "react";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedData, setSubmittedData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add logic to validate inputs and display submitted data
    // HINT: You can use the setError function
    // Real-time validation
    if (name == "" || email == "" || message == "") {
      setError("All fields are required.");
    } else {
      // HINT: You can use the setSubmittedData function as below
      // setSubmittedData({ name, email, message });
      setSubmittedData({ name, email, message });
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <>
      <div className="App">
        <h1>Contact Form</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            data-testid="name-input"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            data-testid="email-input"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message"
            data-testid="message-input"
          />
          <button type="submit" data-testid="submit-button">
            Submit
          </button>
        </form>
        {error && (
          <p data-testid="error-message" className="error">
            {error}
          </p>
        )}
        {submittedData && (
          <div data-testid="submitted-data" className="submitted-data">
            <h2>Submitted Information</h2>
            <p>
              <strong>Name:</strong> {submittedData.name}
            </p>
            <p>
              <strong>Email:</strong> {submittedData.email}
            </p>
            <p>
              <strong>Message:</strong> {submittedData.message}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default ContactForm;
`})]})},`2`),(0,G.jsx)(K,{header:`(Completed) CryptoRank Exchange [Data Handling]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Completed) CryptoRank Exchange [Data Handling]`}),(0,G.jsx)(`p`,{children:`Develop a React application called "CryptoRank Exchange" to estimate the number of cryptocurrency coins a user can receive based on an entered amount of fiat currency. The application requirements are detailed below, and the finished application must pass all unit tests.`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`Fields and Display:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Input Field: Allows entry of the amount to be exchanged.`}),(0,G.jsx)(`li`,{children:`Table: Displays "Exchange Rate" and "Number of Coins" for each cryptocurrency.`})]}),(0,G.jsx)(`li`,{children:`User Interactions:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Users input an amount within their available balance.`}),(0,G.jsx)(`li`,{children:`Amount is mandatory, ranging from $0.01 to the available balance.`}),(0,G.jsx)(`li`,{children:`If invalid, show an error message.`}),(0,G.jsx)(`li`,{children:`By default, the input field is empty with no error message and "Number of Coins" as 0.00000000.`}),(0,G.jsx)(`li`,{children:`Table updates dynamically as the amount is modified.`})]}),(0,G.jsx)(`li`,{children:`Conversion Calculation:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`"Number of Coins" = (Amount & Exchange Rate), rounded to 8 decimal places.`}),(0,G.jsx)(`li`,{children:`Invalid amounts displayed "n/a" in the "Number of Coins" column.`})]}),(0,G.jsx)(`li`,{children:`Error Messages:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Empty input: "Amount cannot be empty".`}),(0,G.jsx)(`li`,{children:`Amount less than 0.01: "Amountcannotbelessthan 0.01".`}),(0,G.jsx)(`li`,{children:`Amount greater than available balance: "Amount cannot exceed the available balance".`})]})]}),(0,G.jsx)(`h5`,{children:`Main.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { useState } from "react";
import Table from "./Table";

function Main() {
  const [toBeExchanged, setToBeExchanged] = useState("");
  const [isEmpty, setIsEmpty] = useState(false);
  const [isLessThan, setIsLessThan] = useState(false);
  const [isExceed, setIsExceed] = useState(false);

  const handleChange = (event) => {
    const { value } = event.target;

    // check if empty
    if (value === "") {
      setIsEmpty(true);
    } else {
      setIsEmpty(false);
    }

    // check if value is less than 0.01
    if (value < 0.01) {
      setIsLessThan(true);
    } else {
      setIsLessThan(false);
    }

    // check if value exceeds 17042.67
    if (value > 17042.67) {
      setIsExceed(true);
    } else {
      setIsExceed(false);
    }

    // check if value includes a decimal point
    if (value.match(/./g)) {
      const [, decimal] = value.split(".");

      // restrict value to only 2 decimal places
      if (decimal?.length > 2) {
        // do nothing
        return;
      }
    }

    // otherwise, update value in state
    setToBeExchanged(value);
  };

  const handleBlur = (e) => {
    const num = parseFloat(e.target.value);
    if (!isNaN(num)) {
      // Formats to fixed 2 decimal places
      setToBeExchanged(num.toFixed(2));
    }
  };

  return (
    <div className="layout-column align-items-center mx-auto">
      <h1>CryptoRank Exchange</h1>
      <p>{toBeExchanged}</p>
      <section>
        <div className="card-text layout-column align-items-center mt-12 px-8 flex text-center">
          <label>
            I want to exchange  
            <input
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-10"
              data-testid="amount-input"
              required
              type="number"
              step="0.01"
              value={toBeExchanged}
            />{" "}
            of my $<span>17042.67</span>:
          </label>
          {isEmpty && (
            <p
              data-testid="error"
              className="form-hint error-text mt-3 pl-0 ml-0"
            >
              {"Amount cannot be empty"}
            </p>
          )}
          {isLessThan && (
            <p
              data-testid="error"
              className="form-hint error-text mt-3 pl-0 ml-0"
            >
              {"Amount cannot be less than $0.01"}
            </p>
          )}
          {isExceed && (
            <p
              data-testid="error"
              className="form-hint error-text mt-3 pl-0 ml-0"
            >
              {"Amount cannot exceed the available balance"}
            </p>
          )}
        </div>
      </section>
      <Table toBeExchanged={toBeExchanged} isExceed={isExceed} />
    </div>
  );
}

export default Main;
`}),(0,G.jsx)(`h5`,{children:`Table.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { cryptocurrencyList } from "../cryptocurrency-list";

function Table(props) {
  return (
    <div className="card card-text mt-10 mx-4">
      <table className="mb-0">
        <thead>
          <tr>
            <th>Cryptocurrency</th>
            <th>Exchange Rate</th>
            <th>Number of Coins</th>
          </tr>
        </thead>
        <tbody data-testid="exchange-data">
          {cryptocurrencyList.map((crypto) => (
            <tr key={crypto.code}>
              <td>{crypto.name}</td>
              <td>1 USD = {crypto.rate}</td>
              <td>
                {props.isExceed ? "n/a" : crypto.rate * props.toBeExchanged}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
`}),(0,G.jsx)(`h5`,{children:`cryptocurrency-list.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`export const cryptocurrencyList = [
  {
    code: "BNB",
    name: "BNB",
    rate: 0.00311839,
  },
  {
    code: "BTC",
    name: "Bitcoin",
    rate: 0.00004066,
  },
  {
    code: "DOGE",
    name: "Dogecoin",
    rate: 11.18558722,
  },
  {
    code: "ETH",
    name: "Ethereum",
    rate: 0.00059237,
  },
  {
    code: "XRP",
    name: "XRP",
    rate: 2.50682634,
  },
];
`})]})},`3`),(0,G.jsx)(K,{header:`(Completed) Employee Validation [Forms]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Completed) Employee Validation [Forms]`}),(0,G.jsx)(`p`,{children:`Your task is to create a React application that helps employees validate and update their exisiting information through a survey form. The application requirements are detailed below, and the finished application must pass all of the unit tests.`}),(0,G.jsx)(`h5`,{children:`Detailed Requirements`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`The EmployeeValidationForm component collects employee details through four input fields: Name, Email, Employee ID, and Joining Date.`}),(0,G.jsx)(`li`,{children:`Each input field should have validation logic to ensure that the data entered meets the specified requirements.`}),(0,G.jsx)(`li`,{children:`A submit button should be present at the bottom of the form but remain disabled until all fields are valid.`}),(0,G.jsx)(`li`,{children:`If a field does not meet the criteria, an error message should be displayed below that field.`}),(0,G.jsx)(`li`,{children:`When the form is valid and submitted, all input fields should be cleared, and the form should be reset to its initial state.`})]}),(0,G.jsx)(`h5`,{children:`Validation Criteria`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Name Field: Must be at least 4 characters long and can only contain alphabetical characters (A-Z, a-z) and spaces.`}),(0,G.jsx)(`li`,{children:`Email Field: Must be in a valid email format (e.g., user@example.com).`}),(0,G.jsx)(`li`,{children:`Employee ID Field: Must be exactly 6 numeric digits.`}),(0,G.jsx)(`li`,{children:`Joining Date Field: Cannot be set to a date in the future.`})]}),(0,G.jsx)(`h5`,{children:`EmployeeValidation.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import React, { useState } from "react";

function EmployeeValidationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    employeeId: "",
    joiningDate: "",
  });

  const [formErrors, setFormErrors] = useState({
    name: "Name must be at least 4 characters long and only contain letters and spaces.",
    email: "Email must be a valid email address.",
    employeeId: "Employee ID must be exactly 6 digits.",
    joiningDate: "Joining Date cannot be in the future.",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    // Perform validation checks and update error state
    if (
      name === "name" &&
      value.length >= 4 &&
      /^[A-Za-zs]{4,}$/.test(value)
    ) {
      setFormErrors((prevState) => ({
        ...prevState,
        name: "",
      }));
    } else if (name === "email" && value.match(/^[^s@]+@[^s@]+.[^s@]+$/)) {
      setFormErrors((prevState) => ({
        ...prevState,
        email: "",
      }));
    } else if (name === "employeeId" && value.length === 6) {
      setFormErrors((prevState) => ({
        ...prevState,
        employeeId: "",
      }));
    } else if (
      name === "joiningDate" &&
      value <= new Date().toISOString().split("T")[0]
    ) {
      setFormErrors((prevState) => ({
        ...prevState,
        joiningDate: "",
      }));
    } else {
      if (name === "name") {
        setFormErrors((prevState) => ({
          ...prevState,
          name: "Name must be at least 4 characters long and only contain letters and spaces.",
        }));
      } else if (name === "email") {
        setFormErrors((prevState) => ({
          ...prevState,
          email: "Email must be a valid email address.",
        }));
      } else if (name === "employeeId") {
        setFormErrors((prevState) => ({
          ...prevState,
          employeeId: "Employee ID must be exactly 6 digits.",
        }));
      } else if (name === "joiningDate") {
        setFormErrors((prevState) => ({
          ...prevState,
          joiningDate: "Joining Date cannot be in the future.",
        }));
      } else {
        console.log(
          "ERROR - This error should not be happening, check handleInputChange for information.",
        );
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Final validation check
    const isFormValid = Object.values(formErrors).every(
      (error) => error === "",
    );

    if (isFormValid) {
      // Form submission logic
      console.log("Form submitted successfully!");
      // Reset the form
      setFormData({
        name: "",
        email: "",
        employeeId: "",
        joiningDate: "",
      });
      setFormErrors({
        name: "",
        email: "",
        employeeId: "",
        joiningDate: "",
      });
    } else {
      console.log("ERROR");
    }
  };

  return (
    <div className="layout-column align-items-center mt-20 ">
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-name"
      >
        <input
          onChange={handleInputChange}
          className="w-100"
          type="text"
          name="name"
          value={formData.name}
          placeholder="Name"
          data-testid="input-name-test"
        />
        {formErrors.name && (
          <p className="error mt-2">
            Name must be at least 4 characters long and only contain letters and
            spaces
          </p>
        )}
      </div>
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-email"
      >
        <input
          onChange={handleInputChange}
          className="w-100"
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email"
        />
        {formErrors.email && (
          <p className="error mt-2">Email must be a valid email address</p>
        )}
      </div>
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-employee-id"
      >
        <input
          onChange={handleInputChange}
          className="w-100"
          type="number"
          name="employeeId"
          value={formData.employeeId}
          placeholder="Employee ID"
        />
        {formErrors.employeeId && (
          <p className="error mt-2">Employee ID must be exactly 6 digits</p>
        )}
      </div>
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-joining-date"
      >
        <input
          onChange={handleInputChange}
          className="w-100"
          type="date"
          name="joiningDate"
          value={formData.joiningDate}
          placeholder="Joining Date"
        />
        {formErrors.joiningDate && (
          <p className="error mt-2">Joining Date cannot be in the future</p>
        )}
      </div>
      <button
        onSubmit={handleSubmit}
        disabled={
          formErrors.name != "" ||
          formErrors.email != "" ||
          formErrors.employeeId != "" ||
          formErrors.joiningDate != ""
        }
        data-testid="submit-btn"
        type="submit"
      >
        Submit
      </button>
    </div>
  );
}

export default EmployeeValidationForm;
`})]})},`4`),(0,G.jsx)(K,{header:`(Completed) Item List Manager [Components]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Completed) Item List Manager [Components]`}),(0,G.jsx)(`p`,{children:`You are tasked with creating a simple React application called "Item List Manager" that displays a list of items and allows users to add new items to the list. The items will be displayed in an unordered list, and there will be an input field along with a button to add new items to this list.`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`When the application loads, it should display an empty list.`}),(0,G.jsx)(`li`,{children:`The input field should accept user text input.`}),(0,G.jsx)(`li`,{children:`When the button is clocked:`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`The text from the input field should be added to the list.`}),(0,G.jsx)(`li`,{children:`The input field should be cleared.`}),(0,G.jsx)(`li`,{children:`If the input field is empty and the button is clicked, nothing should be added to the list.`})]})]}),(0,G.jsx)(`h5`,{children:`ItemListManager.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import { useState } from "react";

function ItemListManager() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const handleAddItem = () => {
    if (input.length > 0) {
      // TODO: Add logic to add input to items list
      setItems([...items, input]);
      setInput("");
    }
  };

  return (
    <>
      <div className="App">
        <h3>Item List</h3>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item"
          data-testid="input-field"
        />
        <button onClick={handleAddItem} data-testid="add-button">
          Add Item
        </button>
        <ul data-testid="item-list">
          {items.map((item, index) => (
            <li key={index} data-testid="list-item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default ItemListManager;
`})]})},`5`),(0,G.jsx)(K,{header:`(Could Not Complete) Patient Medical Records [Interaction]`,children:(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`h4`,{children:`(Could Not Complete) Patient Medical Records [Interaction]`}),(0,G.jsx)(`p`,{children:`In this challenge, you will create a React application called "Patient Medical Records" that allows users to view and cycle through patients' medical records. The application requirements are outlined below, and your finished implementation must pass all provided unit tests.`}),(0,G.jsxs)(`ol`,{children:[(0,G.jsx)(`li`,{children:`The application consists of two components: Search and Records.`}),(0,G.jsx)(`li`,{children:`The search component must have a dropdown selet menu populated with 3 patient names from a file named medicalRecords.js. By default, the dropdown should display "Select Patient" with both selected and disabled attributes.`}),(0,G.jsx)(`li`,{children:`When the application is first loaded, no record table or "Next" button should be visible.`}),(0,G.jsx)(`li`,{children:`Show Button Functionality:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`If the user clicks "Show" without selecting a patient, an alert should appear with the message: "Please select a patient name".`}),(0,G.jsx)(`li`,{children:`If a patient is selected, clicking "Show" should display a table containing all of the selected patient's details and medical records. The table must also include a "Next" button to navigate through records.`})]}),(0,G.jsx)(`li`,{children:`Next Button Functionality:`}),(0,G.jsxs)(`ul`,{children:[(0,G.jsx)(`li`,{children:`Clicking "Next" should display the medical records for the next patient in the list based on their ID.`}),(0,G.jsx)(`li`,{children:`If the last patient's records are being displayed, clicking "Next" should loop back to the first patient's records.`})]})]}),(0,G.jsx)(`h5`,{children:`App.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import React, { useState } from "react";
import "./App.css";
import "h8k-components";
import Search from "./components/Search";
import Records from "./components/Records";
import medical_records from "./medicalRecords";

const title = "Patient Medical Records";

const App = () => {
  const [startedSearch, setStartedSearch] = useState(false);
  const [records, setRecords] = useState();
  const [id, setId] = useState();

  setRecords(medical_records);

  return (
    <div className="App">
      <h8k-navbar header={title}></h8k-navbar>
      <div className="content">
        {
          <Search
            setRecords={setRecords}
            records={records}
            setId={id}
            id={id}
            setStartedSearch={setStartedSearch}
            startedSearch={startedSearch}
          />
        }
        {startedSearch && <Records records={records} />}
      </div>
    </div>
  );
};

export default App;
`}),(0,G.jsx)(`h5`,{children:`Search.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import React, { useState } from "react";

function Search({
  setRecords,
  records,
  setId,
  id,
  setStartedSearch,
  startedSearch,
}) {
  const [showError, setShowError] = useState(false);

  const [userChoice, setUserChoice] = useState();

  const userNames = records.map((group) => group.data[0].userName);
  console.log(userNames);

  function handleClick(e) {
    if (userChoice != undefined) {
      setStartedSearch(true);
    }

    console.log(userChoice);
    if (userChoice === undefined) {
      setShowError(true);
      console.log("alert got called");
    } else {
      setShowError(false);
    }
  }

  return (
    <>
      <div className="layout-row align-items-baseline select-form-container">
        <div className="select">
          <select
            onChange={(e) => setUserChoice(e.target.value)}
            data-testid="patient-name"
            defaultValue="0"
          >
            <option key={0} value="0" disabled>
              Select Patient
            </option>
            {userNames.map((i) => (
              <option
                key={userNames.indexOf(i) + 1}
                value={userNames.indexOf(i) + 1}
              >
                {i}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleClick} type="submit" data-testid="show">
          Show
        </button>
      </div>
      {showError && <p>Please select a patient name.</p>}
    </>
  );
}

export default Search;
`}),(0,G.jsx)(`h5`,{children:`Records.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`import React from "react";

function Records(records) {
  return (
    <div className="patient-profile-container" id="profile-view">
      <div className="layout-row justify-content-center">
        <div
          id="patient-profile"
          data-testid="patient-profile"
          className="mx-auto"
        >
          <h4 id="patient-name">{"Patient Name"}</h4>
          <h5 id="patient-dob">DOB: {"Patient DOB"}</h5>
          <h5 id="patient-height">Height: {"Patient Height"}</h5>
        </div>
        <button className="mt-10 mr-10" data-testid="next-btn">
          Next
        </button>
      </div>

      <table id="patient-records-table">
        <thead id="table-header">
          <tr>
            <th>SL</th>
            <th>Date</th>
            <th>Diagnosis</th>
            <th>Weight</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody id="table-body" data-testid="patient-table">
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Records;
`}),(0,G.jsx)(`h5`,{children:`medicalRecords.js`}),(0,G.jsx)(U,{language:`javascript`,style:q,customStyle:J,children:`const medical_records = [
  {
    id: "1",
    data: [
      {
        id: 6,
        timestamp: 1568550058964,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 155,
          bloodPressureSystole: 90,
          pulse: 130,
          breathingRate: 29,
          bodyTemperature: 99.2,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 173,
        },
      },
      {
        id: 7,
        timestamp: 1564691138999,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 147,
          bloodPressureSystole: 100,
          pulse: 138,
          breathingRate: 25,
          bodyTemperature: 100,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 196,
        },
      },
      {
        id: 8,
        timestamp: 1562157191823,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 122,
          bloodPressureSystole: 77,
          pulse: 91,
          breathingRate: 20,
          bodyTemperature: 101.5,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 175,
        },
      },
      {
        id: 13,
        timestamp: 1551906996274,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 121,
          bloodPressureSystole: 80,
          pulse: 91,
          breathingRate: 18,
          bodyTemperature: 101.3,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 180,
        },
      },
      {
        id: 15,
        timestamp: 1551566179628,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 136,
          bloodPressureSystole: 88,
          pulse: 112,
          breathingRate: 25,
          bodyTemperature: 99.3,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 192,
        },
      },
      {
        id: 22,
        timestamp: 1563243111785,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 139,
          bloodPressureSystole: 82,
          pulse: 105,
          breathingRate: 28,
          bodyTemperature: 97.1,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 196,
        },
      },
      {
        id: 24,
        timestamp: 1563805161434,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 144,
          bloodPressureSystole: 92,
          pulse: 137,
          breathingRate: 34,
          bodyTemperature: 102.5,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 191,
        },
      },
      {
        id: 30,
        timestamp: 1549051080085,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 130,
          bloodPressureSystole: 82,
          pulse: 114,
          breathingRate: 23,
          bodyTemperature: 98.6,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 188,
        },
      },
      {
        id: 33,
        timestamp: 1552027463340,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 133,
          bloodPressureSystole: 83,
          pulse: 126,
          breathingRate: 19,
          bodyTemperature: 99.7,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 185,
        },
      },
      {
        id: 41,
        timestamp: 1546789224456,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 151,
          bloodPressureSystole: 96,
          pulse: 130,
          breathingRate: 26,
          bodyTemperature: 103,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 1,
        userName: "John Oliver",
        userDob: "02-01-1986",
        meta: {
          height: 168,
          weight: 174,
        },
      },
    ],
  },
  {
    id: "2",
    data: [
      {
        id: 1,
        timestamp: 1565637002408,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 154,
          bloodPressureSystole: 91,
          pulse: 125,
          breathingRate: 32,
          bodyTemperature: 100,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 172,
        },
      },
      {
        id: 2,
        timestamp: 1562539731129,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 139,
          bloodPressureSystole: 81,
          pulse: 104,
          breathingRate: 20,
          bodyTemperature: 99.4,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 171,
        },
      },
      {
        id: 3,
        timestamp: 1563465027370,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 125,
          bloodPressureSystole: 76,
          pulse: 113,
          breathingRate: 22,
          bodyTemperature: 100.8,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 185,
        },
      },
      {
        id: 16,
        timestamp: 1568085122164,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 136,
          bloodPressureSystole: 85,
          pulse: 117,
          breathingRate: 29,
          bodyTemperature: 99.9,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 186,
        },
      },
      {
        id: 17,
        timestamp: 1547084560364,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 129,
          bloodPressureSystole: 79,
          pulse: 102,
          breathingRate: 16,
          bodyTemperature: 103.4,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 185,
        },
      },
      {
        id: 20,
        timestamp: 1549184918171,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 145,
          bloodPressureSystole: 94,
          pulse: 125,
          breathingRate: 25,
          bodyTemperature: 102.6,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 181,
        },
      },
      {
        id: 26,
        timestamp: 1564765981840,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 144,
          bloodPressureSystole: 90,
          pulse: 135,
          breathingRate: 28,
          bodyTemperature: 99.2,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 178,
        },
      },
      {
        id: 31,
        timestamp: 1555004832077,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 154,
          bloodPressureSystole: 90,
          pulse: 138,
          breathingRate: 26,
          bodyTemperature: 102.9,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 178,
        },
      },
      {
        id: 32,
        timestamp: 1554074088481,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 135,
          bloodPressureSystole: 82,
          pulse: 119,
          breathingRate: 29,
          bodyTemperature: 97.8,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 183,
        },
      },
      {
        id: 35,
        timestamp: 1560628606015,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 151,
          bloodPressureSystole: 98,
          pulse: 140,
          breathingRate: 27,
          bodyTemperature: 100.7,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 2,
        userName: "Bob Martin",
        userDob: "14-09-1989",
        meta: {
          height: 174,
          weight: 186,
        },
      },
    ],
  },
  {
    id: "3",
    data: [
      {
        id: 9,
        timestamp: 1548036340751,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 147,
          bloodPressureSystole: 96,
          pulse: 130,
          breathingRate: 28,
          bodyTemperature: 101,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 106,
        },
      },
      {
        id: 10,
        timestamp: 1562161672195,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 127,
          bloodPressureSystole: 78,
          pulse: 130,
          breathingRate: 22,
          bodyTemperature: 103.8,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 110,
        },
      },
      {
        id: 11,
        timestamp: 1563846626267,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 126,
          bloodPressureSystole: 75,
          pulse: 99,
          breathingRate: 22,
          bodyTemperature: 101.9,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 108,
        },
      },
      {
        id: 18,
        timestamp: 1560177927736,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 141,
          bloodPressureSystole: 96,
          pulse: 123,
          breathingRate: 29,
          bodyTemperature: 99,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 103,
        },
      },
      {
        id: 25,
        timestamp: 1551539005307,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 154,
          bloodPressureSystole: 90,
          pulse: 131,
          breathingRate: 22,
          bodyTemperature: 103,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 107,
        },
      },
      {
        id: 27,
        timestamp: 1556836728887,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 133,
          bloodPressureSystole: 84,
          pulse: 124,
          breathingRate: 26,
          bodyTemperature: 99.2,
        },
        doctor: {
          id: 2,
          name: "Dr Arnold Bullock",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 109,
        },
      },
      {
        id: 29,
        timestamp: 1551436887626,
        diagnosis: {
          id: 2,
          name: "Common Cold",
          severity: 1,
        },
        vitals: {
          bloodPressureDiastole: 124,
          bloodPressureSystole: 80,
          pulse: 129,
          breathingRate: 21,
          bodyTemperature: 102.3,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 107,
        },
      },
      {
        id: 34,
        timestamp: 1553964012428,
        diagnosis: {
          id: 3,
          name: "Pulmonary embolism",
          severity: 4,
        },
        vitals: {
          bloodPressureDiastole: 151,
          bloodPressureSystole: 95,
          pulse: 126,
          breathingRate: 29,
          bodyTemperature: 102.9,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 102,
        },
      },
      {
        id: 42,
        timestamp: 1551568255913,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 133,
          bloodPressureSystole: 86,
          pulse: 115,
          breathingRate: 26,
          bodyTemperature: 97.7,
        },
        doctor: {
          id: 3,
          name: "Dr Pilar Cristancho",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 110,
        },
      },
      {
        id: 47,
        timestamp: 1568317109556,
        diagnosis: {
          id: 4,
          name: "Pleurisy",
          severity: 3,
        },
        vitals: {
          bloodPressureDiastole: 139,
          bloodPressureSystole: 83,
          pulse: 124,
          breathingRate: 26,
          bodyTemperature: 99.7,
        },
        doctor: {
          id: 4,
          name: "Dr Allysa Ellis",
        },
        userId: 3,
        userName: "Helena Fernandez",
        userDob: "23-12-1987",
        meta: {
          height: 157,
          weight: 104,
        },
      },
    ],
  },
];

export default medical_records;
`})]})},`6`)]})}),(0,G.jsx)(`p`,{children:(0,G.jsxs)(`i`,{children:[`I affirm all HackerRank assessments on`,` `,(0,G.jsx)(`a`,{href:`https://drwongkc.github.io/drwongkc`,id:`wrapper--footer--project--name`,children:`myDigitalResumeProject(📄)™`}),` `,`reflect my own work, completed in strict adherence to academic and professional integrity standards. Tools such as Gemini AI and Google Search were utilized solely for standard technical debugging, documentation lookups, and general research.`]})})]}),X=()=>(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`h2`,{className:`heading`,children:`Active Projects`}),(0,G.jsx)(`h3`,{className:`sub-heading`,children:`HiFiAsia.net`}),(0,G.jsxs)(`p`,{children:[(0,G.jsx)(`strong`,{children:`Status:`}),` Still in Development`]}),(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`img`,{height:`19`,width:`19`,src:`https://img.icons8.com/ios-filled/100/github.png`,alt:`GitHub`,style:{transform:`translateY(4px)`,backgroundColor:`white`,borderRadius:`50%`}}),` `,`GitHub:`,` `,(0,G.jsx)(`a`,{href:`https://github.com/DrWongKC/HiFiAsia.net`,target:`_blank`,rel:`noopener noreferrer`,children:`HiFiAsia.net`}),(0,G.jsxs)(`div`,{className:`project-iframe-frame`,children:[(0,G.jsxs)(`div`,{className:`project-iframe-bar`,children:[(0,G.jsxs)(`span`,{className:`project-iframe-dots`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`project-iframe-dot`}),(0,G.jsx)(`span`,{className:`project-iframe-dot`}),(0,G.jsx)(`span`,{className:`project-iframe-dot`})]}),(0,G.jsx)(`span`,{className:`project-iframe-url`,children:`https://www.hifiasia.net/`}),(0,G.jsx)(`a`,{className:`project-iframe-link`,href:`https://www.hifiasia.net/`,target:`_blank`,rel:`noopener noreferrer`,children:`open ↗`})]}),(0,G.jsx)(`iframe`,{className:`project-iframe`,src:`https://www.hifiasia.net/`,title:`HiFiAsia.net`,loading:`eager`,referrerPolicy:`no-referrer`})]}),(0,G.jsx)(`p`,{className:`foot-note`,children:(0,G.jsx)(`em`,{children:`AI and human expertise were used to develop this software product.`})})]}),(0,G.jsxs)(`p`,{children:[(0,G.jsx)(`h3`,{className:`sub-heading`,children:`Priority 2: Yishun.asia`}),(0,G.jsxs)(`p`,{children:[(0,G.jsx)(`strong`,{children:`Status:`}),` Still in Development`]}),(0,G.jsx)(`img`,{height:`19`,width:`19`,src:`https://img.icons8.com/ios-filled/100/github.png`,alt:`GitHub`,style:{transform:`translateY(4px)`,backgroundColor:`white`,borderRadius:`50%`}}),` `,`GitHub:`,` `,(0,G.jsx)(`a`,{href:`https://github.com/DrWongKC/Yishun.asia`,target:`_blank`,rel:`noopener noreferrer`,children:`Yishun.asia`}),(0,G.jsx)(`br`,{}),(0,G.jsxs)(`div`,{className:`project-iframe-frame`,children:[(0,G.jsxs)(`div`,{className:`project-iframe-bar`,children:[(0,G.jsxs)(`span`,{className:`project-iframe-dots`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`project-iframe-dot`}),(0,G.jsx)(`span`,{className:`project-iframe-dot`}),(0,G.jsx)(`span`,{className:`project-iframe-dot`})]}),(0,G.jsx)(`span`,{className:`project-iframe-url`,children:`https://www.yishun.asia/`}),(0,G.jsx)(`a`,{className:`project-iframe-link`,href:`https://yishunasia.netlify.app/`,target:`_blank`,rel:`noopener noreferrer`,children:`open ↗`})]}),(0,G.jsx)(`iframe`,{className:`project-iframe`,src:`https://yishunasia.netlify.app/`,title:`Yishun.asia`,loading:`eager`,referrerPolicy:`no-referrer`})]}),(0,G.jsx)(`p`,{className:`foot-note`,children:(0,G.jsx)(`em`,{children:`AI and human expertise were used to develop this software product.`})})]})]});function ne(){return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(X,{}),(0,G.jsx)(Y,{})]})}export{ne as default};
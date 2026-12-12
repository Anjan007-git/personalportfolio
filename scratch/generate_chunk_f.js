const fs = require('fs');

let code = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

// 1. E117 prevention: replace the erroring ternary with safe close
const targetE117 = 'null===e.desiredSize||e.desiredSize<0?e.error(Object.defineProperty(Error("The connection to the page was unexpectedly closed, possibly due to the stop button being clicked, loss of Wi-Fi, or an unstable internet connection."),"__NEXT_ERROR_CODE",{value:"E117",enumerable:!1,configurable:!0})):e.close()';
if (!code.includes(targetE117)) {
  console.error('Target E117 not found!');
  process.exit(1);
}
code = code.replace(targetE117, '(()=>{try{e.close()}catch(_){}})()');

// 2. S() safe close
const targetS = 'let S=function(){u&&!P&&(u.close(),P=!0,n=void 0),O=!0};';
if (!code.includes(targetS)) {
  console.error('Target S not found!');
  process.exit(1);
}
code = code.replace(targetS, 'let S=function(){if(u&&!P){try{u.close()}catch(_){}P=!0;n=void 0}O=!0};');

// 3. Always log in onCaughtError & onUncaughtError in module 66001
const target66001 = 'function s(e,t){var r;let n,l=null==(r=t.errorBoundary)?void 0:r.constructor;if(n=n||l===a.ErrorBoundaryHandler&&t.errorBoundary.props.errorComponent===i.default)return f(e);(0,o.isBailoutToCSRError)(e)||(0,u.isNextRouterError)(e)||c.originConsoleError(e)}function f(e){(0,o.isBailoutToCSRError)(e)||(0,u.isNextRouterError)(e)||(0,l.reportGlobalError)(e)}';
if (!code.includes(target66001)) {
  console.error('Target 66001 not found!');
  process.exit(1);
}
code = code.replace(target66001, 'function s(e,t){try{console.error("[App Error Caught]:",e)}catch(_){}var r;let n,l=null==(r=t.errorBoundary)?void 0:r.constructor;if(n=n||l===a.ErrorBoundaryHandler&&t.errorBoundary.props.errorComponent===i.default)return f(e);(0,o.isBailoutToCSRError)(e)||(0,u.isNextRouterError)(e)||c.originConsoleError(e)}function f(e){try{console.error("[App Error Uncaught]:",e)}catch(_){};(0,o.isBailoutToCSRError)(e)||(0,u.isNextRouterError)(e)||(0,l.reportGlobalError)(e)}');

// 4. Always log in ErrorBoundaryHandler in module 88785
const target88785 = 'static getDerivedStateFromError(e){if((0,a.isNextRouterError)(e))throw e;return{error:e}}';
if (!code.includes(target88785)) {
  console.error('Target 88785 not found!');
  process.exit(1);
}
code = code.replace(target88785, 'static getDerivedStateFromError(e){try{console.error("[ErrorBoundary getDerivedStateFromError]:",e)}catch(_){}if((0,a.isNextRouterError)(e))throw e;return{error:e}}');

// 5. In 57150, add error stack preview and reload button
const target57150 = 'r?(0,n.jsx)("p",{style:o.text,children:"Digest: "+r}):null]})})]})';
if (!code.includes(target57150)) {
  console.error('Target 57150 not found!');
  process.exit(1);
}
code = code.replace(target57150, 'r?(0,n.jsx)("p",{style:o.text,children:"Digest: "+r}):null,(0,n.jsx)("button",{style:{padding:"8px 18px",margin:"14px auto 0",cursor:"pointer",background:"#fff",color:"#000",border:"none",borderRadius:"4px",fontSize:"13px",fontWeight:600},onClick:()=>window.location.reload(),children:"Reload Portfolio"}),(0,n.jsx)("pre",{style:{color:"#f87171",fontSize:"11px",maxWidth:"700px",overflow:"auto",margin:"12px auto 0",textAlign:"left",background:"rgba(0,0,0,0.4)",padding:"8px 12px",borderRadius:"4px",whiteSpace:"pre-wrap"},children:(t&&(t.stack||t.message))||""})]})})]})');

// Write out to 1255-0046eeb68b7d2d4f.js
const dest = 'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4f.js';
fs.writeFileSync(dest, code);
console.log('Successfully created:', dest, 'Length:', code.length);

const { execSync } = require('child_process');
const fs = require('fs');

const hr = execSync('git show backup/head-15fd1f7:cloned_site/index.rsc', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
const hh = execSync('git show backup/head-15fd1f7:cloned_site/index.html', { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

let cr = fs.readFileSync('cloned_site/index.rsc', 'utf8');
let ch = fs.readFileSync('cloned_site/index.html', 'utf8');

// 1. Replace SSR <section id="work"...</section> in index.html
const cwStart = ch.indexOf('<section id="work"');
const cwEnd = ch.indexOf('</section>', cwStart) + '</section>'.length;
const hwStart = hh.indexOf('<section id="work"');
const hwEnd = hh.indexOf('</section>', hwStart) + '</section>'.length;
if (cwStart < 0 || hwStart < 0) throw new Error('Could not find <section id="work">');
ch = ch.slice(0, cwStart) + hh.slice(hwStart, hwEnd) + ch.slice(cwEnd);

// 2. Replace 2e: line in index.rsc (Selected Work props)
const head2eStart = hr.indexOf('2e:["$","$L6e"');
const head2eEnd = hr.indexOf('\n', head2eStart);
const head2eLine = hr.slice(head2eStart, head2eEnd).replace(/\r$/, '') + '\n';
JSON.parse(head2eLine.slice(3)); // validate JSON

const cur2eStart = cr.indexOf('2e:["$","$L6e"');
const cur2eEnd = cr.indexOf('\n', cur2eStart);
if (head2eStart < 0 || cur2eStart < 0) throw new Error('Could not find 2e: line in RSC');
cr = cr.slice(0, cur2eStart) + head2eLine.trimEnd() + cr.slice(cur2eEnd);

// 3. Replace 2e: push in index.html
const h2eMarker = 'self.__next_f.push([1,"2e:';
const h2eStart = ch.indexOf(h2eMarker);
const h2eEnd = ch.indexOf('])</script>', h2eStart);
if (h2eStart < 0 || h2eEnd < 0) throw new Error('Could not find 2e: push in index.html');
const new2ePush = 'self.__next_f.push(' + JSON.stringify([1, head2eLine]) + ')';
ch = ch.slice(0, h2eStart) + new2ePush + ch.slice(h2eEnd + 2);

// Validate 2e: Flight script in index.html
const pushed2e = [];
new Function('self', new2ePush)({ __next_f: pushed2e });
JSON.parse(pushed2e[0][1].slice(3));

// 4. Also update the 24: WebPage JSON-LD chunk in index.rsc & index.html so no old project slugs remain in JSON-LD
const head24Start = hr.indexOf('24:T563,');
const head24End = hr.indexOf('\n', head24Start);
const head24BodyStart = head24Start + '24:T563,'.length;
const head24BodyEnd = hr.indexOf('}]}', head24BodyStart) + 3;
const head24Body = hr.slice(head24BodyStart, head24BodyEnd);
const exactHex = Buffer.byteLength(head24Body).toString(16);
const head24Line = `24:T${exactHex},${head24Body}`;
const cur24Start = cr.indexOf('24:T648,');
const cur24End = cr.indexOf('}]}', cur24Start) + 3;
if (head24Start >= 0 && cur24Start >= 0) {
  cr = cr.slice(0, cur24Start) + head24Line + cr.slice(cur24End);
}

const c24s = ch.indexOf('24:T648,');
if (head24Start >= 0 && c24s >= 0) {
  const c24End = ch.indexOf('9:[', c24s);
  if (c24End < 0) throw new Error('Could not find 9:[ after 24:T648 in index.html');
  const esc24 = JSON.stringify(head24Line).slice(1, -1);
  ch = ch.slice(0, c24s) + esc24 + ch.slice(c24End);
}

// Also update the inline <script type="application/ld+json"> WebPage block in index.html if it contains rapid-crisis-response
const ldStart = ch.indexOf('{"@context":"https://schema.org","@graph":[{"@type":"WebPage"');
const ldEnd = ch.indexOf('</script>', ldStart);
const hLdStart = hh.indexOf('{"@context":"https://schema.org","@graph":[{"@type":"WebPage"');
const hLdEnd = hh.indexOf('</script>', hLdStart);
if (ldStart >= 0 && ldEnd >= 0 && hLdStart >= 0 && hLdEnd >= 0) {
  ch = ch.slice(0, ldStart) + hh.slice(hLdStart, hLdEnd) + ch.slice(ldEnd);
}

fs.writeFileSync('cloned_site/index.rsc', cr, 'utf8');
fs.writeFileSync('cloned_site/index.html', ch, 'utf8');
console.log('Successfully updated Selected Work in index.html and index.rsc!');

const fs = require('fs');

const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const tIdx = html.indexOf('15:T925,');
// Next push starts after '"])</script><script>self.__next_f.push([1,"'
const pushHeader = '"])</script><script>self.__next_f.push([1,"';
const pushDataStart = tIdx + '15:T925,'.length + pushHeader.length;
const pushDataEnd = html.indexOf('"])</script>', pushDataStart);

const rawJsString = html.slice(pushDataStart, pushDataEnd);
console.log('rawJsString length:', rawJsString.length);
console.log('Prefix:', rawJsString.slice(0, 50));
console.log('Suffix:', rawJsString.slice(-50));

// When parsed from JS string literal (unescaping \" to ")
const parsedStr = JSON.parse('"' + rawJsString + '"');
const byteLen = Buffer.byteLength(parsedStr, 'utf8');
console.log('Actual byte length in UTF-8:', byteLen);
console.log('Hexadecimal:', byteLen.toString(16));
console.log('Old hex in header:', '925', '(dec:', parseInt('925', 16), ')');

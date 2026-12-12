const fs = require('fs');
const path = require('path');

function verifyRscFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const buf = Buffer.from(content, 'utf8');
  console.log('=== Verifying', filePath, '===');
  
  // Find all :T<hex>, patterns
  const re = /([0-9a-f]+):T([0-9a-f]+),/gi;
  let match;
  let count = 0;
  let mismatches = 0;

  while ((match = re.exec(content)) !== null) {
    count++;
    const id = match[1];
    const hexLen = match[2];
    const expectedLen = parseInt(hexLen, 16);
    const startIdx = match.index + match[0].length;
    
    // In RSC flight stream format:
    // <id>:T<hexLen>,<data>
    // The data is exactly expectedLen bytes (in UTF-8)!
    // Let's check the byte offset
    const prefixBuf = Buffer.from(content.slice(0, startIdx), 'utf8');
    const startByte = prefixBuf.length;
    const actualSlice = buf.subarray(startByte, startByte + expectedLen);
    
    // Check if after expectedLen bytes, the next char is \n or EOF or another chunk
    const endByte = startByte + expectedLen;
    const nextChar = endByte < buf.length ? String.fromCharCode(buf[endByte]) : 'EOF';
    
    console.log(`  Chunk ${id}: hex=${hexLen} (${expectedLen} bytes), nextChar=${JSON.stringify(nextChar)}`);
    if (nextChar !== '\n' && nextChar !== 'EOF') {
      console.error(`  MISMATCH in chunk ${id}! Expected ${expectedLen} bytes, but byte ${endByte} is ${JSON.stringify(nextChar)} instead of newline!`);
      mismatches++;
      
      // Let's find where the actual newline is
      let actualEnd = startByte;
      while (actualEnd < buf.length && buf[actualEnd] !== 10) actualEnd++;
      const actualByteLen = actualEnd - startByte;
      console.log(`    -> Actual bytes to newline: ${actualByteLen} (hex: ${actualByteLen.toString(16)})`);
    }
  }
  console.log(`  Total :T chunks: ${count}, mismatches: ${mismatches}`);
}

const rscFiles = [
  'cloned_site/work.rsc',
  'cloned_site/about.rsc',
  'cloned_site/index.rsc',
  'cloned_site/contact.rsc',
  'cloned_site/work/mediscan.rsc',
  'cloned_site/work/outreach-os.rsc',
  'cloned_site/work/quelvyn-ai.rsc',
  'cloned_site/work/cloudfile-manager.rsc'
];

rscFiles.forEach(f => {
  if (fs.existsSync(f)) verifyRscFile(f);
});

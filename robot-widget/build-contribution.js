const { build } = require('esbuild')
const path = require('path')

const nm = path.resolve(__dirname, 'node_modules')
const react = path.join(nm, 'react')
const reactDom = path.join(nm, 'react-dom')

build({
  entryPoints: ['src/contribution-skyline-entry.tsx'],
  bundle: true,
  format: 'iife',
  minify: true,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  alias: {
    react: react,
    'react-dom': reactDom,
    'react-dom/client': path.join(reactDom, 'client'),
  },
  nodePaths: [nm],
  outfile: path.resolve(__dirname, '../cloned_site/contribution/contribution-skyline.js'),
}).then(() => console.log('contribution skyline bundle OK'))
  .catch((e) => { console.error(e); process.exit(1) })

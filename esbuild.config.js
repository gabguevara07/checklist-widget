const esbuild = require('esbuild')
const fs = require('fs')

if (!fs.existsSync('dist')) fs.mkdirSync('dist')

const args = process.argv.slice(2)
const isWatch = args.includes('--watch')

const config = {
  entryPoints: ['main.js'],
  bundle: true,
  outfile: 'dist/code.js',
  target: 'chrome60',
  supported: { 'object-rest-spread': false },
  loader: { '.js': 'jsx' },
  jsx: 'transform',
  jsxFactory: 'figma.widget.h',
  jsxFragment: 'figma.widget.Fragment',
  logLevel: 'info',
}

if (isWatch) {
  esbuild.context(config).then(ctx => {
    ctx.watch()
    console.log('Watching for changes...')
  })
} else {
  esbuild.build(config).catch(() => process.exit(1))
}

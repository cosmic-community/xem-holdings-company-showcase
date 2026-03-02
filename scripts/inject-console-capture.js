const fs = require('fs')
const path = require('path')

const outDir = path.join(process.cwd(), 'out')
const scriptTag = '<script src="/dashboard-console-capture.js"></script>'

if (!fs.existsSync(outDir)) {
  process.exit(0)
}

const htmlFiles = []

function walk(dir) {
  const entries = fs.readdirSync(dir)
  entries.forEach((entry) => {
    const fullPath = path.join(dir, entry)
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath)
    } else if (entry.endsWith('.html')) {
      htmlFiles.push(fullPath)
    }
  })
}

walk(outDir)

htmlFiles.forEach((file) => {
  const contents = fs.readFileSync(file, 'utf8')
  if (!contents.includes(scriptTag)) {
    const updated = contents.replace('</head>', `${scriptTag}</head>`)
    fs.writeFileSync(file, updated, 'utf8')
  }
})
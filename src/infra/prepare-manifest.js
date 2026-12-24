// src/infra/prepare-manifest.js

import { readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const packageJson = JSON.parse(
  readFileSync(resolve(projectRoot, 'package.json'), 'utf8'),
)

if (!packageJson.name || !packageJson.version) {
  throw new Error('The package.json must define a name and version')
}

const manifest = {
  version: packageJson.version,
  name: packageJson.name,
  menu: {
    index: {
      label: packageJson.description || 'My Cockpit Plugin',
      path: 'index.html',
    },
  },
}

await writeFile(
  resolve(projectRoot, 'src/public/manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
)

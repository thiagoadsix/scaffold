#!/usr/bin/env node

import { readFileSync, writeFileSync, readdirSync, statSync, unlinkSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createInterface } from 'node:readline'

const ROOT = resolve(import.meta.dirname, '..')

const IGNORED = ['node_modules', '.git', '.turbo', '.next', '.expo', 'dist', 'out', 'pnpm-lock.yaml', 'scripts']

const EXTENSIONS = ['.json', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.yml', '.yaml', '.html', '.css', '.sh']

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    if (IGNORED.includes(entry)) continue
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      files.push(...walk(full))
    } else if (EXTENSIONS.some((ext) => full.endsWith(ext))) {
      files.push(full)
    }
  }
  return files
}

function replaceInFile(filePath, replacements) {
  let content = readFileSync(filePath, 'utf-8')
  let changed = false

  for (const [from, to] of replacements) {
    if (content.includes(from)) {
      content = content.replaceAll(from, to)
      changed = true
    }
  }

  if (changed) {
    writeFileSync(filePath, content)
    const rel = filePath.replace(ROOT + '/', '')
    console.log(`  updated: ${rel}`)
  }

  return changed
}

function getCurrentName() {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8'))
  return pkg.name
}

function buildReplacements(from, to) {
  const fromDisplay = capitalize(from)
  const toDisplay = capitalize(to)

  return [
    [`@${from}/`, `@${to}/`],
    [`${from}.core`, `${to}.core`],
    [`${from}.gateway`, `${to}.gateway`],
    [`${from}.service`, `${to}.service`],
    [`${from}.services`, `${to}.services`],
    [`${from}-`, `${to}-`],
    [`com.${from}.app`, `com.${to}.app`],
    [`${fromDisplay} Monorepo`, `${toDisplay} Monorepo`],
    [`${fromDisplay} API`, `${toDisplay} API`],
    [`${fromDisplay} Web App`, `${toDisplay} Web App`],
    [`${fromDisplay} Desktop App`, `${toDisplay} Desktop App`],
    [`${fromDisplay} Mobile App`, `${toDisplay} Mobile App`],
    [`${fromDisplay} Local Gateway`, `${toDisplay} Local Gateway`],
    [`${fromDisplay} Gateway`, `${toDisplay} Gateway`],
    [`${fromDisplay} App`, `${toDisplay} App`],
    [`"${fromDisplay}"`, `"${toDisplay}"`],
    [`'${fromDisplay}'`, `'${toDisplay}'`],
    [`>${fromDisplay}<`, `>${toDisplay}<`],
    [`"name": "${from}"`, `"name": "${to}"`],
    [`"slug": "${from}"`, `"slug": "${to}"`],
    [`"scheme": "${from}"`, `"scheme": "${to}"`],
    [`--filter=@${from}/`, `--filter=@${to}/`],
    [`--filter @${from}/`, `--filter @${to}/`],
    [`productName: ${fromDisplay}`, `productName: ${toDisplay}`],
    [`<title>${fromDisplay}</title>`, `<title>${toDisplay}</title>`],
  ]
}

async function main() {
  const current = getCurrentName()

  console.log(`\n--- Scaffold Setup ---`)
  console.log(`Current name: ${current}\n`)

  const name = await ask('New app name (lowercase, no spaces): ')

  if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) {
    console.error('Invalid name. Use lowercase letters, numbers, and hyphens. Must start with a letter.')
    process.exit(1)
  }

  if (name === current) {
    console.log('Same name, nothing to do.')
    process.exit(0)
  }

  const replacements = buildReplacements(current, name)

  console.log(`\nRenaming ${current} -> ${name} (${capitalize(name)})...\n`)

  const files = walk(ROOT)
  let count = 0

  for (const file of files) {
    if (replaceInFile(file, replacements)) count++
  }

  // Also update root package.json "setup" script stays, but name changes
  const rootPkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8'))
  if (rootPkg.name !== name) {
    rootPkg.name = name
    writeFileSync(join(ROOT, 'package.json'), JSON.stringify(rootPkg, null, 2) + '\n')
    console.log('  updated: package.json (root name)')
    count++
  }

  console.log(`\nDone! Updated ${count} files.`)
  console.log(`\nNext steps:`)
  console.log(`  1. rm -rf node_modules pnpm-lock.yaml`)
  console.log(`  2. pnpm install`)
  console.log(`  3. git add -A && git commit -m "chore: init ${name}"`)
  console.log()
}

main()

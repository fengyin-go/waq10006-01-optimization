import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const [releaseId] = process.argv.slice(2)
if (!releaseId || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(releaseId)) {
  console.error('用法：npm run package:release -- <发布编号>')
  process.exit(2)
}

const command = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const build = spawnSync(command, ['run', 'build'], {
  env: { ...process.env, INTERNAL_DEBUG: '1' },
  stdio: 'inherit',
})
if (build.status !== 0) process.exit(build.status ?? 1)

const inputDir = resolve('dist')
const releaseRoot = resolve('out', releaseId)
const publicDir = join(releaseRoot, 'site')
const archiveDir = join(releaseRoot, 'editor-archive')
const files = await readdir(inputDir, { recursive: true, withFileTypes: true })
await mkdir(dirname(releaseRoot), { recursive: true })
await mkdir(releaseRoot)
await mkdir(publicDir)
await mkdir(archiveDir)

const assets = []
const debugFiles = []
for (const file of files) {
  if (!file.isFile()) continue
  const directory = file.parentPath ?? file.path
  const input = join(directory, file.name)
  const relative = directory === inputDir ? file.name : join(directory.slice(inputDir.length + 1), file.name)
  const debug = file.name.endsWith('.map')
  const output = join(debug ? archiveDir : publicDir, relative)
  const content = await readFile(input)
  const entry = { file: relative, sha256: createHash('sha256').update(content).digest('hex'), bytes: content.length }
  await mkdir(dirname(output), { recursive: true })
  await copyFile(input, output)
  if (debug) debugFiles.push({ ...entry, bundle: basename(relative, '.map') })
  else assets.push(entry)
}

assets.sort((a, b) => a.file.localeCompare(b.file))
debugFiles.sort((a, b) => a.file.localeCompare(b.file))
await writeFile(join(archiveDir, 'receipt.json'), JSON.stringify({ releaseId, assets, debugFiles }, null, 2) + '\n')
console.log(`${releaseId}：读者站点 ${assets.length} 个文件，编辑档 ${debugFiles.length} 份调试映射。`)

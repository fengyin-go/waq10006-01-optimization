import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'

const [releaseId, bundle] = process.argv.slice(2)
if (!releaseId || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(releaseId) || !bundle || basename(bundle) !== bundle) {
  console.error('用法：npm run receipt:check -- <发布编号> <脚本文件名>')
  process.exit(2)
}

const archived = resolve('out', releaseId, 'editor-archive')
const receipt = JSON.parse(await readFile(join(archived, 'receipt.json'), 'utf8'))
if (receipt.releaseId !== releaseId || !Array.isArray(receipt.debugFiles)) throw new Error('编辑档与发布编号不匹配')
const matchingMap = receipt.debugFiles.find(entry => entry.bundle === bundle && entry.file === `assets/${bundle}.map`)
if (!matchingMap) throw new Error('编辑档缺少这份脚本的调试映射')
const content = await readFile(join(archived, matchingMap.file))
if (createHash('sha256').update(content).digest('hex') !== matchingMap.sha256) throw new Error('调试映射校验失败')
console.log(JSON.stringify({ releaseId, bundle, sources: JSON.parse(content.toString()).sources }))

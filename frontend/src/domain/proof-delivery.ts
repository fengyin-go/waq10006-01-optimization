import { listEntries, moduleMeta } from '@/api/local-service'

export const proofSections = [
  { key: 'manuscript', label: '稿件封面', titleField: '文档标题' },
  { key: 'stylecheck', label: '体例核对', titleField: '检查项名称' },
  { key: 'glossary', label: '术语复核', titleField: '术语原文' },
  { key: 'crossref', label: '引用勘误', titleField: '引用来源' },
  { key: 'figuretable', label: '图表校样', titleField: '图表标题' },
  { key: 'equation', label: '公式校验', titleField: '公式编号' },
  { key: 'citation', label: '引文摘录', titleField: '原始出处' },
  { key: 'snapshot', label: '版本记录', titleField: '快照标识' },
  { key: 'translate', label: '双语校样', titleField: '段落编号' },
  { key: 'a11y', label: '无障碍核验', titleField: '审计项目' },
  { key: 'releasenote', label: '发件说明', titleField: '发布版本' },
  { key: 'workshift', label: '值班签收', titleField: '接班编辑' },
] as const

export type SectionKey = (typeof proofSections)[number]['key']

export interface ProofPiece {
  section: SectionKey
  rowId: number
  title: string
  edition: string
}

export interface Delivery {
  number: number
  issue: string
  recipient: string
  pieces: ProofPiece[]
  state: '待印' | '已收件' | '已撤单'
  collectedBy?: string
}

export function approvedPieces(section: (typeof proofSections)[number]): ProofPiece[] {
  const meta = moduleMeta(section.key)
  const approved = meta.actionTargets[meta.actions[0]]
  return listEntries(section.key).items.filter(row => row.status === approved).map(row => ({
    section: section.key,
    rowId: Number(row.id),
    title: String(row[section.titleField] ?? ''),
    edition: String(row['生效版本'] ?? ''),
  }))
}

const DELIVERY_KEY = 'doc-review:proof-deliveries'

export function readDeliveries(): Delivery[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(DELIVERY_KEY) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function createDelivery(issue: string, recipient: string, pieces: ProofPiece[]): Delivery | null {
  if (!issue.trim() || !recipient.trim() || !pieces.length) return null
  const deliveries = readDeliveries()
  const number = deliveries.reduce((last, entry) => Math.max(last, entry.number), 0) + 1
  const delivery: Delivery = { number, issue: issue.trim(), recipient: recipient.trim(), pieces, state: '待印' }
  localStorage.setItem(DELIVERY_KEY, JSON.stringify([...deliveries, delivery]))
  return delivery
}

export function finishDelivery(number: number, operator: string, state: '已收件' | '已撤单'): boolean {
  const deliveries = readDeliveries()
  const delivery = deliveries.find(entry => entry.number === number)
  if (!delivery || delivery.state !== '待印' || (state === '已收件' && !operator.trim())) return false
  delivery.state = state
  if (state === '已收件') delivery.collectedBy = operator.trim()
  localStorage.setItem(DELIVERY_KEY, JSON.stringify(deliveries))
  return true
}

export function downloadProof(delivery: Delivery): void {
  const content = [delivery.issue, ...delivery.pieces.map(piece => `${piece.title}（${piece.edition}）`)].join('\n')
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=UTF-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `proof-${delivery.number}.txt`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

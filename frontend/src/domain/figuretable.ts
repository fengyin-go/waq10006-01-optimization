import type { EntryRow } from '@/data/types'

export const MODULE = 'figuretable'
export const ENTITY = '图表清单'
export const NAME = '图表清单'
export const OPERATION_TERM = "核对图表"
export const FIELDS = ["图表编号", "图表标题", "所在章节", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["图表编号", "图表标题", "所在章节"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"核对图表": "已核准", "送交审阅": "待审读", "申请撤回": "已撤回"}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}

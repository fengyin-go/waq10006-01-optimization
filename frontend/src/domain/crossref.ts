import type { EntryRow } from '@/data/types'

export const MODULE = 'crossref'
export const ENTITY = '交叉引用'
export const NAME = '交叉引用'
export const OPERATION_TERM = "校验引用"
export const FIELDS = ["引用来源", "引用目标", "引用类型", "登记编号", "负责人", "生效版本", "附注"]
export const REQUIRED_FIELDS = ["引用来源", "引用目标", "引用类型"]
export const STATUS_ORDER = ["拟稿", "待审读", "已核准", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"校验引用": "已核准", "送交审阅": "待审读", "申请撤回": "已撤回"}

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

import * as manuscript from './manuscript'
import * as reviewtask from './reviewtask'
import * as comment from './comment'
import * as tracking from './tracking'
import * as stylecheck from './stylecheck'
import * as glossary from './glossary'
import * as crossref from './crossref'
import * as figuretable from './figuretable'
import * as equation from './equation'
import * as citation from './citation'
import * as snapshot from './snapshot'
import * as mergereview from './mergereview'
import * as approval from './approval'
import * as releasenote from './releasenote'
import * as translate from './translate'
import * as a11y from './a11y'
import * as meta from './meta'
import * as workshift from './workshift'

const DOMAINS = {
  manuscript,
  reviewtask,
  comment,
  tracking,
  stylecheck,
  glossary,
  crossref,
  figuretable,
  equation,
  citation,
  snapshot,
  mergereview,
  approval,
  releasenote,
  translate,
  a11y,
  meta,
  workshift,
}

export function domainFor(key: string) {
  const domain = DOMAINS[key as keyof typeof DOMAINS]
  if (!domain) throw new Error(`没有登记名为 ${key} 的本地领域模块`)
  return domain
}

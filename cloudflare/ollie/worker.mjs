import { DurableObject } from 'cloudflare:workers'
import { OllieBudget as BudgetLedger } from './budget.mjs'
import { handle } from './handler.mjs'

export class OllieBudget extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.ledger = new BudgetLedger(ctx, env)
  }
  fetch(request) { return this.ledger.fetch(request) }
}
export default { fetch(request, env) { return handle(request, env) } }

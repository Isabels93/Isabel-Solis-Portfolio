// Integer nanodollars avoid floating-point accumulation. Reservations use twice
// the reviewed standard rates, without relying on prompt-cache discounts.
export const MODEL = 'gpt-6-luna'
export const PRICE = Object.freeze({ input: 200, output: 1000 })
const NANO = 1_000_000_000
export const usd = value => Math.round(Number(value) * NANO)
export const toUSD = value => Number((value / NANO).toFixed(6))
export function settings(env) {
  const number = (key, fallback, max) => {
    const value = Number(env[key] ?? fallback)
    if (!Number.isFinite(value) || value < 0 || value > max) throw new Error(`Invalid ${key}`)
    return value
  }
  const integer = (key, fallback, max) => {
    const value = number(key, fallback, max)
    if (!Number.isInteger(value)) throw new Error(`Invalid ${key}`)
    return value
  }
  return {
    month: usd(number('MONTHLY_BUDGET_USD', 5, 100)), day: usd(number('DAILY_BUDGET_USD', .5, 10)),
    monthRequests: integer('MAX_REQUESTS_PER_MONTH', 1000, 100000),
    dayRequests: integer('MAX_REQUESTS_PER_DAY', 200, 10000),
    minuteRequests: integer('MAX_REQUESTS_PER_MINUTE', 10, 100),
    visitorRequests: integer('MAX_REQUESTS_PER_VISITOR_HOUR', 12, 100),
    output: integer('MAX_OUTPUT_TOKENS', 800, 1600),
  }
}
export function reservation(payload, maxOutput) {
  // UTF-8 bytes are a deliberately loose token bound. Include framing margin.
  const input = new TextEncoder().encode(JSON.stringify(payload)).byteLength + 2048
  if (input > 34000) throw new Error('Input too large')
  return { amount: input * PRICE.input + maxOutput * PRICE.output, input }
}
export const charged = usage => {
  if (!Number.isSafeInteger(usage?.input_tokens) || !Number.isSafeInteger(usage?.output_tokens) || usage.input_tokens < 0 || usage.output_tokens < 0) return undefined
  return usage.input_tokens * PRICE.input + usage.output_tokens * PRICE.output
}

/** One persistent global object is shared by every visitor and Worker instance. */
export class OllieBudget {
  constructor(state, env, now = () => new Date()) { this.storage = state.storage; this.env = env; this.now = now }
  async fetch(request) {
    const action = new URL(request.url).pathname
    let limits
    try { limits = settings(this.env) } catch { return Response.json({ error: 'configuration' }, { status: 503 }) }
    if (action === '/status') {
      const now = this.now(); const month = now.toISOString().slice(0, 7); const day = now.toISOString().slice(0, 10)
      const m = await this.storage.get('month:' + month) ?? { amount: 0, requests: 0 }
      const d = await this.storage.get('day:' + day) ?? { amount: 0, requests: 0 }
      return Response.json({ accounting: 'Conservative estimates including unresolved reservations; not an invoice.', month, day, monthly: { usedUSD: toUSD(m.amount), limitUSD: toUSD(limits.month), requests: m.requests, limitRequests: limits.monthRequests }, daily: { usedUSD: toUSD(d.amount), limitUSD: toUSD(limits.day), requests: d.requests, limitRequests: limits.dayRequests } })
    }
    if (action === '/fault') return Response.json({ fault: Boolean(await this.storage.get('accounting-fault')) })
    const data = await request.json()
    if (action === '/reserve') {
      if (!Number.isSafeInteger(data.amount) || data.amount <= 0 || data.amount > usd(.02) || !/^[a-f0-9]{64}$/.test(data.visitor ?? '') || !/^[a-f0-9-]{36}$/.test(data.id ?? '')) return new Response(null, { status: 400 })
      const now = this.now(); const timestamp = now.toISOString(); const month = timestamp.slice(0, 7); const day = timestamp.slice(0, 10)
      const minute = timestamp.slice(0, 16); const hour = timestamp.slice(0, 13)
      const result = await this.storage.transaction(async txn => {
        const recordKey = 'hold:' + data.id
        if (await txn.get(recordKey)) return { allowed: false, reason: 'duplicate' }
        const monthKey = 'month:' + month; const dayKey = 'day:' + day
        const m = await txn.get(monthKey) ?? { amount: 0, requests: 0 }
        const d = await txn.get(dayKey) ?? { amount: 0, requests: 0 }
        const rates = await txn.get('rates') ?? { minute, count: 0, hour, visitors: {} }
        if (rates.minute !== minute) { rates.minute = minute; rates.count = 0 }
        if (rates.hour !== hour) { rates.hour = hour; rates.visitors = {} }
        if (m.amount + data.amount > limits.month || m.requests >= limits.monthRequests) return { allowed: false, reason: 'monthly' }
        if (d.amount + data.amount > limits.day || d.requests >= limits.dayRequests) return { allowed: false, reason: 'daily' }
        if (rates.count >= limits.minuteRequests || (rates.visitors[data.visitor] ?? 0) >= limits.visitorRequests) return { allowed: false, reason: 'rate' }
        m.amount += data.amount; m.requests++; d.amount += data.amount; d.requests++; rates.count++
        rates.visitors[data.visitor] = (rates.visitors[data.visitor] ?? 0) + 1
        await txn.put({ [monthKey]: m, [dayKey]: d, rates, [recordKey]: { amount: data.amount, monthKey, dayKey, settled: false } })
        return { allowed: true }
      })
      return Response.json(result)
    }
    if (action === '/settle') {
      const result = await this.storage.transaction(async txn => {
        const key = 'hold:' + data.id; const hold = await txn.get(key)
        if (!hold || hold.settled) return { settled: false }
        // Uncertain usage keeps the full reservation. No automatic expiration or
        // refund after timeouts, crashes, disconnects, or upstream errors.
        const valid = Number.isSafeInteger(data.amount) && data.amount >= 0
        const amount = valid ? data.amount : hold.amount
        for (const periodKey of [hold.monthKey, hold.dayKey]) {
          const period = await txn.get(periodKey)
          period.amount = Math.max(0, period.amount + amount - hold.amount)
          await txn.put(periodKey, period)
        }
        await txn.put(key, { ...hold, settled: true, amount })
        if (amount > hold.amount) await txn.put('accounting-fault', true)
        return { settled: true }
      })
      return Response.json(result)
    }
    return new Response(null, { status: 404 })
  }
}

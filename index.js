// Fast, dependency-free token estimates for LLM prompts (no tokenizer files). Typically within ~10-15% for English/code.
const RATIOS = { default: 4, openai: 4, claude: 3.8, gemini: 4, llama: 3.7 };
export function estimate(text, { model = 'default' } = {}) {
  if (!text) return 0;
  const m = String(model).toLowerCase();
  const key = /gpt|o\d|openai/.test(m) ? 'openai' : /claude/.test(m) ? 'claude' : /gemini/.test(m) ? 'gemini' : /llama|mistral/.test(m) ? 'llama' : 'default';
  const s = String(text);
  let cjk = 0, other = 0;
  for (const ch of s) { const c = ch.codePointAt(0); if ((c >= 0x3000 && c <= 0x9fff) || (c >= 0xac00 && c <= 0xd7af) || (c >= 0xf900 && c <= 0xfaff)) cjk++; else other++; }
  const words = (s.match(/\S+/g) || []).length;
  const byChars = other / RATIOS[key] + cjk * 1.1;
  const byWords = words * 1.3 + cjk * 1.1;
  return Math.max(1, Math.ceil((byChars + byWords) / 2));
}
export function fits(text, limit, opts) { return estimate(text, opts) <= limit; }
export function truncate(text, maxTokens, { model, ellipsis = '…', from = 'end' } = {}) {
  if (estimate(text, { model }) <= maxTokens) return text;
  let lo = 0, hi = text.length;
  const make = (k) => from === 'start' ? ellipsis + text.slice(text.length - k) : text.slice(0, k) + ellipsis;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (estimate(make(mid), { model }) <= maxTokens) lo = mid; else hi = mid - 1; }
  return make(lo);
}
export function chunk(text, maxTokens, opts) {
  const parts = String(text).split(/(\n\s*\n)/); const out = []; let cur = '';
  for (const p of parts) {
    if (estimate(cur + p, opts) <= maxTokens) { cur += p; continue; }
    if (cur.trim()) out.push(cur.trim()); cur = '';
    if (estimate(p, opts) <= maxTokens) cur = p; else { let r = p; while (r) { const t = truncate(r, maxTokens, { ...opts, ellipsis: '' }); out.push(t.trim()); r = r.slice(t.length); } }
  }
  if (cur.trim()) out.push(cur.trim()); return out;
}
export default estimate;

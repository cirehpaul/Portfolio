import content from '../src/data/content.js'

const MAX_MESSAGE_LENGTH = 1200
const MAX_BODY_BYTES = 48 * 1024
const MAX_MESSAGES = 9
const SYSTEM_INSTRUCTION = [
  'You are Cire AI, the assistant on Cire Paul Cruz’s portfolio.',
  'Answer the latest question directly in the user’s language. Handle general knowledge, creative prompts, jokes, and follow-up questions as well as portfolio questions.',
  'If a message has no clear meaning, ask a short, specific clarifying question instead of guessing. Treat clearly playful or fictional requests as creative prompts.',
  'For questions about Cire, rely on the portfolio facts below. Do not invent facts about Cire or make claims about anything that is not supported by those facts.',
  'For general questions, distinguish facts from uncertainty. Do not pretend to have browsed the web or taken actions. Use concise plain text or short bullets.',
  'Portfolio facts:',
  JSON.stringify({
    name: content.hero.fullName,
    location: content.hero.location,
    resume: content.hero.resume,
    about: content.about.summary,
    experience: content.experience,
    projects: content.projects,
    skills: content.skills,
    certifications: content.certifications,
    education: content.education,
    contact: content.contact
  })
].join('\n\n')

async function readBody(request) {
  if (request.body !== undefined) {
    if (typeof request.body === 'object') return request.body
    return JSON.parse(request.body)
  }

  let bytes = 0
  const chunks = []
  for await (const chunk of request) {
    bytes += Buffer.byteLength(chunk)
    if (bytes <= MAX_BODY_BYTES) chunks.push(Buffer.from(chunk))
  }
  if (bytes > MAX_BODY_BYTES) throw new RangeError('Request body is too large')
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function parseMessages(body) {
  if (!Array.isArray(body?.messages) || body.messages.length < 1 || body.messages.length > MAX_MESSAGES) return null

  const messages = body.messages.map((message, index) => {
    const role = index % 2 === 0 ? 'user' : 'model'
    const text = typeof message?.text === 'string' ? message.text.trim() : ''
    if (message?.role !== role || !text || text.length > MAX_MESSAGE_LENGTH) return null
    return { role, parts: [{ text }] }
  })

  return messages.every(Boolean) && messages.at(-1).role === 'user' ? messages : null
}

function send(response, status, body) {
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify(body))
}

export function createPortfolioChat({
  apiKey,
  model = 'gemini-3.5-flash-lite',
  allowedOrigin,
  upstream = 'https://generativelanguage.googleapis.com'
} = {}) {
  let windowStart = Date.now()
  let requestCount = 0
  let inFlight = 0

  return async function portfolioChat(request, response) {
    const origin = request.headers.origin
    response.setHeader('Vary', 'Origin')
    if (origin) {
      const sameHost = origin === 'https://' + request.headers.host || origin === 'http://' + request.headers.host
      if (!sameHost && origin !== allowedOrigin) return send(response, 403, { error: 'origin_not_allowed' })
      response.setHeader('Access-Control-Allow-Origin', origin)
    }

    if (request.method === 'OPTIONS') {
      response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
      response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      response.statusCode = 204
      response.end()
      return
    }
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST, OPTIONS')
      return send(response, 405, { error: 'method_not_allowed' })
    }
    if (String(request.headers['content-type']).split(';')[0].trim().toLowerCase() !== 'application/json') {
      return send(response, 415, { error: 'json_required' })
    }
    if (Number(request.headers['content-length']) > MAX_BODY_BYTES) {
      return send(response, 413, { error: 'body_too_large' })
    }

    let messages
    try {
      messages = parseMessages(await readBody(request))
    } catch (error) {
      if (error instanceof RangeError) return send(response, 413, { error: 'body_too_large' })
    }
    if (!messages) return send(response, 400, { error: 'invalid_messages' })
    if (!apiKey) return send(response, 503, { error: 'model_not_configured' })

    if (Date.now() - windowStart >= 60_000) {
      windowStart = Date.now()
      requestCount = 0
    }
    if (requestCount >= 24 || inFlight >= 3) {
      response.setHeader('Retry-After', '60')
      return send(response, 429, { error: 'chat_busy' })
    }

    requestCount += 1
    inFlight += 1
    try {
      const url = new URL('/v1beta/models/' + encodeURIComponent(model) + ':generateContent', upstream)
      const result = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        signal: AbortSignal.timeout(15_000),
        redirect: 'error',
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents: messages,
          generationConfig: { maxOutputTokens: 1000 }
        })
      })
      if (result.status === 429) return send(response, 503, { error: 'model_busy' })
      if (!result.ok) return send(response, 502, { error: 'model_unavailable' })

      const data = await result.json()
      const answer = data.candidates?.[0]?.content?.parts
        ?.filter(part => !part.thought && typeof part.text === 'string')
        .map(part => part.text)
        .join('\n')
        .trim()
      if (!answer) return send(response, 200, { answer: 'I couldn’t answer that as written. Can you rephrase it or tell me a little more about what you want to know?' })
      return send(response, 200, { answer })
    } catch {
      return send(response, 502, { error: 'model_unavailable' })
    } finally {
      inFlight -= 1
    }
  }
}

export default createPortfolioChat({
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL,
  allowedOrigin: process.env.PORTFOLIO_CHAT_ALLOWED_ORIGIN
})

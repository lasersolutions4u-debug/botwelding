const TO = 'sales@botwelding.com'

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

function clean(value) {
  return String(value ?? '')
    .replace(/\r/g, '')
    .trim()
    .slice(0, 4000)
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function buildMessage(fields) {
  return [
    `Name: ${fields.name}`,
    `Company: ${fields.company || '—'}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || '—'}`,
    `Country: ${fields.country || '—'}`,
    `Product: ${fields.product}`,
    `Material / process: ${fields.material || '—'}`,
    '',
    fields.message,
    '',
    '— sent from botwelding.com contact form',
  ].join('\n')
}

async function sendViaResend(env, fields) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'BotWelding Website <onboarding@resend.dev>',
      to: [env.MAIL_TO || TO],
      reply_to: fields.email,
      subject: `Welding inquiry — ${fields.company || fields.name}`,
      text: buildMessage(fields),
    }),
  })
  if (!res.ok) {
    return { ok: false, status: 502, error: 'Email provider rejected the message.' }
  }
  return { ok: true }
}

export async function onRequestPost({ request, env }) {
  let payload
  try {
    payload = await request.json()
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body.' })
  }

  if (clean(payload.website)) {
    return json(200, { ok: true })
  }

  const fields = {
    name: clean(payload.name),
    company: clean(payload.company),
    email: clean(payload.email).toLowerCase(),
    phone: clean(payload.phone),
    country: clean(payload.country),
    product: clean(payload.product),
    material: clean(payload.material),
    message: clean(payload.message),
  }

  const errors = {}
  if (fields.name.length < 2) errors.name = 'Please enter your name.'
  if (!isEmail(fields.email)) errors.email = 'Please enter a valid email.'
  if (!fields.product) errors.product = 'Please select a product interest.'
  if (fields.message.length < 10) errors.message = 'Please add a short message (at least 10 characters).'
  if (Object.keys(errors).length) return json(400, { ok: false, errors })

  if (!env.RESEND_API_KEY) {
    return json(503, {
      ok: false,
      error: 'The inquiry form is not connected yet. Please email sales@botwelding.com or use WhatsApp.',
    })
  }

  try {
    const result = await sendViaResend(env, fields)
    if (!result.ok) {
      return json(result.status || 502, {
        ok: false,
        error: 'Could not send right now. Please email sales@botwelding.com or use WhatsApp.',
      })
    }
    return json(200, { ok: true })
  } catch {
    return json(502, {
      ok: false,
      error: 'Could not send right now. Please email sales@botwelding.com or use WhatsApp.',
    })
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'Use POST.' })
}

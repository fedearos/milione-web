import { NextResponse } from 'next/server'
import { google } from 'googleapis'

const ALLOWED_ACTIONS = ['whatsapp', 'instagram', 'facebook', 'maps', 'telefono', 'feditec'] as const

export async function POST(request: Request) {
  try {
    const host = request.headers.get('host') || ''
    if (host.includes('localhost') || host.startsWith('qa.')) {
      return NextResponse.json({ ok: true, skipped: 'non-prod' })
    }

    const body = await request.json()
    const action = String(body?.action || '').toLowerCase()
    const location = String(body?.location || 'landing')

    if (!ALLOWED_ACTIONS.includes(action as (typeof ALLOWED_ACTIONS)[number])) {
      return NextResponse.json({ ok: false, error: 'Acción inválida' }, { status: 400 })
    }

    const spreadsheetId = process.env.GOOGLE_SHEET_ID
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')

    if (!spreadsheetId || !clientEmail || !privateKey) {
      return NextResponse.json({ ok: false, error: 'Faltan credenciales' }, { status: 500 })
    }

    const auth = new google.auth.GoogleAuth({
      credentials: { client_email: clientEmail, private_key: privateKey },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    const sheets = google.sheets({ version: 'v4', auth })

    const now = new Date()
    const arDate = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'America/Argentina/Buenos_Aires',
      dateStyle: 'short',
      timeStyle: 'medium',
    }).format(now)
    const monthKey = arDate.slice(0, 7) // Ej: "2026-12"

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'eventosWeb!A:D',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[arDate, monthKey, action, location]],
      },
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error registrando evento:', error)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
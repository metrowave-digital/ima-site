import { NextResponse, type NextRequest } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

export const runtime = 'nodejs'

const inquiryTypes = [
  'General Inquiry',
  'Partnership',
  'Sponsorship',
  'Programs & Education',
  'Media / Press',
  'Volunteer Interest',
  'Events',
  'Other',
] as const

const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  email: z.string().trim().email('A valid email is required').max(180),
  phone: z.string().trim().max(40).optional(),
  organization: z.string().trim().max(160).optional(),
  inquiryType: z.enum(inquiryTypes),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000),
  source: z.string().trim().max(80).optional(),
  company: z.string().trim().optional(),
})

function getFormValue(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function redirectToContact(request: NextRequest, status: string) {
  const url = new URL('/contact', request.url)
  url.searchParams.set('status', status)

  return NextResponse.redirect(url, { status: 303 })
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function buildPlainTextEmail(data: z.infer<typeof contactSchema>) {
  return `
New IMA contact form submission

Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Organization: ${data.organization || 'Not provided'}
Inquiry Type: ${data.inquiryType}
Source: ${data.source || 'Not provided'}

Message:
${data.message}
`.trim()
}

function buildHtmlEmail(data: z.infer<typeof contactSchema>) {
  const fullName = `${data.firstName} ${data.lastName}`

  return `
    <div style="font-family: Arial, sans-serif; color: #1B2021; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New IMA Contact Form Submission</h2>

      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Name</td>
          <td style="padding: 8px 0;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Email</td>
          <td style="padding: 8px 0;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Phone</td>
          <td style="padding: 8px 0;">${escapeHtml(data.phone || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Organization</td>
          <td style="padding: 8px 0;">${escapeHtml(data.organization || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Inquiry Type</td>
          <td style="padding: 8px 0;">${escapeHtml(data.inquiryType)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: bold;">Source</td>
          <td style="padding: 8px 0;">${escapeHtml(data.source || 'Not provided')}</td>
        </tr>
      </table>

      <hr style="border: none; border-top: 1px solid #ddd; margin: 24px 0;" />

      <h3 style="margin: 0 0 12px;">Message</h3>
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const rawData = {
      firstName: getFormValue(formData, 'firstName'),
      lastName: getFormValue(formData, 'lastName'),
      email: getFormValue(formData, 'email'),
      phone: getFormValue(formData, 'phone'),
      organization: getFormValue(formData, 'organization'),
      inquiryType: getFormValue(formData, 'inquiryType'),
      message: getFormValue(formData, 'message'),
      source: getFormValue(formData, 'source'),
      company: getFormValue(formData, 'company'),
    }

    const parsed = contactSchema.safeParse(rawData)

    if (!parsed.success) {
      console.error('Invalid contact form submission:', parsed.error.flatten())
      return redirectToContact(request, 'invalid')
    }

    const data = parsed.data

    // Honeypot spam protection.
    // Real users will not see or fill this field.
    if (data.company) {
      return redirectToContact(request, 'sent')
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY')
      return redirectToContact(request, 'server-error')
    }

    const resend = new Resend(process.env.RESEND_API_KEY)

    const toEmail = process.env.CONTACT_TO_EMAIL || 'team@imanational.org'
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      'Intercultural Media Alliance <noreply@imanational.org>'

    const fullName = `${data.firstName} ${data.lastName}`

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `IMA Contact Form: ${data.inquiryType} from ${fullName}`,
      text: buildPlainTextEmail(data),
      html: buildHtmlEmail(data),
    })

    if (error) {
      console.error('Resend contact form error:', error)
      return redirectToContact(request, 'server-error')
    }

    return redirectToContact(request, 'sent')
  } catch (error) {
    console.error('Contact form route error:', error)
    return redirectToContact(request, 'server-error')
  }
}
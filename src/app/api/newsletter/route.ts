import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID;

if (!AUDIENCE_ID) {
  throw new Error('Missing RESEND_AUDIENCE_ID environment variable');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const firstName =
      typeof body.firstName === 'string' ? body.firstName.trim() : '';
    const lastName =
      typeof body.lastName === 'string' ? body.lastName.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim() : '';

    if (!email || !firstName || !lastName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    /* --------------------------------------------------
       1️⃣ Add contact to Resend Audience (idempotent)
    -------------------------------------------------- */
    await resend.contacts.create({
      email,
      firstName,
      lastName,
      audienceId: AUDIENCE_ID,
    });

    /* --------------------------------------------------
       2️⃣ Send IMA confirmation email
    -------------------------------------------------- */
    await resend.emails.send({
      from: 'Intercultural Media Alliance <no-reply@imanational.org>',
      to: email,
      subject: 'Welcome to Intercultural Media Alliance',
      html: `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#0b0d10;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
    <div style="padding:40px 16px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#11131a;border-radius:16px;">
        <tr>
          <td style="padding:40px;">

            <!-- Brand -->
            <div style="
              text-align:center;
              font-size:11px;
              letter-spacing:0.14em;
              text-transform:uppercase;
              color:#7f7caf;
              margin-bottom:28px;
            ">
              Intercultural Media Alliance
            </div>

            <!-- Title -->
            <h1 style="
              margin:0 0 16px;
              font-size:24px;
              font-weight:600;
              line-height:1.3;
            ">
              Welcome, ${firstName}
            </h1>

            <!-- Intro -->
            <p style="
              font-size:15px;
              line-height:1.6;
              color:rgba(255,255,255,0.85);
              margin:0 0 20px;
            ">
              Thank you for connecting with <strong>Intercultural Media Alliance</strong>.
              You are now subscribed to receive institutional updates, program announcements,
              and opportunities across our ecosystem.
            </p>

            <!-- Mission -->
            <p style="
              font-size:14px;
              line-height:1.6;
              color:rgba(255,255,255,0.75);
              margin:0 0 28px;
            ">
              IMA is a global cultural and educational institution advancing excellence
              across media, arts, and storytelling — bridging education, industry,
              and cultural legacy.
            </p>

            <!-- Divider -->
            <div style="
              height:1px;
              background:rgba(255,255,255,0.12);
              margin:32px 0;
            "></div>

            <!-- Footer -->
            <p style="
              font-size:12px;
              line-height:1.5;
              color:rgba(255,255,255,0.6);
              margin:0;
            ">
              You may update your preferences or unsubscribe at any time using the link
              included in our emails.
            </p>

            <p style="
              margin-top:18px;
              font-size:11px;
              letter-spacing:0.1em;
              text-transform:uppercase;
              color:rgba(255,255,255,0.5);
            ">
              Intercultural Media Alliance
            </p>

          </td>
        </tr>
      </table>
    </div>
  </body>
</html>
      `,
    });

    // ✅ RESPONSE BODY (CLIENT CAN READ THIS)
    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully',
    });
  } catch (error: unknown) {
    console.error('IMA newsletter signup error:', error);

    if (error instanceof Error) {
      if (error.message.toLowerCase().includes('already exists')) {
        return NextResponse.json({
          success: true,
          message: 'Already subscribed',
        });
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to subscribe',
      },
      { status: 500 }
    );
  }
}
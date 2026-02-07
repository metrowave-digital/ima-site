export interface NewsletterConfirmationProps {
  firstName: string;
  topics: string[];
}

export function newsletterConfirmationEmail({
  firstName,
  topics,
}: NewsletterConfirmationProps): string {
  const topicsList = topics.map((t) => `<li>${t}</li>`).join('');

  return `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#0b0d10;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
      <tr>
        <td align="center">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#11131a;border-radius:16px;padding:40px 32px;">
            
            <tr>
              <td align="center" style="padding-bottom:24px;">
                <p style="margin:0;font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;color:#7f7caf;">
                  Intercultural Media Alliance
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding-bottom:16px;">
                <h1 style="margin:0;font-size:1.4rem;font-weight:600;">
                  Welcome, ${firstName}
                </h1>
              </td>
            </tr>

            <tr>
              <td style="padding-bottom:20px;">
                <p style="margin:0;font-size:0.95rem;line-height:1.6;color:rgba(255,255,255,0.85);">
                  Thank you for connecting with <strong>Intercultural Media Alliance</strong>.
                  You’ve been subscribed to receive updates in the following areas:
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding-bottom:24px;">
                <ul style="margin:0;padding-left:20px;font-size:0.9rem;line-height:1.6;">
                  ${topicsList}
                </ul>
              </td>
            </tr>

            <tr>
              <td style="padding-bottom:24px;">
                <p style="margin:0;font-size:0.9rem;line-height:1.6;color:rgba(255,255,255,0.75);">
                  IMA is a global cultural and educational institution advancing excellence
                  across media, arts, and storytelling — bridging education, industry,
                  and cultural legacy.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding-top:24px;border-top:1px solid rgba(255,255,255,0.12);">
                <p style="margin:0;font-size:0.75rem;color:rgba(255,255,255,0.6);">
                  You may update your preferences or unsubscribe at any time using the
                  link included in our emails.
                </p>
                <p style="margin-top:16px;font-size:0.75rem;letter-spacing:0.08em;text-transform:uppercase;color:rgba(255,255,255,0.5);">
                  Intercultural Media Alliance
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}
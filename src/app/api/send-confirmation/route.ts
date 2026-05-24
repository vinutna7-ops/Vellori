import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import type { Order } from '@/lib/types'

function formatPrice(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

function buildEmailHtml(order: Order): string {
  const { shipping, items, total } = order
  const shippingCost = total >= 250 ? 0 : 18
  const grandTotal = total + shippingCost

  const itemRows = items.map(item => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #E8DCC8;font-family:'Georgia',serif;font-size:14px;font-weight:300;color:#3A3028;">
        ${item.product.name}
      </td>
      <td style="padding:12px 0;border-bottom:1px solid #E8DCC8;font-family:system-ui,sans-serif;font-size:11px;color:#8B7355;text-transform:uppercase;letter-spacing:0.15em;">
        ${item.size} · ${item.color.name} · Qty ${item.quantity}
      </td>
      <td style="padding:12px 0;border-bottom:1px solid #E8DCC8;font-family:system-ui,sans-serif;font-size:12px;color:#3A3028;text-align:right;">
        ${formatPrice(item.product.price * item.quantity)}
      </td>
    </tr>
  `).join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmed — Vellori</title>
</head>
<body style="margin:0;padding:0;background-color:#F0EBE3;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F0EBE3;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#F5F0E8;">

          <!-- Header -->
          <tr>
            <td style="background-color:#3A3028;padding:40px 48px;text-align:center;">
              <p style="margin:0;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.4em;text-transform:uppercase;color:#C8B89A;">
                Vellori
              </p>
              <p style="margin:6px 0 0;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.25em;text-transform:uppercase;color:#8B7355;">
                Coastal Luxury Resort Wear
              </p>
            </td>
          </tr>

          <!-- Hero message -->
          <tr>
            <td style="padding:48px 48px 32px;text-align:center;border-bottom:1px solid #E8DCC8;">
              <p style="margin:0 0 8px;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#8B7355;">
                Order Confirmed
              </p>
              <h1 style="margin:0 0 12px;font-family:'Georgia',serif;font-size:32px;font-weight:300;color:#3A3028;">
                Thank You, ${shipping.firstName}.
              </h1>
              <p style="margin:0;font-family:'Georgia',serif;font-style:italic;font-size:15px;font-weight:300;color:#8B7355;">
                Your pieces are on their way.
              </p>
              <p style="margin:16px 0 0;font-family:system-ui,sans-serif;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#8B7355;">
                Order ${order.id}
              </p>
            </td>
          </tr>

          <!-- Items -->
          <tr>
            <td style="padding:32px 48px;">
              <p style="margin:0 0 16px;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#3A3028;">
                Your Order
              </p>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemRows}
                <tr>
                  <td colspan="2" style="padding:12px 0 4px;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:#8B7355;">
                    Subtotal
                  </td>
                  <td style="padding:12px 0 4px;font-family:system-ui,sans-serif;font-size:12px;color:#3A3028;text-align:right;">
                    ${formatPrice(total)}
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding:4px 0;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:#8B7355;">
                    Shipping
                  </td>
                  <td style="padding:4px 0;font-family:system-ui,sans-serif;font-size:12px;color:#3A3028;text-align:right;">
                    ${shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                  </td>
                </tr>
                <tr>
                  <td colspan="2" style="padding:12px 0 0;border-top:1px solid #E8DCC8;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#3A3028;">
                    Total
                  </td>
                  <td style="padding:12px 0 0;border-top:1px solid #E8DCC8;font-family:system-ui,sans-serif;font-size:14px;color:#3A3028;text-align:right;font-weight:500;">
                    ${formatPrice(grandTotal)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Shipping address -->
          <tr>
            <td style="padding:0 48px 32px;">
              <div style="background-color:#EDE8DF;padding:24px;">
                <p style="margin:0 0 12px;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#3A3028;">
                  Shipping To
                </p>
                <p style="margin:0;font-family:'Georgia',serif;font-size:14px;font-weight:300;color:#3A3028;line-height:1.7;">
                  ${shipping.firstName} ${shipping.lastName}<br/>
                  ${shipping.address}<br/>
                  ${shipping.city}, ${shipping.state} ${shipping.zip}<br/>
                  ${shipping.country}
                </p>
              </div>
            </td>
          </tr>

          <!-- Delivery note -->
          <tr>
            <td style="padding:0 48px 40px;text-align:center;">
              <p style="margin:0;font-family:'Georgia',serif;font-style:italic;font-size:13px;font-weight:300;color:#8B7355;line-height:1.7;">
                Your pieces are being carefully prepared and will arrive<br/>within 5–7 business days.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#3A3028;padding:28px 48px;text-align:center;">
              <p style="margin:0;font-family:system-ui,sans-serif;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#8B7355;">
                Crafted from the World's Finest Linens · Designed for Coastal Living
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'Email service not configured' }, { status: 503 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const order: Order = await request.json()

  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? 'Vellori <onboarding@resend.dev>',
    to: order.shipping.email,
    subject: `Order Confirmed — ${order.id}`,
    html: buildEmailHtml(order),
  })

  if (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

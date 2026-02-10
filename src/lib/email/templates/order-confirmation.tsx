import type { Order } from '@/payload-types'

interface OrderItem {
  snapshotProductId: string
  title: string
  price: number
  quantity: number
  sku?: string
}

interface Address {
  firstName: string
  lastName: string
  address1: string
  address2?: string
  city: string
  state?: string
  postalCode: string
  country: string
  phone?: string
}

/**
 * Format price for email display
 */
function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

/**
 * Generate order confirmation email HTML
 */
export function generateOrderConfirmationEmail(order: Order): {
  subject: string
  html: string
  text: string
} {
  const items = (order.items || []) as OrderItem[]
  const shippingAddress = order.shippingAddress as Address | undefined
  const currency = order.currency || 'EUR'
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

  const subject = `Order Confirmed - #${order.orderNumber}`

  const itemsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eaeaea;">
          <strong>${item.title}</strong>
          ${item.sku ? `<br><span style="color: #666; font-size: 12px;">SKU: ${item.sku}</span>` : ''}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eaeaea; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eaeaea; text-align: right;">
          ${formatPrice(item.price, currency)}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eaeaea; text-align: right;">
          ${formatPrice(item.price * item.quantity, currency)}
        </td>
      </tr>
    `,
    )
    .join('')

  const itemsText = items
    .map(
      (item) =>
        `- ${item.title} x ${item.quantity} = ${formatPrice(item.price * item.quantity, currency)}`,
    )
    .join('\n')

  const addressHtml = shippingAddress
    ? `
      <p style="margin: 0;">
        ${shippingAddress.firstName} ${shippingAddress.lastName}<br>
        ${shippingAddress.address1}<br>
        ${shippingAddress.address2 ? `${shippingAddress.address2}<br>` : ''}
        ${shippingAddress.city}${shippingAddress.state ? `, ${shippingAddress.state}` : ''} ${shippingAddress.postalCode}<br>
        ${shippingAddress.country}
        ${shippingAddress.phone ? `<br>Phone: ${shippingAddress.phone}` : ''}
      </p>
    `
    : '<p style="margin: 0;">No shipping address provided</p>'

  const addressText = shippingAddress
    ? `${shippingAddress.firstName} ${shippingAddress.lastName}
${shippingAddress.address1}
${shippingAddress.address2 || ''}
${shippingAddress.city}${shippingAddress.state ? `, ${shippingAddress.state}` : ''} ${shippingAddress.postalCode}
${shippingAddress.country}
${shippingAddress.phone ? `Phone: ${shippingAddress.phone}` : ''}`
    : 'No shipping address provided'

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <!-- Header -->
          <tr>
            <td style="background-color: #000000; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 600;">
                Order Confirmed!
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px; font-size: 16px; color: #333;">
                Hi ${order.customerName || 'Customer'},
              </p>

              <p style="margin: 0 0 30px; font-size: 16px; color: #333;">
                Thank you for your order! We've received your order and it's being processed.
              </p>

              <!-- Order Info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9f9f9; border-radius: 6px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 20px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="50%">
                          <p style="margin: 0; font-size: 12px; color: #666; text-transform: uppercase;">Order Number</p>
                          <p style="margin: 5px 0 0; font-size: 16px; font-weight: 600; color: #333;">${order.orderNumber}</p>
                        </td>
                        <td width="50%" style="text-align: right;">
                          <p style="margin: 0; font-size: 12px; color: #666; text-transform: uppercase;">Order Date</p>
                          <p style="margin: 5px 0 0; font-size: 16px; color: #333;">${new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Items -->
              <h2 style="margin: 0 0 15px; font-size: 18px; font-weight: 600; color: #333;">Order Summary</h2>

              <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #eaeaea; border-radius: 6px; margin-bottom: 20px;">
                <thead>
                  <tr style="background-color: #f9f9f9;">
                    <th style="padding: 12px; text-align: left; font-size: 12px; color: #666; text-transform: uppercase;">Item</th>
                    <th style="padding: 12px; text-align: center; font-size: 12px; color: #666; text-transform: uppercase;">Qty</th>
                    <th style="padding: 12px; text-align: right; font-size: 12px; color: #666; text-transform: uppercase;">Price</th>
                    <th style="padding: 12px; text-align: right; font-size: 12px; color: #666; text-transform: uppercase;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
              </table>

              <!-- Totals -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                <tr>
                  <td width="60%"></td>
                  <td width="40%">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 8px 0; color: #666;">Subtotal</td>
                        <td style="padding: 8px 0; text-align: right;">${formatPrice(order.subtotal, currency)}</td>
                      </tr>
                      ${order.shipping ? `
                      <tr>
                        <td style="padding: 8px 0; color: #666;">Shipping</td>
                        <td style="padding: 8px 0; text-align: right;">${formatPrice(order.shipping, currency)}</td>
                      </tr>
                      ` : ''}
                      ${order.tax ? `
                      <tr>
                        <td style="padding: 8px 0; color: #666;">Tax</td>
                        <td style="padding: 8px 0; text-align: right;">${formatPrice(order.tax, currency)}</td>
                      </tr>
                      ` : ''}
                      <tr>
                        <td style="padding: 12px 0; border-top: 2px solid #000; font-weight: 600; font-size: 18px;">Total</td>
                        <td style="padding: 12px 0; border-top: 2px solid #000; text-align: right; font-weight: 600; font-size: 18px;">${formatPrice(order.total, currency)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Shipping Address -->
              <h2 style="margin: 0 0 15px; font-size: 18px; font-weight: 600; color: #333;">Shipping Address</h2>
              <div style="background-color: #f9f9f9; border-radius: 6px; padding: 20px; margin-bottom: 30px;">
                ${addressHtml}
              </div>

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${baseUrl}/account/orders/${order.id}" style="display: inline-block; background-color: #000000; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600;">
                      View Order Details
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #eaeaea;">
              <p style="margin: 0 0 10px; font-size: 14px; color: #666;">
                Questions about your order? Contact our support team.
              </p>
              <p style="margin: 0; font-size: 12px; color: #999;">
                This email was sent by MiCMS Shop
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()

  const text = `
Order Confirmed!

Hi ${order.customerName || 'Customer'},

Thank you for your order! We've received your order and it's being processed.

Order Number: ${order.orderNumber}
Order Date: ${new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

Order Summary:
${itemsText}

Subtotal: ${formatPrice(order.subtotal, currency)}
${order.shipping ? `Shipping: ${formatPrice(order.shipping, currency)}` : ''}
${order.tax ? `Tax: ${formatPrice(order.tax, currency)}` : ''}
Total: ${formatPrice(order.total, currency)}

Shipping Address:
${addressText}

View your order: ${baseUrl}/account/orders/${order.id}

Questions about your order? Contact our support team.

This email was sent by MiCMS Shop
  `.trim()

  return { subject, html, text }
}

/**
 * Generate order shipped email HTML
 */
export function generateOrderShippedEmail(
  order: Order,
  trackingNumber?: string,
  trackingUrl?: string,
): { subject: string; html: string; text: string } {
  const subject = `Your Order Has Shipped - #${order.orderNumber}`
  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

  const trackingHtml = trackingNumber
    ? `
      <p style="margin: 20px 0; font-size: 16px; color: #333;">
        <strong>Tracking Number:</strong> ${trackingNumber}
        ${trackingUrl ? `<br><a href="${trackingUrl}" style="color: #0066cc;">Track your package</a>` : ''}
      </p>
    `
    : ''

  const trackingText = trackingNumber
    ? `Tracking Number: ${trackingNumber}${trackingUrl ? `\nTrack your package: ${trackingUrl}` : ''}`
    : ''

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; padding: 40px;">
          <tr>
            <td>
              <h1 style="margin: 0 0 20px; color: #333; font-size: 24px;">Your Order Has Shipped!</h1>
              <p style="margin: 0 0 20px; font-size: 16px; color: #333;">
                Hi ${order.customerName || 'Customer'},
              </p>
              <p style="margin: 0 0 20px; font-size: 16px; color: #333;">
                Great news! Your order #${order.orderNumber} has been shipped and is on its way to you.
              </p>
              ${trackingHtml}
              <a href="${baseUrl}/account/orders/${order.id}" style="display: inline-block; background-color: #000000; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: 600;">
                View Order Details
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()

  const text = `
Your Order Has Shipped!

Hi ${order.customerName || 'Customer'},

Great news! Your order #${order.orderNumber} has been shipped and is on its way to you.

${trackingText}

View your order: ${baseUrl}/account/orders/${order.id}
  `.trim()

  return { subject, html, text }
}

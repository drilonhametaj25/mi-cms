import type { CollectionAfterChangeHook } from 'payload'
import type { Order } from '@/payload-types'
import { sendEmail, isEmailConfigured } from '@/lib/email/resend'
import { generateOrderConfirmationEmail } from '@/lib/email/templates/order-confirmation'

/**
 * Send order confirmation email when order status changes to 'paid'
 */
export const sendOrderConfirmation: CollectionAfterChangeHook<Order> = async ({
  doc,
  previousDoc,
  operation,
}) => {
  // Only send email when status changes to 'paid'
  const statusChangedToPaid =
    doc.status === 'paid' && previousDoc?.status !== 'paid'

  // Also send on create if already paid (e.g., PayPal instant payment)
  const createdAsPaid = operation === 'create' && doc.status === 'paid'

  if (!statusChangedToPaid && !createdAsPaid) {
    return doc
  }

  // Check if email is configured
  if (!isEmailConfigured()) {
    console.log(
      `Order ${doc.orderNumber}: Email service not configured, skipping confirmation email`,
    )
    return doc
  }

  // Ensure customer email exists
  if (!doc.customerEmail) {
    console.warn(`Order ${doc.orderNumber}: No customer email, skipping confirmation`)
    return doc
  }

  try {
    const { subject, html, text } = generateOrderConfirmationEmail(doc)

    const result = await sendEmail({
      to: doc.customerEmail,
      subject,
      html,
      text,
    })

    if (result.success) {
      console.log(
        `Order ${doc.orderNumber}: Confirmation email sent to ${doc.customerEmail}`,
      )
    } else {
      console.error(
        `Order ${doc.orderNumber}: Failed to send confirmation email:`,
        result.error,
      )
    }
  } catch (error) {
    console.error(`Order ${doc.orderNumber}: Error sending confirmation email:`, error)
  }

  return doc
}

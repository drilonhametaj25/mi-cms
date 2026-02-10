import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Generates a unique order number before creating an order
 * Format: ORD-YYYYMMDD-XXXXX (e.g., ORD-20260208-00001)
 */
export const generateOrderNumber: CollectionBeforeChangeHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create') {
    return data
  }

  // If order number already exists, don't regenerate
  if (data.orderNumber) {
    return data
  }

  const { payload } = req

  // Get today's date in YYYYMMDD format
  const today = new Date()
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '')

  // Count orders created today to generate sequential number
  const todayStart = new Date(today.setHours(0, 0, 0, 0))
  const todayEnd = new Date(today.setHours(23, 59, 59, 999))

  const { totalDocs } = await payload.count({
    collection: 'orders',
    where: {
      createdAt: {
        greater_than_equal: todayStart.toISOString(),
        less_than_equal: todayEnd.toISOString(),
      },
    },
  })

  // Generate order number with 5-digit sequence
  const sequence = String(totalDocs + 1).padStart(5, '0')
  const orderNumber = `ORD-${dateStr}-${sequence}`

  return {
    ...data,
    orderNumber,
  }
}

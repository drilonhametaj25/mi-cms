import type { CollectionAfterChangeHook } from 'payload'
import Stripe from 'stripe'

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2026-01-28.clover' })
  : null

/**
 * Syncs product to Stripe after create/update
 * Creates or updates Stripe Product and Price
 */
export const syncToStripe: CollectionAfterChangeHook = async ({
  doc,
  operation,
  req,
}) => {
  // Skip if no Stripe configuration
  if (!stripe) {
    console.log('[syncToStripe] Stripe not configured, skipping sync')
    return doc
  }

  // Only sync active products
  if (doc.status !== 'active') {
    console.log(`[syncToStripe] Product ${doc.id} is not active, skipping sync`)
    return doc
  }

  try {
    const { payload } = req
    let stripeProductId = doc.stripeProductId
    let stripePriceId = doc.stripePriceId

    // Get first image URL if available
    const firstImage = doc.images?.[0]?.image
    const imageUrl = typeof firstImage === 'object' && firstImage?.url ? firstImage.url : undefined

    // Create or update Stripe Product
    if (!stripeProductId) {
      // Create new Stripe product
      const stripeProduct = await stripe.products.create({
        name: doc.name,
        description: doc.shortDescription || undefined,
        images: imageUrl ? [imageUrl] : undefined,
        metadata: {
          payloadProductId: doc.id,
          sku: doc.sku || '',
        },
      })
      stripeProductId = stripeProduct.id
      console.log(`[syncToStripe] Created Stripe product: ${stripeProductId}`)
    } else {
      // Update existing Stripe product
      await stripe.products.update(stripeProductId, {
        name: doc.name,
        description: doc.shortDescription || undefined,
        images: imageUrl ? [imageUrl] : undefined,
        metadata: {
          payloadProductId: doc.id,
          sku: doc.sku || '',
        },
      })
      console.log(`[syncToStripe] Updated Stripe product: ${stripeProductId}`)
    }

    // Price handling - Stripe prices are immutable, so we need to create new ones
    const priceInCents = Math.round((doc.salePrice ?? doc.price) * 100)

    // Check if we need to create a new price
    let needsNewPrice = !stripePriceId

    if (stripePriceId) {
      try {
        const existingPrice = await stripe.prices.retrieve(stripePriceId)
        // If price or currency changed, we need a new price
        if (
          existingPrice.unit_amount !== priceInCents ||
          existingPrice.currency !== doc.currency.toLowerCase()
        ) {
          // Archive old price
          await stripe.prices.update(stripePriceId, { active: false })
          needsNewPrice = true
        }
      } catch {
        // Price not found, create new one
        needsNewPrice = true
      }
    }

    if (needsNewPrice) {
      const newPrice = await stripe.prices.create({
        product: stripeProductId,
        unit_amount: priceInCents,
        currency: doc.currency.toLowerCase(),
        metadata: {
          payloadProductId: doc.id,
        },
      })
      stripePriceId = newPrice.id
      console.log(`[syncToStripe] Created Stripe price: ${stripePriceId}`)
    }

    // Update product with Stripe IDs if changed
    if (stripeProductId !== doc.stripeProductId || stripePriceId !== doc.stripePriceId) {
      await payload.update({
        collection: 'products',
        id: doc.id,
        data: {
          stripeProductId,
          stripePriceId,
        },
        // Prevent infinite loop by not triggering hooks
        context: {
          skipHooks: true,
        },
      })
    }

    return {
      ...doc,
      stripeProductId,
      stripePriceId,
    }
  } catch (error) {
    console.error('[syncToStripe] Error syncing to Stripe:', error)
    // Don't throw - we don't want to block product save
    return doc
  }
}

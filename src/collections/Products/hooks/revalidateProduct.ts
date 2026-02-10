import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Product } from '../../../payload-types'

// Safe wrappers for revalidation (only works in Next.js context)
const safeRevalidatePath = (path: string) => {
  try {
    revalidatePath(path)
  } catch {
    // Skip when not in Next.js context (CLI scripts)
  }
}

const safeRevalidateTag = (tag: string) => {
  try {
    revalidateTag(tag)
  } catch {
    // Skip when not in Next.js context (CLI scripts)
  }
}

export const revalidateProduct: CollectionAfterChangeHook<Product> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.status === 'active') {
      const path = `/shop/${doc.slug}`

      payload.logger.info(`Revalidating product at path: ${path}`)

      safeRevalidatePath(path)
      safeRevalidatePath('/shop')
      safeRevalidateTag('products-sitemap')
    }

    // If the product was previously active, we need to revalidate the old path
    if (previousDoc?.status === 'active' && doc.status !== 'active') {
      const oldPath = `/shop/${previousDoc.slug}`

      payload.logger.info(`Revalidating old product at path: ${oldPath}`)

      safeRevalidatePath(oldPath)
      safeRevalidatePath('/shop')
      safeRevalidateTag('products-sitemap')
    }
  }
  return doc
}

export const revalidateProductDelete: CollectionAfterDeleteHook<Product> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    const path = `/shop/${doc?.slug}`
    safeRevalidatePath(path)
    safeRevalidatePath('/shop')
    safeRevalidateTag('products-sitemap')
  }

  return doc
}

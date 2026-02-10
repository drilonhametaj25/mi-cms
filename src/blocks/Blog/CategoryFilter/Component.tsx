import React from 'react'
import type { CategoryFilterBlock as CategoryFilterBlockType, Category } from '@/payload-types'
import { CategoryFilter } from '@/components/blog/CategoryFilter'
import { cn } from '@/utilities/ui'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

type Props = CategoryFilterBlockType & {
  id?: string
}

const paddingClasses = {
  none: 'pt-0',
  small: 'pt-4',
  medium: 'pt-8',
  large: 'pt-16',
  xlarge: 'pt-24',
}

const paddingBottomClasses = {
  none: 'pb-0',
  small: 'pb-4',
  medium: 'pb-8',
  large: 'pb-16',
  xlarge: 'pb-24',
}

export const CategoryFilterBlockComponent: React.FC<Props> = async ({
  id,
  heading,
  variant = 'pills',
  categories: selectedCategories,
  showAll = true,
  showCounts = false,
  spacing,
}) => {
  const paddingTop = spacing?.paddingTop ?? 'medium'
  const paddingBottom = spacing?.paddingBottom ?? 'medium'

  // Fetch all categories from database
  const payload = await getPayload({ config: configPromise })

  const fetchedCategories = await payload.find({
    collection: 'categories',
    depth: 1,
    limit: 100,
    sort: 'title',
  })

  // Use selected categories if specified, otherwise use all fetched categories
  let displayCategories: Category[] = []

  if (selectedCategories && Array.isArray(selectedCategories) && selectedCategories.length > 0) {
    displayCategories = selectedCategories.filter(
      (cat): cat is Category => typeof cat === 'object' && cat !== null
    )
  } else {
    displayCategories = fetchedCategories.docs as Category[]
  }

  if (displayCategories.length === 0) {
    return null
  }

  return (
    <section
      id={`block-${id}`}
      className={cn(
        'container',
        paddingClasses[paddingTop as keyof typeof paddingClasses],
        paddingBottomClasses[paddingBottom as keyof typeof paddingBottomClasses]
      )}
    >
      {heading && (
        <h2 className="text-xl font-bold mb-4">{heading}</h2>
      )}
      <CategoryFilter
        categories={displayCategories}
        variant={variant as 'pills' | 'list' | 'dropdown'}
        showAll={showAll ?? true}
      />
    </section>
  )
}

export default CategoryFilterBlockComponent

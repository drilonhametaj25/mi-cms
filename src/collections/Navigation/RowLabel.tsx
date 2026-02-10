'use client'

import { useRowLabel } from '@payloadcms/ui'

export const RowLabel = () => {
  const { data } = useRowLabel<{ label?: string }>()
  return <span>{data?.label || 'Navigation Item'}</span>
}

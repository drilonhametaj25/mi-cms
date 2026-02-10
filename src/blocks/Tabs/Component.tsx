'use client'

import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import type { TabsBlock as TabsBlockProps } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'
import RichText from '@/components/RichText'

export const TabsBlock: React.FC<TabsBlockProps> = (props) => {
  const { title, tabs, defaultTab = 0, spacing, animationConfig } = props

  const [activeTab, setActiveTab] = useState(defaultTab ?? 0)

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  if (!tabs || tabs.length === 0) return null

  const content = (
    <div className="container mx-auto px-4">
      {title && (
        <h2 className="mb-8 text-center font-heading text-3xl font-bold md:text-4xl">{title}</h2>
      )}

      {/* Tab Navigation */}
      <div className="mb-6 flex flex-wrap justify-center gap-2 border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={cn(
              'relative px-4 py-3 text-sm font-medium transition-colors md:px-6 md:text-base',
              'hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              activeTab === index
                ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary'
                : 'text-gray-600 dark:text-gray-400',
            )}
            aria-selected={activeTab === index}
            role="tab"
          >
            {tab.icon && <span className="mr-2">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="mt-6">
        {tabs.map((tab, index) => (
          <div
            key={index}
            role="tabpanel"
            hidden={activeTab !== index}
            className={cn(activeTab === index ? 'block' : 'hidden')}
          >
            {tab.content && <RichText data={tab.content} />}
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <section
      className={cn(
        paddingTopClasses[paddingTop] ?? '',
        paddingBottomClasses[paddingBottom] ?? '',
      )}
    >
      {isAnimationEnabled ? <FadeIn direction="up">{content}</FadeIn> : content}
    </section>
  )
}

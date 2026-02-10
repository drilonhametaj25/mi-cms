'use client'

import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import type { NewsletterBlock as NewsletterBlockProps } from '@/payload-types'
import { FadeIn } from '@/components/animations'
import { paddingTopClasses, paddingBottomClasses, type SpacingSize } from '@/fields/spacing'

export const NewsletterBlock: React.FC<NewsletterBlockProps> = (props) => {
  const {
    title,
    description,
    placeholder = 'Enter your email',
    buttonText = 'Subscribe',
    successMessage = 'Thank you for subscribing!',
    style = 'inline',
    showPrivacyNote = true,
    privacyNote,
    formAction,
    spacing,
    animationConfig,
  } = props

  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const paddingTop = (spacing?.paddingTop as SpacingSize) ?? 'medium'
  const paddingBottom = (spacing?.paddingBottom as SpacingSize) ?? 'medium'
  const isAnimationEnabled = animationConfig?.enabled !== false

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')

    if (formAction) {
      // Submit to external service
      try {
        const formData = new FormData()
        formData.append('email', email)

        await fetch(formAction, {
          method: 'POST',
          body: formData,
          mode: 'no-cors',
        })

        setStatus('success')
        setEmail('')
      } catch {
        setStatus('error')
      }
    } else {
      // Simulate success for demo
      setTimeout(() => {
        setStatus('success')
        setEmail('')
      }, 1000)
    }
  }

  const renderForm = () => {
    if (status === 'success') {
      return (
        <div className="rounded-lg bg-green-50 p-4 text-center text-green-700 dark:bg-green-900/30 dark:text-green-400">
          {successMessage}
        </div>
      )
    }

    const inputClasses =
      'w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-gray-600 dark:bg-gray-800'
    const buttonClasses =
      'rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary/90 disabled:opacity-50'

    if (style === 'stacked') {
      return (
        <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder ?? undefined}
            required
            className={inputClasses}
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            className={cn(buttonClasses, 'w-full')}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Subscribing...' : buttonText}
          </button>
        </form>
      )
    }

    // Inline style
    return (
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-lg gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder ?? undefined}
          required
          className={cn(inputClasses, 'flex-1')}
          disabled={status === 'loading'}
        />
        <button type="submit" className={buttonClasses} disabled={status === 'loading'}>
          {status === 'loading' ? '...' : buttonText}
        </button>
      </form>
    )
  }

  const content = (
    <div className="container mx-auto px-4">
      <div
        className={cn(
          'mx-auto max-w-2xl text-center',
          style === 'card' &&
            'rounded-2xl bg-gray-50 p-8 dark:bg-gray-800 md:p-12',
        )}
      >
        {title && <h2 className="font-heading text-2xl font-bold md:text-3xl">{title}</h2>}
        {description && (
          <p className="mt-3 text-gray-600 dark:text-gray-400">{description}</p>
        )}

        <div className="mt-6">{renderForm()}</div>

        {showPrivacyNote && privacyNote && status !== 'success' && (
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{privacyNote}</p>
        )}

        {status === 'error' && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">
            Something went wrong. Please try again.
          </p>
        )}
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

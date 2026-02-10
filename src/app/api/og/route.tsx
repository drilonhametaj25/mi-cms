import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Get parameters from URL
  const title = searchParams.get('title') || 'Website'
  const description = searchParams.get('description') || ''
  const type = searchParams.get('type') || 'page' // page, post, product
  const siteName = searchParams.get('site') || 'MiCMS'

  // Color schemes based on type
  const colorSchemes = {
    page: {
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      accent: '#3b82f6',
    },
    post: {
      bg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
      accent: '#8b5cf6',
    },
    product: {
      bg: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
      accent: '#10b981',
    },
  }

  const scheme = colorSchemes[type as keyof typeof colorSchemes] || colorSchemes.page

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          background: scheme.bg,
          padding: '60px',
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: scheme.accent,
          }}
        />

        {/* Site name badge */}
        <div
          style={{
            position: 'absolute',
            top: '60px',
            left: '60px',
            display: 'flex',
            alignItems: 'center',
            padding: '12px 24px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            fontSize: '24px',
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: 600,
          }}
        >
          {siteName}
        </div>

        {/* Type badge */}
        {type !== 'page' && (
          <div
            style={{
              position: 'absolute',
              top: '60px',
              right: '60px',
              display: 'flex',
              alignItems: 'center',
              padding: '8px 20px',
              background: scheme.accent,
              borderRadius: '20px',
              fontSize: '18px',
              color: 'white',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {type}
          </div>
        )}

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '900px',
          }}
        >
          {/* Title */}
          <div
            style={{
              fontSize: title.length > 50 ? '48px' : '64px',
              fontWeight: 700,
              color: 'white',
              lineHeight: 1.2,
              marginBottom: description ? '24px' : '0',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {title}
          </div>

          {/* Description */}
          {description && (
            <div
              style={{
                fontSize: '28px',
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {description}
            </div>
          )}
        </div>

        {/* Decorative elements */}
        <div
          style={{
            position: 'absolute',
            bottom: '-100px',
            right: '-100px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${scheme.accent}30 0%, transparent 70%)`,
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  )
}

import type { CollectionBeforeChangeHook } from 'payload'

const WORDS_PER_MINUTE = 200

/**
 * Recursively extracts text from Lexical rich text content
 */
function extractTextFromRichText(content: unknown): string {
  if (!content) return ''

  // Handle root object with children
  if (typeof content === 'object' && content !== null && 'root' in content) {
    const root = (content as { root: unknown }).root
    return extractTextFromRichText(root)
  }

  // Handle object with children array
  if (typeof content === 'object' && content !== null && 'children' in content) {
    const children = (content as { children: unknown[] }).children
    if (Array.isArray(children)) {
      return children.map((child) => extractTextFromRichText(child)).join(' ')
    }
  }

  // Handle array of nodes
  if (Array.isArray(content)) {
    return content.map((node) => extractTextFromRichText(node)).join(' ')
  }

  // Handle text node
  if (typeof content === 'object' && content !== null && 'text' in content) {
    return String((content as { text: string }).text)
  }

  return ''
}

/**
 * Calculates estimated reading time based on content word count
 * Runs before every create/update operation
 */
export const calculateReadTime: CollectionBeforeChangeHook = async ({ data }) => {
  if (!data?.content) {
    return { ...data, readTime: 1 }
  }

  const text = extractTextFromRichText(data.content)
  const words = text.trim().split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const readTime = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))

  return { ...data, readTime }
}

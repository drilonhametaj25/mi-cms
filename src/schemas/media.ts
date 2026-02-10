import { z } from 'zod'

export const mediaSizeSchema = z.object({
  url: z.string().url().optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  filename: z.string().optional(),
})

export const mediaSchema = z.object({
  id: z.string().uuid(),
  filename: z.string(),
  alt: z.string().min(1),
  mimeType: z.string().optional(),
  filesize: z.number().int().positive().optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  url: z.string().optional(),
  sizes: z
    .object({
      thumbnail: mediaSizeSchema.optional(),
      square: mediaSizeSchema.optional(),
      small: mediaSizeSchema.optional(),
      medium: mediaSizeSchema.optional(),
      large: mediaSizeSchema.optional(),
      xlarge: mediaSizeSchema.optional(),
      og: mediaSizeSchema.optional(),
    })
    .optional(),
  createdBy: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const uploadMediaSchema = z.object({
  alt: z.string().min(1, 'Alt text is required for accessibility'),
  caption: z.string().optional(),
})

export type MediaSize = z.infer<typeof mediaSizeSchema>
export type Media = z.infer<typeof mediaSchema>
export type UploadMedia = z.infer<typeof uploadMediaSchema>

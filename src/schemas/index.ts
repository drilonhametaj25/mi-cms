/**
 * Zod Schemas for Runtime Validation
 *
 * Use these schemas to validate data at runtime, especially for:
 * - API request/response validation
 * - Form validation
 * - External data parsing
 *
 * @example
 * import { userSchema, loginSchema } from '@/schemas'
 *
 * const result = loginSchema.safeParse(data)
 * if (!result.success) {
 *   console.error(result.error.flatten())
 * }
 */

// User schemas
export {
  userSchema,
  userRoleSchema,
  createUserSchema,
  updateUserSchema,
  loginSchema,
  type User,
  type UserRole,
  type CreateUser,
  type UpdateUser,
  type LoginCredentials,
} from './user'

// Media schemas
export {
  mediaSchema,
  mediaSizeSchema,
  uploadMediaSchema,
  type Media,
  type MediaSize,
  type UploadMedia,
} from './media'

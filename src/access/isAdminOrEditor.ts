import type { Access } from 'payload'

import type { User } from '@/payload-types'

export const isAdminOrEditor: Access<User> = ({ req: { user } }) => {
  return user?.role === 'admin' || user?.role === 'editor'
}

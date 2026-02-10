import type { Access } from 'payload'

import type { User } from '@/payload-types'

export const isAdmin: Access<User> = ({ req: { user } }) => {
  return user?.role === 'admin'
}

import type { CollectionBeforeChangeHook } from 'payload'

export const populateCreatedBy: CollectionBeforeChangeHook = ({ req, data, operation }) => {
  if (operation === 'create' && req.user) {
    return {
      ...data,
      createdBy: req.user.id,
    }
  }
  return data
}

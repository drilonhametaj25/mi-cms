import type { CollectionBeforeChangeHook } from 'payload'

/**
 * Populates the createdBy field with the current user on create
 */
export const populateCreatedBy: CollectionBeforeChangeHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create') {
    return data
  }

  // If already set, don't overwrite
  if (data.createdBy) {
    return data
  }

  // Set createdBy to current user if available
  if (req.user) {
    return {
      ...data,
      createdBy: req.user.id,
    }
  }

  return data
}

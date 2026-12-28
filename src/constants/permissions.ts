export const PERMISSIONS = {
  VIEW_COMMENTS: 'view:comments',
  CREATE_COMMENTS: 'create:comments',
  UPDATE_COMMENTS: 'update:comments',
  DELETE_COMMENTS: 'delete:comments',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

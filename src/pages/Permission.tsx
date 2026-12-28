import React, { useEffect, useState } from 'react';
import {
  hasPermission,
  isPermissionUser,
  type PermissionUser,
} from '../utils/permission';
import { PERMISSIONS } from '../constants/permissions';

type Comment = {
  id: number;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
};

const initialComments: Comment[] = [
  {
    id: 1,
    userId: 'user-1',
    userName: 'Admin',
    content: 'Welcome to our application!',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    userId: 'user-2',
    userName: 'John',
    content: 'React is a great library!',
    createdAt: new Date().toISOString(),
  },
];

const PermissionPage = () => {
  // Current logged-in user
  const [user, setUser] = useState<PermissionUser>();

  // Comments list
  const [comments, setComments] = useState<Comment[]>(initialComments);

  // New comment input
  const [content, setContent] = useState('');

  // Editing comment
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');

  // Read current user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');

    if (!storedUser) return;

    let parsedUser: unknown;

    try {
      parsedUser = JSON.parse(storedUser);
    } catch (error) {
      console.error('Invalid user JSON:', error);
      localStorage.removeItem('user');
      return;
    }

    if (!isPermissionUser(parsedUser)) {
      console.error('Invalid user data in localStorage.');
      localStorage.removeItem('user');
      return;
    }

    setUser(parsedUser);
  }, []);

  // Check comment ownership
  const isOwner = (comment: Comment) => {
    return comment.userId === user?.id;
  };

  // Check UPDATE permission and ownership
  const canUpdate = (comment: Comment) => {
    if (!user) return false;

    return (
      hasPermission(user, PERMISSIONS.UPDATE_COMMENTS) &&
      (user.role === 'admin' || isOwner(comment))
    );
  };

  // Check DELETE permission and ownership
  const canDelete = (comment: Comment) => {
    if (!user) return false;

    return (
      hasPermission(user, PERMISSIONS.DELETE_COMMENTS) &&
      (user.role === 'admin' || isOwner(comment))
    );
  };

  // CREATE: Add new comment
  const handleCreateComment = () => {
    if (!user || !content.trim()) return;

    if (!hasPermission(user, PERMISSIONS.CREATE_COMMENTS)) return;

    const newComment: Comment = {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setComments((prev) => [newComment, ...prev]);
    setContent('');
  };

  // UPDATE: Start editing a comment
  const handleStartEdit = (comment: Comment) => {
    if (!canUpdate(comment)) return;

    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  // UPDATE: Save edited comment
  const handleUpdateComment = (id: number) => {
    const comment = comments.find((item) => item.id === id);

    if (!comment || !canUpdate(comment) || !editContent.trim()) return;

    setComments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, content: editContent.trim() } : item
      )
    );

    setEditingId(null);
    setEditContent('');
  };

  // DELETE: Remove a comment
  const handleDeleteComment = (comment: Comment) => {
    if (!canDelete(comment)) return;

    const confirmed = window.confirm(
      'Are you sure you want to delete this comment?'
    );

    if (!confirmed) return;

    setComments((prev) => prev.filter((item) => item.id !== comment.id));
  };

  // READ: Check VIEW permission
  if (!hasPermission(user, PERMISSIONS.VIEW_COMMENTS)) {
    return (
      <div className="p-6 text-red-500">
        You do not have permission to view comments.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* USER INFORMATION */}
      <div>
        <h1 className="text-2xl font-bold">Comments</h1>
        <p className="text-gray-500">
          Welcome, {user?.name} ({user?.role})
        </p>
      </div>

      {/* CREATE COMMENT */}
      {hasPermission(user, PERMISSIONS.CREATE_COMMENTS) && (
        <div className="space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your comment..."
            className="w-full border rounded-lg p-3"
            rows={3}
          />

          <button
            onClick={handleCreateComment}
            disabled={!content.trim()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Add Comment
          </button>
        </div>
      )}

      {/* READ COMMENTS */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">
          All Comments ({comments.length})
        </h2>

        {comments.length === 0 && (
          <p className="text-gray-500">No comments yet.</p>
        )}

        {comments.map((comment) => (
          <div key={comment.id} className="border rounded-lg p-4 space-y-3">
            {/* COMMENT INFORMATION */}
            <div>
              <p className="font-semibold">{comment.userName}</p>
              <p className="text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleString()}
              </p>
            </div>

            {/* UPDATE COMMENT */}
            {editingId === comment.id ? (
              <div className="space-y-2">
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full border rounded-lg p-3"
                  rows={3}
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateComment(comment.id)}
                    disabled={!editContent.trim()}
                    className="bg-green-600 text-white px-3 py-1 rounded disabled:opacity-50"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setEditingId(null);
                      setEditContent('');
                    }}
                    className="bg-gray-500 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p>{comment.content}</p>
            )}

            {/* UPDATE & DELETE ACTIONS */}
            <div className="flex gap-3">
              {canUpdate(comment) && editingId !== comment.id && (
                <button
                  onClick={() => handleStartEdit(comment)}
                  className="text-blue-600"
                >
                  Edit
                </button>
              )}

              {canDelete(comment) && (
                <button
                  onClick={() => handleDeleteComment(comment)}
                  className="text-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PermissionPage;

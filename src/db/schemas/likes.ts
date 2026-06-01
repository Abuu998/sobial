import { text, primaryKey, pgTable, index } from 'drizzle-orm/pg-core'
import { users } from './auth'
import { relations } from 'drizzle-orm'
import { posts } from './post'
import { comments } from './comment'

export const postLikes = pgTable(
  'postLikes',
  {
    postId: text('post_id').references(() => posts.id),
    userId: text('user_id').references(() => users.id),
  },
  (t) => [
    primaryKey({ columns: [t.postId, t.userId] }),
    index('post_likes_post_id_idx').on(t.postId),
    index('post_likes_user_id_idx').on(t.userId),
  ],
)

export const commentLikes = pgTable(
  'commentLikes',
  {
    commentId: text('comment_id').references(() => comments.id),
    userId: text('user_id').references(() => users.id),
  },
  (t) => [
    primaryKey({ columns: [t.commentId, t.userId] }),
    index('comment_likes_comment_id_idx').on(t.commentId),
    index('comment_likes_user_id_idx').on(t.userId),
  ],
)

export const postLikesRelations = relations(postLikes, ({ one }) => ({
  user: one(users, {
    fields: [postLikes.userId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [postLikes.postId],
    references: [posts.id],
  }),
}))

export const commentLikesRelations = relations(commentLikes, ({ one }) => ({
  user: one(users, {
    fields: [commentLikes.userId],
    references: [users.id],
  }),
  comment: one(comments, {
    fields: [commentLikes.commentId],
    references: [comments.id],
  }),
}))

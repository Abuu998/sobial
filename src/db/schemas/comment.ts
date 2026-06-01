import { generateId } from '@/lib/utils'
import { text, timestamp, pgTable } from 'drizzle-orm/pg-core'
import { users } from './auth'
import { relations } from 'drizzle-orm'
import { posts } from './post'
import { commentLikes } from './likes'

export const comments = pgTable('comments', {
  id: text('id').primaryKey().$default(generateId),
  content: text('content').notNull(),
  authorId: text('author_id').references(() => users.id),
  postId: text('post_id').references(() => posts.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
})

export const commentsRelations = relations(comments, ({ one, many }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id],
  }),
  likes: many(commentLikes),
}))

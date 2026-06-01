import { generateId } from '@/lib/utils'
import { text, timestamp, pgTable, varchar } from 'drizzle-orm/pg-core'
import { users } from './auth'
import { relations } from 'drizzle-orm'
import { comments } from './comment'
import { postLikes } from './likes'
import { bookmarks } from './bookmark'

export const posts = pgTable('posts', {
  id: text('id').primaryKey().$default(generateId),
  title: varchar('title', { length: 150 }),
  content: text('content').notNull(),
  authorId: text('authorId').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
})

export const postsRelations = relations(posts, ({ one, many }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
  comments: many(comments),
  likes: many(postLikes),
  bookmarks: many(bookmarks),
}))

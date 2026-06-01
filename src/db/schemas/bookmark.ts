import { generateId } from '@/lib/utils'
import { text, timestamp, pgTable, index } from 'drizzle-orm/pg-core'
import { users } from './auth'
import { relations } from 'drizzle-orm'
import { posts } from './post'

export const bookmarks = pgTable(
  'bookmarks',
  {
    id: text('id').primaryKey().$default(generateId),
    postId: text('post_id').references(() => posts.id),
    userId: text('user_id').references(() => users.id),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at')
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (t) => [
    index('bookmarks_post_id_idx').on(t.postId),
    index('bookmarks_user_id_idx').on(t.userId),
  ],
)

export const bookmarksRelations = relations(bookmarks, ({ one }) => ({
  user: one(users, {
    fields: [bookmarks.userId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [bookmarks.postId],
    references: [posts.id],
  }),
}))

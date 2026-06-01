import { db } from '@/db'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { generateRandomColor } from './utils'

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    usePlural: true,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: true,
        unique: true,
      },
    },
  },
  account: {
    additionalFields: {
      bio: {
        type: 'string',
        required: false,
        input: false,
      },
      location: {
        type: 'string',
        required: false,
        input: false,
      },
      github: {
        type: 'string',
        required: false,
        input: false,
      },
      twitter: {
        type: 'string',
        required: false,
        input: false,
      },
      color: {
        type: 'string',
        required: true,
        input: false,
        defaultValue: generateRandomColor(),
      },
      showBio: {
        type: 'boolean',
        required: true,
        defaultValue: false,
        input: false,
      },
      showLocation: {
        type: 'boolean',
        required: true,
        input: false,
        defaultValue: false,
      },
    },
  },
  plugins: [tanstackStartCookies()],
})

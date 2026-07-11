import type { authClient } from './lib/auth-client'

export const user: typeof authClient.$Infer.Session.user = {
  id: 'random-string-for-user',
  name: 'Nduwimana Aboubakar',
  email: 'abubakarndu@gmail.com',
  username: 'abubakarndu',
  // image: ,
  emailVerified: false,
  createdAt: new Date('2026-4-1 15:30:45'),
  updatedAt: new Date('2026-4-1 15:30:45'),
}

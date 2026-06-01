import { z } from 'zod'

export const signupSchema = z
  .object({
    firstName: z.string().min(3, 'Name must be more than 3 characters'),
    lastName: z.string().min(3, 'Name must be more than 3 characters'),
    username: z.string().min(3, 'Name must be more than 3 characters'),
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPassword !== data.password) {
      ctx.addIssue({
        code: 'custom',
        message: 'The passwords do not match',
        path: ['confirmPassword'],
      })
    }
  })

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  rememberMe: z.boolean(),
})

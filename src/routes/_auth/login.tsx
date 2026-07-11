import { createFileRoute } from '@tanstack/react-router'
import { LoginForm } from '@/components/login-form'
import { zodValidator } from '@tanstack/zod-adapter'
import { z } from 'zod'
import { APPLICATION_NAME } from '@/constants'

const searchSchema = z.object({
  redirectTo: z.string().optional(),
})

export const Route = createFileRoute('/_auth/login')({
  validateSearch: zodValidator(searchSchema),
  component: Login,
  head: () => ({
    meta: [{ title: `${APPLICATION_NAME} - Login` }],
  }),
})

function Login() {
  return <LoginForm />
}

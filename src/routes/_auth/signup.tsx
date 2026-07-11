import { SignupForm } from '@/components/signup-form'
import { APPLICATION_NAME } from '@/constants'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/signup')({
  component: Signup,
  head: () => ({
    meta: [{ title: `${APPLICATION_NAME} - Signup` }],
  }),
})

function Signup() {
  return <SignupForm />
}

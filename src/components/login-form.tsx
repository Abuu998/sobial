import { useState } from 'react'
import { LogoIcon } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { authClient } from '@/lib/auth-client'
import { loginFormOpts } from '@/lib/form'
import { useForm } from '@tanstack/react-form-start'
import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { Field, FieldError, FieldGroup, FieldLabel } from './ui/field'
import { toast } from 'sonner'
import { Checkbox } from './ui/checkbox'
import { Spinner } from './ui/spinner'
import { loginSchema } from '@/validation'
import { GithubIcon, GoogleIcon } from './icons'

export function LoginForm() {
  const navigate = useNavigate()
  const [isPending, setIsPending] = useState(false)
  const { redirectTo } = useSearch({ from: '/_auth/login' })
  const form = useForm({
    ...loginFormOpts,
    validators: {
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          email: value.email,
          password: value.password,
          rememberMe: value.rememberMe,
        },
        {
          onRequest: () => {
            setIsPending(true)
          },
          onSuccess: () => {
            setIsPending(false)
            toast.success('Login successful.')
            navigate({ to: redirectTo || '/', replace: true })
          },
          onError: (ctx) => {
            setIsPending(false)
            toast.error(ctx.error.message)
          },
        },
      )
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border p-0.5 shadow-md"
    >
      <div className="p-8 pb-6">
        <div>
          <Link to="/" aria-label="go home" className="inline-flex">
            <LogoIcon />
          </Link>
          <h1 className="mb-1 mt-4 text-xl font-semibold">
            Sign In to Birdapp
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! Sign in to continue
          </p>
        </div>

        <Field className="mt-6 grid grid-cols-2 gap-3">
          <Button type="button" variant="outline">
            <GoogleIcon />
            <span>Google</span>
          </Button>
          <Button type="button" variant="outline">
            <GithubIcon className="fill-foreground" />
            <span>Github</span>
          </Button>
        </Field>

        <hr className="my-4 border-dashed" />

        <FieldGroup>
          <div className="space-y-6">
            <form.Field
              name="email"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name} className="text-sm">
                      Email
                    </FieldLabel>
                    <Input
                      id={field.name}
                      type="email"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="example@email.com"
                      autoFocus
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />

            <form.Field
              name="password"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Link
                        to="/"
                        className="ml-auto text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="*********"
                      type="password"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
            <form.Field
              name="rememberMe"
              children={(field) => (
                <Field>
                  <div className="flex items-center gap-4">
                    <Checkbox
                      id={field.name}
                      name={field.name}
                      checked={field.state.value}
                      onCheckedChange={(checked) =>
                        field.handleChange(checked as boolean)
                      }
                      defaultChecked
                    />
                    <FieldLabel htmlFor={field.name}>Remember me</FieldLabel>
                  </div>
                </Field>
              )}
            />

            <Field>
              <form.Subscribe
                selector={(state) => [state.canSubmit, state.isSubmitting]}
                children={([canSubmit, isSubmitting]) => (
                  <Button
                    type="submit"
                    disabled={!canSubmit || isSubmitting}
                    aria-disabled={!canSubmit || isSubmitting}
                  >
                    {isSubmitting || isPending ? (
                      <>
                        <Spinner /> Logging In..{' '}
                      </>
                    ) : (
                      'Login'
                    )}
                  </Button>
                )}
              />
            </Field>
          </div>
        </FieldGroup>
      </div>

      <div className="bg-muted rounded-(--radius) border p-3">
        <p className="text-accent-foreground text-center text-sm">
          Don't have an account ?
          <Button asChild variant="link" type="button" className="px-2">
            <Link to="/signup">Create account</Link>
          </Button>
        </p>
      </div>
    </form>
  )
}

import { useState } from 'react'
import { LogoIcon } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { authClient } from '@/lib/auth-client'
import { signupFormOpts } from '@/lib/form'
import { signupSchema } from '@/validation'
import { useForm } from '@tanstack/react-form-start'
import { Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Field, FieldError, FieldGroup, FieldLabel } from './ui/field'
import { Spinner } from './ui/spinner'
import { GithubIcon, GoogleIcon } from './icons'
import { validateUsernameFn } from '@/server/db.service'
import { useServerFn } from '@tanstack/react-start'
import { debounce } from 'lodash'

export function SignupForm() {
  const navigate = useNavigate()
  const [isPending, setIsPending] = useState(false)
  const validateUsername = useServerFn(validateUsernameFn)
  const form = useForm({
    ...signupFormOpts,
    validators: {
      onChange: signupSchema,
    },
    onSubmit: async ({ value }) => {
      const name = `${value.firstName} ${value.lastName}`
      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name,
          username: value.username,
        },
        {
          onRequest: () => {
            setIsPending(true)
          },
          onSuccess: () => {
            setIsPending(false)
            toast.success('Account created successfuly.')
            navigate({ to: '/', replace: true })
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
      className="bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border p-0.5 shadow-md dark:[--color-muted:var(--color-zinc-900)]"
    >
      <div className="p-8 pb-6">
        <div>
          <Link to="/" aria-label="go home" className="inline-flex">
            <LogoIcon />
          </Link>
          <h1 className="mb-1 mt-4 text-xl font-semibold">
            Create a Birdapp Account
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome! Create an account to get started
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
          <div className="space-y-5">
            <Field className="grid grid-cols-2 gap-4">
              <form.Field
                name="firstName"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name} className="text-sm">
                        First Name
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="John"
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
                name="lastName"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name} className="text-sm">
                        Last Name
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Doe"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
            </Field>

            <FieldGroup className="grid grid-cols-2 gap-4">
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
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />

              <form.Field
                name="username"
                validators={{
                  onChange: async ({ value }) => {
                    const debouncedValidateUsername = debounce(
                      validateUsername,
                      500,
                    )
                    const user = await debouncedValidateUsername({
                      data: { username: value },
                    })

                    return user
                      ? { message: 'Username not available' }
                      : undefined
                  },
                }}
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name} className="text-sm">
                        Username
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="johndoe_000"
                      />
                      {isInvalid && (
                        <FieldError errors={void field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
            </FieldGroup>

            <Field className="grid grid-cols-2 gap-4">
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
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
                name="confirmPassword"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Confirm Password
                      </FieldLabel>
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
            </Field>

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
                        <Spinner /> Creating account..{' '}
                      </>
                    ) : (
                      'Create Account'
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
          Have an account ?
          <Button asChild variant="link" type="button" className="px-2">
            <Link to="/login">Sign In</Link>
          </Button>
        </p>
      </div>
    </form>
  )
}

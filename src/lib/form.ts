import { formOptions } from '@tanstack/react-form-start'

export const signupFormOpts = formOptions({
  defaultValues: {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
})

export const loginFormOpts = formOptions({
  defaultValues: {
    email: '',
    password: '',
    rememberMe: true,
  },
})

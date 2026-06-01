type Success<T> = {
  success: true
  data: T
}

type Failure<E> = {
  success: false
  error: E
}

export type Result<T, E = unknown> = Success<T> | Failure<E>

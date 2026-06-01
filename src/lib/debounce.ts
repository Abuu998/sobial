export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number = 500,
): (...args: Parameters<T>) => Promise<Awaited<ReturnType<T>>> {
  let timer: ReturnType<typeof setTimeout> | undefined

  let resolvePromise:
    | ((value: Awaited<ReturnType<T>> | undefined) => void)
    | undefined

  return (...args: Parameters<T>): Promise<Awaited<ReturnType<T>>> => {
    if (timer) {
      clearTimeout(timer)
    }

    const promise = new Promise<Awaited<ReturnType<T>>>((resolve) => {
      resolvePromise = resolve as (
        value: Awaited<ReturnType<T>> | undefined,
      ) => void
    })

    timer = setTimeout(() => {
      const result = func(...args)
      if (resolvePromise) {
        resolvePromise(result)
        resolvePromise = undefined // Reset the resolver
      }
      timer = undefined
    }, wait)

    return promise
  }
}

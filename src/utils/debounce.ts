export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay = 300
) {
  let timer: number | null = null

  return function (...args: Parameters<T>) {
    // 每次输入清空上一次定时器
    if (timer) {
      clearTimeout(timer)
    }
    // 重新计时
    timer = window.setTimeout(() => {
      fn(...args)
      timer = null
    }, delay)
  }
}
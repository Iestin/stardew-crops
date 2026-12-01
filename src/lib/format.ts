/** 1232 -> "1,232" */
export function count(amount: number): string {
  return amount.toLocaleString('en-US')
}

export function gold(amount: number): string {
  return `${count(amount)}g`
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

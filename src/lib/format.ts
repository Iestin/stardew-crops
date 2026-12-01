export function gold(amount: number): string {
  return `${amount.toLocaleString('en-US')}g`
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Convert a design-space pixel length to the current responsive CSS size. */
export function layoutPixels(value: number) {
  return value * parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
}

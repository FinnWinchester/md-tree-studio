/** The smallest scroll change that brings a band (top and bottom, in content pixels) into view. */
export function scrollTopToReveal(box: { scrollTop: number; clientHeight: number }, top: number, bottom: number): number {
  if (top < box.scrollTop) {
    return top
  }

  return Math.max(box.scrollTop, bottom - box.clientHeight)
}

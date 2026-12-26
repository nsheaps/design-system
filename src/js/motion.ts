/**
 * The page's animation speed factor (--ds-motion-scale): 2 slowest … 1 normal … 0.4 fastest,
 * and 0 when the device asks for reduced motion. Multiply JS animation times by it; at 0, jump.
 * Only a value that isn't a number falls back to 1 (so 0 stays 0).
 */
export function motionScale(el: Element = document.documentElement): number {
  const v = parseFloat(getComputedStyle(el).getPropertyValue('--ds-motion-scale'));
  return Number.isNaN(v) ? 1 : v;
}

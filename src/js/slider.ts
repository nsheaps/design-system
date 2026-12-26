/**
 * Slider: a labelled native <input type="range"> with a visible value, words under both
 * ends, a mark for the default and "Back to the default". New (not in Cept), for the
 * call page's settings (agent-workspace wish 135, drawings settings-voice/-listening).
 *
 * Markup (ids are yours; see demo/index.html):
 *   <div class="ds-slider" data-default="1">
 *     <div class="ds-slider-head">
 *       <label class="ds-slider-label" for="speed">Speed</label>
 *       <output class="ds-slider-value" for="speed"></output>
 *     </div>
 *     <div class="ds-slider-track">
 *       <input type="range" class="ds-slider-input" id="speed" min="0.5" max="2" step="0.1"
 *              value="1.2" aria-describedby="speed-ends speed-note" />
 *     </div>
 *     <div class="ds-slider-ends" id="speed-ends"><span>Slower: …</span><span>Faster: …</span></div>
 *     <p class="ds-slider-note" id="speed-note">From the next reply on.</p>
 *     <button type="button" class="ds-btn ds-btn--ghost ds-slider-reset">Back to the default</button>
 *   </div>
 *
 * The native range input gives arrows, Page Up/Down, Home/End, touch and the screen
 * reader's slider role. This adds the visible value (also as aria-valuetext), the fill,
 * the default mark and the reset button, which shows only while the value differs.
 */
export interface SliderOptions {
  /** Visible value, e.g. v => `${v.toFixed(1)} ×`. Default: the number as typed in. */
  format?: (value: number) => string;
  /** What a screen reader says, e.g. v => `${v} times`. Default: format(). */
  valueText?: (value: number) => string;
  /** While dragging (every step). */
  onInput?: (value: number) => void;
  /** Once, on letting go (or each key press). Also after "Back to the default". */
  onChange?: (value: number) => void;
  /** Default value; else the root's data-default; else none (no mark, no reset). */
  defaultValue?: number;
}

export interface SliderHandle {
  value(): number;
  /** Set the value without firing callbacks (e.g. when the server answers). Also call it
   *  after enabling or disabling the input, to update the reset button. */
  set(value: number): void;
  destroy(): void;
}

/** Position as a fraction 0..1 (CSS can't divide by a percentage). */
function fraction(input: HTMLInputElement, value: number): number {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  return max === min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
}

function snap(input: HTMLInputElement, value: number): number {
  const probe = input.cloneNode() as HTMLInputElement;
  probe.value = String(value);
  return Number(probe.value);
}

export function bindSlider(root: HTMLElement, options: SliderOptions = {}): SliderHandle {
  const input = root.querySelector<HTMLInputElement>('input[type="range"]');
  if (!input) throw new Error('bindSlider: no <input type="range"> inside');
  const output = root.querySelector<HTMLOutputElement>('.ds-slider-value');
  const reset = root.querySelector<HTMLButtonElement>('.ds-slider-reset');
  const format = options.format ?? ((v: number) => String(v));
  const valueText = options.valueText ?? format;
  const dataDefault = root.dataset.default;
  const wanted =
    options.defaultValue ?? (dataDefault !== undefined ? Number(dataDefault) : undefined);
  // Snap the default to min/max/step the way the browser will, so "changed" stays honest.
  const def = wanted === undefined ? undefined : snap(input, wanted);
  // The visible <output> is a live region by default; aria-valuetext already says the value.
  output?.setAttribute('aria-live', 'off');

  if (def !== undefined)
    root.style.setProperty('--ds-slider-default', String(fraction(input, def)));
  else root.classList.add('ds-slider--no-default');

  const render = (): void => {
    const v = Number(input.value);
    root.style.setProperty('--ds-slider-pos', String(fraction(input, v)));
    if (output) output.textContent = format(v);
    input.setAttribute('aria-valuetext', valueText(v) + (v === def ? ', default' : ''));
    const changed = def !== undefined && v !== def;
    root.toggleAttribute('data-changed', changed);
    if (reset) reset.hidden = !changed || input.disabled;
  };

  const onInput = (): void => {
    render();
    options.onInput?.(Number(input.value));
  };
  const onChange = (): void => {
    render();
    options.onChange?.(Number(input.value));
  };
  const onReset = (): void => {
    if (def === undefined) return;
    input.value = String(def);
    render();
    input.focus(); // the button hides itself, so keep the focus somewhere sensible
    options.onInput?.(Number(input.value));
    options.onChange?.(Number(input.value));
  };

  input.addEventListener('input', onInput);
  input.addEventListener('change', onChange);
  reset?.addEventListener('click', onReset);
  render();

  return {
    value: () => Number(input.value),
    set: (value: number) => {
      input.value = String(value);
      render();
    },
    destroy: () => {
      input.removeEventListener('input', onInput);
      input.removeEventListener('change', onChange);
      reset?.removeEventListener('click', onReset);
    },
  };
}

/**
 * Sets an input's value the way typing does: through the native setter, then an
 * `input` event. React picks that up as onChange, so it works the same for
 * controlled inputs, uncontrolled ones and react-hook-form's `register`.
 */
export const setNativeValue = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

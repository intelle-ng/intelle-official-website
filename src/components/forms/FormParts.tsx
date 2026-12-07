import type { ReactNode } from "react";
import { Send } from "lucide-react";
import { HONEYPOT_FIELD } from "@/lib/form-data";

/** Base styles for text inputs, selects and textareas on light backgrounds. */
export const inputClass =
  "mt-2 block w-full rounded-xl border border-ink/10 bg-white px-4 py-3.5 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] placeholder:text-ink/40 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-600 sm:px-5";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  /** Receives the ids that describe the control, for `aria-describedby`. */
  children: (describedBy: string | undefined) => ReactNode;
};

/** Label, optional hint and error message wired to one form control. */
export function Field({ name, label, error, hint, children }: FieldProps) {
  const errorId = `${name}-error`;
  const hintId = `${name}-hint`;
  const describedBy =
    [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={name} className="font-medium text-ink">
        {label}
      </label>
      {hint && (
        <span id={hintId} className="ml-2 text-sm text-ink/60">
          {hint}
        </span>
      )}
      {children(describedBy)}
      <FieldError id={errorId} error={error} />
    </div>
  );
}

export type Choice = { value: string; label: string; detail?: string };

type ChoiceGroupProps = {
  name: string;
  legend: string;
  choices: readonly Choice[];
  defaultValue?: string;
  error?: string;
  className?: string;
};

/** Radio buttons styled as selectable cards, grouped under a legend. */
export function ChoiceGroup({
  name,
  legend,
  choices,
  defaultValue,
  error,
  className = "sm:grid-cols-3",
}: ChoiceGroupProps) {
  const errorId = `${name}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="font-medium text-ink">{legend}</legend>
      <div className={`mt-2 grid gap-3 ${className}`}>
        {choices.map((choice) => (
          <label
            key={choice.value}
            className={`flex cursor-pointer gap-3 rounded-xl border bg-white/70 px-4 py-3.5 transition-colors hover:border-ink/40 has-checked:border-brand has-checked:bg-white has-checked:shadow-[inset_0_0_0_1px_var(--color-brand)] has-focus-visible:ring-2 has-focus-visible:ring-brand/40 ${error ? "border-red-600" : "border-ink/20"}`}
          >
            <input
              type="radio"
              name={name}
              value={choice.value}
              defaultChecked={defaultValue === choice.value}
              className="mt-1 size-4 shrink-0 accent-brand"
            />
            <span>
              <span className="block font-bold text-ink">{choice.label}</span>
              {choice.detail && (
                <span className="mt-0.5 block text-sm text-ink/65">
                  {choice.detail}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} error={error} />
    </fieldset>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-bold text-red-700">
      {error}
    </p>
  );
}

/** Hidden from people and assistive tech, tempting to bots. Submissions that fill it are dropped. */
export function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      className="absolute left-[-9999px] h-0 overflow-hidden"
    >
      <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
      <input
        id={HONEYPOT_FIELD}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

type SubmitButtonProps = {
  isPending: boolean;
  label: string;
  pendingLabel: string;
};

export function SubmitButton({
  isPending,
  label,
  pendingLabel,
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="inline-flex items-center gap-3 rounded-full bg-brand-strong px-8 py-4 font-bold text-white transition-colors hover:bg-brand-dark active:translate-y-px disabled:cursor-wait disabled:opacity-70"
    >
      <Send aria-hidden="true" className="size-4" strokeWidth={2.2} />
      {isPending ? pendingLabel : label}
    </button>
  );
}

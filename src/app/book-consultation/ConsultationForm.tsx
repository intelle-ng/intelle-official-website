"use client";

import { useActionState } from "react";
import {
  requestConsultation,
  type ConsultationFormState,
} from "@/app/book-consultation/actions";
import {
  ChoiceGroup,
  Field,
  HoneypotField,
  SubmitButton,
  inputClass,
  type Choice,
} from "@/components/forms/FormParts";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { withToasts } from "@/components/forms/with-toasts";
import { TURNSTILE_ACTIONS } from "@/lib/turnstile";
import {
  CONSULTATION_TOPICS,
  MEETING_FORMATS,
  TIME_WINDOWS,
} from "@/lib/consultation";

// Success and form-level errors appear as toasts; field errors stay under each field.
const toastingAction = withToasts(
  requestConsultation,
  "Consultation requested",
);

const initialState: ConsultationFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: {},
};

const formatChoices: readonly Choice[] = Object.entries(MEETING_FORMATS).map(
  ([value, { label, detail }]) => ({ value, label, detail }),
);
const timeChoices: readonly Choice[] = Object.entries(TIME_WINDOWS).map(
  ([value, label]) => {
    const [period, hours] = label.split(" · ");
    return { value, label: period, detail: `${hours} WAT` };
  },
);

function StepHeading({ step, title }: { step: number; title: string }) {
  return (
    <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink">
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-ink text-sm text-white">
        {step}
      </span>
      {title}
    </h3>
  );
}

export function ConsultationForm() {
  const [state, formAction, isPending] = useActionState(
    toastingAction,
    initialState,
  );
  const { fieldErrors, values } = state;

  return (
    // Keyed on the echoed values so inputs remount with what the visitor typed after an error.
    <form
      key={JSON.stringify(values)}
      action={formAction}
      noValidate
      className="space-y-10"
    >
      <section className="space-y-6">
        <StepHeading step={1} title="What would you like to discuss?" />
        <Field name="topic" label="Topic" error={fieldErrors.topic}>
          {(describedBy) => (
            <select
              id="topic"
              name="topic"
              required
              defaultValue={values.topic ?? ""}
              aria-invalid={Boolean(fieldErrors.topic)}
              aria-describedby={describedBy}
              className={inputClass}
            >
              <option value="" disabled>
                Choose a topic
              </option>
              {Object.entries(CONSULTATION_TOPICS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <ChoiceGroup
          name="format"
          legend="How would you like to meet?"
          choices={formatChoices}
          defaultValue={values.format}
          error={fieldErrors.format}
        />
      </section>

      <section className="space-y-6">
        <StepHeading step={2} title="When suits you?" />
        <Field
          name="date"
          label="Preferred date"
          hint="Within the next 90 days"
          error={fieldErrors.date}
        >
          {(describedBy) => (
            <input
              id="date"
              name="date"
              type="date"
              required
              defaultValue={values.date}
              aria-invalid={Boolean(fieldErrors.date)}
              aria-describedby={describedBy}
              className={`${inputClass} sm:max-w-xs`}
            />
          )}
        </Field>
        <ChoiceGroup
          name="timeWindow"
          legend="Preferred time"
          choices={timeChoices}
          defaultValue={values.timeWindow}
          error={fieldErrors.timeWindow}
        />
      </section>

      <section className="space-y-6">
        <StepHeading step={3} title="Your details" />
        <Field name="name" label="Full name" error={fieldErrors.name}>
          {(describedBy) => (
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              defaultValue={values.name}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="email" label="Email address" error={fieldErrors.email}>
            {(describedBy) => (
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={values.email}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={describedBy}
                className={inputClass}
              />
            )}
          </Field>
          <Field name="phone" label="Phone" error={fieldErrors.phone}>
            {(describedBy) => (
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+234"
                defaultValue={values.phone}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={describedBy}
                className={inputClass}
              />
            )}
          </Field>
        </div>
        <Field
          name="location"
          label="Property location"
          hint="Optional · area and state"
          error={fieldErrors.location}
        >
          {(describedBy) => (
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. Lekki, Lagos"
              maxLength={120}
              defaultValue={values.location}
              aria-invalid={Boolean(fieldErrors.location)}
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>
        <Field
          name="notes"
          label="Anything we should know beforehand?"
          hint="Optional"
          error={fieldErrors.notes}
        >
          {(describedBy) => (
            <textarea
              id="notes"
              name="notes"
              rows={4}
              maxLength={1500}
              placeholder="Where you are in the transaction, who else is involved, documents you already have…"
              defaultValue={values.notes}
              aria-invalid={Boolean(fieldErrors.notes)}
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>
      </section>

      <HoneypotField />
      <TurnstileField
        action={TURNSTILE_ACTIONS.consultation}
        resetSignal={state}
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <SubmitButton
          isPending={isPending}
          label="Request consultation"
          pendingLabel="Sending request…"
        />
        <p className="text-sm text-ink/60">
          We&apos;ll email you to confirm the time.
        </p>
      </div>
    </form>
  );
}

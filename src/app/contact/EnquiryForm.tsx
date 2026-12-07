"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryFormState } from "@/app/contact/actions";
import {
  Field,
  HoneypotField,
  SubmitButton,
  inputClass,
} from "@/components/forms/FormParts";
import { TurnstileField } from "@/components/forms/TurnstileField";
import { withToasts } from "@/components/forms/with-toasts";
import { TURNSTILE_ACTIONS } from "@/lib/turnstile";
import { ENQUIRY_TOPICS } from "@/lib/enquiry";

// Success and form-level errors appear as toasts; field errors stay under each field.
const toastingAction = withToasts(submitEnquiry, "Enquiry received");

const initialState: EnquiryFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  values: {},
};

export function EnquiryForm() {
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
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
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
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          name="phone"
          label="Phone"
          hint="Optional"
          error={fieldErrors.phone}
        >
          {(describedBy) => (
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+234"
              defaultValue={values.phone}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="topic" label="How can we help?" error={fieldErrors.topic}>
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
              {Object.entries(ENQUIRY_TOPICS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field
        name="message"
        label="Tell us about your transaction"
        error={fieldErrors.message}
      >
        {(describedBy) => (
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={2000}
            defaultValue={values.message}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={describedBy}
            className={inputClass}
          />
        )}
      </Field>

      <HoneypotField />
      <TurnstileField action={TURNSTILE_ACTIONS.contact} resetSignal={state} />
      <SubmitButton
        isPending={isPending}
        label="Send message"
        pendingLabel="Sending…"
      />
    </form>
  );
}

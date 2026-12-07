"use client";

import { toast } from "sonner";

type FormState = { status: "idle" | "success" | "error"; message: string };

type FormAction<S extends FormState> = (
  previous: S,
  formData: FormData,
) => Promise<S>;

const NETWORK_ERROR =
  "Sorry, we couldn't reach our server. Please check your connection and try again.";

/**
 * Wraps a server action used with `useActionState` so its outcome is announced
 * as a toast: success with a title, errors with the action's message.
 */
export function withToasts<S extends FormState>(
  action: FormAction<S>,
  successTitle: string,
): FormAction<S> {
  return async (previous, formData) => {
    try {
      const next = await action(previous, formData);
      if (next.status === "success") {
        toast.success(successTitle, { description: next.message });
      } else if (next.status === "error") {
        toast.error(next.message);
      }
      return next;
    } catch {
      toast.error(NETWORK_ERROR);
      return { ...previous, status: "error", message: NETWORK_ERROR };
    }
  };
}

import { Toaster } from "sonner";

/** Site-wide container for form success and error toasts. */
export function Toasts() {
  return (
    <Toaster
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: "var(--font-hanken-grotesk), system-ui, sans-serif",
        },
        classNames: {
          toast: "!rounded-2xl",
          title: "!text-base",
          description: "!text-sm",
        },
      }}
    />
  );
}

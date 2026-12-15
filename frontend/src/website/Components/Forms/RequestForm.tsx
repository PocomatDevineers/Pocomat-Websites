"use client";
import {
  createContext,
  useContext,
  useState,
  type FormEvent,
  type ReactNode,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  type ButtonHTMLAttributes,
} from "react";
import axios from "axios";
import { Link } from "@/lib/router";
import { submitRequest, type RequestKind } from "@/website/lib/apiClient/api";

const FieldsContext = createContext({
  kind: "" as string,
  values: {} as Record<string, string>,
  setValue: (_name: string, _value: string) => {},
});
const PendingContext = createContext(false);
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  const pending = useContext(PendingContext);
  const { kind, values, setValue } = useContext(FieldsContext);
  const controlled = props.name === "subject" || props.name === "certificate";
  const disabled =
    props.name === "score" &&
    kind === "study-eligibility" &&
    values.takenTest !== "Yes";
  return (
    <input
      {...props}
      {...(controlled
        ? {
            value: values[props.name!] || "",
            onChange: (e) => setValue(props.name!, e.target.value),
            defaultValue: undefined,
          }
        : {})}
      disabled={pending || disabled || props.disabled}
    />
  );
}
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const pending = useContext(PendingContext);
  return <textarea {...props} disabled={pending || props.disabled} />;
}
export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  const pending = useContext(PendingContext);
  const { kind, values, setValue } = useContext(FieldsContext);
  const controlled = props.name === "takenTest";
  const disabled =
    props.name === "testType" &&
    kind === "study-eligibility" &&
    values.takenTest !== "Yes";
  return (
    <select
      {...props}
      {...(controlled
        ? {
            value: values.takenTest || "",
            onChange: (e) => setValue("takenTest", e.target.value),
          }
        : {})}
      disabled={pending || disabled || props.disabled}
    />
  );
}
export function SubmitButton({
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const pending = useContext(PendingContext);
  const { kind, values } = useContext(FieldsContext);
  return (
    <button
      {...props}
      disabled={
        pending ||
        props.disabled ||
        (kind === "verification" && !values.certificate?.trim())
      }
    >
      {pending ? "Sending…" : children}
    </button>
  );
}
export function ReferenceForm({
  kind,
  className,
  children,
}: {
  kind: RequestKind;
  className: string;
  children: ReactNode;
}) {
  const [pending, setPending] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const setValue = (name: string, value: string) =>
    setValues((old) => ({ ...old, [name]: value }));
  const [feedback, setFeedback] = useState<{
    error: boolean;
    text: string;
    // Set after a form with an email address is saved: links to the status page.
    statusLink?: string;
  } | null>(null);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<
      string,
      string
    >;
    // The original controls store slugs; this replacement API stores their labels.
    for (const select of form.querySelectorAll("select[name]")) {
      const field = select as HTMLSelectElement;
      if (!field.disabled && field.value)
        data[field.name] = field.selectedOptions[0]?.textContent || field.value;
    }
    setPending(true);
    setFeedback(null);
    try {
      const result = await submitRequest(kind, data);
      if (kind !== "verification") {
        form.reset();
        setValues({});
      }
      const trackable = kind !== "verification" && !!result.reference && !!data.email?.trim();
      setFeedback({
        error: kind === "verification" && result.verified === false,
        text:
          result.message ||
          `Thank you. Your request has been received. Reference: ${result.reference}` +
            (trackable ? ". We also emailed you a receipt." : ""),
        statusLink: trackable
          ? "/application-status?ref=" + encodeURIComponent(result.reference!)
          : undefined,
      });
    } catch (error) {
      const text = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      setFeedback({
        error: true,
        text:
          text ||
          "We could not send your request. Please try again or contact us by phone.",
      });
    } finally {
      setPending(false);
    }
  }
  return (
    <FieldsContext.Provider value={{ kind, values, setValue }}>
      <PendingContext.Provider value={pending}>
        <form
          className={className}
          onSubmit={handleSubmit}
          onClick={(e) => {
            const button = (e.target as Element).closest<HTMLButtonElement>(
              "[data-subject]",
            );
            if (button) setValue("subject", button.dataset.subject || "");
          }}
        >
          {children}
          {feedback && (
            <div
              role={feedback.error ? "alert" : "status"}
              className={
                feedback.error
                  ? "text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4"
                  : "text-sm text-green-800 bg-green-50 border border-green-200 rounded-xl p-4"
              }
            >
              {feedback.text}
              {feedback.statusLink && (
                <>
                  {" "}
                  <Link
                    to={feedback.statusLink}
                    className="font-bold underline whitespace-nowrap"
                  >
                    Check status →
                  </Link>
                </>
              )}
            </div>
          )}
        </form>
      </PendingContext.Provider>
    </FieldsContext.Provider>
  );
}

"use client";

import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { createContext, startTransition, useActionState, useContext, useId, useState } from "react";
import type { z } from "zod";
import { cn } from "@/lib/format";
import { formDataToObject, initialFormState, toFieldErrors, type FieldErrors, type FormState } from "@/lib/validation";

// ---------------------------------------------------------------------------
// Submission hook: validates in the browser first, then calls the server action.
// The server validates again with the same schema.
// ---------------------------------------------------------------------------

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

export function useEnquiryForm(action: Action, schema: z.ZodType) {
  const [state, dispatch, pending] = useActionState(action, initialFormState);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const base = clientErrors ?? (state.status === "error" ? state.errors : {});
  const errors = Object.fromEntries(Object.entries(base).filter(([k]) => !dismissed.has(k)));

  /** Validates a subset of fields (used by multi-step forms). Returns true when they pass. */
  const validate = (form: HTMLFormElement, partial: z.ZodType = schema) => {
    const values = formDataToObject(new FormData(form));
    const result = partial.safeParse(values);
    setDismissed(new Set());
    if (result.success) {
      setClientErrors(null);
      return true;
    }
    const next = toFieldErrors(result.error);
    setClientErrors(next);
    focusFirstError(form, next);
    return false;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;
    const fd = new FormData(form);
    startTransition(() => dispatch(fd));
  };

  const onChange = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && errors[name]) setDismissed((d) => new Set(d).add(name));
  };

  return {
    state,
    pending,
    errors,
    message: !clientErrors && state.status === "error" ? state.message : undefined,
    onSubmit,
    onChange,
    validate,
  };
}

function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  const el = form.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`);
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------------------------------------------------------------------------
// Field primitives. Errors come from context so each field only needs its name.
// ---------------------------------------------------------------------------

const ErrorsContext = createContext<FieldErrors>({});

export function FormFrame({
  errors,
  onSubmit,
  onChange,
  children,
  className,
  label,
}: {
  errors: FieldErrors;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  onChange?: React.FormEventHandler<HTMLFormElement>;
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <ErrorsContext.Provider value={errors}>
      <form noValidate onSubmit={onSubmit} onChange={onChange} aria-label={label} className={className}>
        {/* Honeypot for bots. Hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
        {children}
      </form>
    </ErrorsContext.Provider>
  );
}

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
};

function FieldShell({
  name,
  label,
  required,
  hint,
  className,
  children,
}: FieldProps & { children: (a: { id: string; describedBy?: string; invalid: boolean }) => React.ReactNode }) {
  const id = useId();
  const error = useContext(ErrorsContext)[name];
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required ? <span className="text-accent-deep"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
      {error && <FieldError id={errorId!} message={error} />}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <motion.p
      id={id}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1.5 text-sm font-medium text-[#c2410c]"
    >
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </motion.p>
  );
}

export function TextField({
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  defaultValue,
  min,
  ...field
}: FieldProps & {
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  defaultValue?: string;
  min?: string;
}) {
  return (
    <FieldShell {...field}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          name={field.name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          defaultValue={defaultValue}
          min={min}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="field"
        />
      )}
    </FieldShell>
  );
}

export function TextAreaField({ placeholder, rows = 4, ...field }: FieldProps & { placeholder?: string; rows?: number }) {
  return (
    <FieldShell {...field}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          name={field.name}
          rows={rows}
          placeholder={placeholder}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="field resize-y"
        />
      )}
    </FieldShell>
  );
}

export function SelectField({
  options,
  defaultValue = "",
  placeholder = "Select…",
  ...field
}: FieldProps & { options: readonly (string | { value: string; label: string })[]; defaultValue?: string; placeholder?: string }) {
  return (
    <FieldShell {...field}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          name={field.name}
          defaultValue={defaultValue}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="field"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => {
            const opt = typeof o === "string" ? { value: o, label: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
      )}
    </FieldShell>
  );
}

/** Pill-style radio or checkbox group. */
export function ChoiceField({
  name,
  label,
  options,
  multiple = false,
  required,
  defaultValue,
  className,
}: {
  name: string;
  label: string;
  options: readonly (string | { value: string; label: string })[];
  multiple?: boolean;
  required?: boolean;
  defaultValue?: string | string[];
  className?: string;
}) {
  const id = useId();
  const error = useContext(ErrorsContext)[name];
  const defaults = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : [];
  return (
    <fieldset className={cn("flex flex-col gap-2.5", className)} aria-describedby={error ? `${id}-error` : undefined} aria-invalid={Boolean(error)}>
      <legend className="mb-2.5 text-sm font-semibold">
        {label}
        {required ? <span className="text-accent-deep"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <label key={opt.value} className="cursor-pointer">
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={opt.value}
                defaultChecked={defaults.includes(opt.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "inline-flex items-center rounded-full border bg-white px-5 py-3 text-base font-medium transition-colors duration-200",
                  "peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-3 peer-focus-visible:ring-accent/40 hover:border-ink",
                  error ? "border-[#c2410c]" : "border-line",
                )}
              >
                {opt.label}
              </span>
            </label>
          );
        })}
      </div>
      {error && <FieldError id={`${id}-error`} message={error} />}
    </fieldset>
  );
}

export function ConsentField({ text }: { text?: React.ReactNode }) {
  const id = useId();
  const error = useContext(ErrorsContext).consent;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
        <input
          id={id}
          type="checkbox"
          name="consent"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[var(--color-ink)]"
        />
        <span>
          {text ?? (
            <>
              I agree that Griha Design &amp; Construction may contact me about this enquiry and store my details as described in the{" "}
              <a href="/privacy" className="font-semibold underline underline-offset-2">
                privacy policy
              </a>
              .
            </>
          )}
        </span>
      </label>
      {error && <FieldError id={`${id}-error`} message={error} />}
    </div>
  );
}

export function FormAlert({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-[#c2410c]/30 bg-[#fff1ea] p-4 text-sm font-medium text-[#9a3412]">
      <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      {message}
    </div>
  );
}

export function SubmitButton({ pending, children, className }: { pending: boolean; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "group inline-flex items-center justify-center gap-3.5 rounded-full bg-accent py-3 pr-3 pl-8 text-base font-semibold text-white transition-colors duration-300 hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70",
        className,
      )}
    >
      <span>{pending ? "Sending…" : children}</span>
      <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:rotate-45">
        {pending ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> : <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
      </span>
    </button>
  );
}

export function SuccessPanel({
  reference,
  title,
  children,
  actions,
}: {
  reference: string;
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[var(--radius-card)] bg-white p-8 sm:p-10"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 16 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white"
      >
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </motion.span>
      <h3 className="mt-6 text-3xl font-bold">{title}</h3>
      <p className="mt-3 text-muted">
        Your reference number is <span className="rounded-lg bg-canvas px-2 py-1 font-mono font-semibold text-ink">{reference}</span>. Please quote it
        if you call us.
      </p>
      {children && <div className="mt-6 text-ink-soft">{children}</div>}
      {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
    </motion.div>
  );
}

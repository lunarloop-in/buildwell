"use client";

import { Lock } from "lucide-react";
import { useActionState, useId } from "react";
import { login } from "@/app/actions";
import { SubmitButton } from "@/components/forms/FormKit";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(login, {});
  const id = useId();

  return (
    <div className="mx-auto mt-10 max-w-md rounded-[var(--radius-card)] bg-white p-8 sm:p-10">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
        <Lock className="h-5 w-5" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-bold">Team sign in</h1>
      <p className="mt-2 text-sm text-muted">Enquiries from the website are listed here for the Griha Design &amp; Construction team.</p>
      {!configured ? (
        <p role="alert" className="mt-6 rounded-2xl bg-accent-soft p-4 text-sm">
          Set the <code className="font-mono">ADMIN_PASSWORD</code> environment variable to enable the dashboard.
        </p>
      ) : (
        <form action={action} className="mt-8 grid gap-4">
          <label htmlFor={id} className="text-sm font-semibold">
            Password
          </label>
          <input
            id={id}
            name="password"
            type="password"
            required
            autoComplete="current-password"
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? `${id}-error` : undefined}
            className="field"
          />
          {state.error && (
            <p id={`${id}-error`} role="alert" className="text-sm font-medium text-[#c2410c]">
              {state.error}
            </p>
          )}
          <SubmitButton pending={pending} className="mt-2 justify-self-start">
            Sign in
          </SubmitButton>
        </form>
      )}
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const input =
  "w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Username</span>
        <input name="user" autoComplete="username" required maxLength={100} defaultValue={state.user} key={state.user} className={input} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={200}
          autoFocus={Boolean(state.user)}
          className={input}
        />
      </label>
      {state.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-900">
          {state.error}
        </p>
      )}
      {/* Not `disabled={pending}`: after a no-JS (pre-hydration) post, React can leave pending stuck and lock the form. */}
      <button type="submit" aria-busy={pending} className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg aria-busy:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p className="text-xs text-muted">Five wrong attempts block this connection for 24 hours.</p>
    </form>
  );
}

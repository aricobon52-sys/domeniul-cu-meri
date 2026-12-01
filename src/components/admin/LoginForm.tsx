"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/lib/admin/actions";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});

  return (
    <form action={action} className="mt-8">
      <label className="block">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Parolă</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          autoFocus
          className="mt-3 h-13 w-full rounded-xl border border-ink/20 bg-paper px-4 text-ink"
        />
      </label>

      {state.error && (
        <p role="alert" className="mt-4 rounded-xl border border-cherry-500/35 bg-blossom/50 px-4 py-3 text-sm text-cherry-700">
          {state.error}
        </p>
      )}

      <div className="mt-7">
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Se verifică…" : "Intră în panou"}
        </Button>
      </div>
    </form>
  );
}

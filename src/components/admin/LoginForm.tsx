"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Field, Input } from "@/components/ui/form";
import { Button } from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/typography";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setError(typeof payload?.error === "string" ? payload.error : "Something went wrong.");
        setSubmitting(false);
        return;
      }
      router.replace(params.get("from") || "/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-section">
      <Card padding="lg" className="w-full max-w-sm">
        <Heading as="h1" size="sm" weight="medium">
          Admin login
        </Heading>
        <Text size="body-sm" className="mt-2">
          Enter the admin password to view captured leads.
        </Text>

        <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <Field label="Password" htmlFor="admin-password" hideLabel error={error ?? undefined}>
            <Input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              invalid={Boolean(error)}
              autoFocus
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Checking…" : "Log in"}
          </Button>
        </form>
      </Card>
    </div>
  );
}

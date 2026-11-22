"use client";
import { toast } from "sonner";
import type { FormEvent } from "react";
import { isAdminSessionExpired } from "@/lib/admin-session-response";

export async function adminRequest(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const response = await fetch(input, init);
  if (isAdminSessionExpired(response)) throw new Error("Sesi admin berakhir. Silakan login kembali.");
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    const details = result?.errors ? Object.values(result.errors).flat().filter(Boolean).join("; ") : "";
    throw new Error(details || result?.error || result?.message || `Permintaan gagal (${response.status}). Silakan coba lagi.`);
  }
  if (response.headers.get("Content-Type")?.includes("text/html")) throw new Error("Respons API tidak valid. Silakan muat ulang halaman dan coba lagi.");
  return response;
}

export function withAdminFeedback(handler: (event: FormEvent<HTMLFormElement>) => Promise<void>) {
  return async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.dataset.submitting === "true") return;
    form.dataset.submitting = "true";
    const buttons = Array.from(form.querySelectorAll<HTMLButtonElement>('button[type="submit"]'));
    buttons.forEach((button) => { button.disabled = true; });
    try { await handler(event); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Permintaan gagal. Silakan coba lagi."); }
    finally { delete form.dataset.submitting; buttons.forEach((button) => { button.disabled = false; }); }
  };
}

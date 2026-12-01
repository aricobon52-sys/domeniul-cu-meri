"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { store } from "@/lib/booking/store";
import { REQUEST_STATUSES, type RequestStatus } from "@/lib/booking/types";
import { isAdmin, signIn, signOut } from "./auth";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const password = (form.get("password") ?? "").toString();
  if (!process.env.ADMIN_PASSWORD) {
    return { error: "ADMIN_PASSWORD nu e setat pe server. Vedeți .env.example." };
  }
  if (!(await signIn(password))) return { error: "Parolă greșită." };
  redirect("/admin");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

/** Fiecare acțiune își verifică singură accesul: pot fi apelate și direct. */
async function guard() {
  if (!(await isAdmin())) throw new Error("Neautorizat");
}

export async function setStatusAction(form: FormData) {
  await guard();
  const id = (form.get("id") ?? "").toString();
  const status = (form.get("status") ?? "").toString() as RequestStatus;
  if (!REQUEST_STATUSES.includes(status)) throw new Error("Status necunoscut");
  await store.setStatus(id, status);
  revalidatePath("/admin", "layout");
  revalidatePath("/");
}

export async function addNoteAction(form: FormData) {
  await guard();
  const id = (form.get("id") ?? "").toString();
  const text = (form.get("text") ?? "").toString().trim();
  if (!text) return;
  await store.addNote(id, text.slice(0, 2000));
  revalidatePath("/admin", "layout");
}

export async function setHoldAction(form: FormData) {
  await guard();
  const date = (form.get("date") ?? "").toString();
  const raw = (form.get("state") ?? "").toString();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Dată invalidă");
  const state = raw === "liber" ? null : raw === "ocupat" ? "ocupat" : raw === "optiune" ? "optiune" : undefined;
  if (state === undefined) throw new Error("Stare necunoscută");
  await store.setManualHold(date, state);
  revalidatePath("/admin", "layout");
  revalidatePath("/");
}

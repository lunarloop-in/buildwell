"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createEnquiry, STATUSES, updateEnquiryStatus, type EnquiryStatus } from "@/lib/enquiries";
import { rateLimit } from "@/lib/rate-limit";
import { ADMIN_COOKIE, checkPassword, createSessionToken, isAdmin, sessionCookieOptions } from "@/lib/auth";
import { formDataToObject, schemas, toFieldErrors, type EnquiryType, type FormState } from "@/lib/validation";

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

async function submit(type: EnquiryType, formData: FormData): Promise<FormState> {
  // Honeypot: real people never see or fill this field. Pretend it worked.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success", ref: "BW-0000-0000" };
  }

  if (!rateLimit(`${type}:${await clientIp()}`)) {
    return {
      status: "error",
      errors: {},
      message: "Too many submissions from this connection. Please wait a few minutes or call us instead.",
    };
  }

  const raw = formDataToObject(formData);
  delete raw.website;
  const parsed = schemas[type].safeParse(raw);
  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), message: "Please check the highlighted fields." };
  }

  const payload: Record<string, unknown> = { ...parsed.data };
  delete payload.consent;
  try {
    const enquiry = await createEnquiry(type, payload);
    return { status: "success", ref: enquiry.ref };
  } catch (error) {
    console.error("Could not save enquiry", error);
    return {
      status: "error",
      errors: {},
      message: "Something went wrong on our side and your request was not saved. Please try again, or call us.",
    };
  }
}

export async function submitSiteVisit(_prev: FormState, formData: FormData) {
  return submit("site-visit", formData);
}

export async function submitQuote(_prev: FormState, formData: FormData) {
  return submit("quote", formData);
}

export async function submitContact(_prev: FormState, formData: FormData) {
  return submit("contact", formData);
}

export async function submitVendor(_prev: FormState, formData: FormData) {
  return submit("vendor", formData);
}

export async function submitBrochure(_prev: FormState, formData: FormData) {
  return submit("brochure", formData);
}

// --- Admin -----------------------------------------------------------------

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  if (!rateLimit(`login:${await clientIp()}`, 8)) return { error: "Too many attempts. Try again in a few minutes." };
  if (!checkPassword(String(formData.get("password") ?? ""))) return { error: "That password is not correct." };
  (await cookies()).set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin");
}

export async function setStatus(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as EnquiryStatus;
  if (!Number.isInteger(id) || !STATUSES.includes(status)) return;
  await updateEnquiryStatus(id, status);
  const back = String(formData.get("back") ?? "/admin");
  redirect(back.startsWith("/admin") ? back : "/admin");
}

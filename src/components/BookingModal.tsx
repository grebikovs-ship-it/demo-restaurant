"use client";

import { FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { formatBookingDate, timeSlots } from "@/data/restaurant";
import { useRestaurant } from "@/context/LanguageContext";
import { primaryButton } from "./styles";

type FormState = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  comment: string;
};

const emptyForm: FormState = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  comment: "",
};

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "8+"];

function localISODate() {
  const now = new Date();
  const shifted = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return shifted.toISOString().slice(0, 10);
}

function isPhone(value: string) {
  const trimmed = value.trim();
  if (!/^[+0-9()\-\s]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 15;
}

export function BookingModal() {
  const { bookingOpen, closeBooking, t, locale } = useRestaurant();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const baseId = useId();

  const dismiss = useCallback(() => {
    setForm(emptyForm);
    setErrors({});
    setPending(false);
    setSubmitError("");
    setSubmitted(null);
    closeBooking();
  }, [closeBooking]);

  useEffect(() => {
    if (!bookingOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      (submitted ? closeRef.current : nameRef.current)?.focus();
    }, 30);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
    };
  }, [bookingOpen, dismiss, submitted]);

  if (!bookingOpen) return null;

  const today = localISODate();

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = t.booking.required;
    else if (form.name.trim().length < 2) nextErrors.name = t.booking.nameInvalid;
    if (!form.phone.trim()) nextErrors.phone = t.booking.required;
    else if (!isPhone(form.phone)) nextErrors.phone = t.booking.phoneInvalid;
    if (!form.date) nextErrors.date = t.booking.required;
    if (!form.time) nextErrors.time = t.booking.required;
    if (!form.guests) nextErrors.guests = t.booking.required;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      date: form.date,
      time: form.time,
      guests: form.guests,
      comment: form.comment.trim(),
    };

    setPending(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setSubmitError(t.booking.sendError);
        return;
      }
      setSubmitted(payload);
    } catch {
      setSubmitError(t.booking.sendError);
    } finally {
      setPending(false);
    }
  };

  const fieldClass = (key: keyof FormState) =>
    `w-full rounded-xl border bg-[#121110] px-3 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-accent ${
      errors[key] ? "border-[#c46a4a]" : "border-white/10"
    }`;

  const rows = submitted
    ? [
        [t.booking.name, submitted.name],
        [t.booking.phone, submitted.phone],
        [t.booking.date, formatBookingDate(submitted.date, locale)],
        [t.booking.time, submitted.time],
        [t.booking.guests, submitted.guests],
        ...(submitted.comment ? [[t.booking.comment, submitted.comment]] : []),
      ]
    : [];

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-[#0b0a09]/75 backdrop-blur-sm"
        aria-label={t.booking.close}
        onClick={dismiss}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 max-h-[100svh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-card p-5 shadow-2xl sm:max-h-[90svh] sm:max-w-lg sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-display text-4xl leading-none text-foreground">
            {submitted ? t.booking.successTitle : t.booking.title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={dismiss}
            aria-label={t.booking.close}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-foreground transition hover:border-accent hover:text-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Check className="h-6 w-6" aria-hidden />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{t.booking.successText}</p>
            <dl className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#121110] px-4">
              {rows.map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted">{label}</dt>
                  <dd className="max-w-[60%] text-right text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={dismiss} className={`${primaryButton} mt-6 w-full`}>
              {t.booking.close}
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
            <Field label={t.booking.name} id={`${baseId}-name`} error={errors.name}>
              <input
                ref={nameRef}
                id={`${baseId}-name`}
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                className={fieldClass("name")}
                aria-invalid={Boolean(errors.name)}
              />
            </Field>
            <Field label={t.booking.phone} id={`${baseId}-phone`} error={errors.phone}>
              <input
                id={`${baseId}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                className={fieldClass("phone")}
                aria-invalid={Boolean(errors.phone)}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.booking.date} id={`${baseId}-date`} error={errors.date}>
                <input
                  id={`${baseId}-date`}
                  name="date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(event) => update("date", event.target.value)}
                  className={fieldClass("date")}
                  aria-invalid={Boolean(errors.date)}
                />
              </Field>
              <Field label={t.booking.time} id={`${baseId}-time`} error={errors.time}>
                <select
                  id={`${baseId}-time`}
                  name="time"
                  value={form.time}
                  onChange={(event) => update("time", event.target.value)}
                  className={`${fieldClass("time")} ${form.time ? "" : "text-muted"}`}
                  aria-invalid={Boolean(errors.time)}
                >
                  <option value="">{t.booking.timePlaceholder}</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label={t.booking.guests} id={`${baseId}-guests`} error={errors.guests}>
              <select
                id={`${baseId}-guests`}
                name="guests"
                value={form.guests}
                onChange={(event) => update("guests", event.target.value)}
                className={fieldClass("guests")}
                aria-invalid={Boolean(errors.guests)}
              >
                {guestOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t.booking.comment} id={`${baseId}-comment`} error={errors.comment}>
              <textarea
                id={`${baseId}-comment`}
                name="comment"
                rows={3}
                value={form.comment}
                placeholder={t.booking.commentPlaceholder}
                onChange={(event) => update("comment", event.target.value)}
                className={fieldClass("comment")}
              />
            </Field>
            {submitError && (
              <p role="alert" className="text-sm leading-relaxed text-[#e0a090]">
                {submitError}
              </p>
            )}
            <button type="submit" className={`${primaryButton} w-full`} disabled={pending}>
              {pending ? t.booking.sending : t.booking.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#e0a090]">
          {error}
        </p>
      )}
    </div>
  );
}

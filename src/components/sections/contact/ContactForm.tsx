"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { LuCheck, LuCircleAlert, LuLoaderCircle, LuSend } from "react-icons/lu";
import { site } from "@/data/portfolio";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

const emailjsConfig = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

/**
 * Delivery order:
 *  1. EmailJS, if the three NEXT_PUBLIC_EMAILJS_* variables are set.
 *  2. /api/contact (Resend), if RESEND_API_KEY is set on the server.
 *  3. Otherwise opens the visitor's mail app with the message pre-filled.
 */
async function deliver(data: ContactInput): Promise<"sent" | "mailto"> {
  if (emailjsConfig.service && emailjsConfig.template && emailjsConfig.publicKey) {
    const emailjs = (await import("@emailjs/browser")).default;
    await emailjs.send(
      emailjsConfig.service,
      emailjsConfig.template,
      { from_name: data.name, reply_to: data.email, subject: data.subject, message: data.message },
      { publicKey: emailjsConfig.publicKey },
    );
    return "sent";
  }

  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (res.ok) return "sent";
  const json = (await res.json().catch(() => ({}))) as { fallback?: boolean; error?: string };
  if (json.fallback) {
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    return "mailto";
  }
  throw new Error(json.error ?? "Something went wrong.");
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  async function onSubmit(data: ContactInput) {
    setStatus("sending");
    try {
      const result = await deliver(data);
      setStatus("sent");
      setNote(
        result === "sent"
          ? "Thank you! Your message is on its way. I'll get back to you soon."
          : "Your email app has opened with the message ready to send.",
      );
      reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch (e) {
      setStatus("error");
      setNote(e instanceof Error ? e.message : "Something went wrong. Please email me directly.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass relative h-full overflow-hidden rounded-[2rem] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] md:p-10"
    >
      <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      <h3 className="relative font-display text-2xl font-semibold tracking-tight text-fg">Send a message</h3>
      <p className="relative mt-1 text-sm text-fg-3">All fields are required.</p>

      <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} reg={register("name")} autoComplete="name" />
        <Field label="Email" type="email" error={errors.email?.message} reg={register("email")} autoComplete="email" />
        <div className="sm:col-span-2">
          <Field label="Subject" error={errors.subject?.message} reg={register("subject")} />
        </div>
        <div className="sm:col-span-2">
          <Field label="Message" textarea error={errors.message?.message} reg={register("message")} />
        </div>
        {/* honeypot */}
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" {...register("company")} />
      </div>

      <div className="relative mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SendButton status={status} />
        <AnimatePresence mode="wait">
          {(status === "sent" || status === "error") && (
            <motion.p
              key={status}
              role="status"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={cn("flex items-center gap-2 text-sm", status === "sent" ? "text-success" : "text-red-300")}
            >
              {status === "sent" ? <LuCheck className="h-4 w-4 shrink-0" /> : <LuCircleAlert className="h-4 w-4 shrink-0" />}
              {note}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  reg,
  textarea,
  type = "text",
  autoComplete,
}: {
  label: string;
  error?: string;
  reg: UseFormRegisterReturn;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  const id = useId();
  const errId = `${id}-err`;
  const cls = cn(
    "peer w-full rounded-2xl border bg-ink-950/60 px-4 pb-3 pt-7 font-sans text-[0.98rem] text-fg outline-none transition-all duration-300 placeholder:text-transparent",
    "focus:border-accent/70 focus:bg-ink-950/80 focus:shadow-[0_0_0_4px_rgba(0,207,255,0.12),0_0_30px_-10px_rgba(0,207,255,0.7)]",
    error ? "border-red-400/60" : "border-line-strong hover:border-accent/30",
  );
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={6} placeholder={label} aria-invalid={!!error} aria-describedby={error ? errId : undefined} className={cn(cls, "resize-none")} {...reg} />
      ) : (
        <input id={id} type={type} placeholder={label} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? errId : undefined} className={cls} {...reg} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2.5 font-ui text-xs text-fg-3 transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[0.95rem] peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 pl-1 text-xs text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SendButton({ status }: { status: Status }) {
  const sending = status === "sending";
  const sent = status === "sent";
  return (
    <motion.button
      type="submit"
      disabled={sending}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group/send relative inline-flex h-14 min-w-48 items-center justify-center overflow-hidden rounded-full px-8 font-ui font-semibold transition-all duration-500",
        sent
          ? "bg-success text-ink-950 shadow-[0_10px_40px_-10px_rgba(46,229,157,0.8)]"
          : "bg-accent text-ink-950 shadow-[0_10px_40px_-10px_rgba(0,207,255,0.9)] hover:bg-hover hover:shadow-[0_14px_60px_-8px_rgba(66,232,255,0.9)]",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover/send:translate-x-full"
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status === "error" ? "idle" : status}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative inline-flex items-center gap-2"
        >
          {sending ? (
            <>
              <LuLoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> Sending…
            </>
          ) : sent ? (
            <>
              <LuCheck className="h-5 w-5" aria-hidden /> Message sent
            </>
          ) : (
            <>
              Send message
              <LuSend className="h-[18px] w-[18px] transition-transform duration-500 group-hover/send:-translate-y-1 group-hover/send:translate-x-1" aria-hidden />
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

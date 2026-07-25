"use client";

import { type FormEvent, useEffect, useId, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck, X } from "lucide-react";

import styles from "./EmailAuthModal.module.css";

type EmailAuthModalProps = {
  open: boolean;
  onClose: () => void;
};

type SubmitState = "idle" | "sending" | "sent" | "error";

type EmailAuthResponse = {
  ok?: boolean;
  error?: string;
};

export default function EmailAuthModal({
  open,
  onClose,
}: EmailAuthModalProps) {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setSubmitState("error");
      setMessage("Enter a valid email address.");
      return;
    }

    setSubmitState("sending");
    setMessage("");

    try {
      /*
       * The request is intentionally initiated on the server.
       * @supabase/ssr stores the PKCE verifier in a first-party cookie,
       * so the callback route can reliably exchange the returned code.
       */
      const response = await fetch("/auth/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({
          email: cleanEmail,
        }),
      });

      const result = (await response.json()) as EmailAuthResponse;

      if (!response.ok || !result.ok) {
        setSubmitState("error");
        setMessage(
          result.error ??
            "The secure sign-in email could not be sent. Please try again.",
        );
        return;
      }

      setSubmitState("sent");
      setMessage(`A secure sign-in link was sent to ${cleanEmail}.`);
    } catch {
      setSubmitState("error");
      setMessage(
        "The authentication service could not be reached. Please try again.",
      );
    }
  };

  const closeModal = () => {
    if (submitState === "sending") {
      return;
    }

    setSubmitState("idle");
    setMessage("");
    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${emailId}-title`}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={closeModal}
          aria-label="Close email sign-in"
        >
          <X size={19} />
        </button>

        <div className={styles.emblem}>
          <Mail size={24} />
        </div>

        <p className={styles.eyebrow}>SECURE EMAIL ACCESS</p>

        <h2 id={`${emailId}-title`}>Continue with Email</h2>

        <p className={styles.description}>
          We will email you a one-time secure link. No password needs to be
          created or stored by EnerVerse.
        </p>

        {submitState === "sent" ? (
          <div className={styles.successPanel}>
            <CheckCircle2 size={28} />
            <div>
              <strong>Check your inbox</strong>
              <p>{message}</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor={emailId}>Email address</label>

            <div className={styles.inputShell}>
              <Mail size={18} />
              <input
                id={emailId}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                autoFocus
                required
                disabled={submitState === "sending"}
              />
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={submitState === "sending"}
            >
              <span>
                {submitState === "sending"
                  ? "SENDING SECURE LINK..."
                  : "SEND SECURE LOGIN LINK"}
              </span>
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {submitState === "error" ? (
          <p className={styles.errorMessage}>{message}</p>
        ) : null}

        <div className={styles.securityNote}>
          <ShieldCheck size={17} />
          <span>Authentication is handled securely by Supabase Auth.</span>
        </div>
      </section>
    </div>
  );
}

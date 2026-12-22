import { FormEvent, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { DownloadIcon, GITHUB_URL, ExternalLink, GitHubIcon, LINKEDIN_URL, LinkedInIcon } from "@/components/icons";

type Values = { name: string; email: string; message: string };
type EmailIssue = "empty" | "space" | "at" | "domain";
type Errors = { name?: true; email?: EmailIssue; message?: true };
type Phase = "editing" | "sending" | "sent" | "failed";

const EMPTY: Values = { name: "", email: "", message: "" };
const EMAIL_ERROR_KEY: Record<EmailIssue, string> = {
  empty: "errEmailEmpty",
  space: "errEmailSpace",
  at: "errEmailAt",
  domain: "errEmailDomain",
};

// Names the cause of a bad email so the message can say how to fix it.
const check = (v: Values): Errors => {
  const errs: Errors = {};
  const email = v.email.trim();
  if (!v.name.trim()) errs.name = true;
  if (!email) errs.email = "empty";
  else if (/\s/.test(email)) errs.email = "space";
  else if (!email.includes("@")) errs.email = "at";
  else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) errs.email = "domain";
  if (!v.message.trim()) errs.message = true;
  return errs;
};

const Contact = () => {
  const t = useTranslations("Contact");
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("editing");
  const sending = phase === "sending";

  const onChange = (field: keyof Values) => (e: { target: { value: string } }) => {
    if (sending) return;
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // Re-check only fields already flagged, so a warning clears as soon as it is fixed.
    const now = check(next);
    setErrors((prev) => {
      const kept: Errors = {};
      (Object.keys(prev) as (keyof Errors)[]).forEach((k) => {
        if (now[k]) (kept as Record<string, unknown>)[k] = now[k];
      });
      return kept;
    });
    if (phase !== "editing") setPhase("editing");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const errs = check(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTimeout(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setPhase("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          subject: t("subject", { name: values.name.trim() }),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(EMPTY);
      setPhase("sent");
    } catch {
      // The typed message stays in the fields so nothing is lost.
      setPhase("failed");
    }
  };

  const desc = (field: keyof Errors, id: string) => (errors[field] ? id : undefined);
  const req = <span className="req">{t("required")}</span>;

  return (
    <section id="contact" className="ds sec" aria-labelledby="h-cont">
      <div className="wrap contact">
        <div>
          <h2 id="h-cont" className="contact-title">
            {t("title")}
          </h2>
          <p>{t("intro")}</p>
          <a className="mail" href={`mailto:${t("email")}`}>
            {t("email")}
          </a>
          <div className="social more-ways">
            <a href={t("cvHref")} download>
              <DownloadIcon /> {t("cv")} <span className="font-medium">{t("cvFormat")}</span>
            </a>
            <ExternalLink href={LINKEDIN_URL}>
              <LinkedInIcon /> LinkedIn
            </ExternalLink>
            <ExternalLink href={GITHUB_URL}>
              <GitHubIcon /> GitHub
            </ExternalLink>
          </div>
        </div>

        <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-status form-alert" aria-busy={sending}>
          <div className="row">
            <div className="field">
              <label htmlFor="f-name">
                {t("name")} {req}
              </label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={200}
                value={values.name}
                onChange={onChange("name")}
                aria-invalid={!!errors.name}
                aria-describedby={desc("name", "err-name")}
              />
              {errors.name && (
                <p id="err-name" className="err">
                  {t("errName")}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="f-email">
                {t("emailLabel")} {req}
              </label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                value={values.email}
                onChange={onChange("email")}
                aria-invalid={!!errors.email}
                aria-describedby={desc("email", "err-email")}
              />
              {errors.email && (
                <p id="err-email" className="err">
                  {t(EMAIL_ERROR_KEY[errors.email])}
                </p>
              )}
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-msg">
              {t("message")} {req}
            </label>
            <textarea
              id="f-msg"
              name="message"
              rows={5}
              required
              maxLength={5000}
              value={values.message}
              onChange={onChange("message")}
              aria-invalid={!!errors.message}
              aria-describedby={desc("message", "err-msg")}
            />
            {errors.message && (
              <p id="err-msg" className="err">
                {t("errMessage")}
              </p>
            )}
          </div>

          <div className="msgs">
            <div id="form-status" role="status" aria-live="polite">
              {sending && <p className="sending-note">{t("sendingNote")}</p>}
              {phase === "sent" && <p className="status ok">{t("ok")}</p>}
            </div>
            <div id="form-alert" role="alert">
              {phase === "failed" && (
                <p className="status bad">
                  {t.rich("fail", { mail: (chunks) => <a href={`mailto:${t("email")}`}>{chunks}</a> })}
                </p>
              )}
            </div>
          </div>

          <button type="submit" className="btn btn-p send" aria-disabled={sending}>
            {sending && (
              <svg className="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M12 3a9 9 0 1 1-9 9" />
              </svg>
            )}
            {sending ? t("sending") : t("send")}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

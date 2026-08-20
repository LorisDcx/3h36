"use client";

import Link from "next/link";
import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from "react";
import { getLeadAttribution, trackAnalyticsEvent } from "@/lib/analytics-client";
import { contact } from "@/lib/site-data";
import styles from "./batiment-landing.module.css";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ?? "";

type FormValues = {
  activity: string;
  area: string;
  challenge: string;
  website: string;
  name: string;
  phone: string;
  email: string;
  noWebsite: boolean;
  consent: boolean;
  contactUrl: string;
};

const INITIAL_VALUES: FormValues = {
  activity: "",
  area: "",
  challenge: "",
  website: "",
  name: "",
  phone: "",
  email: "",
  noWebsite: false,
  consent: false,
  contactUrl: "",
};

export function BatimentDiagnosticForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formStartedRef = useRef(false);
  const stepOneTrackedRef = useRef(false);
  const confirmationRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (status === "success") confirmationRef.current?.focus();
  }, [status]);

  const markFormStarted = () => {
    if (formStartedRef.current) return;
    trackAnalyticsEvent("form_start", {
      form_name: "acquisition_diagnostic",
      lead_type: "free_acquisition_diagnostic",
    });
    formStartedRef.current = true;
  };

  const updateField =
    (field: Exclude<keyof FormValues, "consent" | "noWebsite">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      if (status === "error") setStatus("idle");
      setErrorMessage("");
    };

  const continueToContact = () => {
    markFormStarted();
    const fields = formRef.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-step='1'] [required]") ?? [];
    const invalidField = Array.from(fields).find((field) => !field.validity.valid);
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }
    if (!stepOneTrackedRef.current) {
      trackAnalyticsEvent("step_1_complete", {
        form_name: "acquisition_diagnostic",
        activity: values.activity,
        area: values.area,
        challenge: values.challenge,
      });
      stepOneTrackedRef.current = true;
    }
    setStep(2);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markFormStarted();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/acquisition-diagnostic", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, attribution: getLeadAttribution() }),
      });
      const payload = (await response.json().catch(() => null)) as { message?: string } | null;
      if (!response.ok) throw new Error(payload?.message || "L’envoi n’a pas pu aboutir. Réessayez dans un instant.");

      trackAnalyticsEvent("generate_lead", {
        form_name: "acquisition_diagnostic",
        lead_type: "free_acquisition_diagnostic",
      });
      trackAnalyticsEvent("form_submit", {
        form_name: "acquisition_diagnostic",
        lead_type: "free_acquisition_diagnostic",
      });
      setStatus("success");
    } catch (error) {
      trackAnalyticsEvent("acquisition_diagnostic_form_error", {
        form_name: "acquisition_diagnostic",
        lead_type: "free_acquisition_diagnostic",
      });
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "L’envoi n’a pas pu aboutir. Réessayez dans un instant.");
    }
  };

  if (status === "success") {
    const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^+\d]/g, "")}` : "";
    const fastActionHref = BOOKING_URL || phoneHref;
    return (
      <section className={styles.formConfirmation} ref={confirmationRef} tabIndex={-1} aria-labelledby="diagnostic-confirmation-title">
        <p>Demande envoyée</p>
        <h2 id="diagnostic-confirmation-title">Merci {values.name}.</h2>
        <p>C’est reçu. Vous pouvez maintenant réserver un diagnostic de 15 à 30 minutes pour faire le point.</p>
        {fastActionHref ? (
          <a
            href={fastActionHref}
            className={styles.formSecondaryAction}
            target={BOOKING_URL ? "_blank" : undefined}
            rel={BOOKING_URL ? "noreferrer" : undefined}
            onClick={() => {
              if (BOOKING_URL) trackAnalyticsEvent("calendar_open", { form_name: "acquisition_diagnostic" });
            }}
          >
            {BOOKING_URL ? "Réserver le diagnostic" : "Appeler pour convenir d’un créneau"}
          </a>
        ) : null}
      </section>
    );
  }

  return (
    <section id="diagnostic" className={styles.formCard} aria-labelledby="diagnostic-form-title">
      <div className={styles.formHeading}>
        <p>Diagnostic offert</p>
        <h2 id="diagnostic-form-title">Faisons le point avant de vous recommander quoi que ce soit.</h2>
        <span>Le formulaire prend deux minutes. Le diagnostic dure ensuite 15 à 30 minutes et reste sans engagement.</span>
      </div>

      <form className={styles.form} ref={formRef} onSubmit={handleSubmit} onFocusCapture={markFormStarted}>
        <p className={styles.formProgress}>Étape {step} sur 2 <span aria-hidden="true">·</span> {step === 1 ? "Votre activité" : "Vos coordonnées"}</p>
        {step === 1 ? (
          <div className={styles.formGrid} data-step="1">
            <div className={styles.fieldWide}>
              <label htmlFor="diagnostic-activity">Votre activité</label>
              <select id="diagnostic-activity" name="activity" value={values.activity} onChange={updateField("activity")} required>
                <option value="">Choisir votre activité</option>
                <option value="Couverture / charpente">Couverture / charpente</option>
                <option value="Rénovation">Rénovation</option>
                <option value="Menuiserie">Menuiserie</option>
                <option value="Chauffage / climatisation">Chauffage / climatisation</option>
                <option value="Autre métier du bâtiment">Autre métier du bâtiment</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="diagnostic-area">Votre zone principale</label>
              <select id="diagnostic-area" name="area" value={values.area} onChange={updateField("area")} required>
                <option value="">Choisir une zone</option>
                <option value="Chambéry">Chambéry</option>
                <option value="Aix-les-Bains">Aix-les-Bains</option>
                <option value="Albertville">Albertville</option>
                <option value="Autre zone">Autre zone</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="diagnostic-challenge">Ce qui vous gêne le plus</label>
              <select id="diagnostic-challenge" name="challenge" value={values.challenge} onChange={updateField("challenge")} required>
                <option value="">Choisir un sujet</option>
                <option value="Pas assez de demandes">Pas assez de demandes</option>
                <option value="Demandes peu intéressantes">Demandes peu intéressantes</option>
                <option value="Manque de visibilité">Manque de visibilité</option>
                <option value="Publicité difficile à évaluer">Publicité difficile à évaluer</option>
                <option value="Je ne sais pas encore">Je ne sais pas encore</option>
              </select>
            </div>
            <button className={styles.formSubmit} type="button" onClick={continueToContact}>Voir la suite du diagnostic <span aria-hidden="true">→</span></button>
          </div>
        ) : (
          <div className={styles.formGrid} data-step="2">
            <div className={styles.fieldWide}>
              <label htmlFor="diagnostic-website">Votre site ou fiche Google <span>facultatif</span></label>
              <input id="diagnostic-website" name="website" type="url" inputMode="url" placeholder="https://votre-site.fr" maxLength={300} value={values.website} onChange={updateField("website")} disabled={values.noWebsite} />
            </div>
            <label className={styles.noWebsite} htmlFor="diagnostic-no-website">
              <input
                id="diagnostic-no-website"
                name="noWebsite"
                type="checkbox"
                checked={values.noWebsite}
                onChange={(event) => setValues((current) => ({ ...current, noWebsite: event.target.checked, website: event.target.checked ? "" : current.website }))}
              />
              <span>Je n’ai pas encore de site</span>
            </label>
            <div className={styles.field}>
              <label htmlFor="diagnostic-name">Prénom et nom</label>
              <input id="diagnostic-name" name="name" type="text" autoComplete="name" maxLength={100} value={values.name} onChange={updateField("name")} required />
            </div>
            <div className={styles.field}>
              <label htmlFor="diagnostic-phone">Téléphone</label>
              <input id="diagnostic-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={values.phone} onChange={updateField("phone")} required />
            </div>
            <div className={styles.fieldWide}>
              <label htmlFor="diagnostic-email">E-mail</label>
              <input id="diagnostic-email" name="email" type="email" autoComplete="email" maxLength={200} value={values.email} onChange={updateField("email")} required />
            </div>
            <label className={styles.consent} htmlFor="diagnostic-consent">
              <input id="diagnostic-consent" name="consent" type="checkbox" checked={values.consent} onChange={(event) => setValues((current) => ({ ...current, consent: event.target.checked }))} required />
              <span>J’accepte que mes informations soient utilisées pour répondre à ma demande. <Link href="/politique-confidentialite">En savoir plus</Link>.</span>
            </label>
            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor="diagnostic-contact-url">Ne pas remplir</label>
              <input id="diagnostic-contact-url" name="contactUrl" type="text" tabIndex={-1} autoComplete="off" value={values.contactUrl} onChange={updateField("contactUrl")} />
            </div>
            {status === "error" ? <p className={styles.formError} role="alert">{errorMessage}</p> : null}
            <div className={styles.formActions}>
              <button className={styles.formBack} type="button" onClick={() => setStep(1)}>Retour</button>
              <button className={styles.formSubmit} type="submit" disabled={status === "sending"}>{status === "sending" ? "Envoi en cours…" : "Recevoir mon diagnostic offert"} <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        )}
        <p className={styles.formFinePrint}>Vos coordonnées ne sont ni revendues ni utilisées pour une newsletter.</p>
      </form>
    </section>
  );
}

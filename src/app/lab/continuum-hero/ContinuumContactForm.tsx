"use client"
import { localize, serviceLabel, type Locale } from "@/lib/i18n"


import { useEffect, useState } from "react"
import { useContinuumExperience } from "./ContinuumExperience"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

type FormState = {
  name: string
  project: string
  message: string
}

const whatsappNumber = "50242900009"
const examples: Record<string,string> = {
  Websites: "I want customers to find my business and book or buy directly.",
  Applications: "I need an application to manage my team's daily work.",
  Automation: "I want reservations and customer messages to stay in sync.",
  "AI Integration": "I want an AI assistant that can answer questions using my business information.",
}

export default function ContinuumContactForm({locale = "en"}: {locale?: Locale}) {
  const t = (en: string, es: string) => localize(locale, en, es)
  const [reference,setReference]=useState<string|null>(null)
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>({
    name: "",
    project: "",
    message: "",
  })

  const {inquiry}=useContinuumExperience()
  useEffect(()=>{
    if(!inquiry)return
    setForm(previous=>({...previous,project:serviceLabel(locale,inquiry.service)}))
    setReference(inquiry.reference??null)
    setFallbackUrl(null)
  },[inquiry,locale])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const details = [
      `${t("Name", "Nombre")}: ${form.name.trim()}`,
      form.project.trim() ? `${t("Project or idea", "Proyecto o idea")}: ${form.project.trim()}` : "",
      reference ? `${t("Reference project", "Proyecto de referencia")}: ${reference}` : "",
    ].filter(Boolean)

    const message = [
      t("Hi Pascal, I visited Pascal.dev and would like to discuss a project.", "Hola Pascal, visité Pascal.dev y me gustaría conversar sobre un proyecto."),
      "",
      ...details,
      "",
      t("Context:", "Contexto:"),
      form.message.trim(),
    ].join("\n")

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    const openedWindow = window.open(
      url,
      "_blank",
      "noopener,noreferrer",
    )

    setFallbackUrl(openedWindow ? null : url)
  }

  return (
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-describedby="contact-form-instructions"
          >
            <p id="contact-form-instructions" className="text-sm leading-6 text-white/60">
              {t("Fields marked with", "Los campos marcados con")} <span aria-hidden="true">*</span>
              <span className="sr-only">{t("asterisk", "asterisco")}</span> {t("are required.", "son obligatorios.")}
            </p>
            {reference&&<div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-cyan-100/20 bg-cyan-100/5 px-3 py-2 text-sm">
              <p role="status" className="text-cyan-100">{t("Inspired by:","Inspirado en:")} {reference}</p>
              <button type="button" data-continuum-action="quiet" className="min-h-11 text-xs underline underline-offset-4" onClick={()=>{setReference(null);setFallbackUrl(null)}}>{t("Remove reference", "Quitar referencia")}</button>
            </div>}
            <InputField locale={locale}
              label={t("Name", "Nombre")}
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              hint={t("Enter at least 2 characters.", "Escribe al menos 2 caracteres.")}
              minLength={2}
              maxLength={100}
              value={form.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
            />
            <InputField locale={locale}
              label={t("What do you need help with?", "¿En qué necesitas ayuda?")}
              id="contact-project"
              name="project"
              autoComplete="off"
              maxLength={160}
              value={form.project}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, project: e.target.value })}
            />
            <div>
              <label htmlFor="contact-message" className="mb-3 block text-sm font-medium text-muted-foreground">
                {t("Tell me about your idea", "Cuéntame tu idea")} <span aria-hidden="true" className="text-cyan-100/75">*</span>
                <span className="sr-only">{t(" (required)", " (obligatorio)")}</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={10}
                maxLength={4000}
                aria-describedby="contact-message-hint contact-message-privacy"
                className="w-full rounded-sm border border-white/10 bg-black/40 px-4 py-4 text-white placeholder:text-white/55 focus-visible:border-white/30"
                placeholder={locale === "es" ? "Por ejemplo: tengo un hostal y quiero que mis huéspedes reserven directamente en mi sitio." : examples[form.project] ?? "For example: I run a hostel and would like guests to book directly on my website."}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <p id="contact-message-hint" className="mt-3 text-xs leading-5 text-white/65">
                {t("Enter at least 10 characters to explain your idea.","Escribe al menos 10 caracteres para explicar tu idea.")}
              </p>
              <p id="contact-message-privacy" className="mt-2 text-xs leading-5 text-white/55">
                {t("Nothing is sent automatically. You can review and confirm the message inside WhatsApp.","No se envía nada automáticamente. Puedes revisar y confirmar el mensaje en WhatsApp.")}
              </p>
            </div>
            <Button type="submit" size="lg" data-continuum-action="primary" className="min-h-12 w-full justify-center">
              <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" data-continuum-icon />
              {t("Continue to WhatsApp","Continuar a WhatsApp")}
            </Button>
            {fallbackUrl && (
              <p role="status" className="text-sm leading-6 text-white/70">
                {t("If WhatsApp did not open,", "Si WhatsApp no se abrió,")} {" "}
                <a href={fallbackUrl} data-continuum-action="quiet" target="_blank" rel="noreferrer" className="font-medium text-cyan-100 underline underline-offset-4">
                  Open the prepared message directly
                </a>.
              </p>
            )}
          </form>
  )
}

type InputFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  locale?: Locale
}

function InputField({ label, id, hint, required, locale = "en", ...props }: InputFieldProps) {
  const t = (en: string, es: string) => localize(locale, en, es)
  const hintId = hint && id ? `${id}-hint` : undefined

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-white/65">
        {label}
        {required && (
          <>
            {" "}<span aria-hidden="true" className="text-cyan-100/75">*</span>
            <span className="sr-only">{t(" (required)", " (obligatorio)")}</span>
          </>
        )}
      </label>
      <input
        id={id}
        required={required}
        aria-describedby={hintId}
        className="w-full rounded-sm border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/55 focus-visible:border-white/30"
        {...props}
      />
      {hint && (
        <p id={hintId} className="text-xs leading-5 text-white/65">
          {hint}
        </p>
      )}
    </div>
  )
}

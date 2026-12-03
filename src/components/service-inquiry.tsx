"use client";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { hasWhatsApp, site, type ServiceTopic } from "@/config/site";
import { serviceInquiries, serviceInquiryMessage } from "@/config/service-inquiry";
import { ContactLink, Logo, WhatsAppIcon } from "./shared";

export function ServiceInquiry({
  topic,
  label,
  className = "",
  defaultUnit = "",
  icon = "arrow",
}: {
  topic: ServiceTopic;
  label: string;
  className?: string;
  defaultUnit?: string;
  icon?: "whatsapp" | "arrow";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [answers, setAnswers] = useState<string[]>([]);
  const [unit, setUnit] = useState(defaultUnit);
  const [details, setDetails] = useState("");
  const inquiry = serviceInquiries[topic];
  const service = site.services.find(item => item.id === topic)!;

  function openDialog() {
    setUnit(defaultUnit);
    dialog.current?.showModal();
  }

  function reset() {
    setAnswers([]);
    setUnit(defaultUnit);
    setDetails("");
  }

  const composedMessage = serviceInquiryMessage(topic, answers, unit, details);

  if (!hasWhatsApp()) {
    return (
      <ContactLink topic={topic} unitCity={defaultUnit || undefined} className={className} icon={icon}>
        {label}
      </ContactLink>
    );
  }

  return (
    <>
      <button
        type="button"
        className={`button ${className} inquiry-trigger`}
        aria-haspopup="dialog"
        onClick={openDialog}
      >
        {icon === "whatsapp" ? <WhatsAppIcon size={18} /> : null}
        <span>{label}</span>
        {icon === "arrow" ? <ArrowUpRight size={17} aria-hidden="true" /> : null}
      </button>
      <noscript>
        <ContactLink topic={topic} unitCity={defaultUnit || undefined} className={className} icon={icon}>
          {label}
        </ContactLink>
      </noscript>
      <dialog
        ref={dialog}
        className="inquiry-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-intro`}
        onClose={reset}
      >
        <header className="inquiry-header">
          <Logo variant="dark" asStatic />
          <button
            type="button"
            className="inquiry-close"
            aria-label="Fechar formulário"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <p className="inquiry-kicker">
            {service.number} / {service.title}
          </p>
          <h2 id={`${id}-title`}>{inquiry.heading}</h2>
          <p id={`${id}-intro`}>{inquiry.intro}</p>
        </header>
        <form
          className="inquiry-form"
          method="get"
          action={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="inquiry-questions">
            {inquiry.questions.map((question, index) => (
              <div key={question.summary} className="inquiry-field">
                <label htmlFor={`${id}-question-${index}`}>
                  {question.label}
                  {!question.required ? <small>Opcional</small> : null}
                </label>
                <select
                  id={`${id}-question-${index}`}
                  required={question.required}
                  value={answers[index] ?? ""}
                  onChange={event => {
                    const value = event.currentTarget.value;
                    setAnswers(current =>
                      inquiry.questions.map((_, position) => (position === index ? value : current[position] ?? "")),
                    );
                  }}
                >
                  <option value="">{question.required ? "Selecione uma opção" : "Prefiro informar depois"}</option>
                  {question.options.map(option => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
            ))}
            <div className="inquiry-field">
              <label htmlFor={`${id}-unit`}>
                Unidade de interesse<small>Opcional</small>
              </label>
              <select id={`${id}-unit`} value={unit} onChange={event => setUnit(event.currentTarget.value)}>
                <option value="">Sem preferência</option>
                {site.units.map(item => (
                  <option key={item.city}>{item.city}</option>
                ))}
              </select>
            </div>
            <div className="inquiry-field">
              <label htmlFor={`${id}-details`}>
                Quer acrescentar algo?<small>Opcional</small>
              </label>
              <textarea
                id={`${id}-details`}
                maxLength={300}
                rows={2}
                value={details}
                placeholder={inquiry.detailHint}
                onChange={event => setDetails(event.currentTarget.value)}
              />
            </div>
          </div>

          <div className="inquiry-preview" aria-live="polite">
            <span className="inquiry-preview-label">Prévia da mensagem no WhatsApp</span>
            <pre>{composedMessage}</pre>
          </div>

          <input type="hidden" name="text" value={composedMessage} />
          <p className="inquiry-privacy">
            Não inclua CPF, documentos ou senhas. Você revisa a mensagem no WhatsApp antes de enviar.
          </p>
          <button type="submit" className="button button-gold inquiry-submit">
            <WhatsAppIcon size={18} />
            <span>Continuar no WhatsApp</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
      </dialog>
    </>
  );
}

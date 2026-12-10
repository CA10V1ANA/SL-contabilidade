"use client";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { hasWhatsApp, site, type ServiceTopic } from "@/config/site";
import { serviceInquiries, serviceInquiryMessage } from "@/config/service-inquiry";
import { ContactLink, Logo, WhatsAppIcon } from "./shared";

const MAX_DETAIL_CHARS = 300;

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
  const [invalidField, setInvalidField] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const inquiry = serviceInquiries[topic];
  const service = site.services.find(item => item.id === topic);

  function openDialog() {
    setAnswers([]);
    setUnit(defaultUnit);
    setDetails("");
    setInvalidField(null);
    setSubmitted(false);
    dialog.current?.showModal();
  }

  function reset() {
    setAnswers([]);
    setUnit(defaultUnit);
    setDetails("");
    setInvalidField(null);
    setSubmitted(false);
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
        className={`button ${className}`}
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
        onClick={event => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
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
          {service ? (
            <p className="inquiry-kicker">
              {service.number} / {service.title}
            </p>
          ) : null}
          <h2 id={`${id}-title`}>{inquiry.heading}</h2>
          <p id={`${id}-intro`}>{inquiry.intro}</p>
        </header>
        <form
          className="inquiry-form"
          method="get"
          action={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          onSubmit={() => {
            setInvalidField(null);
            setSubmitted(true);
          }}
        >
          <div className="inquiry-questions">
            {inquiry.questions.map((question, index) => {
              const isInvalid = invalidField === index;
              const errorId = `${id}-question-${index}-error`;
              return (
                <div key={question.summary} className="inquiry-field">
                  <label htmlFor={`${id}-question-${index}`}>
                    {question.label}
                    {!question.required ? <small>Opcional</small> : null}
                  </label>
                  <select
                    id={`${id}-question-${index}`}
                    required={question.required}
                    aria-invalid={isInvalid || undefined}
                    aria-describedby={isInvalid ? errorId : undefined}
                    value={answers[index] ?? ""}
                    onInvalid={() => setInvalidField(index)}
                    onChange={event => {
                      const value = event.currentTarget.value;
                      if (value && invalidField === index) setInvalidField(null);
                      setSubmitted(false);
                      setAnswers(current =>
                        inquiry.questions.map((_, position) => (position === index ? value : current[position] ?? "")),
                      );
                    }}
                  >
                    <option value="">{question.required ? "Selecione uma opção" : "Prefiro informar depois"}</option>
                    {question.options.map((option, optionIdx) => (
                      <option key={`${index}-${optionIdx}`}>{option}</option>
                    ))}
                  </select>
                  {isInvalid ? (
                    <span id={errorId} className="inquiry-error" role="alert">
                      Selecione uma opção para continuar.
                    </span>
                  ) : null}
                </div>
              );
            })}
            {site.units.length > 1 ? (
              <div className="inquiry-field">
                <label htmlFor={`${id}-unit`}>
                  Unidade de interesse<small>Opcional</small>
                </label>
                <select
                  id={`${id}-unit`}
                  value={unit}
                  onChange={event => {
                    setSubmitted(false);
                    setUnit(event.currentTarget.value);
                  }}
                >
                  <option value="">Sem preferência</option>
                  {site.units.map((item, idx) => (
                    <option key={`${item.city}-${idx}`}>{item.city}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="inquiry-field">
              <div className="inquiry-field-head">
                <label htmlFor={`${id}-details`}>
                  Quer acrescentar algo?<small>Opcional</small>
                </label>
                <span className="inquiry-char-count" aria-live="off">
                  {details.length}/{MAX_DETAIL_CHARS}
                </span>
              </div>
              <textarea
                id={`${id}-details`}
                dir="auto"
                maxLength={MAX_DETAIL_CHARS}
                rows={2}
                value={details}
                placeholder={inquiry.detailHint}
                onChange={event => {
                  setSubmitted(false);
                  setDetails(event.currentTarget.value);
                }}
              />
            </div>
          </div>

          <div className="inquiry-preview" aria-live="polite">
            <span className="inquiry-preview-label">Prévia da mensagem no WhatsApp</span>
            <pre dir="auto">{composedMessage}</pre>
          </div>

          <input type="hidden" name="text" value={composedMessage} />
          <p className="inquiry-privacy">
            Não inclua CPF, documentos ou senhas. Você revisa a mensagem no WhatsApp antes de enviar.
          </p>

          {submitted ? (
            <p className="inquiry-status" role="status">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>WhatsApp aberto em uma nova aba. Revise sua mensagem antes de enviar.</span>
            </p>
          ) : null}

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

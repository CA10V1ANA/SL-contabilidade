"use client";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { hasWhatsApp, site, type ServiceTopic } from "@/config/site";
import { serviceInquiries, serviceInquiryMessage } from "@/config/service-inquiry";
import { ContactLink } from "./shared";

export function ServiceInquiry({ topic, label, className = "" }: { topic: ServiceTopic; label: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [answers, setAnswers] = useState<string[]>([]);
  const [unit, setUnit] = useState("");
  const [details, setDetails] = useState("");
  const inquiry = serviceInquiries[topic];
  const service = site.services.find(item => item.id === topic)!;

  function reset() {
    setAnswers([]);
    setUnit("");
    setDetails("");
  }

  if (!hasWhatsApp()) return <ContactLink topic={topic} className={className}>{label}</ContactLink>;

  return <>
    <button type="button" className={`button ${className} inquiry-trigger`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {label}<ArrowUpRight size={18} aria-hidden="true" />
    </button>
    <noscript><ContactLink topic={topic} className={className}>{label}</ContactLink></noscript>
    <dialog ref={dialog} className="inquiry-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-intro`} onClose={reset}>
      <header className="inquiry-header">
        <div className="inquiry-brand" role="img" aria-label={site.name}><span>SL</span><span aria-hidden="true">/</span><span>Contabilidade<br />& Coworking</span></div>
        <button type="button" className="inquiry-close" aria-label="Fechar formulário" onClick={() => dialog.current?.close()}><X size={21} aria-hidden="true" /></button>
        <p className="inquiry-kicker">{service.number} / {service.title}</p>
        <h2 id={`${id}-title`}>{inquiry.heading}</h2>
        <p id={`${id}-intro`}>{inquiry.intro}</p>
      </header>
      <form className="inquiry-form" method="get" action={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
        <div className="inquiry-questions">
          {inquiry.questions.map((question, index) => <div key={question.summary} className="inquiry-field">
            <label htmlFor={`${id}-question-${index}`}>{question.label}{!question.required ? <small>Opcional</small> : null}</label>
            <select id={`${id}-question-${index}`} required={question.required} value={answers[index] ?? ""} onChange={event => {
              const value = event.currentTarget.value;
              setAnswers(current => inquiry.questions.map((_, position) => position === index ? value : current[position] ?? ""));
            }}>
              <option value="">{question.required ? "Selecione uma opção" : "Prefiro informar depois"}</option>
              {question.options.map(option => <option key={option}>{option}</option>)}
            </select>
          </div>)}
          <div className="inquiry-field">
            <label htmlFor={`${id}-unit`}>Unidade de interesse<small>Opcional</small></label>
            <select id={`${id}-unit`} value={unit} onChange={event => setUnit(event.currentTarget.value)}>
              <option value="">Sem preferência</option>
              {site.units.map(item => <option key={item.city}>{item.city}</option>)}
            </select>
          </div>
          <div className="inquiry-field">
            <label htmlFor={`${id}-details`}>Quer acrescentar algo?<small>Opcional</small></label>
            <textarea id={`${id}-details`} maxLength={300} rows={2} value={details} placeholder={inquiry.detailHint} onChange={event => setDetails(event.currentTarget.value)} />
          </div>
        </div>
        <input type="hidden" name="text" value={serviceInquiryMessage(topic, answers, unit, details)} />
        <p className="inquiry-privacy">Não inclua CPF, documentos ou senhas. Você revisa a mensagem no WhatsApp antes de enviar.</p>
        <button type="submit" className="button inquiry-submit"><MessageCircle size={19} aria-hidden="true" />Continuar no WhatsApp<ArrowUpRight size={17} aria-hidden="true" /></button>
      </form>
    </dialog>
  </>;
}

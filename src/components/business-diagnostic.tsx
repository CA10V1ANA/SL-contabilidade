"use client";
import { useState } from "react";
import { CheckCircle2, Sparkles, MapPin, Calculator, TrendingUp, Building2, Rocket } from "lucide-react";
import { site, type ServiceTopic } from "@/config/site";
import { ServiceInquiry } from "./service-inquiry";

const trackIcons: Record<ServiceTopic, typeof Rocket> = {
  opening: Rocket,
  accounting: Calculator,
  consulting: TrendingUp,
  coworking: Building2,
};

export function BusinessDiagnostic() {
  const [selectedId, setSelectedId] = useState<ServiceTopic>("accounting");
  const [preferredUnit, setPreferredUnit] = useState<string>("");

  const currentTrack = site.diagnosticTracks.find(track => track.id === selectedId) ?? site.diagnosticTracks[0];

  return (
    <section id="diagnostico" className="diagnostic" tabIndex={-1} aria-labelledby="diagnostic-title">
      <div className="container diagnostic-shell">
        <div className="diagnostic-header">
          <div className="diagnostic-heading">
            <p className="section-label section-label-light">
              <span className="label-inline">
                <Sparkles size={13} aria-hidden="true" /> Direcionamento inteligente
              </span>
            </p>
            <h2 id="diagnostic-title">
              Qual é o momento atual <span className="gold-text">da sua empresa?</span>
            </h2>
            <p>
              Selecione sua necessidade abaixo para montar seu atendimento direcionado com a equipe SL em poucos segundos.
            </p>
          </div>
          <div className="diagnostic-unit-picker" role="group" aria-label="Escolher unidade de preferência">
            <span className="diagnostic-unit-label">
              <MapPin size={14} aria-hidden="true" /> Unidade preferida:
            </span>
            <div className="unit-pills">
              <button
                type="button"
                className={`unit-pill ${preferredUnit === "" ? "is-active" : ""}`}
                aria-pressed={preferredUnit === ""}
                onClick={() => setPreferredUnit("")}
              >
                Ambas
              </button>
              {site.units.map(unit => (
                <button
                  key={unit.city}
                  type="button"
                  className={`unit-pill ${preferredUnit === unit.city ? "is-active" : ""}`}
                  aria-pressed={preferredUnit === unit.city}
                  onClick={() => setPreferredUnit(unit.city)}
                >
                  {unit.city}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="diagnostic-body">
          <div className="diagnostic-options" role="tablist" aria-label="Momentos da empresa">
            {site.diagnosticTracks.map(track => {
              const Icon = trackIcons[track.id];
              const isSelected = track.id === selectedId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  id={`diag-tab-${track.id}`}
                  aria-selected={isSelected}
                  aria-controls={`diag-panel-${track.id}`}
                  className={`diagnostic-option ${isSelected ? "is-active" : ""}`}
                  onClick={() => setSelectedId(track.id)}
                >
                  <span className="diagnostic-option-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="diagnostic-option-copy">
                    <small>{track.shortLabel}</small>
                    <strong>{track.moment}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="diagnostic-result"
            role="tabpanel"
            id={`diag-panel-${currentTrack.id}`}
            aria-labelledby={`diag-tab-${currentTrack.id}`}
          >
            <div className="diagnostic-result-top">
              <span className="diagnostic-badge">{currentTrack.recommendation}</span>
              {preferredUnit ? <span className="diagnostic-unit-tag">Unidade {preferredUnit}</span> : null}
            </div>
            <h3>{currentTrack.moment}</h3>
            <p className="diagnostic-summary">{currentTrack.summary}</p>

            <ul className="diagnostic-deliverables">
              {currentTrack.deliverables.map(item => (
                <li key={item}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="diagnostic-actions">
              <ServiceInquiry
                key={`${currentTrack.id}-${preferredUnit}`}
                topic={currentTrack.id}
                label={currentTrack.ctaLabel}
                defaultUnit={preferredUnit}
                className="button-gold"
                icon="whatsapp"
              />
              <a href="#solucoes" className="diagnostic-secondary-link">
                Ver detalhes de todas as soluções
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const tracks = site.diagnosticTracks;
  const [selectedId, setSelectedId] = useState<ServiceTopic>(tracks[1]?.id ?? tracks[0]?.id ?? "accounting");
  const [preferredUnit, setPreferredUnit] = useState<string>("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  if (!tracks.length) return null;

  const currentTrack = tracks.find(track => track.id === selectedId) ?? tracks[0];

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tracks.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tracks.length - 1;
    }
    if (nextIndex !== -1) {
      event.preventDefault();
      setSelectedId(tracks[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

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
          {site.units.length > 0 ? (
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
                {site.units.map((unit, idx) => (
                  <button
                    key={`${unit.city}-${idx}`}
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
          ) : null}
        </div>

        <div className="diagnostic-body">
          <div className="diagnostic-options" role="tablist" aria-label="Momentos da empresa" aria-orientation="vertical">
            {tracks.map((track, idx) => {
              const Icon = trackIcons[track.id];
              const isSelected = track.id === currentTrack.id;
              return (
                <button
                  key={track.id}
                  ref={node => {
                    tabRefs.current[idx] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`diag-tab-${track.id}`}
                  aria-selected={isSelected}
                  aria-controls={`diag-panel-${track.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`diagnostic-option ${isSelected ? "is-active" : ""}`}
                  onClick={() => setSelectedId(track.id)}
                  onKeyDown={event => handleTabKeyDown(event, idx)}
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
            <motion.div
              key={currentTrack.id}
              className="diagnostic-result-content"
              initial={reduced ? { opacity: 0.7 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.14 : 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="diagnostic-result-top">
                <span className="diagnostic-badge">{currentTrack.recommendation}</span>
                {preferredUnit ? <span className="diagnostic-unit-tag">Unidade {preferredUnit}</span> : null}
              </div>
              <h3>{currentTrack.moment}</h3>
              <p className="diagnostic-summary">{currentTrack.summary}</p>

              <ul className="diagnostic-deliverables">
                {currentTrack.deliverables.map((item, idx) => (
                  <li key={`${currentTrack.id}-${idx}`}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="diagnostic-actions">
              <ServiceInquiry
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

"use client";
import { useState } from "react";
import { ArrowUpRight, MapPin, Clock, Copy, Check } from "lucide-react";
import { contactHref, hasWhatsApp, unitMapHref, type Unit } from "@/config/site";
import { WhatsAppIcon } from "./shared";

export function UnitCard({ unit }: { unit: Unit }) {
  const [copied, setCopied] = useState(false);
  const mapHref = unitMapHref(unit);
  const fullAddress = unit.address ? `${unit.address.replace(" · ", ", ")}, ${unit.city} - ${unit.state}` : "";
  const unitWaHref = contactHref("general", unit.city);

  async function copyAddress() {
    if (!fullAddress) return;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const heading = (
    <div className="unit-heading">
      <h3>{unit.city}</h3>
      <span>
        {unit.state} <MapPin size={18} aria-hidden="true" />
      </span>
    </div>
  );

  return (
    <article className="unit" id={`unidade-${unit.city.toLowerCase()}`}>
      {mapHref ? (
        <a
          className="unit-location"
          href={mapHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${unit.city}: ver no mapa (Google Maps, nova aba)`}
        >
          {heading}
          {unit.address ? <p className="unit-address">{unit.address}</p> : null}
          <span className="unit-map-label">
            Ver no mapa <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </a>
      ) : (
        <>
          {heading}
          {unit.address ? <p className="unit-address">{unit.address}</p> : null}
        </>
      )}

      {unit.hours ? (
        <p className="unit-hours">
          <Clock size={14} aria-hidden="true" />
          <span>{unit.hours}</span>
        </p>
      ) : null}

      <div className="unit-actions">
        {fullAddress ? (
          <button
            type="button"
            className="unit-utility-btn"
            onClick={copyAddress}
            aria-label={`Copiar endereço de ${unit.city}`}
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? "Endereço copiado" : "Copiar endereço"}</span>
          </button>
        ) : null}

        {hasWhatsApp() ? (
          <a
            href={unitWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="unit-utility-btn unit-utility-wa"
            aria-label={`Falar pelo WhatsApp sobre a unidade ${unit.city}`}
          >
            <WhatsAppIcon size={14} />
            <span>Atendimento {unit.city}</span>
          </a>
        ) : null}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `Endereço da unidade ${unit.city} copiado.` : ""}
      </span>
    </article>
  );
}

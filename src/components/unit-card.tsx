"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Clock, Copy, Check, AlertCircle } from "lucide-react";
import { contactHref, hasWhatsApp, slugifyUnit, unitMapHref, type Unit } from "@/config/site";
import { WhatsAppIcon } from "./shared";

type CopyState = "idle" | "copied" | "error";

export function UnitCard({ unit }: { unit: Unit }) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);
  const mapHref = unitMapHref(unit);
  const fullAddress = unit.address ? `${unit.address.replace(" · ", ", ")}, ${unit.city} - ${unit.state}` : "";
  const unitWaHref = contactHref("general", unit.city);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function scheduleReset() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopyState("idle");
    }, 2400);
  }

  async function copyAddress() {
    if (!fullAddress) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullAddress);
      } else {
        const helper = document.createElement("textarea");
        helper.value = fullAddress;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        if (!ok) throw new Error("Copy command unavailable");
      }
      setCopyState("copied");
      scheduleReset();
    } catch {
      setCopyState("error");
      scheduleReset();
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
    <article className="unit" id={`unidade-${slugifyUnit(unit.city)}`}>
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
            {copyState === "copied" ? (
              <Check size={14} aria-hidden="true" />
            ) : copyState === "error" ? (
              <AlertCircle size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span>
              {copyState === "copied"
                ? "Endereço copiado"
                : copyState === "error"
                  ? "Não foi possível copiar"
                  : "Copiar endereço"}
            </span>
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
        {copyState === "copied"
          ? `Endereço da unidade ${unit.city} copiado.`
          : copyState === "error"
            ? `Não foi possível copiar o endereço da unidade ${unit.city}.`
            : ""}
      </span>
    </article>
  );
}

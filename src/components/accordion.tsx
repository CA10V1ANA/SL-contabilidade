"use client";
import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { type Service, type ServiceTopic, type SiteConfig } from "@/config/site";
import { ServiceInquiry } from "./service-inquiry";

const MAX_VISIBLE_TAGS = 6;

export function Accordion({ services, questions }: { services?: Service[]; questions?: SiteConfig["faq"] }) {
  const [active, setActive] = useState<number | null>(services && services.length > 0 ? 0 : null);
  const [expandedTags, setExpandedTags] = useState<Record<string, boolean>>({});
  const base = useId();
  const reduced = useReducedMotion();
  const entries =
    services?.map(s => ({ key: s.id, title: s.title, description: s.description, service: s })) ??
    questions?.map((q, idx) => ({ key: `${base}-q-${idx}`, title: q.question, description: q.answer, service: undefined })) ??
    [];

  useEffect(() => {
    if (!services?.length) return;
    const onOpenService = (event: Event) => {
      const topic = (event as CustomEvent<ServiceTopic>).detail;
      const targetIndex = services.findIndex(item => item.id === topic);
      if (targetIndex !== -1) setActive(targetIndex);
    };
    window.addEventListener("sl:open-service", onOpenService);
    return () => window.removeEventListener("sl:open-service", onOpenService);
  }, [services]);

  if (!entries.length) return null;

  return (
    <div className={services ? "accordion" : "accordion faq-accordion"}>
      {entries.map((entry, index) => {
        const expanded = active === index;
        const panel = `${base}-panel-${index}`;
        const button = `${base}-button-${index}`;
        const tags = entry.service?.examples ?? [];
        const showAllTags = expandedTags[entry.key] || tags.length <= MAX_VISIBLE_TAGS + 2;
        const visibleTags = showAllTags ? tags : tags.slice(0, MAX_VISIBLE_TAGS);
        const hiddenTagCount = tags.length - visibleTags.length;

        return (
          <div className={`accordion-item ${expanded ? "is-open" : ""}`} key={entry.key}>
            <h3>
              <button
                type="button"
                id={button}
                aria-expanded={expanded}
                aria-controls={panel}
                onClick={() => setActive(expanded ? null : index)}
              >
                {entry.service ? <span className="service-number">{entry.service.number}</span> : null}
                <span className="accordion-title">
                  {entry.title}
                  {entry.service ? <ArrowUpRight className="service-arrow" aria-hidden="true" /> : null}
                </span>
                <span className="toggle-badge" aria-hidden="true">
                  {expanded ? <Minus className="toggle-icon" size={18} /> : <Plus className="toggle-icon" size={18} />}
                </span>
              </button>
            </h3>
            <motion.div
              id={panel}
              role="region"
              aria-labelledby={button}
              aria-hidden={!expanded}
              inert={!expanded}
              initial={false}
              animate={{
                height: expanded ? "auto" : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{
                height: { duration: reduced ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] },
                opacity: { duration: reduced ? 0.14 : 0.18, ease: [0.23, 1, 0.32, 1] },
              }}
              className="accordion-panel"
            >
              <div className="accordion-body">
                <p>{entry.description}</p>
                {entry.service ? (
                  <>
                    {tags.length > 0 ? (
                      <ul className="service-tags">
                        {visibleTags.map((example, tagIndex) => (
                          <li key={`${entry.key}-tag-${tagIndex}`}>{example}</li>
                        ))}
                        {hiddenTagCount > 0 ? (
                          <li>
                            <button
                              type="button"
                              className="service-tags-more"
                              onClick={() => setExpandedTags(prev => ({ ...prev, [entry.key]: true }))}
                            >
                              +{hiddenTagCount} mais
                            </button>
                          </li>
                        ) : null}
                      </ul>
                    ) : null}
                    <ServiceInquiry topic={entry.service.id} label={entry.service.action} className="text-button" />
                  </>
                ) : null}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

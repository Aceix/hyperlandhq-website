import React from "react";
import { works } from "../../data/works";
import { WorkLink } from "./WorkLink";

/**
 * The works as plain cards: what gets prerendered, and what visitors see with
 * reduced motion or without WebGL2.
 */
export const WorksGrid: React.FC = () => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
    {works.map((work) => (
      <li key={work.name}>
        <WorkLink link={work.link} className="group block">
          <div className="aspect-4/3 rounded-lg overflow-hidden bg-surface-muted mb-5">
            {work.image ? (
              <img loading="lazy" src={work.image} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-primary text-white text-2xl font-semibold tracking-tight flex items-end p-6">
                {work.name}
              </div>
            )}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-ink">{work.name}</h3>
          <p className="text-xs text-ink-soft mb-2">
            {work.sector} / {work.engagement}
          </p>
          <p className="text-[15px] leading-[1.7] text-ink-soft">{work.description}</p>
        </WorkLink>
      </li>
    ))}
  </ul>
);

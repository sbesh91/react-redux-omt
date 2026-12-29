import React from "react";

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const STAR = "M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z";
export const starIcon = icon(STAR);
export const starredIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--warning)" aria-hidden="true">
    <path d={STAR} />
  </svg>
);
export const linkIcon = icon("M6.5 9.5l3-3M7 4.5l1.3-1.3a3.2 3.2 0 0 1 4.5 4.5L11.5 9M9 11.5l-1.3 1.3a3.2 3.2 0 0 1-4.5-4.5L4.5 7");
export const copyIcon = icon("M6 6h7v7H6zM10 3H3v7");
export const trashIcon = icon("M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.5 8.5h6l.5-8.5");
export const editIcon = icon("M3 13l.7-2.8 7-7 2.1 2.1-7 7z");
export const closeIcon = icon("M4.5 4.5l7 7M11.5 4.5l-7 7");
export const plusIcon = icon("M8 3.5v9M3.5 8h9");
export const calendarIcon = icon("M3 4h10v9H3zM3 7h10M6 2.5V5M10 2.5V5");
export const cycleIcon = icon("M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5");
export const pointsIcon = icon("M8 3l5.5 10h-11z");

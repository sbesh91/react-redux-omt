import React, { ReactNode } from "react";

const icon = (paths: ReactNode) => () =>
  (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );

export const CloseIcon = icon(<path d="M4 4l8 8M12 4l-8 8" />);
export const PlusIcon = icon(<path d="M8 3v10M3 8h10" />);
export const FilterIcon = icon(<path d="M2 4h12M4.5 8h7M7 12h2" />);
export const ListIcon = icon(<path d="M2 4h12M2 8h12M2 12h12" />);
export const BoardIcon = icon(<path d="M2.5 3h3v10h-3zM10.5 3h3v6h-3zM6.5 3h3v8h-3z" />);
export const CaretIcon = icon(<path d="M6 4l4 4-4 4" />);
export const BlockedIcon = icon(<path d="M8 2a6 6 0 100 12A6 6 0 008 2zM4 4l8 8" />);
export const TrashIcon = icon(<path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.5 9h6l.5-9" />);
export const TagIcon = icon(<path d="M2.5 7.5v-5h5l6 6-5 5zM5.2 5.2h.01" />);
export const SubIssueIcon = icon(<path d="M4 2.5v7.5h5M9 7.5h4.5v5H9z" />);

import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[14px] text-red-600",
    "field": "flex flex-col gap-2",
    "form": "flex flex-col gap-4",
    "input": "h-12 w-full px-4 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[14px] text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    "link": "text-[14px] text-[var(--brand-accent)] underline underline-offset-4 transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "notice": "mt-4 px-4 py-3 rounded-[var(--brand-radius)] border border-[var(--brand-border)] bg-[var(--brand-bg)] text-[14px] text-[var(--brand-fg-muted)]",
    "root": "w-full max-w-md mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] p-8 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "flex flex-col gap-3 mt-6 pt-6 border-t border-[var(--brand-border)]",
    "ssoButton": "h-12 w-full px-6 rounded-full bg-[var(--brand-surface)] border border-[var(--brand-border)] text-[15px] text-[var(--brand-fg)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-12 w-full px-6 rounded-full bg-[var(--brand-primary)] text-[15px] text-[var(--brand-surface)] font-[family-name:var(--brand-font-heading)] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2",
    "title": "text-[49px] leading-tight font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)] mb-6"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-3 pt-6 mt-2 border-t border-[var(--brand-border)]",
    "checkbox": "h-4 w-4 rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] accent-[var(--brand-accent)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "error": "text-[14px] text-red-600",
    "field": "flex flex-col gap-2",
    "input": "h-12 w-full px-4 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[14px] text-[var(--brand-fg-muted)]",
    "notice": "px-4 py-3 rounded-[var(--brand-radius)] border border-[var(--brand-border)] bg-[var(--brand-bg)] text-[14px] text-[var(--brand-fg-muted)]",
    "root": "w-full bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] p-8 flex flex-col gap-4 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "select": "h-12 w-full px-4 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] text-[15px] text-[var(--brand-fg)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-12 px-6 rounded-full bg-[var(--brand-primary)] text-[15px] text-[var(--brand-surface)] font-[family-name:var(--brand-font-heading)] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2",
    "textarea": "w-full min-h-32 px-4 py-3 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
  },
  "DataList": {
    "action": "h-12 px-6 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[14px] text-[var(--brand-fg)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-primary)] hover:text-[var(--brand-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "badge": "inline-flex items-center px-3 py-1 rounded-full border border-[var(--brand-border)] bg-[var(--brand-accent)] text-[14px] text-[var(--brand-surface)]",
    "empty": "col-span-full py-20 text-center text-[17px] text-[var(--brand-fg-muted)]",
    "error": "col-span-full py-4 text-center text-[14px] text-red-600",
    "image": "w-full aspect-square object-cover rounded-[var(--brand-radius)] border border-[var(--brand-border)]",
    "item": "flex flex-col gap-3 p-4 bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "itemMeta": "text-[14px] text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[15px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[19px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)]",
    "list": "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4",
    "root": "w-full bg-[var(--brand-bg)] p-4 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "search": "h-12 w-full px-4 mb-6 bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-full text-[14px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-48 w-full rounded-[var(--brand-radius)] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-4 py-3 text-[14px] text-[var(--brand-fg)]",
    "empty": "px-4 py-14 text-center text-[17px] text-[var(--brand-fg-muted)]",
    "error": "px-4 py-3 text-[14px] text-red-600",
    "filter": "h-12 px-4 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-full text-[14px] text-[var(--brand-fg)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "head": "border-b border-[var(--brand-border)]",
    "headCell": "px-4 py-3 text-left text-[14px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg-muted)]",
    "pageButton": "h-12 min-w-12 px-4 rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[14px] text-[var(--brand-fg)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "pagination": "flex items-center justify-end gap-2 px-4 py-3 mt-4 border-t border-[var(--brand-border)]",
    "root": "w-full bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[var(--brand-radius)] p-4 text-[14px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "search": "h-12 flex-1 min-w-48 px-4 bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-full text-[14px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-4 w-full my-3 rounded-full bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-[14px]",
    "toolbar": "flex flex-wrap items-center gap-3 px-4 py-3 mb-4 border-b border-[var(--brand-border)]"
  }
};

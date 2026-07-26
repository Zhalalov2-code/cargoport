"use client";

export const OPEN_COOKIE_SETTINGS_EVENT = "cargoport:open-cookie-settings";

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))
      }
      className="text-xs text-navy/45 underline-offset-2 transition-colors hover:text-azure hover:underline"
    >
      {label}
    </button>
  );
}

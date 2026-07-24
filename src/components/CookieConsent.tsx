"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import { OPEN_COOKIE_SETTINGS_EVENT } from "./CookieSettingsButton";

const STORAGE_KEY = "cargoport-cookie-consent";
// Внутреннее событие: "решение изменилось, пересчитайте снапшот" — в отличие
// от OPEN_COOKIE_SETTINGS_EVENT оно НЕ форсирует повторное открытие баннера.
const CONSENT_CHANGED_EVENT = "cargoport:cookie-consent-changed";

// Баннер виден, если решение ещё не сохранено, либо пользователь явно
// попросил открыть настройки заново (кнопка в футере).
let forcedOpen = false;

function subscribe(callback: () => void) {
  const onOpen = () => {
    forcedOpen = true;
    callback();
  };
  window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen);
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
function getSnapshot() {
  return forcedOpen || !window.localStorage.getItem(STORAGE_KEY);
}
function getServerSnapshot() {
  return false;
}

export default function CookieConsent({
  dict,
  locale,
}: {
  dict: Dictionary["cookie"];
  locale: Locale;
}) {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const choose = (value: "accepted" | "rejected") => {
    window.localStorage.setItem(STORAGE_KEY, value);
    forcedOpen = false;
    // localStorage не шлёт событие "storage" в той же вкладке — уведомляем сами.
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[200] flex justify-center px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="glass-strong glass-sheen flex w-full max-w-3xl flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
        <p className="text-xs leading-relaxed text-paper/75 sm:text-sm">
          {dict.message}{" "}
          <a
            href={`/${locale}/datenschutz`}
            className="text-sky-soft underline-offset-2 hover:underline"
          >
            {dict.privacyLink}
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="glass flex-1 rounded-xl px-3.5 py-2 text-xs font-medium text-paper/80 transition-transform hover:-translate-y-0.5 sm:flex-none sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {dict.reject}
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="glass-strong flex-1 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:flex-none sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {dict.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}

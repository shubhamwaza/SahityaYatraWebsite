export type CookiePreference = "all" | "essential";

export const CONSENT_STORAGE_KEY = "sahitya_cookie_consent";
export const CONSENT_CHANGED_EVENT = "cookie-consent-changed";
export const OPEN_PREFERENCES_EVENT = "open-cookie-preferences";

export function getCookieConsent(): CookiePreference | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "all" || val === "essential") return val;
    return null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === "all";
}

export function setCookieConsent(preference: CookiePreference): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, preference);
    window.dispatchEvent(
      new CustomEvent(CONSENT_CHANGED_EVENT, { detail: preference })
    );
  } catch (err) {
    console.warn("Failed to persist cookie preference:", err);
  }
}

export function subscribeCookieConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY) callback();
  };
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

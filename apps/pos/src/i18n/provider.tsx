import { useEffect, useState, type ReactNode } from "react";
import { IntlProvider } from "use-intl";
import {
  getInitialLocale,
  localeStorageKey,
  messages,
  type Locale,
} from "./config";

import { LocaleContext } from "./context";

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setCurrentLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(nextLocale: Locale) {
    setCurrentLocale(nextLocale);
    try {
      localStorage.setItem(localeStorageKey, nextLocale);
    } catch {
      // Keep language switching functional when storage is unavailable.
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <IntlProvider
        locale={locale}
        messages={messages[locale]}
        timeZone={Intl.DateTimeFormat().resolvedOptions().timeZone}
      >
        {children}
      </IntlProvider>
    </LocaleContext.Provider>
  );
}

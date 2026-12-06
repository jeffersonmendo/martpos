import type messages from "../../messages/es.json";
import type { Locale as AppLocale } from "./config";

declare module "use-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: typeof messages;
  }
}

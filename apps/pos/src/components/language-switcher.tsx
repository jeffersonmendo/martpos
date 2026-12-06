import { useTranslations } from "use-intl";
import { Field, FieldLabel } from "@workspace/ui/components/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@workspace/ui/components/native-select";
import { isLocale } from "../i18n/config";
import { useAppLocale } from "../i18n/context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useAppLocale();
  const t = useTranslations("Common");

  return (
    <Field>
      <FieldLabel htmlFor="language-select">{t("language")}</FieldLabel>
      <NativeSelect
        id="language-select"
        value={locale}
        onChange={(event) => {
          const nextLocale = event.currentTarget.value;
          if (isLocale(nextLocale)) setLocale(nextLocale);
        }}
      >
        <NativeSelectOption value="es">Español</NativeSelectOption>
        <NativeSelectOption value="en">English</NativeSelectOption>
      </NativeSelect>
    </Field>
  );
}

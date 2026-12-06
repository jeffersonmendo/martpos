"use client";

import { useTransition } from "react";
import { hasLocale, useLocale, useTranslations } from "next-intl";
import { Field, FieldLabel } from "@workspace/ui/components/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@workspace/ui/components/native-select";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Common");
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Field>
      <FieldLabel htmlFor="language-select">{t("language")}</FieldLabel>
      <NativeSelect
        id="language-select"
        value={locale}
        disabled={isPending}
        onChange={(event) => {
          const nextLocale = event.currentTarget.value;
          if (hasLocale(routing.locales, nextLocale)) {
            startTransition(() =>
              router.replace(pathname, { locale: nextLocale }),
            );
          }
        }}
      >
        <NativeSelectOption value="es">Español</NativeSelectOption>
        <NativeSelectOption value="en">English</NativeSelectOption>
      </NativeSelect>
    </Field>
  );
}

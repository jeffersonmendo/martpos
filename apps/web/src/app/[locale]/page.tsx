import { Button } from "@workspace/ui/components/button";
import { ThemeToggle } from "@workspace/ui/components/theme-toggle";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function Home() {
  const t = useTranslations("Home");
  const common = useTranslations("Common");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <p className="text-center text-muted-foreground">
        {t("description")}
      </p>
      <Button>{t("sharedButton")}</Button>
      <ThemeToggle label={common("toggleTheme")} />
      <div className="w-full max-w-xs">
        <LanguageSwitcher />
      </div>
    </main>
  );
}

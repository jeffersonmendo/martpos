import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { ThemeToggle } from "@workspace/ui/components/theme-toggle";
import { useTranslations } from "use-intl";
import { LanguageSwitcher } from "./components/language-switcher";

function App() {
  const t = useTranslations("App");
  const common = useTranslations("Common");
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    setGreetMsg(await invoke<string>("greet", { name }));
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">{t("title")}</h1>
      <p className="text-muted-foreground">
        {t("description")}
      </p>
      <ThemeToggle label={common("toggleTheme")} />
      <LanguageSwitcher />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void greet();
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="greet-input">{t("name")}</FieldLabel>
            <Input
              id="greet-input"
              value={name}
              onChange={(event) => setName(event.currentTarget.value)}
              placeholder={t("namePlaceholder")}
            />
          </Field>
          <Field>
            <Button type="submit">{t("greet")}</Button>
          </Field>
        </FieldGroup>
      </form>
      <p aria-live="polite">{greetMsg}</p>
    </main>
  );
}

export default App;

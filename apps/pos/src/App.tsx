import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import { ThemeToggle } from "@workspace/ui/components/theme-toggle";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    setGreetMsg(await invoke<string>("greet", { name }));
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">MartPOS Desktop</h1>
      <p className="text-muted-foreground">
        Base UI components and the Luma theme are shared with the web app.
      </p>
      <ThemeToggle />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void greet();
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="greet-input">Name</FieldLabel>
            <Input
              id="greet-input"
              value={name}
              onChange={(event) => setName(event.currentTarget.value)}
              placeholder="Enter a name..."
            />
          </Field>
          <Field>
            <Button type="submit">Greet</Button>
          </Field>
        </FieldGroup>
      </form>
      <p aria-live="polite">{greetMsg}</p>
    </main>
  );
}

export default App;
